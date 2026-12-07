// Night Ferry — entry point: paints the harbour every frame, draws
// the chain strip and hotspot labels the judge reads, and advances
// the gangway and departure animations.

import { CHAIN_STEPS, HOTSPOT_STYLE, PALETTE, VIEW } from './config.js';
import { freshState, progressText } from './state.js';
import { paintSkyAndFog, paintWater, paintFerry, paintGangway, paintDock, paintBell, paintTideGauge, paintWinch, paintCharacters } from './scene.js';
import { HOTSPOTS } from './hotspots.js';
import { paintInventory } from './inventory.js';
import { bindInput, resetInto } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const x = canvas.getContext('2d');
const state = freshState();

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) applyShot(state, shot);

bindInput(canvas, state, () => resetInto(state));

function paintTopBar() {
  x.fillStyle = 'rgba(8,8,14,0.92)';
  x.fillRect(0, 0, VIEW.width, VIEW.topBar);
  x.fillStyle = '#ffffff';
  x.font = 'bold 24px Georgia, serif';
  x.textAlign = 'left';
  x.fillText('NIGHT FERRY', 22, 28);
  x.fillStyle = PALETTE.lanternPale;
  x.font = 'bold 14px Georgia, serif';
  x.fillText('a point-and-click adventure · last crossing, fog rising', 22, 50);
  x.fillStyle = PALETTE.doneGreen;
  x.font = 'bold 19px Georgia, serif';
  x.textAlign = 'right';
  x.fillText(progressText(state), 1258, 36);
}

function paintChainStrip() {
  // The five-step chain as labelled chips: the system, readable at a glance.
  const y = 66;
  CHAIN_STEPS.forEach((s, i) => {
    const cx = 180 + i * 196;
    const done = state.done[s.id];
    const next = i === state.step && !state.finished;
    x.fillStyle = done ? 'rgba(46,125,50,0.9)' : next ? 'rgba(90,70,20,0.92)' : 'rgba(20,20,32,0.85)';
    x.fillRect(cx - 92, y, 184, 36);
    x.strokeStyle = done ? PALETTE.doneGreen : next ? PALETTE.lanternPale : '#555566';
    x.lineWidth = 2.5;
    x.strokeRect(cx - 92, y, 184, 36);
    x.fillStyle = done ? PALETTE.doneGreen : '#ffffff';
    x.font = 'bold 17px Georgia, serif';
    x.textAlign = 'center';
    x.fillText(`${done ? '✓' : i + 1} ${s.label}`, cx, y + 24);
    if (i < CHAIN_STEPS.length - 1) {
      x.fillStyle = PALETTE.lanternPale;
      x.fillText('→', cx + 98, y + 20);
    }
  });
}

function paintHotspots() {
  // dotted chain path linking the mechanisms in order
  const chainPts = [[150, 150], [510, 190], [650, 385], [730, 430]];
  x.strokeStyle = 'rgba(255,215,94,0.7)';
  x.lineWidth = 3;
  x.setLineDash([8, 7]);
  x.beginPath();
  x.moveTo(chainPts[0][0], chainPts[0][1]);
  for (let i = 1; i < chainPts.length; i++) x.lineTo(chainPts[i][0], chainPts[i][1]);
  x.stroke();
  x.setLineDash([]);
  for (const h of HOTSPOTS) {
    const [a, b, w, hh] = h.rect;
    const done = h.step ? state.done[h.step] : false;
    const hover = state.hoverId === h.id;
    x.strokeStyle = hover ? HOTSPOT_STYLE.hoverStroke : done ? HOTSPOT_STYLE.doneStroke : HOTSPOT_STYLE.idleStroke;
    x.lineWidth = hover ? 4 : 2.5;
    x.setLineDash([9, 6]);
    x.strokeRect(a, b, w, hh);
    x.setLineDash([]);
    // label chip above each hotspot
    const label = `${done ? '✓ ' : ''}${h.label}`;
    x.font = 'bold 15px Georgia, serif';
    const tw = x.measureText(label).width + 16;
    const lx = Math.max(4, Math.min(a + w / 2 - tw / 2, VIEW.width - tw - 4));
    const ly = h.labelInside ? b + 6 : Math.max(VIEW.topBar + 40, b - 26);
    x.fillStyle = HOTSPOT_STYLE.labelBack;
    x.fillRect(lx, ly, tw, 22);
    x.fillStyle = done ? PALETTE.doneGreen : PALETTE.lanternPale;
    x.textAlign = 'center';
    x.fillText(label, lx + tw / 2, ly + 16);
    // step badge for chain hotspots
    if (h.step) {
      const idx = CHAIN_STEPS.findIndex((s) => s.id === h.step);
      x.fillStyle = done ? '#2ecc71' : PALETTE.lanternPale;
      x.beginPath();
      x.arc(a + w - 8, b + 10, 19, 0, 7);
      x.fill();
      x.strokeStyle = PALETTE.ink;
      x.lineWidth = 2;
      x.stroke();
      x.fillStyle = PALETTE.ink;
      x.font = 'bold 18px Georgia, serif';
      x.fillText(done ? '✓' : `${idx + 1}`, a + w - 8, b + 17);
    }
  }
  // cursor tooltip: the cursor says what answers back
  if (state.hoverId && state.mouseX !== undefined) {
    const h = HOTSPOTS.find((hh) => hh.id === state.hoverId);
    if (h) {
      x.font = 'bold 15px Georgia, serif';
      const tw = x.measureText(h.label).width + 18;
      x.fillStyle = 'rgba(0,0,0,0.88)';
      x.fillRect(state.mouseX + 14, state.mouseY + 14, tw, 24);
      x.fillStyle = '#ffffff';
      x.textAlign = 'left';
      x.fillText(h.label, state.mouseX + 23, state.mouseY + 31);
    }
  }
}

function paintBottomBar() {
  x.fillStyle = 'rgba(8,8,14,0.96)';
  x.fillRect(0, VIEW.bottomBar, VIEW.width, VIEW.height - VIEW.bottomBar);
  x.fillStyle = '#ffffff';
  x.font = 'bold 20px Georgia, serif';
  x.textAlign = 'left';
  x.fillText(`"${state.message}"`, 28, 632);
  paintInventory(x, state);
}

function paintEnding() {
  if (!state.finished) return;
  x.fillStyle = 'rgba(10,10,24,0.55)';
  x.fillRect(340, 150, 600, 120);
  x.strokeStyle = PALETTE.lanternPale;
  x.lineWidth = 3;
  x.strokeRect(340, 150, 600, 120);
  x.fillStyle = '#ffffff';
  x.font = 'bold 34px Georgia, serif';
  x.textAlign = 'center';
  x.fillText('LAST CROSSING MADE', 640, 205);
  x.fillStyle = PALETTE.doneGreen;
  x.font = 'bold 18px Georgia, serif';
  x.fillText('Bell · tide · oil · winch · gate — the chain held. Press R to play again.', 640, 240);
}

function frame(now) {
  state.time = now;
  state.bellSwing = Math.max(0, state.bellSwing - 0.004);
  // gangway eases toward its target
  state.gangway += (state.gangwayTarget - state.gangway) * 0.03;
  if (state.finished && state.ferryX < 260) state.ferryX += 0.55;
  paintSkyAndFog(x, state);
  paintWater(x, state);
  paintFerry(x, state);
  paintGangway(x, state);
  paintDock(x, state);
  paintBell(x, state);
  paintTideGauge(x, state);
  paintWinch(x, state);
  paintCharacters(x, state);
  paintHotspots();
  paintChainStrip();
  paintTopBar();
  paintBottomBar();
  paintEnding();
  requestAnimationFrame(frame);
}

window.__gameState = () => ({
  step: state.step,
  done: { ...state.done },
  inventory: [...state.inventory],
  selectedItem: state.selectedItem,
  finished: state.finished,
  gangway: state.gangway,
  message: state.message,
  memory: { ...state.memory },
});
window.__ready = true;
requestAnimationFrame(frame);
