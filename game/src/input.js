// The Lampkeeper's Promise — input: mouse and keyboard. Hovering a hotspot
// names it at once (the cursor answers back); clicking one sends Pip walking
// there and the action runs the moment he arrives. Tab cycles the hotspots,
// number keys pick inventory items, Enter uses, Esc cancels, R restarts.
import { HOTSPOTS, INVENTORY_Y } from './config.js';
import { hasItem } from './state.js';
import { hotspotAction, useItemOnHotspot, examineItem } from './story.js';

/** Which hotspot (if any) sits under scene point (x, y). */
export function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i -= 1) {
    const spot = HOTSPOTS[i];
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) return spot;
  }
  return null;
}

/** Which inventory slot (if any) sits under canvas point (x, y). */
export function inventorySlotAt(state, x, y) {
  if (y < INVENTORY_Y + 10 || y > INVENTORY_Y + 70) return -1;
  for (let i = 0; i < 6; i += 1) {
    const slotX = 560 + i * 96;
    if (x >= slotX && x <= slotX + 84) return state.inventory[i] ? i : -1;
  }
  return -1;
}

/** Send Pip walking to a hotspot; the action fires when he arrives. */
export function walkToHotspot(state, spot, itemId) {
  state.pipTarget = spot.walkTo;
  state.pipWalking = true;
  state.pendingAction = { hotspot: spot.id, item: itemId || null };
}

/** Run whatever Pip was walking to do, now that he has arrived. */
export function arriveAtHotspot(state) {
  const pending = state.pendingAction;
  state.pendingAction = null;
  if (!pending) return;
  if (pending.item) useItemOnHotspot(state, pending.item, pending.hotspot);
  else hotspotAction(state, pending.hotspot);
  state.selectedItem = null;
}

/** A click on the scene: a hotspot, the inventory, or empty ground. */
export function handleSceneClick(state, x, y) {
  const slot = inventorySlotAt(state, x, y);
  if (slot >= 0) {
    const item = state.inventory[slot];
    if (state.selectedItem === item) examineItem(state, item);
    else state.selectedItem = item;
    return;
  }
  const spot = hotspotAt(x, y);
  if (spot) {
    if (state.selectedItem) walkToHotspot(state, spot, state.selectedItem);
    else walkToHotspot(state, spot, null);
    return;
  }
  state.selectedItem = null;
  state.pipTarget = Math.max(40, Math.min(1240, x));
  state.pipWalking = true;
  state.pendingAction = null;
}

/** Keyboard play: Tab cycles hotspots, Enter uses the hovered one, digits pick items. */
export function handleKey(state, key, hover) {
  if (key === 'Escape') {
    state.selectedItem = null;
    return;
  }
  if (key === 'Tab') {
    const current = hover.hotspot ? HOTSPOTS.findIndex((h) => h.id === hover.hotspot) : -1;
    const next = HOTSPOTS[(current + 1) % HOTSPOTS.length];
    hover.hotspot = next.id;
    hover.x = next.x + next.w / 2;
    hover.y = next.y + next.h / 2;
    return;
  }
  if (key === 'Enter' || key === ' ') {
    if (hover.hotspot) {
      const spot = HOTSPOTS.find((h) => h.id === hover.hotspot);
      if (spot) walkToHotspot(state, spot, state.selectedItem || null);
    }
    return;
  }
  const digit = Number.parseInt(key, 10);
  if (digit >= 1 && digit <= 6 && state.inventory[digit - 1]) {
    const item = state.inventory[digit - 1];
    state.selectedItem = state.selectedItem === item ? null : item;
  }
}
