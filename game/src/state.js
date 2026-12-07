// Night Ferry — game state: the chain, the harbour, and what the
// ferryman and the gull remember about what the player has done.

import { CHAIN_STEPS } from './config.js';

export function freshState() {
  return {
    step: 0, // index into CHAIN_STEPS: the next step to complete
    done: { bell: false, tide: false, oil: false, winch: false, gate: false },
    inventory: ['brass-key', 'oil-can'],
    selectedItem: null,
    message: 'Fog is swallowing the harbour. The ferry waits for a signal she can hear.',
    // NPC memory: Bram the ferryman and the gull both react to history.
    memory: {
      bellRings: 0,
      gullAwake: false,
      winchAttemptsDry: 0,
      gateAttemptsLocked: 0,
      talks: 0,
    },
    // Animated harbour values, advanced by the render loop.
    gangway: 0, // 0 raised, 1 fully down
    gangwayTarget: 0,
    ferryX: 0, // departure offset once the gate opens
    ferryDeparted: false,
    bellSwing: 0,
    finished: false,
    hoverId: null,
    focusIndex: 0,
    time: 0,
  };
}

export function completeStep(state, id) {
  state.done[id] = true;
  const idx = CHAIN_STEPS.findIndex((s) => s.id === id);
  if (idx === state.step) state.step = Math.min(idx + 1, CHAIN_STEPS.length);
}

export function progressText(state) {
  const doneCount = CHAIN_STEPS.filter((s) => state.done[s.id]).length;
  return `CROSSING ${doneCount}/5`;
}
