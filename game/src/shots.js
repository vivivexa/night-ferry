// Night Ferry — staged screenshot states: each ?shot= value puts the
// harbour at a real point in the chain, so screenshots are renders of
// the game's own code at moments a player actually reaches.

import { completeStep } from './state.js';

export function applyShot(state, shot) {
  if (shot === 'cover') {
    // Bell rung, tide read, winch oiled and starting to turn: three
    // steps done, gangway beginning to lower — the chain in motion.
    completeStep(state, 'bell');
    state.memory.bellRings = 1;
    state.memory.gullAwake = true;
    completeStep(state, 'tide');
    completeStep(state, 'oil');
    state.gangway = 0.22;
    state.gangwayTarget = 0.22;
    state.message = 'Winch oiled and turning. Crank her down — the gangway is easing toward the ferry.';
  } else if (shot === 'winch') {
    applyShot(state, 'cover');
    completeStep(state, 'oil');
    state.gangway = 0.45;
    state.gangwayTarget = 0.45;
    state.message = 'The winch sings and the gangway eases down toward the ferry deck.';
  } else if (shot === 'gangway') {
    applyShot(state, 'winch');
    completeStep(state, 'winch');
    state.gangway = 1;
    state.gangwayTarget = 1;
    state.selectedItem = 'brass-key';
    state.message = 'Gangway down. Brass key in hand — the chain gate is the last bar to boarding.';
  } else if (shot === 'departure') {
    applyShot(state, 'gangway');
    state.selectedItem = null;
    completeStep(state, 'gate');
    state.finished = true;
    state.ferryX = 210;
    state.message = 'The chain falls. Bram casts off — the last crossing is made.';
  }
}
