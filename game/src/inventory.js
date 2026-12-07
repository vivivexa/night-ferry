// Night Ferry — inventory strip: two objects, drawn as pictograms so
// they read at thumbnail size, selected by click or number key.

import { PALETTE, VIEW } from './config.js';

export const ITEMS = {
  'brass-key': { name: 'Brass key', hint: 'fits the chain gate padlock' },
  'oil-can': { name: 'Oil can', hint: 'frees a seized winch' },
};

export const SLOT = { x: 150, y: 642, w: 176, h: 62, gap: 14 };

export function slotRect(index) {
  return [SLOT.x + index * (SLOT.w + SLOT.gap), SLOT.y, SLOT.w, SLOT.h];
}

export function slotAt(state, px, py) {
  for (let i = 0; i < state.inventory.length; i++) {
    const [a, b, w, h] = slotRect(i);
    if (px >= a && px <= a + w && py >= b && py <= b + h) return state.inventory[i];
  }
  return null;
}

function paintKeyIcon(x, cx, cy) {
  x.strokeStyle = PALETTE.lanternPale;
  x.lineWidth = 5;
  x.beginPath();
  x.arc(cx - 12, cy, 11, 0, 7);
  x.stroke();
  x.beginPath();
  x.moveTo(cx - 2, cy);
  x.lineTo(cx + 24, cy);
  x.moveTo(cx + 16, cy);
  x.lineTo(cx + 16, cy + 9);
  x.moveTo(cx + 24, cy);
  x.lineTo(cx + 24, cy + 11);
  x.stroke();
}

function paintOilCanIcon(x, cx, cy) {
  x.fillStyle = '#b8c4ce';
  x.fillRect(cx - 14, cy - 4, 28, 22);
  x.beginPath();
  x.moveTo(cx - 14, cy - 4);
  x.lineTo(cx + 4, cy - 18);
  x.lineTo(cx + 14, cy - 4);
  x.closePath();
  x.fill();
  x.strokeStyle = '#8a97a3';
  x.lineWidth = 3;
  x.beginPath();
  x.moveTo(cx + 4, cy - 18);
  x.lineTo(cx + 18, cy - 24);
  x.stroke();
  x.fillStyle = PALETTE.lanternPale;
  x.beginPath();
  x.arc(cx, cy + 7, 5, 0, 7);
  x.fill();
}

export function paintInventory(x, state) {
  x.fillStyle = PALETTE.lanternPale;
  x.font = 'bold 14px Georgia, serif';
  x.textAlign = 'left';
  x.fillText('INVENTORY', 28, 672);
  state.inventory.forEach((id, i) => {
    const [a, b, w, h] = slotRect(i);
    const selected = state.selectedItem === id;
    x.fillStyle = selected ? '#4a4020' : '#2b2f3a';
    x.fillRect(a, b, w, h);
    x.strokeStyle = selected ? PALETTE.doneGreen : PALETTE.lanternPale;
    x.lineWidth = selected ? 4 : 2;
    x.strokeRect(a, b, w, h);
    if (id === 'brass-key') paintKeyIcon(x, a + 34, b + 31);
    if (id === 'oil-can') paintOilCanIcon(x, a + 34, b + 31);
    x.fillStyle = '#ffffff';
    x.font = 'bold 17px Georgia, serif';
    x.textAlign = 'center';
    x.fillText(ITEMS[id].name, a + 112, b + 38);
  });
  x.fillStyle = '#aaaaaa';
  x.font = 'bold 15px Georgia, serif';
  x.textAlign = 'left';
  x.fillText('Click a hotspot · Tab cycles · H hint · R restart', 560, 682);
  if (state.selectedItem) {
    x.fillStyle = PALETTE.doneGreen;
    x.font = 'bold 15px Georgia, serif';
    x.fillText(`Selected: ${ITEMS[state.selectedItem].name} — ${ITEMS[state.selectedItem].hint}`, 560, 660);
  }
  void VIEW;
}
