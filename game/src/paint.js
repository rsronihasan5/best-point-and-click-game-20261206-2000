// paint.js — one job: paint the three rooms with canvas primitives, no image files.
// Every scene has one clear focal point: the workbench, the Great Clock, the fountain.
import { mulberry32 } from './rng.js';

function woodPlanks(ctx, x, y, w, h, base, dark) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const rng = mulberry32(7);
  for (let yy = y; yy < y + h; yy += 34) {
    ctx.fillStyle = dark;
    ctx.fillRect(x, yy, w, 2);
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    for (let i = 0; i < 5; i++) {
      const gx = x + rng() * w;
      ctx.fillRect(gx, yy + 4, 26 + rng() * 60, 2);
    }
  }
}

function brassGradient(ctx, x, y, w, h) {
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, '#e8c96a');
  g.addColorStop(0.5, '#b08d3e');
  g.addColorStop(1, '#7a5c1e');
  return g;
}

function moonlight(ctx) {
  const g = ctx.createRadialGradient(1080, 120, 20, 1080, 120, 520);
  g.addColorStop(0, 'rgba(190,200,255,0.20)');
  g.addColorStop(1, 'rgba(190,200,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
}

function drawGear(ctx, cx, cy, r, teeth, color, angle) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.lineTo(Math.cos(a2) * (r + r * 0.18), Math.sin(a2) * (r + r * 0.18));
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2a1f14';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawClockFace(ctx, cx, cy, r, minutes, stuck) {
  // face
  ctx.fillStyle = '#f4ecd8';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#6b4f1d';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#3a2a12';
  ctx.beginPath(); ctx.arc(cx, cy, r - 14, 0, Math.PI * 2); ctx.stroke();
  // numerals as ticks
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + Math.cos(a) * (r - 26);
    const y1 = cy + Math.sin(a) * (r - 26);
    const x2 = cx + Math.cos(a) * (r - 12);
    const y2 = cy + Math.sin(a) * (r - 12);
    ctx.lineWidth = i % 3 === 0 ? 6 : 3;
    ctx.strokeStyle = '#3a2a12';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  // hands: 11:47, minute hand sticks at 11:55 when wound but un-fixed
  const hourA = ((11 + 47 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const minA = ((stuck ? 55 : minutes) / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#2a1f14';
  ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(hourA) * r * 0.5, cy + Math.sin(hourA) * r * 0.5); ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minA) * r * 0.78, cy + Math.sin(minA) * r * 0.78); ctx.stroke();
  ctx.fillStyle = '#b08d3e';
  ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fill();
  // bent pin marker when the hand sticks
  if (stuck) {
    ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(minA) * r * 0.78, cy + Math.sin(minA) * r * 0.78);
    ctx.lineTo(cx + Math.cos(minA) * r * 0.78 + 14, cy + Math.sin(minA) * r * 0.78 - 10);
    ctx.stroke();
  }
}

export function paintWorkshop(ctx, state) {
  // wall and floor
  const wall = ctx.createLinearGradient(0, 0, 0, 600);
  wall.addColorStop(0, '#3d2c4a'); wall.addColorStop(1, '#241a30');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, 1280, 600);
  woodPlanks(ctx, 0, 600, 1280, 48, '#4a3220', '#33220f');
  // big window, moonlit — the focal light
  ctx.fillStyle = '#0e1226'; ctx.fillRect(1020, 110, 190, 200);
  ctx.fillStyle = '#dfe6ff';
  ctx.beginPath(); ctx.arc(1115, 175, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(223,230,255,0.25)';
  ctx.beginPath(); ctx.arc(1115, 175, 46, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#6b4f1d'; ctx.lineWidth = 8;
  ctx.strokeRect(1020, 110, 190, 200);
  ctx.beginPath(); ctx.moveTo(1115, 110); ctx.lineTo(1115, 310); ctx.moveTo(1020, 210); ctx.lineTo(1210, 210); ctx.stroke();
  moonlight(ctx);
  // bookshelf
  ctx.fillStyle = '#3a2415'; ctx.fillRect(36, 270, 100, 290);
  const bookCols = ['#8e3b2f', '#2f5d3a', '#33507a', '#7a5c1e', '#5d3a6e'];
  const rng = mulberry32(11);
  for (let s = 0; s < 3; s++) {
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = bookCols[Math.floor(rng() * bookCols.length)];
      ctx.fillRect(44 + i * 15, 282 + s * 88, 11, 62);
    }
    ctx.fillStyle = '#241608'; ctx.fillRect(36, 348 + s * 88, 100, 6);
  }
  if (!state.flags.gearShelf) { // hidden collectible gear glints behind the third book
    ctx.fillStyle = '#e8c96a';
    ctx.beginPath(); ctx.arc(120, 300, 7, 0, Math.PI * 2); ctx.fill();
  }
  // shelf with oil can
  ctx.fillStyle = '#3a2415'; ctx.fillRect(86, 160, 210, 14);
  ctx.fillStyle = '#3a2415'; ctx.fillRect(86, 250, 210, 14);
  if (!state.flags.hasOil) {
    ctx.fillStyle = '#c9a227';
    ctx.fillRect(150, 205, 34, 44);
    ctx.fillStyle = '#8a6d1a';
    ctx.fillRect(158, 190, 18, 16);
    ctx.fillStyle = '#e8c96a';
    ctx.beginPath(); ctx.arc(190, 214, 5, 0, Math.PI * 2); ctx.fill();
  }
  drawGear(ctx, 250, 150, 16, 8, '#b08d3e', 0.4);
  drawGear(ctx, 275, 150, 11, 7, '#8a6d1a', 0.9);
  // desk with drawer
  ctx.fillStyle = '#5a3a1e'; ctx.fillRect(230, 420, 420, 26);
  ctx.fillStyle = '#4a2c14'; ctx.fillRect(240, 446, 30, 140); ctx.fillRect(610, 446, 30, 140);
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(260, 446, 360, 70);
  ctx.strokeStyle = '#2a1a08'; ctx.lineWidth = 3; ctx.strokeRect(260, 446, 360, 70);
  ctx.fillStyle = '#e8c96a';
  ctx.beginPath(); ctx.arc(440, 481, 8, 0, Math.PI * 2); ctx.fill();
  if (state.flags.drawerOpen && !state.flags.hasKey) {
    ctx.fillStyle = '#2f6db3'; ctx.fillRect(280, 452, 320, 58);
    ctx.fillStyle = '#e8c96a';
    ctx.fillRect(420, 470, 40, 10);
    ctx.beginPath(); ctx.arc(462, 475, 8, 0, Math.PI * 2); ctx.fill();
  }
  // notebook on the desk
  ctx.fillStyle = '#f4ecd8';
  ctx.save(); ctx.translate(545, 405); ctx.rotate(-0.06); ctx.fillRect(0, 0, 90, 34); ctx.restore();
  ctx.strokeStyle = '#3a2a12'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(550, 414); ctx.lineTo(625, 412); ctx.moveTo(550, 424); ctx.lineTo(615, 422); ctx.stroke();
  // toolbox
  ctx.fillStyle = state.flags.toolboxOpen ? '#7a5c1e' : '#8a2f24';
  ctx.fillRect(660, 470, 140, 70);
  ctx.fillStyle = '#5d1f16'; ctx.fillRect(660, 470, 140, 12);
  if (state.flags.toolboxOpen) {
    ctx.fillStyle = '#d8d8d8'; ctx.fillRect(690, 478, 10, 46);
    ctx.fillStyle = '#c9a227'; ctx.fillRect(740, 478, 22, 40);
  } else {
    ctx.fillStyle = '#e8c96a'; ctx.fillRect(720, 498, 20, 16);
  }
  // rug (folded back when moved)
  if (state.flags.rugMoved) {
    ctx.fillStyle = '#7a2f24'; ctx.fillRect(560, 560, 110, 40);
    ctx.fillStyle = '#4a3220'; ctx.fillRect(690, 565, 70, 30);
    if (!state.flags.hasCog) drawGear(ctx, 725, 580, 13, 8, '#b08d3e', 0.2);
  } else {
    ctx.fillStyle = '#7a2f24'; ctx.fillRect(560, 560, 220, 44);
    ctx.fillStyle = '#e8c96a'; ctx.fillRect(560, 560, 220, 6); ctx.fillRect(560, 598, 220, 6);
    ctx.fillStyle = '#c9a227';
    ctx.beginPath(); ctx.arc(670, 582, 16, 0, Math.PI * 2); ctx.stroke();
  }
  // door to the tower
  ctx.fillStyle = '#3a2415'; ctx.fillRect(1155, 320, 100, 280);
  ctx.fillStyle = '#241608'; ctx.fillRect(1165, 330, 80, 260);
  ctx.fillStyle = '#e8c96a'; ctx.beginPath(); ctx.arc(1232, 470, 6, 0, Math.PI * 2); ctx.fill();
  // hanging lamp glow
  const lamp = ctx.createRadialGradient(640, 90, 8, 640, 90, 260);
  lamp.addColorStop(0, 'rgba(243,217,139,0.35)'); lamp.addColorStop(1, 'rgba(243,217,139,0)');
  ctx.fillStyle = lamp; ctx.fillRect(380, 0, 520, 360);
  ctx.fillStyle = '#e8c96a'; ctx.beginPath(); ctx.arc(640, 90, 12, 0, Math.PI * 2); ctx.fill();
}

export function paintTower(ctx, state) {
  const wall = ctx.createLinearGradient(0, 0, 0, 600);
  wall.addColorStop(0, '#1c2438'); wall.addColorStop(1, '#12172a');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, 1280, 600);
  // stone blocks
  ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 2;
  for (let y = 40; y < 600; y += 56) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  woodPlanks(ctx, 0, 600, 1280, 48, '#3a2c1c', '#241a10');
  // windows with night sky
  for (const wx of [90, 1090]) {
    ctx.fillStyle = '#0e1226'; ctx.fillRect(wx, 130, 120, 200);
    ctx.fillStyle = '#dfe6ff';
    ctx.beginPath(); ctx.arc(wx + 60, 180, 16, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#6b4f1d'; ctx.lineWidth = 6; ctx.strokeRect(wx, 130, 120, 200);
  }
  if (!state.flags.gearSill) {
    ctx.fillStyle = '#e8c96a';
    ctx.beginPath(); ctx.arc(150, 250, 7, 0, Math.PI * 2); ctx.fill();
  }
  // THE GREAT CLOCK — the focal point
  ctx.fillStyle = '#2a1f14';
  ctx.beginPath(); ctx.arc(640, 230, 158, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = brassGradient(ctx, 490, 80, 300, 300);
  ctx.beginPath(); ctx.arc(640, 230, 150, 0, Math.PI * 2); ctx.fill();
  drawClockFace(ctx, 640, 230, 128, state.clockMinutes, state.flags.clockWound && !state.flags.pinFixed);
  // pendulum
  ctx.strokeStyle = '#b08d3e'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(640, 380); ctx.lineTo(640 + Math.sin(state.elapsedSec * 1.2) * 26, 540); ctx.stroke();
  ctx.fillStyle = brassGradient(ctx, 610, 520, 60, 60);
  ctx.beginPath(); ctx.arc(640 + Math.sin(state.elapsedSec * 1.2) * 26, 540, 26, 0, Math.PI * 2); ctx.fill();
  // gearworks
  ctx.fillStyle = '#241a10'; ctx.fillRect(210, 420, 240, 170);
  drawGear(ctx, 280, 490, 34, 9, '#b08d3e', state.flags.gearsTurn ? state.elapsedSec * 0.8 : 0.2);
  drawGear(ctx, 350, 530, 26, 8, '#8a6d1a', state.flags.gearsTurn ? -state.elapsedSec * 1.1 : 0.7);
  drawGear(ctx, 400, 470, 20, 7, '#c9a227', state.flags.gearsTurn ? state.elapsedSec * 1.4 : 0.1);
  if (!state.flags.gearsTurn) {
    ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(330, 500, 46, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(300, 470); ctx.lineTo(360, 530); ctx.moveTo(360, 470); ctx.lineTo(300, 530); ctx.stroke();
  }
  // the Great Bell
  ctx.fillStyle = brassGradient(ctx, 950, 100, 190, 190);
  ctx.beginPath();
  ctx.moveTo(965, 120); ctx.lineTo(1125, 120);
  ctx.quadraticCurveTo(1140, 220, 1120, 270);
  ctx.lineTo(970, 270);
  ctx.quadraticCurveTo(950, 220, 965, 120);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a5c1e'; ctx.fillRect(950, 268, 190, 10);
  if (state.flags.bellFixed) {
    ctx.fillStyle = '#e8c96a';
    ctx.beginPath(); ctx.arc(1045, 300, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(1041, 276, 8, 26);
  }
  // bell rope
  ctx.strokeStyle = '#c9a27a'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(1045, 280); ctx.lineTo(1045, 580); ctx.stroke();
  ctx.fillStyle = '#8a2f24'; ctx.beginPath(); ctx.arc(1045, 588, 10, 0, Math.PI * 2); ctx.fill();
  // door down
  ctx.fillStyle = '#3a2415'; ctx.fillRect(55, 390, 110, 210);
  ctx.fillStyle = '#241608'; ctx.fillRect(65, 400, 90, 200);
  ctx.fillStyle = '#e8c96a'; ctx.beginPath(); ctx.arc(142, 500, 6, 0, Math.PI * 2); ctx.fill();
  // door out to the courtyard
  ctx.fillStyle = '#3a2415'; ctx.fillRect(1165, 420, 90, 180);
  ctx.fillStyle = '#0e1226'; ctx.fillRect(1175, 430, 70, 170);
  ctx.fillStyle = '#e8c96a'; ctx.beginPath(); ctx.arc(1232, 510, 6, 0, Math.PI * 2); ctx.fill();
}

export function paintCourtyard(ctx, state) {
  // night sky
  const sky = ctx.createLinearGradient(0, 0, 0, 600);
  sky.addColorStop(0, '#0e1226'); sky.addColorStop(0.7, '#2a2350'); sky.addColorStop(1, '#3d2c4a');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 600);
  const rng = mulberry32(23);
  ctx.fillStyle = '#dfe6ff';
  for (let i = 0; i < 60; i++) {
    ctx.globalAlpha = 0.3 + rng() * 0.7;
    ctx.fillRect(rng() * 1280, rng() * 300, 2, 2);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#f4ecd8';
  ctx.beginPath(); ctx.arc(180, 110, 40, 0, Math.PI * 2); ctx.fill();
  // tower silhouette behind
  ctx.fillStyle = '#14101f';
  ctx.fillRect(1050, 120, 160, 480);
  ctx.beginPath(); ctx.moveTo(1050, 120); ctx.lineTo(1130, 60); ctx.lineTo(1210, 120); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f3d98b';
  ctx.beginPath(); ctx.arc(1130, 190, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#14101f';
  ctx.beginPath(); ctx.arc(1130, 190, 20, 0, Math.PI * 2); ctx.fill();
  // cobbles
  ctx.fillStyle = '#2e2a3a'; ctx.fillRect(0, 480, 1280, 120);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 2;
  for (let y = 490; y < 600; y += 28) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  // fountain — focal point
  ctx.fillStyle = '#5d6b7a'; ctx.fillRect(0, 0, 0, 0);
  const water = ctx.createRadialGradient(640, 450, 10, 640, 450, 140);
  water.addColorStop(0, '#3f6d8e'); water.addColorStop(1, '#1d3a52');
  ctx.fillStyle = water;
  ctx.beginPath(); ctx.ellipse(640, 450, 150, 52, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a8a7a';
  ctx.beginPath(); ctx.ellipse(640, 452, 165, 60, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = water;
  ctx.beginPath(); ctx.ellipse(640, 448, 148, 50, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7a7a6a';
  ctx.fillRect(620, 380, 40, 60);
  ctx.beginPath(); ctx.arc(640, 378, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#9fd8ef';
  ctx.beginPath(); ctx.arc(640, 352, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(628, 400, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(654, 405, 4, 0, Math.PI * 2); ctx.fill();
  if (!state.flags.hasClapper) {
    ctx.fillStyle = '#e8c96a';
    ctx.beginPath(); ctx.arc(600, 452, 6, 0, Math.PI * 2); ctx.fill();
  }
  // festival lantern
  ctx.strokeStyle = '#2a1f14'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(295, 470); ctx.lineTo(295, 260); ctx.stroke();
  if (state.flags.lanternLit) {
    const glow = ctx.createRadialGradient(295, 300, 6, 295, 300, 130);
    glow.addColorStop(0, 'rgba(243,217,139,0.55)'); glow.addColorStop(1, 'rgba(243,217,139,0)');
    ctx.fillStyle = glow; ctx.fillRect(165, 170, 260, 260);
  }
  ctx.fillStyle = state.flags.lanternLit ? '#f3d98b' : '#4a4030';
  ctx.beginPath(); ctx.arc(295, 300, 26, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2a1f14'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(295, 300, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#2a1f14'; ctx.fillRect(289, 268, 12, 10);
  // bench
  ctx.fillStyle = '#4a3220'; ctx.fillRect(90, 520, 170, 16);
  ctx.fillRect(100, 536, 12, 50); ctx.fillRect(238, 536, 12, 50);
  if (!state.flags.gearBench) {
    ctx.fillStyle = '#e8c96a';
    ctx.beginPath(); ctx.arc(175, 578, 7, 0, Math.PI * 2); ctx.fill();
  }
  // door to the tower
  ctx.fillStyle = '#241a10'; ctx.fillRect(1125, 320, 110, 280);
  ctx.fillStyle = '#3a2c1c'; ctx.fillRect(1135, 330, 90, 270);
  ctx.fillStyle = '#e8c96a'; ctx.beginPath(); ctx.arc(1212, 470, 6, 0, Math.PI * 2); ctx.fill();
}

export const PAINTERS = { workshop: paintWorkshop, tower: paintTower, courtyard: paintCourtyard };
