// Night Ferry — input: mouse with a cursor that answers back (hover
// highlight + name tooltip), full keyboard play, and inventory use.

import { HOTSPOTS, hotspotAt, useHotspot } from './hotspots.js';
import { slotAt } from './inventory.js';
import { hintLine } from './dialogue.js';
import { freshState } from './state.js';

export function bindInput(canvas, state, reset) {
  function toGame(ev) {
    const r = canvas.getBoundingClientRect();
    return [
      ((ev.clientX - r.left) / r.width) * canvas.width,
      ((ev.clientY - r.top) / r.height) * canvas.height,
    ];
  }

  canvas.addEventListener('mousemove', (ev) => {
    const [px, py] = toGame(ev);
    const h = hotspotAt(px, py);
    state.hoverId = h ? h.id : null;
    state.mouseX = px;
    state.mouseY = py;
    canvas.style.cursor = h || slotAt(state, px, py) ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (ev) => {
    const [px, py] = toGame(ev);
    const item = slotAt(state, px, py);
    if (item) {
      state.selectedItem = state.selectedItem === item ? null : item;
      state.message = state.selectedItem
        ? `You take the ${item === 'brass-key' ? 'brass key' : 'oil can'} in hand. Click where it belongs.`
        : 'You put it back in your pocket.';
      return;
    }
    const h = hotspotAt(px, py);
    if (h) useHotspot(state, h.id);
  });

  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Tab') {
      ev.preventDefault();
      state.focusIndex = (state.focusIndex + 1) % HOTSPOTS.length;
      state.hoverId = HOTSPOTS[state.focusIndex].id;
    } else if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      useHotspot(state, HOTSPOTS[state.focusIndex].id);
    } else if (ev.key === '1' || ev.key === '2') {
      const item = state.inventory[Number(ev.key) - 1];
      if (item) state.selectedItem = state.selectedItem === item ? null : item;
    } else if (ev.key === 'h' || ev.key === 'H') {
      state.message = hintLine(state);
    } else if (ev.key === 'r' || ev.key === 'R') {
      reset();
    }
  });
}

export function resetInto(state) {
  Object.assign(state, freshState());
}
