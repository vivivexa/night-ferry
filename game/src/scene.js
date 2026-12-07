// Night Ferry — the painted harbour: indigo night, silver fog, the
// ferry filling the right half of the frame, dock mechanisms on the
// left. Every chain step changes something visible in this scene.

import { PALETTE, VIEW } from './config.js';
import { paintFerryman, paintGull } from './characters.js';

function rect(x, a, b, w, h, f) {
  x.fillStyle = f;
  x.fillRect(a, b, w, h);
}

function text(x, t, a, b, s, f, align) {
  x.fillStyle = f;
  x.font = `bold ${s}px Georgia, serif`;
  x.textAlign = align || 'left';
  x.fillText(t, a, b);
}

function circle(x, a, b, r, f) {
  x.fillStyle = f;
  x.beginPath();
  x.arc(a, b, r, 0, 7);
  x.fill();
}

export function paintSkyAndFog(x, state) {
  const g = x.createLinearGradient(0, 0, 0, VIEW.height);
  g.addColorStop(0, PALETTE.nightDeep);
  g.addColorStop(0.55, PALETTE.nightMid);
  g.addColorStop(1, PALETTE.harbourWater);
  rect(x, 0, 0, VIEW.width, VIEW.height, g);
  circle(x, 1130, 96, 30, '#e8e4d8');
  circle(x, 1118, 88, 26, PALETTE.nightDeep);
  // drifting silver fog bands; thinner once the bell has rung
  const fogAlpha = state.done.bell ? 0.1 : 0.2;
  x.fillStyle = `rgba(200,205,220,${fogAlpha})`;
  const drift = Math.sin(state.time * 0.0004) * 30;
  x.beginPath();
  x.ellipse(640 + drift, 240, 720, 55, 0, 0, 7);
  x.fill();
  x.beginPath();
  x.ellipse(420 - drift, 330, 540, 42, 0, 0, 7);
  x.fill();
}

export function paintWater(x, state) {
  rect(x, 0, 480, VIEW.width, 116, PALETTE.harbourWater);
  x.fillStyle = 'rgba(255,190,90,0.5)';
  for (let i = 0; i < 24; i++) {
    const shimmer = Math.sin(state.time * 0.004 + i * 1.7) * 4;
    x.fillRect(640 + i * 25 + shimmer, 500 + (i % 4) * 18, 14, 3);
  }
  x.fillStyle = 'rgba(220,228,240,0.35)';
  for (let i = 0; i < 18; i++) {
    x.fillRect(30 + i * 34, 512 + (i % 3) * 22, 18, 2);
  }
}

export function paintFerry(x, state) {
  const fx = state.ferryX;
  const bob = Math.sin(state.time * 0.0016) * 3;
  x.save();
  x.translate(fx, bob);
  // hull
  x.fillStyle = PALETTE.ferryHull;
  x.beginPath();
  x.moveTo(610, 480);
  x.lineTo(1240, 480);
  x.lineTo(1175, 548);
  x.lineTo(670, 548);
  x.closePath();
  x.fill();
  rect(x, 650, 368, 530, 112, PALETTE.ferryCabin);
  rect(x, 675, 306, 480, 64, PALETTE.ferryRoof);
  // lantern row: dim before the bell, bright after she answers
  const lit = state.done.bell;
  for (let i = 0; i < 7; i++) {
    const lx = 712 + i * 70;
    circle(x, lx, 338, 14, lit ? PALETTE.lantern : '#7a6a4a');
    if (lit) {
      const rg = x.createRadialGradient(lx, 338, 4, lx, 338, 58);
      rg.addColorStop(0, 'rgba(255,179,71,0.5)');
      rg.addColorStop(1, 'rgba(255,179,71,0)');
      rect(x, lx - 58, 280, 116, 116, rg);
    }
  }
  for (let i = 0; i < 6; i++) {
    const wx = 690 + i * 82;
    rect(x, wx - 4, 392, 54, 54, '#241a38');
    rect(x, wx, 396, 46, 46, lit ? PALETTE.lanternPale : '#8a7a5a');
    rect(x, wx + 20, 396, 5, 46, '#241a38');
  }
  // passenger silhouettes in two windows: the last crossing has people aboard
  if (lit) {
    circle(x, 800, 424, 9, '#3d2c55');
    rect(x, 792, 432, 16, 12, '#3d2c55');
    circle(x, 964, 424, 9, '#3d2c55');
    rect(x, 956, 432, 16, 12, '#3d2c55');
  }
  rect(x, 650, 462, 530, 8, '#17102a');
  text(x, 'NIGHT FERRY', 915, 296, 27, '#e8e4d8', 'center');
  // funnel smoke
  x.fillStyle = 'rgba(190,196,210,0.5)';
  for (let i = 0; i < 4; i++) {
    x.beginPath();
    x.arc(1090 + i * 16, 282 - i * 20 - (state.time * 0.01 + i * 9) % 18, 10 + i * 4, 0, 7);
    x.fill();
  }
  // wake: grows as she departs
  x.strokeStyle = 'rgba(220,228,240,0.75)';
  x.lineWidth = 4;
  x.beginPath();
  x.moveTo(670, 552);
  x.quadraticCurveTo(520 - fx * 0.4, 578, 380 - fx * 0.7, 566);
  x.stroke();
  x.restore();
}

export function paintGangway(x, state) {
  // angle: raised steep -> down flat onto the ferry deck edge
  const angle = 0.85 - state.gangway * 0.55;
  x.save();
  x.translate(640 + state.ferryX * 0.25, 478);
  x.rotate(angle);
  rect(x, -230, -9, 230, 18, '#a67c44');
  for (let i = 0; i < 6; i++) rect(x, -220 + i * 38, -9, 5, 18, '#7a5a2e');
  x.restore();
  if (state.done.winch) text(x, 'gangway DOWN ✓', 500, 552, 17, PALETTE.doneGreen, 'center');
}

export function paintDock(x, state) {
  rect(x, 0, 506, 340, 90, PALETTE.dockWood);
  for (let i = 0; i < 5; i++) rect(x, i * 72, 506, 6, 90, PALETTE.dockShadow);
  // chain gate posts at the gangway foot, with a big padlock
  rect(x, 616, 428, 20, 92, '#2b2b33');
  rect(x, 712, 428, 20, 92, '#2b2b33');
  circle(x, 626, 428, 12, PALETTE.brass);
  circle(x, 722, 428, 12, PALETTE.brass);
  x.strokeStyle = PALETTE.brass;
  x.lineWidth = 7;
  x.beginPath();
  if (state.done.gate) {
    x.moveTo(626, 444);
    x.quadraticCurveTo(636, 498, 632, 524);
    x.moveTo(722, 444);
    x.quadraticCurveTo(714, 498, 718, 524);
  } else {
    x.moveTo(626, 448);
    x.quadraticCurveTo(674, 480, 722, 448);
  }
  x.stroke();
  // padlock: body + shackle + keyhole, green once open
  x.strokeStyle = state.done.gate ? PALETTE.doneGreen : '#e8dcc0';
  x.lineWidth = 6;
  x.beginPath();
  x.arc(674, 478, 15, Math.PI, 0);
  x.stroke();
  rect(x, 654, 478, 40, 34, state.done.gate ? '#2e7d32' : PALETTE.brass);
  circle(x, 674, 492, 6, PALETTE.ink);
  rect(x, 671, 492, 6, 12, PALETTE.ink);
}

export function paintBell(x, state) {
  rect(x, 66, 180, 18, 326, '#2b2b33');
  rect(x, 40, 500, 70, 12, '#2b2b33');
  // yoke beam the bell hangs from, with a pull rope
  rect(x, 28, 158, 104, 14, '#5a3d24');
  x.strokeStyle = '#e8dcc0';
  x.lineWidth = 3;
  x.beginPath();
  x.moveTo(118, 172);
  x.quadraticCurveTo(126, 240, 120, 300);
  x.stroke();
  const swing = Math.sin(state.time * 0.02) * state.bellSwing * 0.3;
  x.save();
  x.translate(75, 172);
  x.rotate(0.12 + swing);
  x.fillStyle = PALETTE.brass;
  x.beginPath();
  x.moveTo(-46, 62);
  x.quadraticCurveTo(-40, 6, -16, -12);
  x.quadraticCurveTo(0, -22, 16, -12);
  x.quadraticCurveTo(40, 6, 46, 62);
  x.closePath();
  x.fill();
  rect(x, -50, 58, 100, 11, '#8a6a2f');
  circle(x, 0, 76, 8, '#5a4630'); // clapper
  x.fillStyle = 'rgba(255,255,255,0.35)';
  x.fillRect(-30, 6, 10, 44);
  x.restore();
  if (state.done.bell) {
    x.strokeStyle = PALETTE.lanternPale;
    x.lineWidth = 4;
    x.beginPath();
    x.arc(75, 190, 66, -0.7, 0.7);
    x.stroke();
    x.beginPath();
    x.arc(75, 190, 92, -0.7, 0.7);
    x.stroke();
  }
}

export function paintTideGauge(x, state) {
  rect(x, 370, 170, 150, 240, PALETTE.gaugePaper);
  text(x, 'TIDE GAUGE', 445, 202, 19, '#333333', 'center');
  for (let i = 0; i < 5; i++) {
    rect(x, 388, 222 + i * 34, 84, 5, '#333333');
    text(x, `${5 - i}`, 488, 230 + i * 34, 16, '#333333');
  }
  rect(x, 388, 318, 84, 10, '#2a7ab8');
  // needle settles on 3.2 once read; rests at 5 before
  const needleAngle = state.done.tide ? -0.7 : -1.2;
  x.strokeStyle = '#a33333';
  x.lineWidth = 5;
  x.beginPath();
  x.moveTo(445, 392);
  x.lineTo(445 + Math.sin(needleAngle) * -52, 392 - Math.cos(needleAngle) * 62);
  x.stroke();
  circle(x, 445, 392, 10, '#a33333');
  text(x, state.done.tide ? '3.2m falling' : '?', 445, 404, 16, '#a33333', 'center');
  // brass valve wheel under the gauge: the gauge is a mechanism, not a sign
  circle(x, 445, 452, 30, '#5a5a68');
  x.strokeStyle = PALETTE.brass;
  x.lineWidth = 6;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI + (state.done.tide ? 0.5 : 0);
    x.beginPath();
    x.moveTo(445 - Math.cos(a) * 26, 452 - Math.sin(a) * 26);
    x.lineTo(445 + Math.cos(a) * 26, 452 + Math.sin(a) * 26);
    x.stroke();
  }
  circle(x, 445, 452, 8, PALETTE.brass);
}

export function paintWinch(x, state) {
  const crankTurn = state.done.winch ? 0.9 : state.done.oil ? 0.45 : 0;
  // big foreground winch: drum with rope wraps, ratchet teeth, long crank
  circle(x, 565, 462, 86, '#5a5a68');
  circle(x, 565, 462, 62, '#6d6d7c');
  x.strokeStyle = '#e8dcc0';
  x.lineWidth = 7;
  for (let i = 0; i < 3; i++) {
    x.beginPath();
    x.arc(565, 462, 44 - i * 11, 0.4, 2.6);
    x.stroke();
  }
  x.strokeStyle = '#3d3d48';
  x.lineWidth = 6;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    x.beginPath();
    x.moveTo(565 + Math.cos(a) * 78, 462 + Math.sin(a) * 78);
    x.lineTo(565 + Math.cos(a) * 90, 462 + Math.sin(a) * 90);
    x.stroke();
  }
  circle(x, 565, 462, 24, PALETTE.brass);
  x.strokeStyle = PALETTE.brass;
  x.lineWidth = 12;
  x.beginPath();
  x.moveTo(565, 462);
  x.lineTo(565 + Math.cos(-0.7 + crankTurn) * 96, 462 + Math.sin(-0.7 + crankTurn) * 96);
  x.stroke();
  circle(x, 565 + Math.cos(-0.7 + crankTurn) * 104, 462 + Math.sin(-0.7 + crankTurn) * 104, 17, PALETTE.oilskin);
  rect(x, 492, 542, 146, 32, '#3d3d48');
  if (state.done.oil) {
    x.fillStyle = 'rgba(255,215,94,0.9)';
    x.beginPath();
    x.ellipse(565, 424, 34, 10, 0, 0, 7);
    x.fill();
    text(x, 'oiled ✓', 565, 414, 15, PALETTE.doneGreen, 'center');
  }
  // rope from winch drum up to the gangway
  x.strokeStyle = '#e8dcc0';
  x.lineWidth = 5;
  x.beginPath();
  x.moveTo(610, 420);
  x.quadraticCurveTo(650, 455, 665, 490);
  x.stroke();
}

export function paintCharacters(x, state) {
  const bob = Math.sin(state.time * 0.002) * 2;
  paintFerryman(x, 250, 430, 1.3, bob);
  // gull: asleep on the bell yoke, then supervises from the gauge top,
  // then rides the gangway rail
  let gx = 128;
  let gy = 132;
  if (state.done.winch) {
    gx = 520;
    gy = 455;
  } else if (state.done.tide) {
    gx = 445;
    gy = 140;
  }
  const flap = state.memory.gullAwake ? Math.sin(state.time * 0.01) * 2 : 0;
  paintGull(x, gx, gy, state.memory.gullAwake, flap);
}
