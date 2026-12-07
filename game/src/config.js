// The Lampkeeper's Promise — world constants: the one painted scene, its
// hotspots, its items and its palette. Nothing here loads over the network.
export const VIEW_WIDTH = 1280;
export const VIEW_HEIGHT = 720;
export const SCENE_HEIGHT = 548;
export const DIALOGUE_Y = 548;
export const DIALOGUE_HEIGHT = 92;
export const INVENTORY_Y = 640;
export const INVENTORY_HEIGHT = 80;
export const GROUND_Y = 548;
export const WALK_SPEED = 260;

// The scene is one cliff at dusk: Maren's cottage on the left, the lighthouse
// on the right, the sea and the ship Gull beyond. Hotspots are rectangles in
// scene coordinates; walkTo is where Pip stands to use one.
export const HOTSPOTS = [
  { id: 'lamp', label: 'Lighthouse lamp', x: 1010, y: 60, w: 110, h: 120, walkTo: 1010 },
  { id: 'maren', label: 'Old Maren', x: 300, y: 330, w: 90, h: 150, walkTo: 410 },
  { id: 'oilcan', label: 'Oil can', x: 150, y: 448, w: 70, h: 66, walkTo: 185 },
  { id: 'keyhook', label: 'Brass key', x: 392, y: 330, w: 44, h: 52, walkTo: 410 },
  { id: 'chest', label: 'Sea chest', x: 470, y: 452, w: 96, h: 62, walkTo: 518 },
  { id: 'spectacles', label: 'Spectacles', x: 640, y: 430, w: 60, h: 40, walkTo: 670 },
  { id: 'ship', label: 'The ship Gull', x: 60, y: 150, w: 190, h: 110, walkTo: 250 },
  { id: 'cottage', label: 'Cottage', x: 222, y: 336, w: 64, h: 76, walkTo: 300 },
];

export const ITEMS = {
  oil: { id: 'oil', name: 'Oil can', blurb: 'Lamp oil, sloshing and full.' },
  key: { id: 'key', name: 'Brass key', blurb: 'Warm brass, cut for one lock.' },
  spectacles: { id: 'spectacles', name: 'Spectacles', blurb: "Maren's spectacles, one lens cracked." },
  matches: { id: 'matches', name: 'Matches', blurb: 'A box of matches, dry as tinder.' },
  letter: { id: 'letter', name: "Captain's letter", blurb: 'A letter from the Gull, never delivered.' },
  wick: { id: 'wick', name: 'Spare wick', blurb: 'A fresh wick, braided tight.' },
};

export const PALETTE = {
  skyTop: '#1c2340',
  skyMid: '#4a3a6e',
  horizon: '#e07a4a',
  sea: '#1d3a5c',
  seaDeep: '#12263f',
  cliff: '#2e3b2f',
  cliffDark: '#22301f',
  tower: '#f2e8d5',
  towerBand: '#b8452f',
  roof: '#7a3b2e',
  cottageWall: '#e8d9b0',
  windowGlow: '#ffd98a',
  wood: '#6b4a2f',
  grass: '#3d5a34',
};
