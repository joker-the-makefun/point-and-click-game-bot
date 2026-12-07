// The Lampkeeper's Promise — the game loop: walk Pip toward his target, run
// the waiting action the moment he arrives, and paint every frame. The game
// opens from static files, takes no network request, and plays with mouse
// and keyboard. ?shot=start|play|end stages a deterministic screenshot scene.
import { VIEW_WIDTH, VIEW_HEIGHT, WALK_SPEED } from './config.js';
import { createGameState } from './state.js';
import { paintGame } from './paint.js';
import { handleSceneClick, handleKey, hotspotAt, inventorySlotAt, arriveAtHotspot } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = Number.parseInt(params.get('seed') || '1', 10) || 1;

const state = createGameState();
if (shot) stageShot(shot, state);

const hover = { x: 0, y: 0, hotspot: null };
let lastTime = performance.now();

/** Canvas pixels to game coordinates (the canvas is scaled by CSS). */
function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_HEIGHT,
  };
}

function updateHover(x, y) {
  hover.x = x;
  hover.y = y;
  const spot = hotspotAt(x, y);
  hover.hotspot = spot ? spot.id : null;
  const slot = inventorySlotAt(state, x, y);
  canvas.style.cursor = spot || slot >= 0 ? 'pointer' : 'default';
  canvas.title = spot
    ? (state.selectedItem ? `Use ${state.selectedItem} on ${spot.label}` : spot.label)
    : '';
}

canvas.addEventListener('pointermove', (event) => {
  const pos = toGameCoords(event);
  updateHover(pos.x, pos.y);
});

canvas.addEventListener('pointerdown', (event) => {
  const pos = toGameCoords(event);
  if (state.won) return;
  handleSceneClick(state, pos.x, pos.y);
  announceDialogue();
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'r' || event.key === 'R') {
    const fresh = createGameState();
    Object.assign(state, fresh);
    return;
  }
  if (event.key === 'Tab') event.preventDefault();
  if (state.won) return;
  handleKey(state, event.key, hover);
  announceDialogue();
});

function announceDialogue() {
  status.textContent = `${state.dialogue.speaker}: ${state.dialogue.line}`;
}

/** One frame: walk Pip, arrive, paint. Walking answers at once — Pip starts
 *  moving on the click, and the action runs the moment he arrives. */
function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  if (state.pipWalking && state.pipTarget !== null) {
    const dx = state.pipTarget - state.pipX;
    const step = WALK_SPEED * dt;
    if (Math.abs(dx) <= step) {
      state.pipX = state.pipTarget;
      state.pipWalking = false;
      state.pipTarget = null;
      arriveAtHotspot(state);
      announceDialogue();
    } else {
      state.pipFacing = dx > 0 ? 1 : -1;
      state.pipX += Math.sign(dx) * step;
    }
  }
  ctx.clearRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  paintGame(ctx, state, hover, now, seed);
  requestAnimationFrame(frame);
}

announceDialogue();
requestAnimationFrame(frame);
