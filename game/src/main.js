// main.js — one job: wire everything together: loop, walking, actions, debug hook.
// The Clockmaker's Last Key: get the Great Clock chiming by midnight.
import { createState } from './state.js';
import { render } from './render.js';
import { canvasPoint, updateHover, hoverLabel, handleClick, handleKey } from './input.js';
import { tickDialogue, say } from './dialogue.js';
import { onHotspot, onUseItem } from './puzzles.js';
import { nextHint } from './hints.js';
import { hintPenalty } from './score.js';
import { ensureAudio, playClick, playTick } from './audio.js';
import { applyShot } from './shots.js';
import { hotspotAt, SCENES as SCENE_DEFS } from './scenes.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const label = document.getElementById('cursorLabel');

const state = createState();
let pendingAction = null; // { hotspot } to run once Pip arrives
let lastTick = 0;

function startGame() {
  ensureAudio();
  state.screen = 'play';
  state.elapsedSec = 0;
  say(state, 'Marlow', 'Pip! There you are. The Great Clock stopped at 11:47, and midnight will not wait for an old man’s hands.');
  playClick(state.muted);
}

function restart() {
  const fresh = createState();
  Object.keys(fresh).forEach((k) => { state[k] = fresh[k]; });
  pendingAction = null;
  startGame();
}

function walkTo(x) {
  const p = state.player;
  p.targetX = Math.max(60, Math.min(1220, x));
  p.walking = true;
  p.facing = p.targetX >= p.x ? 1 : -1;
}

function walkToHotspot(hotspot) {
  walkTo(hotspot.standX);
  pendingAction = { hotspot };
}

function doHotspot(hotspot) {
  if (state.selectedItem) {
    onUseItem(state, state.selectedItem, hotspot);
    state.selectedItem = null;
  } else {
    onHotspot(state, hotspot);
  }
}

function cycleHotspot() {
  const list = SCENE_DEFS[state.scene].hotspots;
  const current = list.findIndex((h) => state.hover && h.id === state.hover.id);
  const next = list[(current + 1) % list.length];
  state.hover = next;
  state.mouse.x = next.x + next.w / 2;
  state.mouse.y = next.y + next.h / 2;
  playTick(state.muted);
}

function useHint() {
  state.hintsUsed += 1;
  hintPenalty(state);
  say(state, 'Marlow', nextHint(state));
}

const actions = {
  startGame,
  restart,
  walkTo,
  walkToHotspot,
  hint: useHint,
  cycleHotspot,
};

canvas.addEventListener('mousemove', (e) => {
  const p = canvasPoint(canvas, e.clientX, e.clientY);
  updateHover(state, p.x, p.y);
});
canvas.addEventListener('click', (e) => {
  ensureAudio();
  const p = canvasPoint(canvas, e.clientX, e.clientY);
  handleClick(state, p.x, p.y, actions);
});
canvas.addEventListener('mouseleave', () => { state.hover = null; });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') e.preventDefault();
  handleKey(state, e.key, actions);
});

function frame(t) {
  const dt = Math.min(0.1, (t - lastTick) / 1000 || 0);
  lastTick = t;
  if (state.screen === 'play') {
    state.elapsedSec += dt;
    tickDialogue(state);
    // walking: Pip moves toward the target, then the queued action fires at once
    const p = state.player;
    if (p.walking && p.targetX !== null) {
      const dx = p.targetX - p.x;
      const step = 420 * dt;
      p.bob += dt;
      if (Math.abs(dx) <= step) {
        p.x = p.targetX;
        p.walking = false;
        p.targetX = null;
        if (pendingAction) {
          const a = pendingAction;
          pendingAction = null;
          doHotspot(a.hotspot);
        }
      } else {
        p.x += Math.sign(dx) * step;
      }
    } else {
      p.bob += dt * 0.5;
    }
    if (state.chimeFlash > 0) state.chimeFlash -= dt;
  } else {
    state.elapsedSec += dt;
    tickDialogue(state);
  }
  const labelText = hoverLabel(state);
  render(ctx, state, labelText);
  // HTML label follows the cursor for screen readers and small screens
  // (only once the mouse has actually moved — never parked at 0,0 over the title)
  if (labelText && state.screen === 'play' && (state.mouse.x > 0 || state.mouse.y > 0)) {
    label.style.display = 'block';
    label.style.left = (state.mouse.x + 16) + 'px';
    label.style.top = (state.mouse.y + 14) + 'px';
    label.textContent = labelText;
  } else {
    label.style.display = 'none';
  }
  requestAnimationFrame(frame);
}

// A deterministic demo state for screenshots: ?shot=1..4
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  const n = parseInt(shot, 10);
  if (n >= 1 && n <= 4) applyShot(state, n);
}

// Debug hook for the maker's own play-tests: read-only state, no cheats in the UI.
window.__clockmaker = {
  state,
  version: '1.0.0',
  scenes: Object.keys(SCENE_DEFS),
  hotspotAt: (x, y) => hotspotAt(state.scene, x, y),
};

requestAnimationFrame(frame);
