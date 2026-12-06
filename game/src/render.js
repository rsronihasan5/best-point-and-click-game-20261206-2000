// render.js — one job: draw one frame: scene, people, hotspots, dialogue, inventory, screens.
import { PAINTERS } from './paint.js';
import { SCENES } from './scenes.js';
import { drawPip, drawMarlow, drawCat, drawPortrait } from './character.js';
import { drawInventory } from './inventory.js';
import { INTRO, WIN } from './content.js';
import { gearCount, puzzlesSolved } from './state.js';
import { winMarlowLine } from './puzzles.js';

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function drawHotspotGlow(ctx, state) {
  // every hotspot shimmers with a small brass dot, so three usable spots read at a glance;
  // the one under the cursor gets the dashed outline
  if (state.screen === 'play') {
    for (const h of SCENES[state.scene].hotspots) {
      if (state.hover && h.id === state.hover.id) continue;
      ctx.save();
      ctx.globalAlpha = 0.35 + Math.sin(state.elapsedSec * 3 + h.x) * 0.15;
      ctx.fillStyle = '#f3d98b';
      ctx.beginPath();
      ctx.arc(h.x + h.w / 2, h.y + h.h / 2, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  const h = state.hover;
  if (!h || state.screen !== 'play') return;
  ctx.save();
  ctx.strokeStyle = state.selectedItem ? '#f3d98b' : 'rgba(243,217,139,0.85)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.lineDashOffset = -state.elapsedSec * 20;
  ctx.strokeRect(h.x, h.y, h.w, h.h);
  ctx.setLineDash([]);
  // a small brass dot at the hotspot's heart, so it reads as usable at a glance
  ctx.fillStyle = '#f3d98b';
  ctx.beginPath();
  ctx.arc(h.x + h.w / 2, h.y + h.h / 2, 4 + Math.sin(state.elapsedSec * 4) * 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTopBar(ctx, state) {
  ctx.fillStyle = 'rgba(16,12,24,0.78)';
  ctx.fillRect(0, 0, 1280, 34);
  ctx.fillStyle = '#f3d98b';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(SCENES[state.scene].title, 16, 23);
  ctx.textAlign = 'right';
  const mins = state.clockMinutes;
  const clockText = mins === 0 ? '12:00 — MIDNIGHT' : '11:' + String(mins).padStart(2, '0') + ' PM';
  ctx.fillText('Score ' + state.score + '  •  ' + clockText + '  •  Gears ' + gearCount(state) + '/3  •  H for hint', 1264, 23);
  ctx.textAlign = 'left';
}

function drawDialogue(ctx, state) {
  const d = state.dialogue;
  if (!d) return;
  const x = 90, y = 500, w = 1100, h = 128;
  ctx.fillStyle = 'rgba(16,12,24,0.92)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#b08d3e';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  // the speaker's portrait, so a character is always visible while talking
  drawPortrait(ctx, d.speaker, x + 14, y + 14, 100);
  const tx = x + 130;
  ctx.fillStyle = '#f3d98b';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(d.speaker, tx, y + 30);
  ctx.fillStyle = '#f4ecd8';
  ctx.font = '18px Georgia, serif';
  const shown = d.text.slice(0, d.shown);
  const lines = wrapText(ctx, shown, w - 170);
  lines.forEach((ln, i) => ctx.fillText(ln, tx, y + 60 + i * 26));
  if (d.done) {
    ctx.fillStyle = '#b08d3e';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText('click to continue ▸', x + w - 150, y + h - 12);
  }
}

function drawToast(ctx, state) {
  if (!state.message || state.elapsedSec > state.messageUntil) return;
  ctx.fillStyle = 'rgba(16,12,24,0.85)';
  const w = ctx.measureText(state.message).width + 32;
  ctx.fillRect((1280 - w) / 2, 44, w, 30);
  ctx.strokeStyle = '#b08d3e';
  ctx.strokeRect((1280 - w) / 2, 44, w, 30);
  ctx.fillStyle = '#f3d98b';
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(state.message, 640, 64);
  ctx.textAlign = 'left';
}

function drawTitle(ctx, state) {
  PAINTERS.workshop(ctx, state);
  ctx.fillStyle = 'rgba(10,8,18,0.62)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f3d98b';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('The Clockmaker’s', 640, 190);
  ctx.fillText('Last Key', 640, 256);
  ctx.fillStyle = '#f4ecd8';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText(INTRO.sub, 640, 300);
  ctx.font = '17px Georgia, serif';
  const lines = wrapText(ctx, INTRO.body, 760);
  // wrapText needs left alignment measuring; measure with current font is fine
  lines.forEach((ln, i) => ctx.fillText(ln, 640, 350 + i * 26));
  ctx.fillStyle = '#f3d98b';
  ctx.font = 'bold 19px Georgia, serif';
  const pulse = 0.6 + Math.sin(state.elapsedSec * 3) * 0.4;
  ctx.globalAlpha = pulse;
  ctx.fillText(INTRO.begin, 640, 350 + lines.length * 26 + 36);
  ctx.globalAlpha = 1;
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillStyle = '#b08d3e';
  ctx.fillText('Click to walk  •  Click a person or object to use it  •  H hint  •  M sound', 640, 350 + lines.length * 26 + 66);
  ctx.textAlign = 'left';
  drawPip(ctx, 640, 600, 1, state.elapsedSec, false);
}

function drawWin(ctx, state) {
  // midnight sky, stars, and a row of lanterns along the very bottom
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#0e1226'); sky.addColorStop(1, '#3d2c4a');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#f3d98b';
  for (let i = 0; i < 40; i++) {
    const x = (i * 173) % 1280;
    const y = 60 + ((i * 97) % 220);
    ctx.globalAlpha = 0.5 + ((i * 37) % 50) / 100;
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // the panel holds everything; its height is sized to the content below
  ctx.fillStyle = 'rgba(10,8,18,0.72)';
  ctx.fillRect(110, 24, 1060, 596);
  ctx.strokeStyle = '#b08d3e'; ctx.lineWidth = 2;
  ctx.strokeRect(110, 24, 1060, 596);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f3d98b';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText(WIN.headline, 640, 76);
  ctx.fillStyle = '#f4ecd8';
  ctx.font = '17px Georgia, serif';
  const lines = wrapText(ctx, winMarlowLine(), 980);
  lines.forEach((ln, i) => ctx.fillText(ln, 640, 112 + i * 25));
  const y0 = 112 + lines.length * 25 + 12;
  ctx.fillStyle = '#f3d98b';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText('— Marlow, the clockmaker', 640, y0);
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillText(WIN.sub, 640, y0 + 26);
  // score breakdown in two columns, so it fits inside the panel
  const by = y0 + 62;
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#f4ecd8';
  ctx.fillText('Score breakdown', 640, by);
  const puzzles = state.scoreLines.filter((l) => l.label.indexOf('Puzzle solved') === 0);
  const rest = state.scoreLines.filter((l) => l.label.indexOf('Puzzle solved') !== 0);
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'left';
  puzzles.forEach((line, i) => {
    const sign = line.points >= 0 ? '+' : '';
    ctx.fillText(line.label + '  …  ' + sign + line.points, 190, by + 28 + i * 21);
  });
  rest.forEach((line, i) => {
    const sign = line.points >= 0 ? '+' : '';
    ctx.fillText(line.label + '  …  ' + sign + line.points, 720, by + 28 + i * 21);
  });
  ctx.textAlign = 'center';
  const ty = by + 28 + Math.max(puzzles.length, rest.length) * 21 + 14;
  ctx.fillStyle = '#f3d98b';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('Total score: ' + state.score + '   •   Puzzles ' + puzzlesSolved(state) + '/9   •   Gears ' + gearCount(state) + '/3', 640, ty);
  ctx.font = 'italic 15px Georgia, serif';
  ctx.globalAlpha = 0.6 + Math.sin(state.elapsedSec * 3) * 0.4;
  ctx.fillText('Press Enter or click to play again', 640, ty + 30);
  ctx.globalAlpha = 1;
  // lanterns light the street below the panel
  for (let i = 0; i < 9; i++) {
    const x = 80 + i * 140;
    const glow = ctx.createRadialGradient(x, 668, 4, x, 668, 70);
    glow.addColorStop(0, 'rgba(243,217,139,0.6)');
    glow.addColorStop(1, 'rgba(243,217,139,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 70, 598, 140, 122);
    ctx.fillStyle = '#f3d98b';
    ctx.beginPath(); ctx.arc(x, 668, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2a1f14'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, 683); ctx.lineTo(x, 714); ctx.stroke();
  }
  ctx.textAlign = 'left';
}

export function render(ctx, state, cursorLabel) {
  ctx.clearRect(0, 0, 1280, 720);
  if (state.screen === 'title') { drawTitle(ctx, state); return; }
  if (state.screen === 'win') { drawWin(ctx, state); return; }
  PAINTERS[state.scene](ctx, state);
  drawTopBar(ctx, state);
  // the people
  if (state.scene === 'workshop') drawMarlow(ctx, 895, 600, state.elapsedSec);
  if (state.scene === 'courtyard') drawCat(ctx, 910, 580, state.elapsedSec);
  drawPip(ctx, state.player.x, state.player.y, state.player.facing, state.player.bob, state.player.walking);
  drawHotspotGlow(ctx, state);
  drawToast(ctx, state);
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  // the talking cursor: a brass ring + the verb label, drawn on the canvas itself
  const m = state.mouse;
  if (m.x > 0 && state.screen === 'play') {
    ctx.strokeStyle = '#f3d98b';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(m.x, m.y, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#f3d98b';
    ctx.beginPath(); ctx.arc(m.x, m.y, 2, 0, Math.PI * 2); ctx.fill();
    if (cursorLabel) {
      ctx.font = '13px Georgia, serif';
      const w = ctx.measureText(cursorLabel).width + 16;
      ctx.fillStyle = 'rgba(20,14,30,0.92)';
      ctx.fillRect(m.x + 14, m.y + 12, w, 22);
      ctx.strokeStyle = '#b08d3e';
      ctx.strokeRect(m.x + 14, m.y + 12, w, 22);
      ctx.fillStyle = '#f3d98b';
      ctx.fillText(cursorLabel, m.x + 22, m.y + 28);
    }
  }
}
