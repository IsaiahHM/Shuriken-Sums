// 30 Japan-themed unlockable characters + unified Canvas renderer
(() => {
  const CHARACTERS = [
    {
      id: 'shadow_shinobi',
      name: 'Shadow Shinobi',
      price: 0,
      tier: 'Starter',
      body: '#21273b',
      head: '#232a40',
      accent: '#e03c1f',
      face: '#ffdfc4',
      scarf: '#e03c1f',
      headgear: 'headband',
      back: 'katana',
      faceStyle: 'mask',
    },
    {
      id: 'sakura_kunoichi',
      name: 'Sakura Kunoichi',
      price: 200,
      tier: 'Common',
      body: '#d85c84',
      head: '#c94c76',
      accent: '#fde0ea',
      face: '#ffe2cc',
      scarf: '#f9b8c8',
      headgear: 'sakura_pin',
      back: 'katana',
      faceStyle: 'mask',
    },
    {
      id: 'bamboo_scout',
      name: 'Bamboo Scout',
      price: 200,
      tier: 'Common',
      body: '#3b7532',
      head: '#2f6127',
      accent: '#9cd47f',
      face: '#ffdfc4',
      scarf: '#7ec462',
      headgear: 'leaf',
      back: 'scroll',
      faceStyle: 'mask',
    },
    {
      id: 'matcha_monk',
      name: 'Matcha Monk',
      price: 200,
      tier: 'Common',
      body: '#6e8c54',
      head: '#ffdfc4',
      accent: '#d9a452',
      face: '#ffdfc4',
      scarf: '#a3be7c',
      headgear: 'straw_hat',
      back: 'scroll',
      faceStyle: 'open',
    },
    {
      id: 'onigiri_kid',
      name: 'Onigiri Kid',
      price: 450,
      tier: 'Common',
      body: '#1e242b',
      head: '#ffffff',
      accent: '#e03c1f',
      face: '#ffffff',
      scarf: '#e03c1f',
      headgear: 'onigiri',
      back: 'none',
      faceStyle: 'open',
    },
    {
      id: 'shiba_inu',
      name: 'Shiba Inu',
      price: 450,
      tier: 'Common',
      body: '#e08a3c',
      head: '#e69447',
      accent: '#d6331c',
      face: '#fff1db',
      scarf: '#d6331c',
      headgear: 'shiba_ears',
      back: 'tail_curl',
      faceStyle: 'animal',
    },
    {
      id: 'maneki_neko',
      name: 'Maneki Neko',
      price: 450,
      tier: 'Common',
      body: '#fffaf2',
      head: '#fffaf2',
      accent: '#e03c1f',
      face: '#fffaf2',
      scarf: '#f5b942',
      headgear: 'cat_ears',
      back: 'tail_curl',
      faceStyle: 'cat',
    },
    {
      id: 'koi_warrior',
      name: 'Koi Warrior',
      price: 800,
      tier: 'Common',
      body: '#f26b29',
      head: '#fff9f2',
      accent: '#232a40',
      face: '#ffe2cc',
      scarf: '#ff8a47',
      headgear: 'koi_fin',
      back: 'katana',
      faceStyle: 'mask',
    },
    {
      id: 'ramen_chef',
      name: 'Ramen Chef',
      price: 800,
      tier: 'Uncommon',
      body: '#f4f7fb',
      head: '#2c2623',
      accent: '#2171b5',
      face: '#ffdfc4',
      scarf: '#ffffff',
      headgear: 'chef_band',
      back: 'scroll',
      faceStyle: 'open',
    },
    {
      id: 'daruma_doll',
      name: 'Daruma Doll',
      price: 800,
      tier: 'Uncommon',
      body: '#d6281c',
      head: '#d6281c',
      accent: '#f5c249',
      face: '#fff4de',
      scarf: '#f5c249',
      headgear: 'daruma',
      back: 'none',
      faceStyle: 'daruma',
    },
    {
      id: 'origami_crane',
      name: 'Origami Crane',
      price: 1250,
      tier: 'Uncommon',
      body: '#f4f8fc',
      head: '#ffffff',
      accent: '#e03c1f',
      face: '#ffffff',
      scarf: '#dce9f7',
      headgear: 'crane_crest',
      back: 'wings_white',
      faceStyle: 'open',
    },
    {
      id: 'kappa_kid',
      name: 'Kappa Kid',
      price: 1250,
      tier: 'Uncommon',
      body: '#4ea358',
      head: '#5eb868',
      accent: '#2f6e3a',
      face: '#9be09e',
      scarf: '#45a8d6',
      headgear: 'kappa_dish',
      back: 'shell',
      faceStyle: 'beak',
    },
    {
      id: 'tanuki_trickster',
      name: 'Tanuki Trickster',
      price: 1250,
      tier: 'Uncommon',
      body: '#8c5e3c',
      head: '#a1704a',
      accent: '#4d3320',
      face: '#f2dcc4',
      scarf: '#5ea34b',
      headgear: 'tanuki',
      back: 'tail_fluff',
      faceStyle: 'animal',
    },
    {
      id: 'sumo_yokozuna',
      name: 'Sumo Yokozuna',
      price: 1800,
      tier: 'Uncommon',
      body: '#f5cfa8',
      head: '#232126',
      accent: '#1f4e8c',
      face: '#f5cfa8',
      scarf: '#ffffff',
      headgear: 'topknot',
      back: 'none',
      faceStyle: 'open',
    },
    {
      id: 'wandering_ronin',
      name: 'Wandering Ronin',
      price: 1800,
      tier: 'Rare',
      body: '#2a5a75',
      head: '#232a40',
      accent: '#d9a452',
      face: '#ffdfc4',
      scarf: '#4b8eb0',
      headgear: 'straw_hat',
      back: 'dual_katana',
      faceStyle: 'mask',
    },
    {
      id: 'gama_frog',
      name: 'Gama Ninja Frog',
      price: 1800,
      tier: 'Rare',
      body: '#4d9448',
      head: '#5fb059',
      accent: '#e03c1f',
      face: '#d6f0b8',
      scarf: '#e03c1f',
      headgear: 'frog_eyes',
      back: 'scroll',
      faceStyle: 'open',
    },
    {
      id: 'kabuki_actor',
      name: 'Kabuki Star',
      price: 2500,
      tier: 'Rare',
      body: '#a81c28',
      head: '#ffffff',
      accent: '#f5c249',
      face: '#ffffff',
      scarf: '#d62828',
      headgear: 'kabuki_mane',
      back: 'fan',
      faceStyle: 'kabuki',
    },
    {
      id: 'snow_macaque',
      name: 'Onsen Macaque',
      price: 2500,
      tier: 'Rare',
      body: '#b5a89c',
      head: '#c7bab0',
      accent: '#e86f78',
      face: '#f7a6ab',
      scarf: '#ffffff',
      headgear: 'onsen_towel',
      back: 'tail_curl',
      faceStyle: 'animal',
    },
    {
      id: 'geisha_blossom',
      name: 'Geisha Blossom',
      price: 2500,
      tier: 'Rare',
      body: '#324880',
      head: '#1d1c26',
      accent: '#f6a9be',
      face: '#fff7f7',
      scarf: '#f6a9be',
      headgear: 'geisha_hair',
      back: 'fan',
      faceStyle: 'open',
    },
    {
      id: 'crimson_samurai',
      name: 'Crimson Samurai',
      price: 3400,
      tier: 'Rare',
      body: '#9c1f19',
      head: '#781612',
      accent: '#f5c249',
      face: '#ffdfc4',
      scarf: '#d9381e',
      headgear: 'kabuto',
      back: 'katana',
      faceStyle: 'mask',
    },
    {
      id: 'crimson_tengu',
      name: 'Mountain Tengu',
      price: 3400,
      tier: 'Epic',
      body: '#2a2833',
      head: '#d43324',
      accent: '#f5c249',
      face: '#d43324',
      scarf: '#e84938',
      headgear: 'tengu_cap',
      back: 'wings_dark',
      faceStyle: 'tengu',
    },
    {
      id: 'blue_oni',
      name: 'Azure Oni',
      price: 3400,
      tier: 'Epic',
      body: '#2b6cb0',
      head: '#3782cf',
      accent: '#f5c249',
      face: '#5ea4eb',
      scarf: '#f5c249',
      headgear: 'oni_horns',
      back: 'none',
      faceStyle: 'oni',
    },
    {
      id: 'kitsune_fox',
      name: 'Kitsune Spirit',
      price: 4600,
      tier: 'Epic',
      body: '#fff9f5',
      head: '#ffffff',
      accent: '#e03c1f',
      face: '#ffffff',
      scarf: '#f25738',
      headgear: 'fox_ears',
      back: 'tail_fluff',
      faceStyle: 'fox',
    },
    {
      id: 'yuki_onna',
      name: 'Yuki-Onna',
      price: 4600,
      tier: 'Epic',
      body: '#b8dcf7',
      head: '#1c2b45',
      accent: '#ffffff',
      face: '#eef7ff',
      scarf: '#8bcaf0',
      headgear: 'frost_crown',
      back: 'halo_ice',
      faceStyle: 'open',
    },
    {
      id: 'shogun_general',
      name: 'Golden Shogun',
      price: 4600,
      tier: 'Epic',
      body: '#1d2233',
      head: '#1a1f2e',
      accent: '#f5c249',
      face: '#ffdfc4',
      scarf: '#f5c249',
      headgear: 'kabuto_grand',
      back: 'dual_katana',
      faceStyle: 'mask',
    },
    {
      id: 'fujin_wind',
      name: 'Fujin (Wind God)',
      price: 6200,
      tier: 'Legendary',
      body: '#2e8f68',
      head: '#3db081',
      accent: '#e6fff5',
      face: '#6ad9aa',
      scarf: '#e6fff5',
      headgear: 'wind_crest',
      back: 'cloud_ring',
      faceStyle: 'oni',
    },
    {
      id: 'raijin_thunder',
      name: 'Raijin (Thunder)',
      price: 6200,
      tier: 'Legendary',
      body: '#c92a2a',
      head: '#e03c3c',
      accent: '#ffd43b',
      face: '#ff7066',
      scarf: '#ffd43b',
      headgear: 'oni_horns',
      back: 'thunder_drums',
      faceStyle: 'oni',
    },
    {
      id: 'jade_ryu',
      name: 'Jade Ryu Dragon',
      price: 6200,
      tier: 'Legendary',
      body: '#1f7a63',
      head: '#2aa183',
      accent: '#f5c249',
      face: '#8fe6cb',
      scarf: '#f5c249',
      headgear: 'dragon_horns',
      back: 'tail_dragon',
      faceStyle: 'animal',
    },
    {
      id: 'fuji_guardian',
      name: 'Fuji Guardian',
      price: 8000,
      tier: 'Legendary',
      body: '#1c65a6',
      head: '#2c8ed6',
      accent: '#ffffff',
      face: '#eef8ff',
      scarf: '#a6dbf7',
      headgear: 'fuji_crown',
      back: 'cloud_ring',
      faceStyle: 'mask',
    },
    {
      id: 'amaterasu_sun',
      name: 'Amaterasu',
      price: 8000,
      tier: 'Mythic',
      body: '#fffaf0',
      head: '#fffdf7',
      accent: '#f5b942',
      face: '#fff2e0',
      scarf: '#f05232',
      headgear: 'sun_crown',
      back: 'solar_halo',
      faceStyle: 'open',
    },
  ];

  function roundRect(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function getCharacterById(id) {
    return CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
  }

  // Draws any of the 30 characters anchored at (0, 0) = bottom center of feet
  function drawCharacter(ctx, charDef, opts = {}) {
    const facing = opts.facing || 1;
    const globalTime = opts.time || 0;
    const surprised = Boolean(opts.surprised);

    const c = charDef || CHARACTERS[0];

    // 1. Back accessories
    drawBackAccessory(ctx, c, facing, globalTime);

    // 2. Flowing scarf / ribbon tails
    if (c.scarf) {
      const wave1 = Math.sin(globalTime * 10) * 5;
      const wave2 = Math.cos(globalTime * 12) * 4;
      ctx.strokeStyle = c.scarf;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-9 * facing, -35);
      ctx.quadraticCurveTo(-24 * facing, -39 + wave1, -35 * facing, -30 + wave2);
      ctx.stroke();

      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-9 * facing, -33);
      ctx.quadraticCurveTo(-21 * facing, -29 - wave2, -30 * facing, -22 + wave1);
      ctx.stroke();
    }

    // 3. Feet
    ctx.fillStyle = '#1b1f2e';
    ctx.beginPath();
    ctx.ellipse(-8, -4, 6.2, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(8, -4, 6.2, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // 4. Torso
    ctx.fillStyle = c.body;
    roundRect(ctx, -14, -27, 28, 22, 9);
    ctx.fill();
    ctx.strokeStyle = 'rgba(20, 26, 40, 0.22)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Sash / belt
    ctx.fillStyle = c.accent;
    ctx.fillRect(-14, -14, 28, 5);

    // 5. Arms
    ctx.strokeStyle = c.body;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    if (surprised) {
      ctx.beginPath();
      ctx.moveTo(-12, -21);
      ctx.lineTo(-22, -36);
      ctx.moveTo(12, -21);
      ctx.lineTo(22, -36);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-12, -21);
      ctx.lineTo(-19, -13);
      ctx.moveTo(12, -21);
      ctx.lineTo(19, -13);
      ctx.stroke();
    }

    // 6. Head
    if (c.headgear === 'onigiri') {
      // Triangular rice ball head
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#d4dce6';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -54);
      ctx.quadraticCurveTo(19, -35, 16, -24);
      ctx.lineTo(-16, -24);
      ctx.quadraticCurveTo(-19, -35, 0, -54);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Nori seaweed bottom wrap
      ctx.fillStyle = '#1d242b';
      ctx.fillRect(-11, -30, 22, 7);
    } else {
      ctx.fillStyle = c.head;
      ctx.beginPath();
      ctx.arc(0, -37, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.beginPath();
      ctx.arc(-4, -42, 7.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // 7. Face / Mask
    drawFace(ctx, c, facing, surprised);

    // 8. Headgear / Ears / Hats
    drawHeadgear(ctx, c, facing);
  }

  function drawBackAccessory(ctx, c, facing, globalTime) {
    if (c.back === 'katana' || c.back === 'dual_katana') {
      ctx.save();
      ctx.strokeStyle = '#332b38';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-13 * facing, -33);
      ctx.lineTo(-22 * facing, -46);
      ctx.stroke();
      ctx.strokeStyle = '#e8b44c';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(-18 * facing, -36);
      ctx.lineTo(-10 * facing, -42);
      ctx.stroke();

      if (c.back === 'dual_katana') {
        ctx.strokeStyle = '#332b38';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(13 * facing, -33);
        ctx.lineTo(22 * facing, -46);
        ctx.stroke();
        ctx.strokeStyle = '#e8b44c';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(18 * facing, -36);
        ctx.lineTo(10 * facing, -42);
        ctx.stroke();
      }
      ctx.restore();
    } else if (c.back === 'scroll') {
      ctx.save();
      ctx.translate(-14 * facing, -26);
      ctx.rotate(-0.4 * facing);
      ctx.fillStyle = '#e8d5b5';
      ctx.strokeStyle = '#7a5228';
      ctx.lineWidth = 1.6;
      roundRect(ctx, -5, -14, 10, 28, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c.accent;
      ctx.fillRect(-5, -14, 10, 4);
      ctx.fillRect(-5, 10, 10, 4);
      ctx.restore();
    } else if (c.back === 'tail_curl' || c.back === 'tail_fluff' || c.back === 'tail_dragon') {
      ctx.save();
      const wag = Math.sin(globalTime * 7) * 3;
      ctx.strokeStyle = c.back === 'tail_dragon' ? c.accent : c.body;
      ctx.lineWidth = c.back === 'tail_fluff' ? 9 : 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10 * facing, -12);
      ctx.quadraticCurveTo(-24 * facing, -18 + wag, -20 * facing, -29 + wag);
      ctx.stroke();
      ctx.restore();
    } else if (c.back === 'wings_white' || c.back === 'wings_dark') {
      ctx.save();
      const flap = Math.sin(globalTime * 8) * 3;
      ctx.fillStyle = c.back === 'wings_white' ? '#eef5fc' : '#2a222b';
      ctx.strokeStyle = c.back === 'wings_white' ? '#a6c4e0' : '#120e14';
      ctx.lineWidth = 1.5;
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 8, -22);
        ctx.lineTo(dir * 27, -34 + flap);
        ctx.lineTo(dir * 22, -16 + flap);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    } else if (c.back === 'shell') {
      ctx.save();
      ctx.fillStyle = '#2f6e3a';
      ctx.strokeStyle = '#1b4723';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(-10 * facing, -18, 9, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (c.back === 'fan') {
      ctx.save();
      ctx.translate(-15 * facing, -26);
      ctx.fillStyle = c.accent;
      ctx.strokeStyle = '#7a3548';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 16, -Math.PI * 0.85, -Math.PI * 0.15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (c.back === 'halo_ice' || c.back === 'cloud_ring') {
      ctx.save();
      ctx.strokeStyle = c.back === 'halo_ice' ? 'rgba(170, 224, 255, 0.9)' : 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(0, -34, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (c.back === 'thunder_drums') {
      ctx.save();
      ctx.strokeStyle = '#ffd43b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -34, 25, Math.PI * 0.85, Math.PI * 2.15);
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        const a = Math.PI * 0.95 + (i * Math.PI * 1.1) / 4;
        const dx = Math.cos(a) * 25;
        const dy = -34 + Math.sin(a) * 25;
        ctx.fillStyle = '#ffd43b';
        ctx.strokeStyle = '#8f1d0d';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(dx, dy, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    } else if (c.back === 'solar_halo') {
      ctx.save();
      const rot = globalTime * 0.9;
      ctx.translate(0, -34);
      ctx.rotate(rot);
      const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 32);
      g.addColorStop(0, 'rgba(255, 215, 95, 0.75)');
      g.addColorStop(1, 'rgba(255, 130, 50, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#f5b942';
      ctx.lineWidth = 2.4;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI * 2) / 8;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 18, Math.sin(a) * 18);
        ctx.lineTo(Math.cos(a) * 27, Math.sin(a) * 27);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawFace(ctx, c, facing, surprised) {
    if (c.faceStyle === 'mask') {
      ctx.fillStyle = c.face;
      roundRect(ctx, -11, -38.5, 22, 9, 4.5);
      ctx.fill();
    } else if (c.faceStyle === 'daruma') {
      ctx.fillStyle = c.face;
      ctx.beginPath();
      ctx.ellipse(0, -35, 12, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      // Bold painted eyebrows
      ctx.strokeStyle = '#1b1f2e';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-9, -40);
      ctx.lineTo(-2, -38);
      ctx.moveTo(9, -40);
      ctx.lineTo(2, -38);
      ctx.stroke();
    } else if (c.faceStyle === 'animal' || c.faceStyle === 'cat' || c.faceStyle === 'fox') {
      ctx.fillStyle = c.face;
      ctx.beginPath();
      ctx.ellipse(0, -33, 12.5, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Cute nose
      ctx.fillStyle = c.faceStyle === 'fox' ? '#e03c1f' : '#2a2220';
      ctx.beginPath();
      ctx.arc(0, -31.5, 2.2, 0, Math.PI * 2);
      ctx.fill();
      if (c.faceStyle === 'fox') {
        // Red kitsune cheek marks
        ctx.strokeStyle = '#e03c1f';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-11, -33);
        ctx.lineTo(-7, -32);
        ctx.moveTo(11, -33);
        ctx.lineTo(7, -32);
        ctx.stroke();
      }
    } else if (c.faceStyle === 'beak') {
      ctx.fillStyle = '#f5c249';
      ctx.beginPath();
      ctx.moveTo(-4, -31);
      ctx.lineTo(4, -31);
      ctx.lineTo(0, -26);
      ctx.closePath();
      ctx.fill();
    } else if (c.faceStyle === 'kabuki') {
      ctx.strokeStyle = '#d62828';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-10, -39);
      ctx.lineTo(-3, -36);
      ctx.moveTo(10, -39);
      ctx.lineTo(3, -36);
      ctx.stroke();
    } else if (c.faceStyle === 'tengu') {
      ctx.fillStyle = '#b52216';
      roundRect(ctx, -2, -33, 11 * facing, 4.5, 2);
      ctx.fill();
    }

    // Eyes
    if (surprised) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-4.5, -34.5, 3.6, 0, Math.PI * 2);
      ctx.arc(4.5, -34.5, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#151926';
      ctx.beginPath();
      ctx.arc(-4.5, -34.5, 1.7, 0, Math.PI * 2);
      ctx.arc(4.5, -34.5, 1.7, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#151926';
      ctx.beginPath();
      ctx.arc(-4.5 + facing * 1.1, -34.5, 2.4, 0, Math.PI * 2);
      ctx.arc(4.5 + facing * 1.1, -34.5, 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-5.1 + facing * 1.1, -35.4, 0.85, 0, Math.PI * 2);
      ctx.arc(3.9 + facing * 1.1, -35.4, 0.85, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawHeadgear(ctx, c, facing) {
    switch (c.headgear) {
      case 'headband':
        ctx.fillStyle = c.accent;
        ctx.fillRect(-15.5, -43, 31, 5.5);
        break;
      case 'sakura_pin':
        ctx.fillStyle = c.accent;
        ctx.fillRect(-15.5, -43, 31, 4.5);
        ctx.fillStyle = '#f9b8c8';
        ctx.beginPath();
        ctx.arc(10, -45, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d64e74';
        ctx.beginPath();
        ctx.arc(10, -45, 2, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'leaf':
        ctx.fillStyle = c.accent;
        ctx.fillRect(-15.5, -43, 31, 4.5);
        ctx.fillStyle = '#6ec454';
        ctx.beginPath();
        ctx.ellipse(2, -55, 8, 4, -0.3, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'straw_hat':
        ctx.fillStyle = '#e0b86b';
        ctx.strokeStyle = '#8f6528';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-25, -44);
        ctx.quadraticCurveTo(0, -64, 25, -44);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'shiba_ears':
      case 'cat_ears':
      case 'fox_ears':
        ctx.fillStyle = c.head;
        ctx.strokeStyle = 'rgba(30,25,20,0.25)';
        ctx.lineWidth = 1.4;
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(dir * 5, -49);
          ctx.lineTo(dir * 14, -60);
          ctx.lineTo(dir * 15, -44);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = c.headgear === 'fox_ears' ? '#e03c1f' : '#f7b2c7';
          ctx.beginPath();
          ctx.moveTo(dir * 7, -49);
          ctx.lineTo(dir * 12.5, -56);
          ctx.lineTo(dir * 13, -46);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = c.head;
        }
        break;
      case 'koi_fin':
        ctx.fillStyle = '#f26b29';
        ctx.beginPath();
        ctx.moveTo(-4, -52);
        ctx.lineTo(6, -61);
        ctx.lineTo(9, -49);
        ctx.closePath();
        ctx.fill();
        break;
      case 'chef_band':
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#2171b5';
        ctx.lineWidth = 2;
        roundRect(ctx, -16, -46, 32, 7, 3);
        ctx.fill();
        ctx.stroke();
        break;
      case 'crane_crest':
        ctx.fillStyle = '#e03c1f';
        ctx.beginPath();
        ctx.arc(0, -51, 5, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'kappa_dish':
        ctx.fillStyle = '#a8e4ff';
        ctx.strokeStyle = '#3b7532';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -51, 10, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case 'tanuki':
        ctx.fillStyle = '#8c5e3c';
        ctx.beginPath();
        ctx.arc(-11, -50, 5.5, 0, Math.PI * 2);
        ctx.arc(11, -50, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5ea34b';
        ctx.beginPath();
        ctx.ellipse(0, -55, 7, 3.5, 0.2, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'topknot':
        ctx.fillStyle = '#1d1c26';
        ctx.beginPath();
        ctx.ellipse(0, -54, 6, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'frog_eyes':
        for (const dir of [-1, 1]) {
          ctx.fillStyle = '#5fb059';
          ctx.beginPath();
          ctx.arc(dir * 9, -51, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(dir * 9, -51, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#151926';
          ctx.beginPath();
          ctx.arc(dir * 9 + facing, -51, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case 'kabuki_mane':
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#d62828';
        ctx.lineWidth = 1.6;
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.arc(i * 6, -51 + Math.abs(i) * 1.5, 6, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case 'onsen_towel':
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#c5d6e6';
        ctx.lineWidth = 1.4;
        roundRect(ctx, -10, -56, 20, 7, 3);
        ctx.fill();
        ctx.stroke();
        break;
      case 'geisha_hair':
        ctx.fillStyle = '#1d1c26';
        ctx.beginPath();
        ctx.arc(0, -52, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#f5b942';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-14, -54);
        ctx.lineTo(14, -50);
        ctx.stroke();
        ctx.fillStyle = '#f6a9be';
        ctx.beginPath();
        ctx.arc(10, -50, 4, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'kabuto':
      case 'kabuto_grand':
        ctx.fillStyle = c.head;
        ctx.beginPath();
        ctx.arc(0, -41, 17.5, Math.PI, 0);
        ctx.fill();
        // Gold crescent crest (kuwagata)
        ctx.strokeStyle = '#f5c249';
        ctx.lineWidth = c.headgear === 'kabuto_grand' ? 3.5 : 2.6;
        ctx.beginPath();
        ctx.arc(0, -54, c.headgear === 'kabuto_grand' ? 12 : 9, 0.25 * Math.PI, 0.75 * Math.PI);
        ctx.stroke();
        break;
      case 'tengu_cap':
        ctx.fillStyle = '#1e1b24';
        roundRect(ctx, -6, -57, 12, 8, 2);
        ctx.fill();
        break;
      case 'oni_horns':
        ctx.fillStyle = '#fff3d6';
        ctx.strokeStyle = '#b8944f';
        ctx.lineWidth = 1.2;
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(dir * 5, -50);
          ctx.lineTo(dir * 10, -62);
          ctx.lineTo(dir * 12, -49);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        break;
      case 'frost_crown':
      case 'fuji_crown':
      case 'sun_crown':
      case 'wind_crest': {
        const crownCol =
          c.headgear === 'sun_crown'
            ? '#f5b942'
            : c.headgear === 'wind_crest'
            ? '#e6fff5'
            : '#e8f6ff';
        ctx.fillStyle = crownCol;
        ctx.beginPath();
        ctx.moveTo(-12, -49);
        ctx.lineTo(-7, -60);
        ctx.lineTo(0, -53);
        ctx.lineTo(7, -60);
        ctx.lineTo(12, -49);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 'dragon_horns':
        ctx.strokeStyle = '#f5c249';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(dir * 6, -50);
          ctx.lineTo(dir * 13, -62);
          ctx.moveTo(dir * 10, -57);
          ctx.lineTo(dir * 16, -58);
          ctx.stroke();
        }
        break;
      default:
        break;
    }
  }

  window.SHINOBI_CHARACTERS = CHARACTERS;
  window.getShinobiCharacter = getCharacterById;
  window.drawShinobiCharacter = drawCharacter;
})();
