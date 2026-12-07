// Night Ferry — dialogue: Bram the ferryman remembers what you did,
// and the gull answers the bell. Lines are chosen from state, never
// from a script the player cannot influence.

export function ferrymanLine(state) {
  const m = state.memory;
  if (state.finished) return 'Bram: "Last crossing made. Mind the fog on your way home."';
  if (!state.done.bell) {
    return m.talks > 1
      ? 'Bram: "She will not come in blind. Ring the fog bell, loud and twice proud."'
      : 'Bram: "Fog\'s thick as wool. The ferry needs a bell she can hear before she\'ll dock."';
  }
  if (!state.done.tide) {
    return m.bellRings > 1
      ? 'Bram: "Once was plenty — the gull\'s awake and judging you. Read the tide gauge next."'
      : 'Bram: "She heard that. Now the tide gauge — gangway only drops on a falling tide."';
  }
  if (!state.done.oil) {
    return m.winchAttemptsDry > 0
      ? 'Bram: "Told you she\'s seized. Oil can, winch, then crank. In that order."'
      : 'Bram: "Tide\'s 3.2 and falling. But the winch is seized — oil her before you crank."';
  }
  if (!state.done.winch) return 'Bram: "Winch is free. Crank her down and mind your fingers."';
  if (!state.done.gate) {
    return m.gateAttemptsLocked > 0
      ? 'Bram: "Brass key\'s in your pocket, same as always. Gate, then we sail."'
      : 'Bram: "Gangway\'s down. Brass key on the chain gate and we make the crossing."';
  }
  return 'Bram: "All aboard. She sails on the falling tide."';
}

export function gullLine(state) {
  if (!state.memory.gullAwake) return 'The gull sleeps on the bell post, one eye shut against the fog.';
  if (!state.done.tide) return 'The gull stares at the tide gauge, then at you. Even gulls can read a falling tide.';
  if (!state.done.winch) return 'The gull hops to the winch and pecks the dry axle. A review, of sorts.';
  if (!state.finished) return 'The gull rides the gangway rail, ready to supervise the crossing.';
  return 'The gull follows the ferry out, screaming at the fog.';
}

export function hintLine(state) {
  if (!state.done.bell) return 'Hint: click the big brass fog bell on its post (or Tab to it and press Enter).';
  if (!state.done.tide) return 'Hint: click the tide gauge board and read the falling tide.';
  if (!state.done.oil) return 'Hint: select the oil can in the inventory strip, then click the winch.';
  if (!state.done.winch) return 'Hint: click the winch crank to lower the gangway.';
  if (!state.done.gate) return 'Hint: select the brass key, then click the chain gate.';
  return 'Hint: the crossing is made. Press R to play the night again.';
}
