// character.js — one job: draw the people. Pip reads by silhouette: wide-brim hat, teal cloak, lantern.
export function drawPip(ctx, x, y, facing, bob, walking) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  const lift = walking ? Math.sin(bob * 10) * 3 : Math.sin(bob) * 1;
  // lantern glow
  const glow = ctx.createRadialGradient(26, -46 + lift, 4, 26, -46 + lift, 60);
  glow.addColorStop(0, 'rgba(243,217,139,0.5)');
  glow.addColorStop(1, 'rgba(243,217,139,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(-34, -106 + lift, 120, 120);
  // cloak
  ctx.fillStyle = '#2f5d5a';
  ctx.beginPath();
  ctx.moveTo(-16, -58 + lift);
  ctx.quadraticCurveTo(-20, -10, -14, 0);
  ctx.lineTo(16, 0);
  ctx.quadraticCurveTo(20, -10, 15, -58 + lift);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8c96a';
  ctx.fillRect(-15, -58 + lift, 30, 4);
  // head
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(0, -66 + lift, 11, 0, Math.PI * 2); ctx.fill();
  // wide-brim hat
  ctx.fillStyle = '#3a2a12';
  ctx.beginPath(); ctx.ellipse(0, -72 + lift, 24, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-11, -88 + lift, 22, 17);
  // arm holding the lantern
  ctx.strokeStyle = '#2f5d5a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(8, -48 + lift); ctx.lineTo(24, -40 + lift); ctx.stroke();
  ctx.fillStyle = '#f3d98b';
  ctx.fillRect(20, -52 + lift, 10, 14);
  ctx.strokeStyle = '#6b4f1d'; ctx.lineWidth = 2;
  ctx.strokeRect(20, -52 + lift, 10, 14);
  // boots
  ctx.fillStyle = '#241608';
  ctx.fillRect(-13, -4, 10, 6);
  ctx.fillRect(4, -4, 10, 6);
  ctx.restore();
}

export function drawMarlow(ctx, x, y, bob) {
  ctx.save();
  ctx.translate(x, y);
  const sway = Math.sin(bob * 0.8) * 1.5;
  // robe
  ctx.fillStyle = '#5d3a6e';
  ctx.beginPath();
  ctx.moveTo(-24, -110 + sway);
  ctx.quadraticCurveTo(-30, -20, -22, 0);
  ctx.lineTo(24, 0);
  ctx.quadraticCurveTo(30, -20, 22, -110 + sway);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8c96a';
  ctx.fillRect(-22, -108 + sway, 44, 5);
  // beard
  ctx.fillStyle = '#f4f4f4';
  ctx.beginPath();
  ctx.moveTo(-12, -128 + sway);
  ctx.quadraticCurveTo(0, -84 + sway, 12, -128 + sway);
  ctx.quadraticCurveTo(0, -118 + sway, -12, -128 + sway);
  ctx.closePath(); ctx.fill();
  // head
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(0, -136 + sway, 13, 0, Math.PI * 2); ctx.fill();
  // spectacles
  ctx.strokeStyle = '#e8c96a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-6, -138 + sway, 5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(7, -138 + sway, 5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-1, -138 + sway); ctx.lineTo(2, -138 + sway); ctx.stroke();
  // pointed hat
  ctx.fillStyle = '#3a2a6e';
  ctx.beginPath();
  ctx.moveTo(-16, -146 + sway);
  ctx.quadraticCurveTo(0, -186 + sway, 10, -146 + sway);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8c96a';
  ctx.beginPath(); ctx.arc(6, -172 + sway, 4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawCat(ctx, x, y, bob) {  ctx.save();
  ctx.translate(x, y);
  const tail = Math.sin(bob * 2) * 6;
  // tail
  ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-18, -16); ctx.quadraticCurveTo(-34, -26, -30, -40 + tail); ctx.stroke();
  // body
  ctx.fillStyle = '#3a3a3a';
  ctx.beginPath(); ctx.ellipse(0, -14, 22, 13, 0, 0, Math.PI * 2); ctx.fill();
  // head
  ctx.beginPath(); ctx.arc(20, -28, 11, 0, Math.PI * 2); ctx.fill();
  // ears
  ctx.beginPath(); ctx.moveTo(12, -36); ctx.lineTo(14, -46); ctx.lineTo(19, -37); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(24, -37); ctx.lineTo(28, -46); ctx.lineTo(30, -36); ctx.closePath(); ctx.fill();
  // eyes (green, watching the fountain)
  ctx.fillStyle = '#9fd86a';
  ctx.beginPath(); ctx.arc(17, -29, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(24, -29, 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// drawPortrait — one job: a big face for the dialogue bar, so the speaker is always seen.
// speaker: 'Pip' | 'Marlow' | 'Tick'. Drawn in a square of side s at (x, y).
export function drawPortrait(ctx, speaker, x, y, s) {
  const cx = x + s / 2;
  const cy = y + s / 2;
  ctx.save();
  ctx.fillStyle = '#241a30';
  ctx.fillRect(x, y, s, s);
  ctx.strokeStyle = '#b08d3e';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, s, s);
  if (speaker === 'Marlow') {
    // beard
    ctx.fillStyle = '#f4f4f4';
    ctx.beginPath();
    ctx.moveTo(cx - 26, cy - 6);
    ctx.quadraticCurveTo(cx, cy + 44, cx + 26, cy - 6);
    ctx.quadraticCurveTo(cx, cy + 8, cx - 26, cy - 6);
    ctx.closePath(); ctx.fill();
    // face
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath(); ctx.arc(cx, cy - 8, 24, 0, Math.PI * 2); ctx.fill();
    // spectacles
    ctx.strokeStyle = '#e8c96a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 11, cy - 10, 8, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 11, cy - 10, 8, 0, Math.PI * 2); ctx.stroke();
    // pointed hat
    ctx.fillStyle = '#3a2a6e';
    ctx.beginPath();
    ctx.moveTo(cx - 30, cy - 26);
    ctx.quadraticCurveTo(cx, cy - 66, cx + 18, cy - 26);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8c96a';
    ctx.beginPath(); ctx.arc(cx + 12, cy - 52, 5, 0, Math.PI * 2); ctx.fill();
  } else if (speaker === 'Tick') {
    // cat face
    ctx.fillStyle = '#3a3a3a';
    ctx.beginPath(); ctx.arc(cx, cy + 4, 30, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 26, cy - 14); ctx.lineTo(cx - 22, cy - 34); ctx.lineTo(cx - 8, cy - 20); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 8, cy - 20); ctx.lineTo(cx + 22, cy - 34); ctx.lineTo(cx + 26, cy - 14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#9fd86a';
    ctx.beginPath(); ctx.arc(cx - 12, cy + 2, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 12, cy + 2, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c98a8a';
    ctx.beginPath(); ctx.arc(cx, cy + 14, 4, 0, Math.PI * 2); ctx.fill();
  } else {
    // Pip: wide-brim hat, young face, teal cloak shoulders
    ctx.fillStyle = '#2f5d5a';
    ctx.beginPath();
    ctx.moveTo(cx - 34, cy + 44);
    ctx.quadraticCurveTo(cx - 30, cy + 8, cx, cy + 6);
    ctx.quadraticCurveTo(cx + 30, cy + 8, cx + 34, cy + 44);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath(); ctx.arc(cx, cy - 6, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3a2a12';
    ctx.beginPath(); ctx.ellipse(cx, cy - 22, 40, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 20, cy - 52, 40, 30);
    ctx.fillStyle = '#2a1f14';
    ctx.beginPath(); ctx.arc(cx - 9, cy - 6, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 9, cy - 6, 3, 0, Math.PI * 2); ctx.fill();
    // lantern glow at the portrait's edge
    const glow = ctx.createRadialGradient(cx + 34, cy + 20, 2, cx + 34, cy + 20, 26);
    glow.addColorStop(0, 'rgba(243,217,139,0.7)');
    glow.addColorStop(1, 'rgba(243,217,139,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(cx + 8, cy - 6, 52, 52);
    ctx.fillStyle = '#f3d98b';
    ctx.fillRect(cx + 30, cy + 12, 9, 13);
  }
  ctx.restore();
}
