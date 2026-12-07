// The Lampkeeper's Promise — the story: Maren's memory, the lamp's needs,
// and what every hotspot and every item does. Puzzles are solved from the
// story: oil for a dry lamp, a wick from a locked chest, matches earned by
// returning what Maren lost — never by combining everything with everything.
import { lampNeeds, giveItem, hasItem, takeItem } from './state.js';

export function say(state, speaker, line) {
  state.dialogue = { speaker, line };
}

/** Maren talks, and what she says depends on what the player has done. */
export function talkToMaren(state) {
  const f = state.flags;
  if (f.lampLit) {
    say(state, 'Maren', 'Look at her burn! The Gull will see us from ten miles out. You did it, Pip — you kept my promise.');
    return;
  }
  if (!f.metMaren) {
    f.metMaren = true;
    say(state, 'Maren', "Pip! Thank the tide you're here. The lamp's gone dark and my knees won't climb the tower. She needs oil, a wick and a flame.");
    return;
  }
  if (hasItem(state, 'spectacles') && !f.spectaclesGiven) {
    f.spectaclesGiven = true;
    f.matchesGiven = true;
    takeItem(state, 'spectacles');
    giveItem(state, 'matches');
    say(state, 'Maren', "My spectacles! I dropped them by the fence and never saw them again. You're a good soul, Pip — take my matches. Strike one only when the lamp is oiled and wicked.");
    return;
  }
  if (f.spectaclesGiven && !f.matchesGiven) {
    say(state, 'Maren', 'The matches are yours already, dear. Oil first, then the wick, then the flame.');
    return;
  }
  if (!f.spectaclesGiven) {
    say(state, 'Maren', "If only I could find my spectacles — I dropped them somewhere by the fence post. Without them I can't even see my own matchbox.");
    return;
  }
  if (!f.oilInLamp) {
    say(state, 'Maren', 'The oil can sits by the barrel, where I left it. Pour it in slow, mind — the lamp drinks deep.');
    return;
  }
  if (!f.wickInLamp) {
    say(state, 'Maren', "A lamp with no wick is a teapot with no spout. There's a spare in my sea chest — the brass key hangs by the door.");
    return;
  }
  say(state, 'Maren', 'Oil in, wick in — now strike a match at the lamp, Pip. The Gull is counting on us.');
}

/** What happens when Pip arrives at a hotspot with nothing selected. */
export function hotspotAction(state, id) {
  const f = state.flags;
  state.steps += 1;
  switch (id) {
    case 'lamp': {
      const need = lampNeeds(state);
      if (need === 'oil') { say(state, 'Pip', 'The lamp is dry as bone. It needs oil before anything else.'); return; }
      if (need === 'wick') { say(state, 'Pip', 'Oil glistens in the bowl, but there is no wick to burn. Maren keeps a spare in her sea chest.'); return; }
      if (need === 'match') {
        if (hasItem(state, 'matches')) { lightTheLamp(state); return; }
        say(state, 'Pip', 'Oil in, wick in. All it needs now is a flame — and Maren holds the matches.'); return;
      }
      say(state, 'Pip', 'The lamp burns bright and steady. The Gull will find her way home.'); return;
    }
    case 'maren':
      talkToMaren(state);
      return;
    case 'oilcan':
      if (f.oilTaken) { say(state, 'Pip', 'The barrel is empty now. The oil is all in my can — and soon, in the lamp.'); return; }
      f.oilTaken = true;
      giveItem(state, 'oil');
      say(state, 'Pip', 'The oil can, full to the brim. One careful pour and the lamp will drink again.');
      return;
    case 'keyhook':
      if (f.keyTaken) { say(state, 'Pip', 'The hook hangs empty. The brass key is in my pocket.'); return; }
      f.keyTaken = true;
      giveItem(state, 'key');
      say(state, 'Pip', 'The brass key, warm from the cottage wall. This must open Maren’s sea chest.');
      return;
    case 'chest':
      if (f.chestOpen) {
        say(state, 'Pip', 'The chest stands open: coils of rope, a folded flag, and the smell of salt and cedar.');
        return;
      }
      if (hasItem(state, 'key')) { openTheChest(state); return; }
      say(state, 'Pip', 'Locked fast. The brass key must be somewhere — Maren said it hangs by the cottage door.');
      return;
    case 'spectacles':
      if (f.spectaclesFound) { say(state, 'Pip', 'Only a bent nail where the spectacles lay. Maren will be glad to have them back.'); return; }
      f.spectaclesFound = true;
      giveItem(state, 'spectacles');
      say(state, 'Pip', 'There — glinting in the grass by the fence post. Maren’s spectacles, one lens cracked, both lenses hers.');
      return;
    case 'ship':
      f.askedAboutShip = true;
      say(state, 'Pip', 'The Gull, three sails up, running for the harbour mouth. Without the light she will never see the rocks in time.');
      return;
    case 'cottage':
      say(state, 'Pip', 'Maren’s cottage: lamplight in the window and the kettle singing. No time for tea — the lamp comes first.');
      return;
    default:
      say(state, 'Pip', 'Nothing to do here.');
  }
}

function openTheChest(state) {
  const f = state.flags;
  f.chestOpen = true;
  takeItem(state, 'key');
  giveItem(state, 'wick');
  giveItem(state, 'letter');
  say(state, 'Pip', 'The key turns! Inside: a spare wick, braided tight — and a letter from the Gull’s captain, never delivered. Maren will want to hear this.');
}

/** The lamp catches: the beam wakes, the ship turns, the game is won. */
export function lightTheLamp(state) {
  state.flags.lampLit = true;
  state.won = true;
  takeItem(state, 'matches');
  say(state, 'Maren', 'There she burns! Oh, Pip — look at the Gull turning for the light. You kept the promise I made forty years ago.');
}

/** Using a selected inventory item on a hotspot: the sensible pairing only. */
export function useItemOnHotspot(state, itemId, hotspotId) {
  const f = state.flags;
  state.steps += 1;
  if (hotspotId === 'lamp' && itemId === 'oil') {
    if (f.oilInLamp) { say(state, 'Pip', 'The lamp is oiled already. No sense drowning it.'); return; }
    f.oilInLamp = true;
    takeItem(state, 'oil');
    say(state, 'Pip', 'Slow and steady — the oil runs into the bowl and the lamp smells of kerosene and hope.');
    return;
  }
  if (hotspotId === 'lamp' && itemId === 'wick') {
    if (!f.oilInLamp) { say(state, 'Pip', 'A wick with no oil would burn out in a breath. Oil first.'); return; }
    if (f.wickInLamp) { say(state, 'Pip', 'The wick is seated already.'); return; }
    f.wickInLamp = true;
    takeItem(state, 'wick');
    say(state, 'Pip', 'The wick slides into the burner and stands straight. Now it only wants a flame.');
    return;
  }
  if (hotspotId === 'lamp' && itemId === 'matches') {
    if (!f.oilInLamp) { say(state, 'Pip', 'Strike a match now and it burns for nothing — the lamp is dry.'); return; }
    if (!f.wickInLamp) { say(state, 'Pip', 'No wick, no flame to catch. The spare wick is in Maren’s sea chest.'); return; }
    lightTheLamp(state);
    return;
  }
  if (hotspotId === 'chest' && itemId === 'key') { openTheChest(state); return; }
  if (hotspotId === 'maren' && itemId === 'spectacles') { talkToMaren(state); return; }
  if (hotspotId === 'maren' && itemId === 'letter') {
    if (!f.letterRead) {
      f.letterRead = true;
      say(state, 'Maren', '“Dear Maren — the Gull sails home on your light, as she has for forty years.” Oh. Oh, Pip, read it again someday.');
    } else {
      say(state, 'Maren', 'Forty years of letters, and every one of them ends the same: thank you for the light.');
    }
    return;
  }
  if (itemId === 'letter') {
    say(state, 'Pip', '“The Gull sails home on your light, as she has for forty years.” — Captain Ansel, to Maren.');
    return;
  }
  say(state, 'Pip', `That won't work here. The ${itemId === 'oil' ? 'oil' : itemId} belongs somewhere else.`);
}

/** Reading the letter from the inventory, or examining any held item. */
export function examineItem(state, itemId) {
  state.steps += 1;
  if (itemId === 'letter') {
    if (!state.flags.letterRead) state.flags.letterRead = true;
    say(state, 'Pip', '“The Gull sails home on your light, as she has for forty years.” — Captain Ansel, to Maren.');
    return;
  }
  if (itemId === 'matches') { say(state, 'Pip', 'A box of matches, dry as tinder. One flame, when the lamp is ready.'); return; }
  if (itemId === 'oil') { say(state, 'Pip', 'Lamp oil, sloshing and full. The lamp is thirsty for it.'); return; }
  if (itemId === 'key') { say(state, 'Pip', 'A brass key, cut for one lock — Maren’s sea chest, most likely.'); return; }
  if (itemId === 'spectacles') { say(state, 'Pip', "Maren's spectacles. She can't see her matchbox without them."); return; }
  if (itemId === 'wick') { say(state, 'Pip', 'A spare wick, braided tight. It goes in the lamp after the oil.'); }
}
