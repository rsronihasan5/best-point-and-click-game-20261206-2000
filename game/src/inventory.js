// inventory.js — one job: the inventory strip at the bottom of the screen.
// Drawn as a brass rail with one slot per item; click a slot to hold that item, click again to put it down.
import { ITEMS } from './state.js';

export const STRIP = { x: 0, y: 648, w: 1280, h: 72 };
const SLOT = 56;
const START_X = 170;

export function slotRect(i) {
  return { x: START_X + i * (SLOT + 8), y: STRIP.y + 8, w: SLOT, h: SLOT };
}

export function slotAt(state, x, y) {
  if (y < STRIP.y || y > STRIP.y + STRIP.h) return -1;
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

const GLYPHS = {
  'oil-can': (ctx, x, y) => { ctx.fillStyle = '#c9a227'; ctx.fillRect(x + 14, y + 22, 26, 22); ctx.fillRect(x + 20, y + 12, 12, 10); ctx.fillStyle = '#e8c96a'; ctx.beginPath(); ctx.arc(x + 42, y + 26, 4, 0, Math.PI * 2); ctx.fill(); },
  'brass-key': (ctx, x, y) => { ctx.strokeStyle = '#e8c96a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x + 18, y + 28, 9, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(27 + x, 28 + y); ctx.lineTo(46 + x, 28 + y); ctx.moveTo(40 + x, 28 + y); ctx.lineTo(40 + x, 36 + y); ctx.moveTo(46 + x, 28 + y); ctx.lineTo(46 + x, 36 + y); ctx.stroke(); },
  hammer: (ctx, x, y) => { ctx.strokeStyle = '#c9a27a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + 20, y + 44); ctx.lineTo(x + 34, y + 16); ctx.stroke(); ctx.fillStyle = '#d8d8d8'; ctx.fillRect(x + 24, y + 10, 22, 12); },
  magnet: (ctx, x, y) => { ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(x + 28, y + 26, 13, Math.PI, 0); ctx.stroke(); ctx.strokeStyle = '#d8d8d8'; ctx.beginPath(); ctx.moveTo(x + 15, y + 26); ctx.lineTo(x + 15, y + 38); ctx.moveTo(x + 41, y + 26); ctx.lineTo(x + 41, y + 38); ctx.stroke(); },
  cog: (ctx, x, y) => { ctx.fillStyle = '#b08d3e'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; ctx.lineTo(x + 28 + Math.cos(a) * 16, y + 28 + Math.sin(a) * 16); const a2 = ((i + 0.5) / 8) * Math.PI * 2; ctx.lineTo(x + 28 + Math.cos(a2) * 20, y + 28 + Math.sin(a2) * 20); } ctx.closePath(); ctx.fill(); ctx.fillStyle = '#2a1f14'; ctx.beginPath(); ctx.arc(x + 28, y + 28, 7, 0, Math.PI * 2); ctx.fill(); },
  clapper: (ctx, x, y) => { ctx.fillStyle = '#e8c96a'; ctx.beginPath(); ctx.arc(x + 28, y + 38, 10, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(x + 25, y + 12, 6, 20); },
  gear: (ctx, x, y) => { ctx.fillStyle = '#e8c96a'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; ctx.lineTo(x + 28 + Math.cos(a) * 14, y + 28 + Math.sin(a) * 14); const a2 = ((i + 0.5) / 8) * Math.PI * 2; ctx.lineTo(x + 28 + Math.cos(a2) * 18, y + 28 + Math.sin(a2) * 18); } ctx.closePath(); ctx.fill(); ctx.fillStyle = '#2a1f14'; ctx.beginPath(); ctx.arc(x + 28, y + 28, 6, 0, Math.PI * 2); ctx.fill(); },
};

export function drawInventory(ctx, state) {
  // brass rail
  ctx.fillStyle = '#1c1410';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = '#b08d3e';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 3);
  ctx.fillStyle = '#f3d98b';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Pip’s', 20, STRIP.y + 30);
  ctx.fillText('pockets', 20, STRIP.y + 50);
  for (let i = 0; i < state.inventory.length; i++) {
    const id = state.inventory[i];
    const r = slotRect(i);
    const selected = state.selectedItem === id;
    ctx.fillStyle = selected ? '#6b4f1d' : '#2a2018';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = selected ? '#f3d98b' : '#b08d3e';
    ctx.lineWidth = selected ? 3 : 1;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    const draw = GLYPHS[id];
    if (draw) draw(ctx, r.x, r.y);
  }
  // item held, named so the player always knows what their click will use
  const held = state.selectedItem ? ITEMS[state.selectedItem] : null;
  if (held) {
    ctx.fillStyle = '#f3d98b';
    ctx.font = '15px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('Holding: ' + held.name + ' — click a hotspot to use it', 700, STRIP.y + 32);
  } else if (state.inventory.length === 0) {
    ctx.fillStyle = '#8a7a5a';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('Empty pockets. Click things in the world to pick them up.', 700, STRIP.y + 32);
  }
  ctx.textAlign = 'left';
}
