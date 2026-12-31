// Procedural Graphics & Lighting Pipeline for Shuriken Sums
// Includes: 2D Value/FBM Noise, Normal Maps, Roughness Maps, Ambient Occlusion,
// HDRI Atmospheric Sky, Volumetric God Rays, Planar Water Reflection,
// Subsurface Scattering (SSS), Soft Shadows, Atmospheric Particles, & Filmic Color Grade.
(() => {
  // ==================== 1. PROCEDURAL NOISE (2D Value + FBM) ====================
  function hash2D(ix, iy) {
    let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263);
    n = (n ^ (n >>> 13)) >>> 0;
    n = Math.imul(n, 1274126177) >>> 0;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  function smoothstep(t) {
    return t * t * (3 - 2 * t);
  }

  function valueNoise2D(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = smoothstep(x - ix);
    const fy = smoothstep(y - iy);
    const a = hash2D(ix, iy);
    const b = hash2D(ix + 1, iy);
    const c = hash2D(ix, iy + 1);
    const d = hash2D(ix + 1, iy + 1);
    return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
  }

  function fbm2D(x, y, octaves = 4) {
    let val = 0;
    let amp = 0.5;
    let freq = 1;
    for (let i = 0; i < octaves; i++) {
      val += valueNoise2D(x * freq, y * freq) * amp;
      freq *= 2.02;
      amp *= 0.5;
    }
    return val;
  }

  // ==================== 2. PBR MATERIAL BAKER (Noise + Normal + Roughness + AO) ====================
  // Bakes each platform material once into an offscreen canvas using per-pixel height -> normal map,
  // roughness map, Blinn-Phong specular, subsurface bounce, and ambient occlusion.
  const materialCache = {};

  const MATERIAL_PRESETS = {
    wood: {
      baseA: [198, 134, 78],
      baseB: [132, 76, 36],
      roughMin: 0.55,
      roughMax: 0.88,
      bumpScale: 2.2,
      sssTint: [45, 22, 8],
      sssStrength: 0.08,
      heightFn: (u, v) => {
        const warp = fbm2D(u * 4.5, v * 2.2, 3) * 0.45;
        const grain = Math.sin((v * 14 + warp * 8) * Math.PI) * 0.5 + 0.5;
        const fine = valueNoise2D(u * 48, v * 12) * 0.25;
        return grain * 0.7 + fine;
      },
    },
    bamboo: {
      baseA: [122, 198, 96],
      baseB: [58, 122, 48],
      roughMin: 0.22,
      roughMax: 0.52,
      bumpScale: 2.8,
      sssTint: [110, 215, 85],
      sssStrength: 0.26, // Translucent backlit green bamboo SSS
      heightFn: (u, v) => {
        const cyl = Math.sin(v * Math.PI); // Cylindrical stalk curvature
        const fiber = valueNoise2D(u * 38, v * 6) * 0.18;
        // Two bamboo vertical joint ridges
        const node1 = Math.exp(-Math.pow((u - 0.26) * 32, 2)) * 0.65;
        const node2 = Math.exp(-Math.pow((u - 0.74) * 32, 2)) * 0.65;
        return cyl * 0.65 + fiber + node1 + node2;
      },
    },
    lacquer: {
      baseA: [228, 66, 38],
      baseB: [148, 26, 14],
      roughMin: 0.12, // Glossy Japanese urushi lacquer!
      roughMax: 0.28,
      bumpScale: 1.4,
      sssTint: [190, 42, 20],
      sssStrength: 0.14,
      heightFn: (u, v) => {
        const smooth = fbm2D(u * 5, v * 4, 3) * 0.35;
        const bevel = Math.min(1, Math.min(v * 6, (1 - v) * 6)) * 0.55;
        return bevel + smooth;
      },
    },
    stone: {
      baseA: [130, 154, 192],
      baseB: [62, 78, 108],
      roughMin: 0.7,
      roughMax: 0.96,
      bumpScale: 3.4,
      sssTint: [40, 62, 95],
      sssStrength: 0.04,
      heightFn: (u, v) => {
        const crag = fbm2D(u * 14, v * 8, 4);
        const seam1 = Math.exp(-Math.pow((u - 0.22) * 45, 2)) * -0.55;
        const seam2 = Math.exp(-Math.pow((u - 0.78) * 45, 2)) * -0.55;
        return crag + seam1 + seam2;
      },
    },
    gold: {
      baseA: [72, 62, 98],
      baseB: [28, 23, 44],
      roughMin: 0.18,
      roughMax: 0.42,
      bumpScale: 2.5,
      sssTint: [245, 194, 73],
      sssStrength: 0.18,
      heightFn: (u, v) => {
        const rim = v < 0.18 || v > 0.82 ? 0.85 : 0.35;
        const etch = fbm2D(u * 18, v * 10, 3) * 0.35;
        return rim + etch;
      },
    },
  };

  function bakeMaterialCanvas(style) {
    const preset = MATERIAL_PRESETS[style] || MATERIAL_PRESETS.wood;
    const w = 148;
    const h = 46;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const octx = off.getContext('2d');
    const img = octx.createImageData(w, h);
    const data = img.data;

    // Precompute procedural heightfield
    const heightMap = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      const v = y / (h - 1);
      for (let x = 0; x < w; x++) {
        const u = x / (w - 1);
        heightMap[y * w + x] = preset.heightFn(u, v);
      }
    }

    // Directional key light (upper-left sun) + view vector
    const lx = -0.38, ly = -0.68, lz = 0.63;
    const vx = 0, vy = 0, vz = 1;
    // Half-vector for Blinn-Phong specular driven by roughness map
    const hx = lx + vx, hy = ly + vy, hz = lz + vz;
    const hLen = Math.hypot(hx, hy, hz) || 1;
    const nhx = hx / hLen, nhy = hy / hLen, nhz = hz / hLen;

    for (let y = 0; y < h; y++) {
      const v = y / (h - 1);
      for (let x = 0; x < w; x++) {
        const u = x / (w - 1);
        const idx = y * w + x;
        const hC = heightMap[idx];

        // Derive Normal Map from heightfield gradients (Sobel-like finite differences)
        const hL = heightMap[y * w + Math.max(0, x - 1)];
        const hR = heightMap[y * w + Math.min(w - 1, x + 1)];
        const hU = heightMap[Math.max(0, y - 1) * w + x];
        const hD = heightMap[Math.min(h - 1, y + 1) * w + x];

        let nx = (hL - hR) * preset.bumpScale;
        let ny = (hU - hD) * preset.bumpScale;
        let nz = 1.0;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        nx /= nLen;
        ny /= nLen;
        nz /= nLen;

        // Roughness Map (procedural micro-variation)
        const rNoise = valueNoise2D(u * 24 + 13.7, v * 16 + 7.1);
        const roughness = preset.roughMin + (preset.roughMax - preset.roughMin) * rNoise;
        const shininess = Math.pow(2, (1 - roughness) * 7.5 + 1.5);
        const specIntensity = (1 - roughness) * 0.65;

        // Ambient Occlusion (cavity darkening + bottom underside AO + edge bevel AO)
        const avgNeighbor = (hL + hR + hU + hD) * 0.25;
        const cavityAO = Math.max(0.55, Math.min(1.0, 0.92 + (hC - avgNeighbor) * 1.4));
        const bottomAO = 1.0 - Math.pow(v, 2.2) * 0.42;
        const edgeAO = Math.min(1, Math.min(u * 14, (1 - u) * 14, 1) * 0.25 + 0.75);
        const ao = cavityAO * bottomAO * edgeAO;

        // Diffuse lighting (half-Lambert wrap for softer anime/painterly bounce)
        const ndotl = Math.max(0, nx * lx + ny * ly + nz * lz);
        const diffuse = 0.42 + ndotl * 0.62;

        // Specular highlight from roughness map
        const ndoth = Math.max(0, nx * nhx + ny * nhy + nz * nhz);
        const spec = Math.pow(ndoth, shininess) * specIntensity;

        // Subsurface Scattering wrap glow (backlit warmth on thin/top edges)
        const sssMask = Math.pow(Math.max(0, 1 - v * 1.35), 1.6) * preset.sssStrength;

        // Albedo blend using procedural height/noise
        const albedoT = Math.max(0, Math.min(1, hC * 0.78 + rNoise * 0.22));
        let r = preset.baseB[0] + (preset.baseA[0] - preset.baseB[0]) * albedoT;
        let g = preset.baseB[1] + (preset.baseA[1] - preset.baseB[1]) * albedoT;
        let b = preset.baseB[2] + (preset.baseA[2] - preset.baseB[2]) * albedoT;

        // Gold trim bands on obsidian-gold tier
        if (style === 'gold' && (v < 0.16 || v > 0.84)) {
          r = 242;
          g = 192;
          b = 74;
        }

        r = (r * diffuse + preset.sssTint[0] * sssMask + spec * 255) * ao;
        g = (g * diffuse + preset.sssTint[1] * sssMask + spec * 248) * ao;
        b = (b * diffuse + preset.sssTint[2] * sssMask + spec * 235) * ao;

        const p = idx * 4;
        data[p] = Math.max(0, Math.min(255, Math.round(r)));
        data[p + 1] = Math.max(0, Math.min(255, Math.round(g)));
        data[p + 2] = Math.max(0, Math.min(255, Math.round(b)));
        data[p + 3] = 255;
      }
    }

    octx.putImageData(img, 0, 0);
    return off;
  }

  function getPlatformTexture(style) {
    if (!materialCache[style]) {
      materialCache[style] = bakeMaterialCanvas(style);
    }
    return materialCache[style];
  }

  // ==================== 3. HDRI SKY + ATMOSPHERIC SCATTERING ====================
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpHex(hexA, hexB, t) {
    const c = Math.max(0, Math.min(1, t));
    const a = parseInt(hexA.slice(1), 16);
    const b = parseInt(hexB.slice(1), 16);
    const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, c));
    const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, c));
    const bl = Math.round(lerp(a & 255, b & 255, c));
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
  }

  function drawHDRISky(ctx, W, H, sunX, sunY, sunsetT, nightT) {
    // 4-stop HDRI atmospheric sky dome (zenith -> upper sky -> Rayleigh horizon -> ground bounce)
    const zenith = lerpHex(lerpHex('#59a6e0', '#3c4e8f', sunsetT), '#0b142b', nightT);
    const upper = lerpHex(lerpHex('#98d1f5', '#a66b8e', sunsetT), '#18274a', nightT);
    const horizon = lerpHex(lerpHex('#e4f5fe', '#f7b28b', sunsetT), '#2d3f6b', nightT);
    const low = lerpHex(lerpHex('#f7fcff', '#ffe2ba', sunsetT), '#384b78', nightT);

    const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
    skyGrad.addColorStop(0, zenith);
    skyGrad.addColorStop(0.38, upper);
    skyGrad.addColorStop(0.72, horizon);
    skyGrad.addColorStop(1, low);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);

    // HDRI Solar / Lunar Aureole (radial atmospheric scattering glow around the sun/moon)
    const aureoleR = Math.max(W, H) * 0.52;
    const aureole = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, aureoleR);
    if (nightT > 0.5) {
      aureole.addColorStop(0, `rgba(220, 238, 255, ${0.26 * nightT})`);
      aureole.addColorStop(0.45, `rgba(120, 165, 225, ${0.1 * nightT})`);
      aureole.addColorStop(1, 'rgba(20, 35, 70, 0)');
    } else {
      const warmAlpha = lerp(0.28, 0.42, sunsetT);
      aureole.addColorStop(0, `rgba(255, 238, 200, ${warmAlpha})`);
      aureole.addColorStop(0.35, `rgba(255, 165, 120, ${warmAlpha * 0.45})`);
      aureole.addColorStop(1, 'rgba(255, 200, 160, 0)');
    }
    ctx.fillStyle = aureole;
    ctx.fillRect(0, 0, W, H);
  }

  // ==================== 4. VOLUMETRIC LIGHT (GOD RAYS) ====================
  function drawVolumetricLight(ctx, W, H, sunX, sunY, time, sunsetT, nightT) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const rayCount = 5;
    const baseColor =
      nightT > 0.5
        ? [170, 205, 255]
        : sunsetT > 0.35
        ? [255, 200, 145]
        : [255, 248, 225];

    for (let i = 0; i < rayCount; i++) {
      const sway = Math.sin(time * 0.45 + i * 1.35) * 0.06;
      const angle = 0.25 + (i / (rayCount - 1)) * 1.35 + sway;
      const spread = 0.09 + (i % 2) * 0.04;
      const len = Math.max(W, H) * 1.15;
      const alpha = (0.045 + 0.025 * Math.sin(time * 0.8 + i * 2.1)) * (1 - nightT * 0.35);

      const x1 = sunX + Math.cos(angle - spread) * len;
      const y1 = sunY + Math.sin(angle - spread) * len;
      const x2 = sunX + Math.cos(angle + spread) * len;
      const y2 = sunY + Math.sin(angle + spread) * len;

      const grad = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, len * 0.85);
      grad.addColorStop(0, `rgba(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]}, ${alpha * 1.6})`);
      grad.addColorStop(0.5, `rgba(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]}, ${alpha * 0.7})`);
      grad.addColorStop(1, `rgba(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // ==================== 5. PLANAR WATER REFLECTION ====================
  function drawPlanarReflection(ctx, W, H, horizonY, sunX, sunY, sunR, fujiPeakX, fujiPeakY, fujiBaseHalfW, time, sunsetT, nightT) {
    if (horizonY >= H + 40) return;

    const lakeH = H - horizonY + 40;
    const lakeGrad = ctx.createLinearGradient(0, horizonY, 0, H);
    lakeGrad.addColorStop(0, lerpHex(lerpHex('#8ac9e8', '#c9938e', sunsetT), '#1c2d52', nightT));
    lakeGrad.addColorStop(0.45, lerpHex(lerpHex('#b8e2f7', '#e8b8a4', sunsetT), '#172542', nightT));
    lakeGrad.addColorStop(1, lerpHex(lerpHex('#d8f1fc', '#f7d6be', sunsetT), '#111b33', nightT));
    ctx.fillStyle = lakeGrad;
    ctx.fillRect(0, horizonY, W, lakeH);

    // Clipped planar mirror reflection with subtle sinusoidal wave bands
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, horizonY, W, lakeH);
    ctx.clip();

    // Reflected sun / moon with vertical glitter path
    const refSunY = horizonY + (horizonY - sunY) * 0.86;
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = lerpHex('#e84a2a', '#f7df99', nightT);
    ctx.beginPath();
    ctx.ellipse(sunX, refSunY, sunR * 0.96, sunR * 0.78, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Shimmering planar sun-column reflection strips
    ctx.save();
    for (let i = 0; i < 14; i++) {
      const t = i / 13;
      const ry = horizonY + 6 + t * (lakeH * 0.82);
      const wave = Math.sin(time * 2.8 + i * 0.9) * (6 + t * 14);
      const stripW = (1 - t * 0.55) * (sunR * 1.15);
      ctx.fillStyle = nightT > 0.5 ? 'rgba(235, 245, 255, 0.24)' : 'rgba(255, 232, 195, 0.3)';
      ctx.fillRect(sunX - stripW / 2 + wave, ry, stripW, 2.5 + t * 1.5);
    }
    ctx.restore();

    // Reflected Mount Fuji silhouette + snow peak
    const refFujiY = horizonY + (horizonY - fujiPeakY) * 0.84;
    ctx.save();
    ctx.globalAlpha = 0.38;
    ctx.fillStyle = lerpHex('#2b82c4', '#233763', nightT);
    ctx.beginPath();
    ctx.moveTo(fujiPeakX - fujiBaseHalfW * 0.92, horizonY + 2);
    ctx.lineTo(fujiPeakX - 18, refFujiY);
    ctx.lineTo(fujiPeakX + 18, refFujiY);
    ctx.lineTo(fujiPeakX + fujiBaseHalfW * 0.92, horizonY + 2);
    ctx.closePath();
    ctx.fill();

    // Reflected snow cap
    ctx.fillStyle = lerpHex('#ffffff', '#c5d8f7', nightT);
    ctx.globalAlpha = 0.34;
    ctx.beginPath();
    ctx.moveTo(fujiPeakX - 18, refFujiY);
    ctx.lineTo(fujiPeakX + 18, refFujiY);
    ctx.lineTo(fujiPeakX + 62, refFujiY - 46);
    ctx.lineTo(fujiPeakX - 62, refFujiY - 44);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Animated planar Fresnel wave scanlines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 12; i++) {
      const ry = horizonY + 12 + i * 20;
      const rx = ((i * 97 + time * (12 + (i % 3) * 5)) % (W + 120)) - 60;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + 48 + (i % 4) * 16, ry);
      ctx.stroke();
    }

    // Soft shoreline ambient occlusion shadow along water edge
    const shoreAO = ctx.createLinearGradient(0, horizonY, 0, horizonY + 18);
    shoreAO.addColorStop(0, 'rgba(10, 38, 52, 0.34)');
    shoreAO.addColorStop(1, 'rgba(10, 38, 52, 0)');
    ctx.fillStyle = shoreAO;
    ctx.fillRect(0, horizonY, W, 18);

    ctx.restore();
  }

  // ==================== 6. SUBSURFACE SCATTERING (SSS) SAKURA BLOSSOMS ====================
  function drawSakuraFlowerSSS(ctx, x, y, r, nightT) {
    ctx.save();
    ctx.translate(x, y);

    // Translucent backlit subsurface scattering halo
    const sss = ctx.createRadialGradient(0, 0, r * 0.15, 0, 0, r * 1.45);
    sss.addColorStop(0, nightT > 0.5 ? 'rgba(255, 200, 225, 0.25)' : 'rgba(255, 225, 215, 0.45)');
    sss.addColorStop(1, 'rgba(255, 190, 210, 0)');
    ctx.fillStyle = sss;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
    ctx.fill();

    // Soft translucent petals with warm backlit gradient
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 5);
      const pGrad = ctx.createRadialGradient(0, -r * 0.45, r * 0.08, 0, -r * 0.55, r * 0.65);
      pGrad.addColorStop(0, '#fff4f7'); // Translucent sunlit core
      pGrad.addColorStop(0.55, i % 2 === 0 ? '#fbd0de' : '#f7b2c7');
      pGrad.addColorStop(1, '#e88ca9');
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.55, r * 0.43, r * 0.59, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Center stamen
    ctx.fillStyle = '#d84f76';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ==================== 7. ATMOSPHERIC PARTICLES (Motes & Fireflies) ====================
  const motes = [];
  function initMotes(W, H) {
    motes.length = 0;
    for (let i = 0; i < 28; i++) {
      motes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.4 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 14,
        vy: -8 - Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function updateAndDrawMotes(ctx, W, H, dt, time, nightT) {
    if (motes.length === 0) initMotes(W, H);
    ctx.save();
    for (const m of motes) {
      m.x += (m.vx + Math.sin(time * 1.4 + m.phase) * 10) * dt;
      m.y += m.vy * dt;
      if (m.y < -10) {
        m.y = H + 10;
        m.x = Math.random() * W;
      }
      if (m.x < -10) m.x = W + 10;
      if (m.x > W + 10) m.x = -10;

      const pulse = 0.4 + 0.6 * Math.sin(time * 2.8 + m.phase);
      const glowR = m.r * (nightT > 0.4 ? 4.5 : 3.0);
      const g = ctx.createRadialGradient(m.x, m.y, 0.2, m.x, m.y, glowR);
      if (nightT > 0.4) {
        // Warm golden fireflies at night
        g.addColorStop(0, `rgba(255, 240, 150, ${0.85 * pulse})`);
        g.addColorStop(1, 'rgba(255, 200, 60, 0)');
      } else {
        // Sunlit pollen / dust motes by day
        g.addColorStop(0, `rgba(255, 252, 235, ${0.65 * pulse})`);
        g.addColorStop(1, 'rgba(255, 245, 220, 0)');
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(m.x, m.y, glowR, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ==================== 8. FILMIC COLOR GRADE & SUBTLE VIGNETTE ====================
  function drawColorGrade(ctx, W, H, sunsetT, nightT) {
    ctx.save();

    // Subtle warm-highlight / cool-shadow split-tone glaze
    const gradeGrad = ctx.createLinearGradient(0, 0, 0, H);
    if (nightT > 0.45) {
      gradeGrad.addColorStop(0, 'rgba(18, 36, 78, 0.12)');
      gradeGrad.addColorStop(1, 'rgba(255, 175, 100, 0.05)');
    } else if (sunsetT > 0.25) {
      gradeGrad.addColorStop(0, 'rgba(255, 170, 110, 0.09)');
      gradeGrad.addColorStop(1, 'rgba(42, 68, 120, 0.08)');
    } else {
      gradeGrad.addColorStop(0, 'rgba(255, 248, 232, 0.06)');
      gradeGrad.addColorStop(1, 'rgba(30, 95, 165, 0.05)');
    }
    ctx.fillStyle = gradeGrad;
    ctx.fillRect(0, 0, W, H);

    // Soft cinema vignette framing the edges without darkening gameplay pads
    const vig = ctx.createRadialGradient(
      W * 0.5,
      H * 0.48,
      Math.min(W, H) * 0.38,
      W * 0.5,
      H * 0.5,
      Math.max(W, H) * 0.78
    );
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(12, 26, 48, 0.22)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    ctx.restore();
  }

  window.gfx = {
    valueNoise2D,
    fbm2D,
    getPlatformTexture,
    drawHDRISky,
    drawVolumetricLight,
    drawPlanarReflection,
    drawSakuraFlowerSSS,
    updateAndDrawMotes,
    drawColorGrade,
  };
})();
