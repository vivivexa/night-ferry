// Night Ferry — hotspots and the chain logic: what each usable thing
// does, in which order, and what Bram says when the order is wrong.

import { completeStep } from './state.js';
import { ferrymanLine, gullLine } from './dialogue.js';
import * as sound from './audio.js';

export const HOTSPOTS = [
  { id: 'bell', rect: [18, 120, 150, 190], label: 'Fog bell', step: 'bell', labelInside: true },
  { id: 'tide', rect: [366, 164, 158, 252], label: 'Tide gauge', step: 'tide' },
  { id: 'ferryman', rect: [172, 262, 160, 300], label: 'Bram, ferryman', step: null },
  { id: 'winch', rect: [472, 368, 196, 196], label: 'Winch', step: 'winch' },
  { id: 'gate', rect: [604, 418, 142, 122], label: 'Chain gate', step: 'gate' },
  { id: 'gull', rect: [96, 104, 96, 64], label: 'Harbour gull', step: null, labelInside: true },
];

export function hotspotAt(px, py) {
  for (const h of HOTSPOTS) {
    const [a, b, w, hh] = h.rect;
    if (px >= a && px <= a + w && py >= b && py <= b + hh) return h;
  }
  return null;
}

export function useHotspot(state, id) {
  const m = state.memory;
  if (state.finished && id !== 'ferryman' && id !== 'gull') {
    state.message = 'The ferry is away on the falling tide. Press R to play the night again.';
    return;
  }
  switch (id) {
    case 'bell': {
      m.bellRings += 1;
      m.gullAwake = true;
      state.bellSwing = 1;
      sound.ringBell();
      sound.gullCry();
      if (!state.done.bell) {
        completeStep(state, 'bell');
        state.message = 'The bell rolls over the water. Ferry lanterns brighten — she heard you. The gull is awake and judging.';
      } else {
        state.message = 'You ring again. The gull screams back. Once was plenty, Bram mouths.';
      }
      break;
    }
    case 'tide': {
      if (!state.done.bell) {
        state.message = 'Too foggy to read the gauge by eye — and the ferry has not answered yet. Bell first.';
        break;
      }
      if (!state.done.tide) {
        completeStep(state, 'tide');
        sound.successChime();
        state.message = 'Tide gauge: 3.2m and falling — gangway can drop. A chalk note adds: WINCH SEIZED. OIL HER FIRST.';
      } else {
        state.message = 'Tide gauge: 3.2m, still falling. The chalk note still says to oil the winch first.';
      }
      break;
    }
    case 'winch': {
      if (state.selectedItem === 'oil-can') {
        state.selectedItem = null;
        if (!state.done.tide) {
          state.message = 'Bram shakes his head: "Read the tide first. Oil on a rising tide buys you a wet gangway."';
          break;
        }
        if (!state.done.oil) {
          completeStep(state, 'oil');
          sound.oilSquirt();
          state.message = 'Oil seeps into the winch axle. The crank turns a grudging quarter — she is free.';
        } else {
          state.message = 'The winch is already oiled and turning sweetly.';
        }
        break;
      }
      if (!state.done.oil) {
        m.winchAttemptsDry += 1;
        sound.crankCreak();
        state.message = 'The crank refuses: seized solid. Bram: "Oil can, winch, then crank. In that order."';
        break;
      }
      if (!state.done.winch) {
        completeStep(state, 'winch');
        state.gangwayTarget = 1;
        sound.crankCreak();
        state.message = 'The winch sings and the gangway lowers onto the ferry deck. The chain gate is all that bars boarding.';
      } else {
        state.message = 'The gangway is down and steady. The chain gate waits for the brass key.';
      }
      break;
    }
    case 'gate': {
      if (state.selectedItem === 'brass-key') {
        state.selectedItem = null;
        if (!state.done.winch) {
          state.message = 'The key turns, but the gangway is still raised — an open gate to nowhere. Lower it first.';
          break;
        }
        if (!state.done.gate) {
          completeStep(state, 'gate');
          sound.keyTurn();
          sound.ferryHorn();
          state.finished = true;
          state.message = 'The chain falls. Bram casts off, the horn rolls over the fog — the last crossing is made.';
        }
        break;
      }
      m.gateAttemptsLocked += 1;
      state.message = state.done.winch
        ? 'The chain gate is padlocked. Your brass key would fit — select it, then click the gate.'
        : 'Padlocked, and the gangway is still up besides. One thing at a time: bell, tide, oil, winch.';
      break;
    }
    case 'ferryman': {
      m.talks += 1;
      state.message = ferrymanLine(state);
      break;
    }
    case 'gull': {
      sound.gullCry();
      state.message = gullLine(state);
      break;
    }
    default:
      break;
  }
}
