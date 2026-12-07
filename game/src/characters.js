// Night Ferry — painted characters: Bram the ferryman in a pale
// oilskin with a red scarf, and the harbour gull who supervises.

import { PALETTE } from './config.js';

export function paintFerryman(x, cx, cy, scale, bob) {
  x.save();
  x.translate(cx, cy + bob);
  x.scale(scale, scale);
  // boots
  x.fillStyle = '#1c1c22';
  x.fillRect(-46, 118, 34, 12);
  x.fillRect(14, 118, 34, 12);
  // oilskin coat, wide silhouette
  x.fillStyle = PALETTE.oilskin;
  x.beginPath();
  x.moveTo(-54, 120);
  x.lineTo(-40, -84);
  x.lineTo(40, -84);
  x.lineTo(54, 120);
  x.closePath();
  x.fill();
  x.fillRect(-74, -70, 20, 104);
  x.fillRect(54, -70, 20, 104);
  // coat shading + buttons
  x.fillStyle = 'rgba(120,100,40,0.35)';
  x.fillRect(18, -84, 22, 204);
  x.fillStyle = PALETTE.brass;
  for (let i = 0; i < 4; i++) {
    x.beginPath();
    x.arc(0, -50 + i * 38, 5, 0, 7);
    x.fill();
  }
  // red scarf
  x.fillStyle = PALETTE.scarfRed;
  x.fillRect(-30, -94, 60, 16);
  x.fillRect(14, -80, 16, 46);
  // head + sou'wester hat
  x.fillStyle = '#f2c49b';
  x.beginPath();
  x.arc(0, -120, 30, 0, 7);
  x.fill();
  x.fillStyle = '#2a2a3d';
  x.fillRect(-42, -154, 84, 14);
  x.fillRect(-24, -180, 48, 28);
  // beard
  x.fillStyle = '#d8d2c4';
  x.beginPath();
  x.arc(0, -104, 18, 0, Math.PI);
  x.fill();
  x.restore();
}

export function paintGull(x, cx, cy, awake, flap) {
  x.save();
  x.translate(cx, cy);
  // body
  x.fillStyle = '#eef1f4';
  x.beginPath();
  x.ellipse(0, 0, 30, 17, -0.15, 0, 7);
  x.fill();
  // wing
  x.fillStyle = '#c9d2da';
  x.beginPath();
  x.ellipse(-4, -3 + flap, 22, 9, -0.3, 0, 7);
  x.fill();
  // head + beak
  x.fillStyle = '#ffffff';
  x.beginPath();
  x.arc(26, -12, 11, 0, 7);
  x.fill();
  x.fillStyle = '#ffb347';
  x.beginPath();
  x.moveTo(36, -13);
  x.lineTo(52, -9);
  x.lineTo(36, -6);
  x.closePath();
  x.fill();
  // eye: shut asleep, open and judging awake
  x.fillStyle = '#14141c';
  if (awake) {
    x.beginPath();
    x.arc(29, -14, 2.6, 0, 7);
    x.fill();
  } else {
    x.fillRect(25, -14, 8, 2);
  }
  // legs
  x.strokeStyle = '#ffb347';
  x.lineWidth = 2.5;
  x.beginPath();
  x.moveTo(-4, 15);
  x.lineTo(-4, 26);
  x.moveTo(8, 15);
  x.lineTo(8, 26);
  x.stroke();
  x.restore();
}
