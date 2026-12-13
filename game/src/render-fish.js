// render-fish.js — every fish drawn from its species record.
// Body plan, pattern, palette and rarity all come from species-data:
// a slim minnow, a winged ray and a vast leviathan never share a shape,
// and a Mythic glows where a Common merely swims.

function bodyPath(ctx, len, body) {
  const h = len * (body === 'deep' || body === 'round' ? 0.52 :
    body === 'broad' || body === 'armour' ? 0.46 :
    body === 'wing' ? 0.2 : body === 'ribbon' ? 0.16 : 0.34);
  ctx.beginPath();
  ctx.moveTo(-len / 2, 0);
  ctx.quadraticCurveTo(-len * 0.1, -h, len * 0.34, -h * 0.42);
  ctx.quadraticCurveTo(len / 2, 0, len * 0.34, h * 0.42);
  ctx.quadraticCurveTo(-len * 0.1, h, -len / 2, 0);
  ctx.closePath();
  return h;
}

function drawPattern(ctx, species, len, h) {
  ctx.save();
  bodyPath(ctx, len, species.body);
  ctx.clip();
  ctx.fillStyle = species.colors.belly;
  ctx.fillRect(-len / 2, h * 0.18, len, h);
  if (species.pattern === 'stripe') {
    ctx.fillStyle = species.colors.stripe;
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.translate(-len * 0.32 + i * len * 0.16, 0);
      ctx.rotate(0.35);
      ctx.fillRect(-len * 0.028, -h, len * 0.056, h * 2);
      ctx.restore();
    }
  } else if (species.pattern === 'spots' || species.pattern === 'glow') {
    ctx.fillStyle = species.pattern === 'glow' ? '#ffe9a8' : species.colors.fin;
    for (let i = 0; i < 9; i++) {
      const px = -len * 0.38 + (i % 5) * len * 0.17;
      const py = -h * 0.4 + Math.floor(i / 5) * h * 0.55 + (i % 2) * h * 0.2;
      ctx.beginPath();
      ctx.arc(px, py, len * 0.035, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (species.pattern === 'mottle') {
    ctx.fillStyle = species.colors.stripe;
    ctx.globalAlpha = 0.5;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.ellipse(-len * 0.36 + i * len * 0.12, (i % 3 - 1) * h * 0.35,
        len * 0.07, h * 0.3, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

// One fish, centred at x,y, facing right unless flipped.
export function drawFish(ctx, x, y, len, species, opts = {}) {
  const flip = opts.flip ? -1 : 1;
  const wiggle = opts.wiggle || 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  ctx.rotate(wiggle * 0.08);
  if (species.tier >= 4 || species.pattern === 'glow') {
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, len * 0.85);
    glow.addColorStop(0, species.tierColor + '55');
    glow.addColorStop(1, species.tierColor + '00');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, len * 0.85, 0, Math.PI * 2);
    ctx.fill();
  }
  // Tail fin, beating with the wiggle.
  const tailSwing = Math.sin(wiggle * 6) * len * 0.08;
  ctx.fillStyle = species.colors.fin;
  ctx.beginPath();
  ctx.moveTo(-len * 0.44, 0);
  ctx.lineTo(-len * 0.72, -len * 0.24 + tailSwing);
  ctx.lineTo(-len * 0.64, tailSwing * 0.4);
  ctx.lineTo(-len * 0.72, len * 0.24 + tailSwing);
  ctx.closePath();
  ctx.fill();
  // Dorsal fin.
  ctx.beginPath();
  ctx.moveTo(-len * 0.18, -len * 0.13);
  ctx.quadraticCurveTo(len * 0.02, -len * 0.34, len * 0.2, -len * 0.14);
  ctx.quadraticCurveTo(0, -len * 0.08, -len * 0.18, -len * 0.13);
  ctx.fill();
  // Body and pattern.
  const h = bodyPath(ctx, len, species.body);
  ctx.fillStyle = species.colors.body;
  ctx.fill();
  drawPattern(ctx, species, len, h);
  // Gill curve and pectoral fin.
  ctx.strokeStyle = 'rgba(10,20,30,0.35)';
  ctx.lineWidth = Math.max(1.5, len * 0.016);
  ctx.beginPath();
  ctx.arc(len * 0.24, 0, len * 0.16, -1.1, 1.1);
  ctx.stroke();
  ctx.fillStyle = species.colors.fin;
  ctx.beginPath();
  ctx.ellipse(len * 0.05, len * 0.13, len * 0.13, len * 0.05, 0.7, 0, Math.PI * 2);
  ctx.fill();
  // Whiskers for catfish, lure for lanternfish, plates for sturgeon.
  if (species.family === 'Catfish') {
    ctx.strokeStyle = species.colors.stripe;
    ctx.lineWidth = Math.max(1.5, len * 0.014);
    [-1, 1].forEach((s) => {
      ctx.beginPath();
      ctx.moveTo(len * 0.46, s * len * 0.05);
      ctx.quadraticCurveTo(len * 0.66, s * len * 0.16, len * 0.78, s * len * 0.1);
      ctx.stroke();
    });
  }
  if (species.family === 'Lanternfish' || species.pattern === 'glow') {
    ctx.strokeStyle = 'rgba(20,30,40,0.6)';
    ctx.lineWidth = Math.max(1.5, len * 0.014);
    ctx.beginPath();
    ctx.moveTo(len * 0.3, -len * 0.14);
    ctx.quadraticCurveTo(len * 0.52, -len * 0.42, len * 0.66, -len * 0.3);
    ctx.stroke();
    const lure = ctx.createRadialGradient(len * 0.66, -len * 0.3, 1, len * 0.66, -len * 0.3, len * 0.16);
    lure.addColorStop(0, '#fff6cf');
    lure.addColorStop(1, 'rgba(255,214,110,0)');
    ctx.fillStyle = lure;
    ctx.beginPath();
    ctx.arc(len * 0.66, -len * 0.3, len * 0.16, 0, Math.PI * 2);
    ctx.fill();
  }
  if (species.body === 'armour') {
    ctx.fillStyle = 'rgba(230,238,248,0.5)';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(-len * 0.34 + i * len * 0.13, -h * 0.55, len * 0.028, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Eye and mouth.
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(len * 0.36, -len * 0.05, len * 0.045, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10202e';
  ctx.beginPath(); ctx.arc(len * 0.375, -len * 0.05, len * 0.024, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(10,20,30,0.55)';
  ctx.lineWidth = Math.max(1.5, len * 0.015);
  ctx.beginPath();
  ctx.arc(len * 0.47, len * 0.03, len * 0.05, 0.4, 2.4);
  ctx.stroke();
  ctx.restore();
}

// Silhouette for an unrecorded almanac slot.
export function drawFishSilhouette(ctx, x, y, len, species) {
  const ghost = {
    ...species, tier: 0, pattern: 'plain',
    colors: { body: '#26334d', belly: '#26334d', fin: '#1c2740', stripe: '#26334d' },
  };
  drawFish(ctx, x, y, len, ghost, {});
}
