// The Lampkeeper's Promise — the painting: one dusk scene on canvas, drawn
// entirely in code. Sky, sea, ship, cliff, cottage, lighthouse, Maren and Pip,
// the dialogue bar and the inventory strip. No image file is ever loaded.
import { PALETTE, VIEW_WIDTH, VIEW_HEIGHT, SCENE_HEIGHT, DIALOGUE_Y, DIALOGUE_HEIGHT, INVENTORY_Y, HOTSPOTS } from './config.js';
import { itemName } from './state.js';

/** A tiny deterministic random source so a seed always paints the same sky. */
export function seededRandom(seed) {
  let value = seed >>> 0 || 1;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawStars(ctx, rand, time) {
  for (let i = 0; i < 70; i += 1) {
    const x = rand() * VIEW_WIDTH;
    const y = rand() * 200;
    const twinkle = 0.35 + 0.45 * Math.abs(Math.sin(time / 900 + i));
    ctx.fillStyle = `rgba(255, 244, 214, ${twinkle.toFixed(2)})`;
    ctx.fillRect(x, y, 2, 2);
  }
}

function drawShip(ctx, time) {
  const bob = Math.sin(time / 1200) * 3;
  const x = 70;
  const y = 205 + bob;
  ctx.fillStyle = '#0e1e33';
  ctx.beginPath();
  ctx.moveTo(x, y + 42);
  ctx.lineTo(x + 170, y + 42);
  ctx.lineTo(x + 150, y + 58);
  ctx.lineTo(x + 20, y + 58);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x + 82, y - 6, 5, 52);
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(x + 88, y - 2);
  ctx.lineTo(x + 88, y - 52);
  ctx.lineTo(x + 128, y - 2);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 80, y - 2);
  ctx.lineTo(x + 80, y - 40);
  ctx.lineTo(x + 48, y - 2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(x + 150, y + 34, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawLighthouse(ctx, lampLit, time) {
  const x = 1000;
  const y = 130;
  ctx.fillStyle = PALETTE.tower;
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 380);
  ctx.lineTo(x + 32, y);
  ctx.lineTo(x + 96, y);
  ctx.lineTo(x + 110, y + 380);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.towerBand;
  ctx.fillRect(x + 24, y + 130, 80, 34);
  ctx.fillRect(x + 20, y + 250, 88, 34);
  ctx.fillStyle = '#3a2a20';
  ctx.fillRect(x + 26, y - 26, 76, 30);
  ctx.fillStyle = lampLit ? '#ffe9a8' : '#2c3a4a';
  ctx.beginPath();
  ctx.arc(x + 64, y - 11, 15, 0, Math.PI * 2);
  ctx.fill();
  if (lampLit) {
    const glow = ctx.createRadialGradient(x + 64, y - 11, 6, x + 64, y - 11, 120);
    glow.addColorStop(0, 'rgba(255, 214, 120, 0.85)');
    glow.addColorStop(1, 'rgba(255, 214, 120, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x + 64, y - 11, 120, 0, Math.PI * 2);
    ctx.fill();
    const beam = ctx.createLinearGradient(x + 64, y - 11, x - 260, y + 40);
    beam.addColorStop(0, 'rgba(255, 224, 140, 0.55)');
    beam.addColorStop(1, 'rgba(255, 224, 140, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(x + 64, y - 22);
    ctx.lineTo(x - 280, y - 60);
    ctx.lineTo(x - 280, y + 130);
    ctx.lineTo(x + 64, y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#7a3b2e';
  ctx.beginPath();
  ctx.moveTo(x + 18, y - 26);
  ctx.lineTo(x + 64, y - 58);
  ctx.lineTo(x + 110, y - 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2c1e16';
  ctx.fillRect(x + 52, y + 330, 24, 50);
}

function drawCottage(ctx, time) {
  const x = 220;
  const y = 330;
  ctx.fillStyle = PALETTE.cottageWall;
  ctx.fillRect(x, y, 200, 150);
  ctx.fillStyle = PALETTE.roof;
  ctx.beginPath();
  ctx.moveTo(x - 16, y);
  ctx.lineTo(x + 100, y - 70);
  ctx.lineTo(x + 216, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5a3a28';
  ctx.fillRect(x + 160, y - 96, 26, 44);
  ctx.fillStyle = PALETTE.windowGlow;
  ctx.fillRect(x + 24, y + 36, 44, 44);
  ctx.fillRect(x + 128, y + 36, 44, 44);
  ctx.strokeStyle = '#5a3a28';
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 24, y + 36, 44, 44);
  ctx.strokeRect(x + 128, y + 36, 44, 44);
  ctx.beginPath();
  ctx.moveTo(x + 46, y + 36);
  ctx.lineTo(x + 46, y + 80);
  ctx.moveTo(x + 24, y + 58);
  ctx.lineTo(x + 68, y + 58);
  ctx.stroke();
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(x + 84, y + 70, 34, 110);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(x + 112, y + 128, 3, 0, Math.PI * 2);
  ctx.fill();
}

function drawMaren(ctx, time) {
  const x = 330;
  const y = 470;
  const sway = Math.sin(time / 1500) * 2;
  ctx.fillStyle = '#4a3a5e';
  ctx.beginPath();
  ctx.moveTo(x - 22, y);
  ctx.lineTo(x - 16, y - 78);
  ctx.lineTo(x + 16, y - 78);
  ctx.lineTo(x + 24, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6a9e';
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 78);
  ctx.lineTo(x - 30, y - 30);
  ctx.lineTo(x - 12, y - 34);
  ctx.lineTo(x - 8, y - 78);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(x + sway, y - 92, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath();
  ctx.arc(x + sway, y - 100, 13, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + sway, y - 102, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2a20';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x + sway + 5, y - 92, 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(x + 12, y - 40, 26, 5);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(x + 40, y - 42, 7, 0, Math.PI * 2);
  ctx.fill();
}

function drawPip(ctx, x, facing, walking, time) {
  const y = 520;
  const bob = walking ? Math.abs(Math.sin(time / 90)) * 5 : Math.sin(time / 1200) * 1.5;
  const legSwing = walking ? Math.sin(time / 90) * 10 : 0;
  ctx.strokeStyle = '#2c1e16';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y - 34);
  ctx.lineTo(x - 8 + legSwing, y);
  ctx.moveTo(x, y - 34);
  ctx.lineTo(x + 8 - legSwing, y);
  ctx.stroke();
  ctx.fillStyle = '#3f6ea5';
  ctx.beginPath();
  ctx.moveTo(x - 13, y - 34);
  ctx.lineTo(x - 11, y - 74);
  ctx.lineTo(x + 11, y - 74);
  ctx.lineTo(x + 13, y - 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#b8452f';
  ctx.beginPath();
  ctx.moveTo(x - 11, y - 72);
  ctx.quadraticCurveTo(x + facing * 26, y - 66 + bob, x + facing * 30, y - 46);
  ctx.lineTo(x + facing * 18, y - 44);
  ctx.quadraticCurveTo(x + facing * 10, y - 58, x - 8, y - 60);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(x, y - 86, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a4a26';
  ctx.beginPath();
  ctx.arc(x, y - 92, 13, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 13, y - 94, 26, 6);
}

function drawItemIcon(ctx, id, x, y, size) {
  const s = size;
  ctx.save();
  ctx.translate(x, y);
  if (id === 'oil') {
    ctx.fillStyle = '#c94f2e';
    ctx.beginPath();
    ctx.moveTo(-s * 0.3, -s * 0.1);
    ctx.lineTo(-s * 0.3, s * 0.35);
    ctx.lineTo(s * 0.3, s * 0.35);
    ctx.lineTo(s * 0.3, -s * 0.1);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a2f1a';
    ctx.fillRect(-s * 0.12, -s * 0.42, s * 0.24, s * 0.34);
    ctx.strokeStyle = '#8a2f1a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(s * 0.1, -s * 0.3);
    ctx.quadraticCurveTo(s * 0.42, -s * 0.42, s * 0.42, -s * 0.1);
    ctx.stroke();
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(-s * 0.18, s * 0.05, s * 0.36, s * 0.12);
  } else if (id === 'key') {
    ctx.strokeStyle = '#e8b64a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(-s * 0.12, -s * 0.12, s * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s * 0.02, s * 0.02);
    ctx.lineTo(s * 0.38, s * 0.38);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s * 0.38, s * 0.38);
    ctx.lineTo(s * 0.22, s * 0.38);
    ctx.moveTo(s * 0.3, s * 0.3);
    ctx.lineTo(s * 0.14, s * 0.3);
    ctx.stroke();
  } else if (id === 'spectacles') {
    ctx.strokeStyle = '#e8e8e8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-s * 0.18, 0, s * 0.2, 0, Math.PI * 2);
    ctx.arc(s * 0.18, 0, s * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s * 0.38, -s * 0.05);
    ctx.lineTo(-s * 0.5, -s * 0.15);
    ctx.moveTo(s * 0.38, -s * 0.05);
    ctx.lineTo(s * 0.5, -s * 0.15);
    ctx.stroke();
    ctx.strokeStyle = '#ffd98a';
    ctx.beginPath();
    ctx.moveTo(-s * 0.05, -s * 0.08);
    ctx.quadraticCurveTo(0, -s * 0.2, s * 0.05, -s * 0.08);
    ctx.stroke();
  } else if (id === 'matches') {
    ctx.fillStyle = '#b8452f';
    ctx.fillRect(-s * 0.3, -s * 0.32, s * 0.6, s * 0.64);
    ctx.fillStyle = '#f2e8d5';
    ctx.fillRect(-s * 0.3, -s * 0.32, s * 0.6, s * 0.2);
    ctx.fillStyle = '#3a2a20';
    ctx.font = `bold ${Math.round(s * 0.24)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.fillText('MATCH', 0, s * 0.22);
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(s * 0.34, -s * 0.2);
    ctx.lineTo(s * 0.44, s * 0.1);
    ctx.stroke();
  } else if (id === 'letter') {
    ctx.fillStyle = '#f2e8d5';
    ctx.fillRect(-s * 0.32, -s * 0.4, s * 0.64, s * 0.8);
    ctx.strokeStyle = '#b8452f';
    ctx.lineWidth = 3;
    ctx.strokeRect(-s * 0.32, -s * 0.4, s * 0.64, s * 0.8);
    ctx.strokeStyle = '#5a3a28';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(-s * 0.2, -s * 0.18 + i * s * 0.18);
      ctx.lineTo(s * 0.2, -s * 0.18 + i * s * 0.18);
      ctx.stroke();
    }
    ctx.fillStyle = '#b8452f';
    ctx.beginPath();
    ctx.arc(s * 0.18, s * 0.28, s * 0.09, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'wick') {
    ctx.strokeStyle = '#e8dcc0';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-s * 0.3, s * 0.3);
    ctx.quadraticCurveTo(0, -s * 0.4, s * 0.3, s * 0.3);
    ctx.stroke();
    ctx.strokeStyle = '#b8452f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-s * 0.3, s * 0.3);
    ctx.lineTo(s * 0.3, s * 0.3);
    ctx.stroke();
  }
  ctx.restore();
}

/** The whole frame: scene, hotspots, dialogue bar, inventory strip, win banner. */
export function paintGame(ctx, state, hover, time, seed) {
  const rand = seededRandom(seed);
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.55, PALETTE.skyMid);
  sky.addColorStop(1, PALETTE.horizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, 320);
  drawStars(ctx, rand, time);
  ctx.fillStyle = '#f2e8d5';
  ctx.beginPath();
  ctx.arc(1120, 90, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(242, 232, 213, 0.35)';
  ctx.beginPath();
  ctx.arc(1120, 90, 38, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = PALETTE.sea;
  ctx.fillRect(0, 300, VIEW_WIDTH, 90);
  ctx.strokeStyle = 'rgba(255, 217, 138, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i += 1) {
    const y = 316 + i * 9;
    ctx.beginPath();
    for (let x = 0; x <= VIEW_WIDTH; x += 40) {
      const wave = Math.sin(x / 90 + time / 700 + i) * 3;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
  drawShip(ctx, time);

  ctx.fillStyle = PALETTE.cliff;
  ctx.beginPath();
  ctx.moveTo(0, 390);
  ctx.quadraticCurveTo(300, 360, 640, 420);
  ctx.quadraticCurveTo(900, 460, VIEW_WIDTH, 400);
  ctx.lineTo(VIEW_WIDTH, SCENE_HEIGHT);
  ctx.lineTo(0, SCENE_HEIGHT);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.grass;
  ctx.beginPath();
  ctx.moveTo(0, 430);
  ctx.quadraticCurveTo(400, 400, 800, 440);
  ctx.quadraticCurveTo(1000, 458, VIEW_WIDTH, 436);
  ctx.lineTo(VIEW_WIDTH, 470);
  ctx.lineTo(0, 470);
  ctx.closePath();
  ctx.fill();

  drawCottage(ctx, time);
  drawLighthouse(ctx, state.flags.lampLit, time);

  if (!state.flags.oilTaken) {
    ctx.fillStyle = '#c94f2e';
    ctx.fillRect(152, 452, 44, 46);
    ctx.fillStyle = '#8a2f1a';
    ctx.fillRect(164, 436, 18, 18);
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(158, 466, 32, 10);
  }
  if (!state.flags.keyTaken) {
    ctx.strokeStyle = '#e8b64a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(404, 344, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(412, 352);
    ctx.lineTo(426, 366);
    ctx.stroke();
  }
  if (!state.flags.spectaclesFound) {
    const glint = 0.5 + 0.5 * Math.sin(time / 400);
    ctx.strokeStyle = `rgba(255, 217, 138, ${glint.toFixed(2)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(648, 440);
    ctx.lineTo(668, 428);
    ctx.moveTo(668, 440);
    ctx.lineTo(648, 428);
    ctx.stroke();
    ctx.strokeStyle = '#e8e8e8';
    ctx.beginPath();
    ctx.arc(652, 438, 8, 0, Math.PI * 2);
    ctx.arc(666, 438, 8, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(470, 452, 96, 52);
  ctx.fillStyle = state.flags.chestOpen ? '#2c1e16' : '#8a5a34';
  ctx.fillRect(470, 452, 96, state.flags.chestOpen ? 10 : 22);
  ctx.fillStyle = '#e8b64a';
  ctx.fillRect(510, 466, 16, 18);
  if (state.flags.chestOpen) {
    drawItemIcon(ctx, 'wick', 500, 442, 26);
    drawItemIcon(ctx, 'letter', 540, 440, 26);
  }
  ctx.fillStyle = '#5a3a28';
  ctx.fillRect(630, 470, 8, 50);
  ctx.fillRect(700, 470, 8, 50);
  ctx.fillRect(624, 466, 84, 8);

  const sparkle = 0.45 + 0.35 * Math.sin(time / 500);
  for (const spot of HOTSPOTS) {
    if (spot.id === 'oilcan' && state.flags.oilTaken) continue;
    if (spot.id === 'keyhook' && state.flags.keyTaken) continue;
    if (spot.id === 'spectacles' && state.flags.spectaclesFound) continue;
    const cx = spot.x + spot.w / 2;
    const cy = spot.y - 14;
    ctx.fillStyle = `rgba(255, 217, 138, ${sparkle.toFixed(2)})`;
    ctx.font = '18px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦', cx, cy);
  }

  drawMaren(ctx, time);
  drawPip(ctx, state.pipX, state.pipFacing, state.pipWalking, time);

  if (hover && hover.hotspot) {
    const spot = HOTSPOTS.find((h) => h.id === hover.hotspot);
    if (spot) {
      ctx.strokeStyle = 'rgba(255, 217, 138, 0.9)';
      ctx.lineWidth = 3;
      roundRect(ctx, spot.x - 4, spot.y - 4, spot.w + 8, spot.h + 8, 10);
      ctx.stroke();
      const label = state.selectedItem ? `Use ${itemName(state.selectedItem)} on ${spot.label}` : spot.label;
      ctx.font = 'bold 17px Georgia, serif';
      const tw = ctx.measureText(label).width + 24;
      const lx = Math.max(8, Math.min(VIEW_WIDTH - tw - 8, spot.x + spot.w / 2 - tw / 2));
      const ly = Math.max(8, spot.y - 40);
      ctx.fillStyle = 'rgba(20, 16, 32, 0.92)';
      roundRect(ctx, lx, ly, tw, 28, 8);
      ctx.fill();
      ctx.fillStyle = '#ffd98a';
      ctx.textAlign = 'center';
      ctx.fillText(label, lx + tw / 2, ly + 20);
    }
  }
  if (state.pipWalking && state.pendingAction) {
    ctx.font = 'italic 16px Georgia, serif';
    ctx.fillStyle = 'rgba(255, 244, 214, 0.9)';
    ctx.textAlign = 'center';
    ctx.fillText('Pip hurries over…', state.pipX, 470);
  }

  ctx.fillStyle = '#141024';
  ctx.fillRect(0, DIALOGUE_Y, VIEW_WIDTH, DIALOGUE_HEIGHT);
  ctx.fillStyle = 'rgba(255, 217, 138, 0.25)';
  ctx.fillRect(0, DIALOGUE_Y, VIEW_WIDTH, 2);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(state.dialogue.speaker, 28, DIALOGUE_Y + 30);
  ctx.fillStyle = '#f2e8d5';
  ctx.font = '18px Georgia, serif';
  wrapText(ctx, state.dialogue.line, 28, DIALOGUE_Y + 58, VIEW_WIDTH - 56, 24);

  ctx.fillStyle = '#0e0b1a';
  ctx.fillRect(0, INVENTORY_Y, VIEW_WIDTH, 80);
  ctx.fillStyle = 'rgba(255, 217, 138, 0.25)';
  ctx.fillRect(0, INVENTORY_Y, VIEW_WIDTH, 2);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 28, INVENTORY_Y + 32);
  ctx.font = '14px Georgia, serif';
  ctx.fillStyle = 'rgba(242, 232, 213, 0.75)';
  ctx.fillText('Click an item, then click where to use it. Tab cycles hotspots, Enter uses, Esc cancels.', 28, INVENTORY_Y + 58);
  for (let i = 0; i < 6; i += 1) {
    const x = 560 + i * 96;
    const y = INVENTORY_Y + 10;
    ctx.fillStyle = state.selectedItem && state.inventory[i] === state.selectedItem ? 'rgba(255, 217, 138, 0.35)' : 'rgba(255, 255, 255, 0.08)';
    roundRect(ctx, x, y, 84, 60, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 217, 138, 0.5)';
    ctx.lineWidth = 1;
    roundRect(ctx, x, y, 84, 60, 8);
    ctx.stroke();
    const item = state.inventory[i];
    if (item) {
      drawItemIcon(ctx, item, x + 42, y + 26, 30);
      ctx.fillStyle = '#f2e8d5';
      ctx.font = '12px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(itemName(item), x + 42, y + 52);
    }
  }
  ctx.fillStyle = 'rgba(242, 232, 213, 0.75)';
  ctx.font = '14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(state.won ? 'The Gull is safe!' : `Steps: ${state.steps}`, VIEW_WIDTH - 28, INVENTORY_Y + 58);

  if (state.won) {
    ctx.fillStyle = 'rgba(14, 10, 26, 0.55)';
    ctx.fillRect(0, 0, VIEW_WIDTH, SCENE_HEIGHT);
    ctx.fillStyle = '#ffd98a';
    ctx.font = 'bold 54px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('The Gull is safe!', VIEW_WIDTH / 2, 250);
    ctx.fillStyle = '#f2e8d5';
    ctx.font = '22px Georgia, serif';
    ctx.fillText('The lamp burns bright, and the ship turns for home.', VIEW_WIDTH / 2, 292);
    ctx.font = '18px Georgia, serif';
    ctx.fillText(`Finished in ${state.steps} steps — press R to play again.`, VIEW_WIDTH / 2, 326);
  }
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, lineY);
}

export { drawItemIcon };
