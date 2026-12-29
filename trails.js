// Unlockable Jump Trails (unlocked via Achievements, equipped in the Shop)
(() => {
  const TRAILS = [
    {
      id: 'default_cobalt',
      name: 'Fuji Mist',
      style: 'orbs',
      colors: ['#3792db', '#7ec2f0', '#d6eeff'],
      unlockedBy: null, // Starter trail
      tier: 'Starter',
    },
    {
      id: 'sakura_petals',
      name: 'Sakura Petals',
      style: 'petals',
      colors: ['#f9b8c8', '#fde3ea', '#e86f94'],
      unlockedBy: 'ach_lvl_5',
      tier: 'Bronze',
    },
    {
      id: 'ember_flame',
      name: 'Ember Flame',
      style: 'flames',
      colors: ['#ff5722', '#ff9800', '#ffe066'],
      unlockedBy: 'ach_streak_10',
      tier: 'Bronze',
    },
    {
      id: 'cyan_clone',
      name: 'Clone Mist',
      style: 'smoke',
      colors: ['#5ad1ff', '#a8e8ff', '#eef9ff'],
      unlockedBy: 'ach_shield_save',
      tier: 'Bronze',
    },
    {
      id: 'emerald_spring',
      name: 'Bamboo Spark',
      style: 'leaves',
      colors: ['#45b557', '#8ad16d', '#d8f7b2'],
      unlockedBy: 'ach_spring_1',
      tier: 'Bronze',
    },
    {
      id: 'torii_vermilion',
      name: 'Torii Ribbon',
      style: 'ribbon',
      colors: ['#e03c1f', '#ff6e4a', '#ffd4b8'],
      unlockedBy: 'ach_lvl_25',
      tier: 'Silver',
    },
    {
      id: 'shadow_smoke',
      name: 'Shadow Smoke',
      style: 'smoke',
      colors: ['#2b3248', '#4f5b7a', '#8c99ba'],
      unlockedBy: 'ach_shield_5',
      tier: 'Silver',
    },
    {
      id: 'bamboo_leaves',
      name: 'Forest Gale',
      style: 'leaves',
      colors: ['#2f7a3e', '#5cb85c', '#a8e68c'],
      unlockedBy: 'ach_spring_10',
      tier: 'Silver',
    },
    {
      id: 'golden_scroll',
      name: 'Golden Dust',
      style: 'stars',
      colors: ['#f5b942', '#ffe07d', '#fff6d1'],
      unlockedBy: 'ach_scroll_10',
      tier: 'Silver',
    },
    {
      id: 'cobalt_frost',
      name: 'Cobalt Frost',
      style: 'diamonds',
      colors: ['#2171b5', '#78c6f7', '#ffffff'],
      unlockedBy: 'ach_div_15',
      tier: 'Silver',
    },
    {
      id: 'starlight',
      name: 'Starlight',
      style: 'stars',
      colors: ['#6b8cff', '#c4d4ff', '#fff9d6'],
      unlockedBy: 'ach_lvl_40',
      tier: 'Gold',
    },
    {
      id: 'cloud_ribbon',
      name: 'Cloud Ribbon',
      style: 'ribbon',
      colors: ['#ffffff', '#cce8fa', '#84c5f0'],
      unlockedBy: 'ach_lvl_60',
      tier: 'Gold',
    },
    {
      id: 'solar_flare',
      name: 'Solar Flare',
      style: 'flames',
      colors: ['#ff3b1f', '#ff9f1c', '#fff3a1'],
      unlockedBy: 'ach_streak_40',
      tier: 'Gold',
    },
    {
      id: 'crimson_shuriken',
      name: 'Crimson Stars',
      style: 'shurikens',
      colors: ['#d62828', '#ff6b6b', '#ffd6d6'],
      unlockedBy: 'ach_hard_30',
      tier: 'Gold',
    },
    {
      id: 'jade_wind',
      name: 'Jade Wind',
      style: 'ribbon',
      colors: ['#1f8f6b', '#4cd6a5', '#d4ffef'],
      unlockedBy: 'ach_dyn_35',
      tier: 'Gold',
    },
    {
      id: 'kitsune_foxfire',
      name: 'Kitsune Fire',
      style: 'flames',
      colors: ['#4cc9f0', '#7209b7', '#f72585'],
      unlockedBy: 'ach_shield_15',
      tier: 'Gold',
    },
    {
      id: 'midnight_lantern',
      name: 'Night Lanterns',
      style: 'orbs',
      colors: ['#ff9d3b', '#ff5938', '#fff0b8'],
      unlockedBy: 'ach_runs_75',
      tier: 'Gold',
    },
    {
      id: 'sakura_storm',
      name: 'Sakura Storm',
      style: 'petals',
      colors: ['#ff6b9d', '#ffb3cc', '#ffffff'],
      unlockedBy: 'ach_mixed_20',
      tier: 'Gold',
    },
    {
      id: 'aurora_prism',
      name: 'Aurora Prism',
      style: 'prism',
      colors: ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#9b5de5'],
      unlockedBy: 'ach_lvl_80',
      tier: 'Master',
    },
    {
      id: 'void_lightning',
      name: 'Void Lightning',
      style: 'lightning',
      colors: ['#7b2cbf', '#c77dff', '#ffffff'],
      unlockedBy: 'ach_streak_60',
      tier: 'Mythic',
    },
    {
      id: 'phantom_steel',
      name: 'Cobalt Shurikens',
      style: 'shurikens',
      colors: ['#1c65a6', '#4da6eb', '#e6f5ff'],
      unlockedBy: 'ach_hard_50',
      tier: 'Mythic',
    },
    {
      id: 'celestial_dragon',
      name: 'Celestial Dragon',
      style: 'stars',
      colors: ['#18a979', '#f5c249', '#fff5cc'],
      unlockedBy: 'ach_lvl_100',
      tier: 'Mythic',
    },
    {
      id: 'amaterasu_sun',
      name: 'Amaterasu Rays',
      style: 'diamonds',
      colors: ['#f5b942', '#ff6e3b', '#fffbe6'],
      unlockedBy: 'ach_total_2500',
      tier: 'Mythic',
    },
    {
      id: 'imperial_gold',
      name: 'Imperial Gold',
      style: 'shurikens',
      colors: ['#d99b1e', '#ffd866', '#fff9db'],
      unlockedBy: 'ach_chars_30',
      tier: 'Mythic',
    },
  ];

  function getTrailById(id) {
    return TRAILS.find((t) => t.id === id) || TRAILS[0];
  }

  function drawFourPointStar(ctx, r) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.36;
      const a = (i * Math.PI) / 4;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawMiniShuriken(ctx, r) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.32;
      const a = (i * Math.PI) / 4;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  }

  // Draws a vivid, glowing jump trail along an array of { x, y, alpha? } points (in screen coordinates)
  function drawJumpTrail(ctx, points, trailDef, time = 0, isSpringBoost = false) {
    if (!points || points.length < 2) return;
    const t = trailDef || TRAILS[0];
    const colors = isSpringBoost ? ['#45b557', '#8ad16d', '#ffd452'] : t.colors;
    const style = isSpringBoost ? 'stars' : t.style;

    // 1. Vibrant glowing energy ribbon core along the jump arc (makes ALL trails pop clearly!)
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 1; i < points.length; i++) {
      const p0 = points[i - 1];
      const p1 = points[i];
      const lifeFade = p1.alpha !== undefined ? p1.alpha : 1;
      const ratio = i / points.length;
      const alpha = ratio * lifeFade;
      if (alpha <= 0.02) continue;

      // Outer glow stroke
      ctx.strokeStyle = colors[i % colors.length];
      ctx.globalAlpha = alpha * (style === 'ribbon' || style === 'prism' ? 0.85 : 0.42);
      ctx.lineWidth =
        style === 'lightning'
          ? 4 + ratio * 4
          : style === 'ribbon' || style === 'prism'
          ? 8 + ratio * 13
          : 5 + ratio * 9;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      if (style === 'lightning') {
        const mx = (p0.x + p1.x) / 2 + Math.sin(i * 7 + time * 24) * 9;
        const my = (p0.y + p1.y) / 2 + Math.cos(i * 5 + time * 24) * 7;
        ctx.lineTo(mx, my);
      }
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();

      // Bright inner core for extra crispness
      ctx.strokeStyle = '#ffffff';
      ctx.globalAlpha = alpha * (style === 'lightning' ? 0.85 : 0.32);
      ctx.lineWidth = Math.max(2, ratio * 4.5);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Bold, crisp per-point shapes / particles
    for (let i = 0; i < points.length; i++) {
      const pt = points[i];
      const lifeFade = pt.alpha !== undefined ? pt.alpha : 1;
      const ratio = (i + 1) / points.length;
      const alpha = ratio * lifeFade;
      if (alpha <= 0.03) continue;

      const color = colors[i % colors.length];
      const size = 7.5 + ratio * 10.5;

      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.globalAlpha = Math.min(0.96, alpha * (style === 'smoke' ? 0.65 : 0.96));
      ctx.fillStyle = color;
      ctx.strokeStyle = 'rgba(20, 32, 52, 0.28)';
      ctx.lineWidth = 1.2;

      if (style === 'petals') {
        ctx.rotate(i * 0.8 + time * 3);
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.95, size * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (style === 'leaves') {
        ctx.rotate(i * 0.9 - time * 2.5);
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 1.1, size * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (style === 'stars') {
        ctx.rotate(i * 0.5 + time * 4);
        drawFourPointStar(ctx, size * 1.12);
        ctx.stroke();
      } else if (style === 'shurikens') {
        if (i % 2 === 0 || i === points.length - 1) {
          ctx.rotate(time * 12 + i * 1.1);
          drawMiniShuriken(ctx, size * 1.2);
        }
      } else if (style === 'diamonds') {
        ctx.rotate(Math.PI / 4 + i * 0.3);
        ctx.fillRect(-size * 0.58, -size * 0.58, size * 1.16, size * 1.16);
        ctx.strokeRect(-size * 0.58, -size * 0.58, size * 1.16, size * 1.16);
      } else if (style === 'flames') {
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.82, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = colors[colors.length - 1];
        ctx.globalAlpha = Math.min(0.95, alpha * 0.78);
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.44, 0, Math.PI * 2);
        ctx.fill();
      } else if (style === 'smoke') {
        ctx.beginPath();
        ctx.arc(0, 0, size * 1.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (style === 'orbs' || style === 'prism') {
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.78, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  // Draws a clean curved arc preview of a trail inside a Shop card mini-canvas
  function drawTrailPreview(ctx, w, h, trailDef) {
    ctx.clearRect(0, 0, w, h);
    const pts = [];
    const steps = 11;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const x = 16 + t * (w - 32);
      const y = h - 16 - Math.sin(t * Math.PI * 0.85) * (h - 32);
      pts.push({ x, y });
    }
    drawJumpTrail(ctx, pts, trailDef, 1.2, false);
  }

  window.SHINOBI_TRAILS = TRAILS;
  window.getShinobiTrail = getTrailById;
  window.drawShinobiTrail = drawJumpTrail;
  window.drawShinobiTrailPreview = drawTrailPreview;
})();
