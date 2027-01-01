// 30 Japan-themed unlockable characters + Articulated Multi-Joint Skeletal Rig Renderer
// Inspired by athletic 3D martial-arts shinobi animation:
// Pelvis -> Spine/Torso -> Neck/Head + Puffed Upper Arms -> Wrapped Forearms -> Hands
// + Baggy Hakama Thighs -> Wrapped Shins -> Tabi Feet + Velocity-Driven Dual Headband Tails
(() => {
  const CHARACTERS = [
    {
      id: 'shadow_shinobi',
      name: 'Shadow Shinobi',
      price: 0,
      tier: 'Starter',
      body: '#221c1d',
      head: '#1c1718',
      accent: '#3b3032',
      face: '#d4b592',
      scarf: '#2c2224',
      headgear: 'headband',
      back: 'katana',
      faceStyle: 'mask',
    },
    {
      id: 'sakura_kunoichi',
      name: 'Sakura Kunoichi',
      price: 400,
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
      price: 400,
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
      price: 400,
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
      price: 900,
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
      price: 900,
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
      price: 900,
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
      price: 1600,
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
      price: 1600,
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
      price: 1600,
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
      price: 2500,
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
      price: 2500,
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
      price: 2500,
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
      price: 3600,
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
      price: 3600,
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
      price: 3600,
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
      price: 5000,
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
      price: 5000,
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
      price: 5000,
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
      price: 6800,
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
      price: 6800,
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
      price: 6800,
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
      price: 9200,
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
      price: 9200,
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
      price: 9200,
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
      price: 12400,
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
      price: 12400,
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
      price: 12400,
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
      price: 16000,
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
      price: 16000,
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

  // ==================== GEOMETRY & COLOR HELPERS ====================
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function shadeHex(hex, factor) {
    if (!hex || hex[0] !== '#' || hex.length !== 7) return hex;
    const n = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * factor)));
    const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * factor)));
    const b = Math.max(0, Math.min(255, Math.round((n & 255) * factor)));
    return `rgb(${r},${g},${b})`;
  }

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

  // ==================== ARTICULATED POSE SOLVER ====================
  // Angles are in radians relative to straight-down (0 = down, + = forward in facing dir, - = back).
  // Torso lean: 0 = upright, + = leaning forward toward facing direction.
  function lerpPose(a, b, t) {
    const k = Math.max(0, Math.min(1, t));
    const out = {};
    for (const key in a) {
      out[key] = lerp(a[key], b[key], k);
    }
    return out;
  }

  // 1. Ready athletic stance: soft knees, ~12-14° lean, lead arm forward-low, rear elbow bent
  const POSE_READY = {
    hipY: -26,
    torsoLean: 0.22,
    headPitch: -0.1,
    lThigh: 0.42,
    lKnee: -0.78,
    rThigh: -0.34,
    rKnee: -0.52,
    lShoulder: 0.55,
    lElbow: 0.65,
    rShoulder: -0.45,
    rElbow: 1.15,
  };

  // 2. Deep landing guard crouch: hips low, ~90° knees, 48° torso pitch, fists raised in chest/face guard
  const POSE_LAND_CROUCH = {
    hipY: -17,
    torsoLean: 0.82,
    headPitch: -0.38,
    lThigh: 1.12,
    lKnee: -1.78,
    rThigh: -0.45,
    rKnee: -1.35,
    lShoulder: 0.88,
    lElbow: 1.55,
    rShoulder: 0.58,
    rElbow: 1.65,
  };

  // 3. Explosive jump takeoff stretch: arms driven high overhead, lead knee drives up, rear leg extends back
  const POSE_TAKEOFF = {
    hipY: -33,
    torsoLean: 0.12,
    headPitch: -0.15,
    lThigh: 1.48,
    lKnee: -1.55,
    rThigh: -0.62,
    rKnee: -0.18,
    lShoulder: 2.68,
    lElbow: 0.42,
    rShoulder: 2.38,
    rElbow: 0.55,
  };

  // 4. Mid-air dynamic tuck / front-flip: athletic split-tuck, arms reaching forward/inward
  const POSE_TUCK = {
    hipY: -27,
    torsoLean: 0.52,
    headPitch: 0.28,
    lThigh: 1.68,
    lKnee: -2.05,
    rThigh: 0.95,
    rKnee: -1.85,
    lShoulder: 1.35,
    lElbow: 1.25,
    rShoulder: 0.95,
    rElbow: 1.45,
  };

  // 5. Pre-landing reach (uncoiling legs down to meet the pad)
  const POSE_PRELAND = {
    hipY: -29,
    torsoLean: 0.38,
    headPitch: -0.12,
    lThigh: 0.58,
    lKnee: -0.48,
    rThigh: -0.18,
    rKnee: -0.65,
    lShoulder: 1.15,
    lElbow: 0.85,
    rShoulder: -0.35,
    rElbow: 0.95,
  };

  function computePose(opts) {
    const state = opts.state || 'ready';
    const time = opts.time || 0;
    const jumpT = opts.jumpT || 0;
    const landT = opts.landT !== undefined ? opts.landT : 1;

    if (state === 'preview') {
      return {
        ...POSE_READY,
        hipY: -26,
      };
    }

    if (state === 'ready') {
      const breath = Math.sin(time * 5.2);
      const readyPose = {
        ...POSE_READY,
        hipY: POSE_READY.hipY + breath * 1.6,
        torsoLean: POSE_READY.torsoLean + breath * 0.04,
        lThigh: POSE_READY.lThigh + breath * 0.06,
        lKnee: POSE_READY.lKnee - breath * 0.1,
        rThigh: POSE_READY.rThigh - breath * 0.04,
        rKnee: POSE_READY.rKnee - breath * 0.08,
        lShoulder: POSE_READY.lShoulder + breath * 0.07,
        rShoulder: POSE_READY.rShoulder - breath * 0.06,
      };

      if (landT < 1) {
        const ease = 1 - Math.pow(1 - landT, 2.2);
        return lerpPose(POSE_LAND_CROUCH, readyPose, ease);
      }
      return readyPose;
    }

    if (state === 'jumping' || state === 'spring_boost') {
      if (jumpT < 0.28) {
        const k = jumpT / 0.28;
        return lerpPose(POSE_LAND_CROUCH, POSE_TAKEOFF, Math.min(1, k * 1.25));
      }
      if (jumpT < 0.76) {
        const k = (jumpT - 0.28) / 0.48;
        const tuckCurve = Math.sin(k * Math.PI);
        return lerpPose(POSE_TAKEOFF, POSE_TUCK, tuckCurve);
      }
      const k = (jumpT - 0.76) / 0.24;
      return lerpPose(POSE_TUCK, POSE_PRELAND, k);
    }

    if (state === 'shield_return') {
      return lerpPose(POSE_TUCK, POSE_PRELAND, jumpT);
    }

    // Falling: multi-joint windmill & pedaling ragdoll flail
    const w1 = Math.sin(time * 18);
    const w2 = Math.cos(time * 15);
    const w3 = Math.sin(time * 22 + 1.1);
    return {
      hipY: -26,
      torsoLean: -0.25 + w2 * 0.22,
      headPitch: -0.35 + w1 * 0.15,
      lThigh: 0.45 + w1 * 0.85,
      lKnee: -0.85 - Math.abs(w3) * 0.85,
      rThigh: 0.35 - w1 * 0.85,
      rKnee: -0.75 - Math.abs(w2) * 0.9,
      lShoulder: 2.55 + w2 * 0.65,
      lElbow: 0.55 + Math.abs(w1) * 0.75,
      rShoulder: 2.35 - w2 * 0.65,
      rElbow: 0.65 + Math.abs(w3) * 0.8,
    };
  }

  // ==================== SEGMENTED LIMB DRAWING ====================
  function drawTaperedSegment(ctx, len, rTop, rBot, color, isPuffed) {
    const dark = shadeHex(color, 0.74);
    const light = shadeHex(color, 1.22);
    const grad = ctx.createLinearGradient(-rTop, 0, rTop, 0);
    grad.addColorStop(0, dark);
    grad.addColorStop(0.35, light);
    grad.addColorStop(1, dark);

    ctx.fillStyle = grad;
    ctx.beginPath();
    if (isPuffed) {
      const bulge = Math.max(rTop, rBot) * 1.28;
      ctx.moveTo(-rTop, 0);
      ctx.quadraticCurveTo(-bulge, len * 0.62, -rBot, len);
      ctx.arc(0, len, rBot, Math.PI, 0, true);
      ctx.quadraticCurveTo(bulge, len * 0.62, rTop, 0);
      ctx.arc(0, 0, rTop, 0, Math.PI, true);
    } else {
      ctx.moveTo(-rTop, 0);
      ctx.lineTo(-rBot, len);
      ctx.arc(0, len, rBot, Math.PI, 0, true);
      ctx.lineTo(rTop, 0);
      ctx.arc(0, 0, rTop, 0, Math.PI, true);
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawLeg(ctx, hipX, hipY, thighAngle, kneeAngle, c, isBack) {
    const thighLen = 13.5;
    const shinLen = 13.5;
    const col = isBack ? shadeHex(c.body, 0.8) : c.body;
    const wrapCol = isBack ? shadeHex(c.body, 0.68) : shadeHex(c.body, 0.88);

    ctx.save();
    ctx.translate(hipX, hipY);
    ctx.rotate(-thighAngle);

    // Puffed baggy shinobi thigh (hip -> knee)
    drawTaperedSegment(ctx, thighLen, 4.4, 3.2, col, true);

    // Knee joint -> Wrapped slim shin (knee -> ankle)
    ctx.translate(0, thighLen);
    ctx.rotate(-kneeAngle);
    drawTaperedSegment(ctx, shinLen, 2.7, 2.0, wrapCol, false);

    // Subtle shin wrap bands
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-2.3, 4);
    ctx.lineTo(2.3, 5.5);
    ctx.moveTo(-2.1, 8.5);
    ctx.lineTo(2.1, 10);
    ctx.stroke();

    // Tabi foot
    ctx.translate(0, shinLen);
    ctx.fillStyle = isBack ? '#141114' : '#1d191c';
    ctx.beginPath();
    ctx.ellipse(2.2, 0.8, 4.6, 2.2, 0.08, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawArm(ctx, shX, shY, shoulderAngle, elbowAngle, c, isBack) {
    const upperLen = 10.5;
    const foreLen = 10.0;
    const col = isBack ? shadeHex(c.body, 0.78) : c.body;
    const wrapCol = isBack ? shadeHex(c.body, 0.66) : shadeHex(c.body, 0.88);
    const handCol = isBack ? shadeHex(c.face, 0.86) : c.face;

    ctx.save();
    ctx.translate(shX, shY);
    ctx.rotate(-shoulderAngle);

    // Puffed short shinobi sleeve (shoulder -> elbow)
    drawTaperedSegment(ctx, upperLen, 3.6, 2.8, col, true);

    // Elbow joint -> Slim wrapped forearm (elbow -> wrist)
    ctx.translate(0, upperLen);
    ctx.rotate(-elbowAngle);
    drawTaperedSegment(ctx, foreLen, 2.2, 1.7, wrapCol, false);

    // Tan clenched fist / hand
    ctx.translate(0, foreLen);
    ctx.fillStyle = handCol;
    ctx.beginPath();
    ctx.arc(0.4, 0.8, 2.7, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // ==================== MAIN ARTICULATED CHARACTER RENDERER ====================
  // Anchored at (0, 0) = ground contact point under feet
  function drawCharacter(ctx, charDef, opts = {}) {
    const facing = opts.facing || 1;
    const globalTime = opts.time || 0;
    const surprised = Boolean(opts.surprised);
    const c = charDef || CHARACTERS[0];
    const pose = computePose(opts);

    ctx.save();
    ctx.scale(facing, 1);

    const hipX = 0;
    const hipY = pose.hipY;
    const torsoLen = 18.5;

    // 1. Back Arm
    const shX = hipX + Math.sin(pose.torsoLean) * (torsoLen - 2);
    const shY = hipY - Math.cos(pose.torsoLean) * (torsoLen - 2);
    drawArm(ctx, shX - 1.5, shY + 1, pose.rShoulder, pose.rElbow, c, true);

    // 2. Back Leg
    drawLeg(ctx, hipX - 2, hipY, pose.rThigh, pose.rKnee, c, true);

    // 3. Back Accessories attached to torso space
    ctx.save();
    ctx.translate(hipX, hipY);
    ctx.rotate(pose.torsoLean);
    drawBackAccessory(ctx, c, globalTime);
    ctx.restore();

    // 4. Articulated Torso (fitted tunic + flared hip hem + obi sash)
    ctx.save();
    ctx.translate(hipX, hipY);
    ctx.rotate(pose.torsoLean);

    const tDark = shadeHex(c.body, 0.72);
    const tLight = shadeHex(c.body, 1.2);
    const torsoGrad = ctx.createLinearGradient(-7, 0, 7, 0);
    torsoGrad.addColorStop(0, tDark);
    torsoGrad.addColorStop(0.38, tLight);
    torsoGrad.addColorStop(1, tDark);

    ctx.fillStyle = torsoGrad;
    ctx.beginPath();
    ctx.moveTo(-6.2, -torsoLen);
    ctx.lineTo(6.2, -torsoLen);
    ctx.lineTo(5.6, -2);
    ctx.lineTo(7.8, 4.5);
    ctx.lineTo(-7.8, 4.5);
    ctx.lineTo(-5.6, -2);
    ctx.closePath();
    ctx.fill();

    // Belt / Obi sash around waist
    ctx.fillStyle = c.accent;
    ctx.fillRect(-6.0, -4.5, 12.0, 3.8);

    // Neck & Head joint
    ctx.translate(0, -torsoLen - 2);
    ctx.rotate(pose.headPitch);

    // Velocity-driven dual headband / scarf tails
    if (c.scarf) {
      const vyDrag = opts.vy ? Math.max(-18, Math.min(18, -opts.vy * 0.032)) : 0;
      const wave1 = Math.sin(globalTime * 11) * 4.5;
      const wave2 = Math.cos(globalTime * 13) * 3.8;
      ctx.strokeStyle = c.scarf;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-7.5, -10.5);
      ctx.quadraticCurveTo(-18, -12 + vyDrag * 0.6 + wave1, -27, -6 + vyDrag + wave2);
      ctx.stroke();

      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(-7.5, -9.2);
      ctx.quadraticCurveTo(-16, -6 + vyDrag * 0.7 - wave2, -23, -1 + vyDrag + wave1);
      ctx.stroke();
    }

    // Head (athletic ~1:6.5 proportional rounded cowl/head)
    const headR = 9.2;
    const headCY = -9.5;
    if (c.headgear === 'onigiri') {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#d4dce6';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, headCY - 12);
      ctx.quadraticCurveTo(13, headCY + 1, 10.5, headCY + 8.5);
      ctx.lineTo(-10.5, headCY + 8.5);
      ctx.quadraticCurveTo(-13, headCY + 1, 0, headCY - 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1d242b';
      ctx.fillRect(-7.5, headCY + 3.5, 15, 5);
    } else {
      const hGrad = ctx.createRadialGradient(-2.5, headCY - 3, 1.5, 0, headCY, headR);
      hGrad.addColorStop(0, shadeHex(c.head, 1.25));
      hGrad.addColorStop(1, shadeHex(c.head, 0.78));
      ctx.fillStyle = hGrad;
      ctx.beginPath();
      ctx.arc(0, headCY, headR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Face / Eyes / Mask
    drawFace(ctx, c, headCY, surprised);

    // Headgear / Hats / Ears / Crowns
    drawHeadgear(ctx, c, headCY);

    ctx.restore(); // end torso + head

    // 5. Front Leg
    drawLeg(ctx, hipX + 2, hipY, pose.lThigh, pose.lKnee, c, false);

    // 6. Front Arm
    drawArm(ctx, shX + 1.5, shY + 1, pose.lShoulder, pose.lElbow, c, false);

    ctx.restore();
  }

  function drawBackAccessory(ctx, c, globalTime) {
    if (c.back === 'katana' || c.back === 'dual_katana') {
      ctx.save();
      ctx.strokeStyle = '#2d2633';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(7, -2);
      ctx.lineTo(-14, -27);
      ctx.stroke();
      ctx.strokeStyle = '#e8b44c';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-12.5, -21);
      ctx.lineTo(-7, -25.5);
      ctx.stroke();
      if (c.back === 'dual_katana') {
        ctx.strokeStyle = '#2d2633';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(-6, -2);
        ctx.lineTo(13, -27);
        ctx.stroke();
        ctx.strokeStyle = '#e8b44c';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(11.5, -21);
        ctx.lineTo(6, -25.5);
        ctx.stroke();
      }
      ctx.restore();
    } else if (c.back === 'scroll') {
      ctx.save();
      ctx.translate(-9, -12);
      ctx.rotate(-0.35);
      ctx.fillStyle = '#e8d5b5';
      ctx.strokeStyle = '#7a5228';
      ctx.lineWidth = 1.3;
      roundRect(ctx, -3.5, -10, 7, 20, 2.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c.accent;
      ctx.fillRect(-3.5, -10, 7, 3);
      ctx.fillRect(-3.5, 7, 7, 3);
      ctx.restore();
    } else if (c.back === 'tail_curl' || c.back === 'tail_fluff' || c.back === 'tail_dragon') {
      ctx.save();
      const wag = Math.sin(globalTime * 7) * 2.5;
      ctx.strokeStyle = c.back === 'tail_dragon' ? c.accent : c.body;
      ctx.lineWidth = c.back === 'tail_fluff' ? 7 : 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-5, 0);
      ctx.quadraticCurveTo(-18, -4 + wag, -15, -15 + wag);
      ctx.stroke();
      ctx.restore();
    } else if (c.back === 'wings_white' || c.back === 'wings_dark') {
      ctx.save();
      const flap = Math.sin(globalTime * 8) * 3;
      ctx.fillStyle = c.back === 'wings_white' ? '#eef5fc' : '#2a222b';
      ctx.strokeStyle = c.back === 'wings_white' ? '#a6c4e0' : '#120e14';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-5, -14);
      ctx.lineTo(-24, -24 + flap);
      ctx.lineTo(-19, -8 + flap);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (c.back === 'shell') {
      ctx.save();
      ctx.fillStyle = '#2f6e3a';
      ctx.strokeStyle = '#1b4723';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(-7, -9, 6.5, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (c.back === 'fan') {
      ctx.save();
      ctx.translate(-9, -13);
      ctx.fillStyle = c.accent;
      ctx.strokeStyle = '#7a3548';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 12, -Math.PI * 0.9, -Math.PI * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (c.back === 'halo_ice' || c.back === 'cloud_ring') {
      ctx.save();
      ctx.strokeStyle = c.back === 'halo_ice' ? 'rgba(170, 224, 255, 0.9)' : 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(-2, -16, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (c.back === 'thunder_drums') {
      ctx.save();
      ctx.strokeStyle = '#ffd43b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(-2, -16, 18, Math.PI * 0.8, Math.PI * 2.1);
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        const a = Math.PI * 0.9 + (i * Math.PI * 1.1) / 4;
        ctx.fillStyle = '#ffd43b';
        ctx.strokeStyle = '#8f1d0d';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(-2 + Math.cos(a) * 18, -16 + Math.sin(a) * 18, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    } else if (c.back === 'solar_halo') {
      ctx.save();
      ctx.translate(-1, -17);
      ctx.rotate(globalTime * 0.9);
      const g = ctx.createRadialGradient(0, 0, 7, 0, 0, 24);
      g.addColorStop(0, 'rgba(255, 215, 95, 0.75)');
      g.addColorStop(1, 'rgba(255, 130, 50, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f5b942';
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI * 2) / 8;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 13, Math.sin(a) * 13);
        ctx.lineTo(Math.cos(a) * 20, Math.sin(a) * 20);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawFace(ctx, c, cy, surprised) {
    if (c.faceStyle === 'mask') {
      ctx.fillStyle = c.face;
      roundRect(ctx, -3.5, cy - 2.6, 12.2, 5.4, 2.6);
      ctx.fill();
    } else if (c.faceStyle === 'daruma') {
      ctx.fillStyle = c.face;
      ctx.beginPath();
      ctx.ellipse(2, cy + 0.5, 7, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1b1f2e';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-3, cy - 3);
      ctx.lineTo(2, cy - 1.5);
      ctx.moveTo(7, cy - 3);
      ctx.lineTo(3, cy - 1.5);
      ctx.stroke();
    } else if (c.faceStyle === 'animal' || c.faceStyle === 'cat' || c.faceStyle === 'fox') {
      ctx.fillStyle = c.face;
      ctx.beginPath();
      ctx.ellipse(2.2, cy + 1.5, 7.5, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c.faceStyle === 'fox' ? '#e03c1f' : '#2a2220';
      ctx.beginPath();
      ctx.arc(5.5, cy + 1.8, 1.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (c.faceStyle === 'beak') {
      ctx.fillStyle = '#f5c249';
      ctx.beginPath();
      ctx.moveTo(5, cy + 0.5);
      ctx.lineTo(11, cy + 2.5);
      ctx.lineTo(5, cy + 4.2);
      ctx.closePath();
      ctx.fill();
    } else if (c.faceStyle === 'kabuki') {
      ctx.strokeStyle = '#d62828';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-2, cy - 3);
      ctx.lineTo(3, cy - 1.2);
      ctx.moveTo(8, cy - 3);
      ctx.lineTo(4.5, cy - 1.2);
      ctx.stroke();
    } else if (c.faceStyle === 'tengu') {
      ctx.fillStyle = '#b52216';
      roundRect(ctx, 5, cy - 0.5, 7.5, 3, 1.4);
      ctx.fill();
    }

    const ex1 = 0.2;
    const ex2 = 5.6;
    const ey = cy;
    if (surprised) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex1, ey, 2.5, 0, Math.PI * 2);
      ctx.arc(ex2, ey, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#151926';
      ctx.beginPath();
      ctx.arc(ex1 + 0.4, ey, 1.1, 0, Math.PI * 2);
      ctx.arc(ex2 + 0.4, ey, 1.1, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(ex1, ey, 2.1, 1.6, 0, 0, Math.PI * 2);
      ctx.ellipse(ex2, ey, 2.1, 1.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#151926';
      ctx.beginPath();
      ctx.arc(ex1 + 0.6, ey, 1.1, 0, Math.PI * 2);
      ctx.arc(ex2 + 0.6, ey, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawHeadgear(ctx, c, cy) {
    switch (c.headgear) {
      case 'headband':
        ctx.fillStyle = c.accent;
        ctx.fillRect(-9.2, cy - 5.2, 18.4, 3.2);
        break;
      case 'sakura_pin':
        ctx.fillStyle = c.accent;
        ctx.fillRect(-9.2, cy - 5.2, 18.4, 2.8);
        ctx.fillStyle = '#f9b8c8';
        ctx.beginPath();
        ctx.arc(5, cy - 6.5, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d64e74';
        ctx.beginPath();
        ctx.arc(5, cy - 6.5, 1.4, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'leaf':
        ctx.fillStyle = c.accent;
        ctx.fillRect(-9.2, cy - 5.2, 18.4, 2.8);
        ctx.fillStyle = '#6ec454';
        ctx.beginPath();
        ctx.ellipse(1, cy - 11.5, 5.5, 2.6, -0.3, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'straw_hat':
        ctx.fillStyle = '#e0b86b';
        ctx.strokeStyle = '#8f6528';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-17, cy - 4.5);
        ctx.quadraticCurveTo(0, cy - 18, 17, cy - 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
      case 'shiba_ears':
      case 'cat_ears':
      case 'fox_ears':
        ctx.fillStyle = c.head;
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(dir * 2.5, cy - 7.5);
          ctx.lineTo(dir * 8.5, cy - 15.5);
          ctx.lineTo(dir * 9.5, cy - 4.5);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = c.headgear === 'fox_ears' ? '#e03c1f' : '#f7b2c7';
          ctx.beginPath();
          ctx.moveTo(dir * 4, cy - 7.5);
          ctx.lineTo(dir * 7.5, cy - 12.8);
          ctx.lineTo(dir * 8, cy - 5.5);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = c.head;
        }
        break;
      case 'koi_fin':
        ctx.fillStyle = '#f26b29';
        ctx.beginPath();
        ctx.moveTo(-3, cy - 9);
        ctx.lineTo(4, cy - 16);
        ctx.lineTo(6, cy - 7);
        ctx.closePath();
        ctx.fill();
        break;
      case 'chef_band':
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#2171b5';
        ctx.lineWidth = 1.5;
        roundRect(ctx, -9.5, cy - 6.5, 19, 4.5, 2);
        ctx.fill();
        ctx.stroke();
        break;
      case 'crane_crest':
        ctx.fillStyle = '#e03c1f';
        ctx.beginPath();
        ctx.arc(1, cy - 9, 3.2, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'kappa_dish':
        ctx.fillStyle = '#a8e4ff';
        ctx.strokeStyle = '#3b7532';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(0, cy - 9, 6.5, 2.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      case 'tanuki':
        ctx.fillStyle = '#8c5e3c';
        ctx.beginPath();
        ctx.arc(-6.5, cy - 8, 3.8, 0, Math.PI * 2);
        ctx.arc(6.5, cy - 8, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5ea34b';
        ctx.beginPath();
        ctx.ellipse(0, cy - 11, 5, 2.4, 0.2, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'topknot':
        ctx.fillStyle = '#1d1c26';
        ctx.beginPath();
        ctx.ellipse(-1, cy - 10.5, 4.2, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'frog_eyes':
        for (const ox of [-3.5, 4.5]) {
          ctx.fillStyle = '#5fb059';
          ctx.beginPath();
          ctx.arc(ox, cy - 8.5, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ox + 0.5, cy - 8.5, 2.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#151926';
          ctx.beginPath();
          ctx.arc(ox + 1.2, cy - 8.5, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case 'kabuki_mane':
        ctx.fillStyle = '#ffffff';
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.arc(i * 4, cy - 9 + Math.abs(i), 4, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case 'onsen_towel':
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#c5d6e6';
        ctx.lineWidth = 1.2;
        roundRect(ctx, -6.5, cy - 12, 13, 4.5, 2);
        ctx.fill();
        ctx.stroke();
        break;
      case 'geisha_hair':
        ctx.fillStyle = '#1d1c26';
        ctx.beginPath();
        ctx.arc(-1, cy - 9.5, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#f5b942';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-9, cy - 11);
        ctx.lineTo(9, cy - 8);
        ctx.stroke();
        break;
      case 'kabuto':
      case 'kabuto_grand':
        ctx.fillStyle = c.head;
        ctx.beginPath();
        ctx.arc(0, cy - 2.5, 10.5, Math.PI, 0);
        ctx.fill();
        ctx.strokeStyle = '#f5c249';
        ctx.lineWidth = c.headgear === 'kabuto_grand' ? 2.6 : 2;
        ctx.beginPath();
        ctx.arc(2, cy - 11, c.headgear === 'kabuto_grand' ? 8 : 6, 0.25 * Math.PI, 0.75 * Math.PI);
        ctx.stroke();
        break;
      case 'tengu_cap':
        ctx.fillStyle = '#1e1b24';
        roundRect(ctx, -4, cy - 13, 8, 5.5, 1.5);
        ctx.fill();
        break;
      case 'oni_horns':
        ctx.fillStyle = '#fff3d6';
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(dir * 3, cy - 8);
          ctx.lineTo(dir * 6.5, cy - 16);
          ctx.lineTo(dir * 8, cy - 7);
          ctx.closePath();
          ctx.fill();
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
        ctx.moveTo(-8, cy - 8);
        ctx.lineTo(-4.5, cy - 15.5);
        ctx.lineTo(0, cy - 10.5);
        ctx.lineTo(4.5, cy - 15.5);
        ctx.lineTo(8, cy - 8);
        ctx.closePath();
        ctx.fill();
        break;
      }
      case 'dragon_horns':
        ctx.strokeStyle = '#f5c249';
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        for (const dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(dir * 3.5, cy - 8);
          ctx.lineTo(dir * 8.5, cy - 16.5);
          ctx.moveTo(dir * 6.5, cy - 13);
          ctx.lineTo(dir * 10.5, cy - 13.5);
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
