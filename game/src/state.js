// The Lampkeeper's Promise — the game's state: where Pip stands, what the
// player carries, what Maren remembers, and what the lamp still needs.
import { ITEMS } from './config.js';

/** A fresh game: dusk, the lamp dark, the Gull still out at sea. */
export function createGameState() {
  return {
    pipX: 620,
    pipTarget: null,
    pipFacing: -1,
    pipWalking: false,
    pendingAction: null,
    selectedItem: null,
    inventory: [],
    // What Maren remembers: every kindness is kept here and changes her lines.
    flags: {
      metMaren: false,
      spectaclesFound: false,
      spectaclesGiven: false,
      matchesGiven: false,
      oilTaken: false,
      keyTaken: false,
      chestOpen: false,
      wickTaken: false,
      letterRead: false,
      oilInLamp: false,
      wickInLamp: false,
      lampLit: false,
      askedAboutShip: false,
    },
    steps: 0,
    dialogue: {
      speaker: 'Pip',
      line: 'The lamp is dark, and the Gull is coming in. I have to light it before she reaches the rocks.',
    },
    won: false,
    startedAt: Date.now(),
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function takeItem(state, id) {
  state.inventory = state.inventory.filter((held) => held !== id);
}

export function itemName(id) {
  return ITEMS[id] ? ITEMS[id].name : id;
}

/** The lamp still needs oil, then a wick, then a match — in that order. */
export function lampNeeds(state) {
  if (!state.flags.oilInLamp) return 'oil';
  if (!state.flags.wickInLamp) return 'wick';
  if (!state.flags.lampLit) return 'match';
  return 'nothing';
}
