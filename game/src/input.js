// input.js — one job: mouse + keyboard input, hotspot picking, and the talking cursor.
// The cursor always says what will answer back: a verb word plus the hotspot's name.
import { hotspotAt } from './scenes.js';
import { FLOOR_Y } from './scenes.js';
import { slotAt } from './inventory.js';
import { advanceDialogue, dialogueOpen } from './dialogue.js';
import { playClick } from './audio.js';

const VERB_WORDS = { walk: 'Walk to', look: 'Look at', talk: 'Talk to', take: 'Take', use: 'Use', exit: 'Go through' };

export function canvasPoint(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * 1280,
    y: ((clientY - rect.top) / rect.height) * 720,
  };
}

export function updateHover(state, x, y) {
  state.mouse.x = x;
  state.mouse.y = y;
  if (state.screen !== 'play') { state.hover = null; return; }
  if (y >= 648) { state.hover = null; return; }
  state.hover = hotspotAt(state.scene, x, y);
}

export function hoverLabel(state) {
  if (state.screen !== 'play') return null;
  if (state.selectedItem) {
    if (state.hover) return 'Use ' + itemName(state.selectedItem) + ' on ' + state.hover.label;
    return 'Holding ' + itemName(state.selectedItem) + ' — click a hotspot to use it';
  }
  if (state.hover) {
    const verb = VERB_WORDS[state.hover.verb] || 'Look at';
    return verb + ' ' + state.hover.label;
  }
  return null;
}

function itemName(id) {
  const names = {
    'oil-can': 'Oil Can', 'brass-key': 'Brass Key', hammer: 'Small Hammer',
    magnet: 'Horseshoe Magnet', cog: 'Missing Cog', clapper: 'Bell Clapper', gear: 'Brass Gear',
  };
  return names[id] || id;
}

export function handleClick(state, x, y, actions) {
  if (state.screen === 'title') {
    actions.startGame();
    return;
  }
  if (state.screen === 'win') {
    actions.restart();
    return;
  }
  // dialogue open: a click advances it (unless it is on the inventory strip)
  if (dialogueOpen(state)) {
    if (y < 648) { advanceDialogue(state); playClick(state.muted); }
    return;
  }
  // inventory strip: pick up / put down an item
  const slot = slotAt(state, x, y);
  if (slot >= 0) {
    const id = state.inventory[slot];
    state.selectedItem = state.selectedItem === id ? null : id;
    playClick(state.muted);
    return;
  }
  if (y >= 648) return; // clicks on the rail itself do nothing
  const hotspot = hotspotAt(state.scene, x, y);
  if (hotspot) {
    actions.walkToHotspot(hotspot);
    return;
  }
  // bare floor: walk there
  if (y >= FLOOR_Y - 120) {
    actions.walkTo(x);
  }
}

export function handleKey(state, key, actions) {
  const k = key.toLowerCase();
  if (state.screen === 'title' && (k === 'enter' || k === ' ')) { actions.startGame(); return; }
  if (state.screen === 'play') {
    if (k === 'h') { actions.hint(); return; }
    if (k === 'm') { state.muted = !state.muted; return; }
    if (k === 'escape') { state.selectedItem = null; return; }
    if (k === 'enter' || k === ' ') { if (dialogueOpen(state)) advanceDialogue(state); return; }
    if (k === 'tab') { actions.cycleHotspot(); return; }
  }
  if (state.screen === 'win' && k === 'enter') { actions.restart(); }
}
