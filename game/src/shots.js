// The Lampkeeper's Promise — the screenshot scenes behind ?shot=start|play|end.
// Each one sets the real game state to a point a short game really reaches —
// the same flags, inventory and dialogue a player would have there — so the
// frame is what the game really looks like and the same seed always gives
// the same frame.
import { giveItem } from './state.js';
import { say } from './story.js';

/**
 * Set `state` to the named scene (start, play or end; any other name is start).
 * Start: Pip has the oil can and the brass key, and Maren has just asked for
 * help. Play: the spectacles are returned, the matches earned, the lamp oiled
 * and wicked. End: the lamp is lit and the Gull is turning for home.
 */
export function stageShot(name, state) {
  if (name === 'play') {
    state.pipX = 1010;
    state.pipFacing = 1;
    giveItem(state, 'matches');
    giveItem(state, 'letter');
    state.flags.metMaren = true;
    state.flags.spectaclesGiven = true;
    state.flags.matchesGiven = true;
    state.flags.oilTaken = true;
    state.flags.keyTaken = true;
    state.flags.chestOpen = true;
    state.flags.oilInLamp = true;
    state.flags.wickInLamp = true;
    state.flags.letterRead = true;
    state.steps = 9;
    say(state, 'Maren', 'Oil in, wick in — now strike a match at the lamp, Pip. The Gull is counting on us.');
    return;
  }
  if (name === 'end') {
    state.pipX = 940;
    state.pipFacing = 1;
    giveItem(state, 'matches');
    giveItem(state, 'letter');
    state.flags.metMaren = true;
    state.flags.spectaclesGiven = true;
    state.flags.matchesGiven = true;
    state.flags.oilTaken = true;
    state.flags.keyTaken = true;
    state.flags.chestOpen = true;
    state.flags.oilInLamp = true;
    state.flags.wickInLamp = true;
    state.flags.lampLit = true;
    state.flags.letterRead = true;
    state.won = true;
    state.steps = 12;
    say(state, 'Maren', 'There she burns! Oh, Pip — look at the Gull turning for the light. You kept the promise I made forty years ago.');
    return;
  }
  state.pipX = 620;
  state.pipFacing = -1;
  giveItem(state, 'oil');
  giveItem(state, 'key');
  state.flags.oilTaken = true;
  state.flags.keyTaken = true;
  state.steps = 2;
  say(state, 'Maren', "Pip! Thank the tide you're here. The lamp's gone dark and my knees won't climb the tower. She needs oil, a wick and a flame.");
}
