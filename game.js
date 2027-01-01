(() => {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  // DOM references
  const hud = document.getElementById('hud');
  const hudScore = document.getElementById('hud-score');
  const questionSubtitle = document.getElementById('question-subtitle');
  const questionText = document.getElementById('question-text');
  const timerFill = document.getElementById('timer-fill');
  const timerText = document.getElementById('timer-text');
  const controlsHint = document.getElementById('controls-hint');

  const pillShield = document.getElementById('pill-shield');
  const pillScroll = document.getElementById('pill-scroll');
  const pillStreak = document.getElementById('pill-streak');

  const startOverlay = document.getElementById('start-overlay');
  const gameoverOverlay = document.getElementById('gameover-overlay');
  const shopOverlay = document.getElementById('shop-overlay');
  const questsOverlay = document.getElementById('quests-overlay');
  const questToast = document.getElementById('quest-toast');
  const startBest = document.getElementById('start-best');
  const startBestMode = document.getElementById('start-best-mode');
  const startCoins = document.getElementById('start-coins');
  const shopCoins = document.getElementById('shop-coins');
  const shopCount = document.getElementById('shop-count');
  const shopGrid = document.getElementById('shop-grid');
  const tabShopChars = document.getElementById('tab-shop-chars');
  const tabShopTrails = document.getElementById('tab-shop-trails');
  const questsCoins = document.getElementById('quests-coins');
  const questsBadge = document.getElementById('quests-badge');
  const questsList = document.getElementById('quests-list');
  const btnClaimAll = document.getElementById('btn-claim-all');
  const tabDaily = document.getElementById('tab-daily');
  const tabMedals = document.getElementById('tab-medals');
  const finalScore = document.getElementById('final-score');
  const finalBest = document.getElementById('final-best');
  const finalBestLabel = document.getElementById('final-best-label');
  const finalCoinsEarned = document.getElementById('final-coins-earned');
  const finalTimerLimit = document.getElementById('final-timer-limit');
  const gameoverReason = document.getElementById('gameover-reason');
  const gameoverDetail = document.getElementById('gameover-detail');

  const modeGrid = document.getElementById('mode-grid');
  const numberSection = document.getElementById('number-section');
  const numberLabel = document.getElementById('number-label');
  const numberGrid = document.getElementById('number-grid');
  const difficultySection = document.getElementById('difficulty-section');
  const difficultyGrid = document.getElementById('difficulty-grid');
  const speedGrid = document.getElementById('speed-grid');

  const btnStart = document.getElementById('btn-start');
  const btnRetry = document.getElementById('btn-retry');
  const btnChangeMode = document.getElementById('btn-change-mode');
  const btnOpenShop = document.getElementById('btn-open-shop');
  const btnCloseShop = document.getElementById('btn-close-shop');
  const btnOpenQuests = document.getElementById('btn-open-quests');
  const btnCloseQuests = document.getElementById('btn-close-quests');
  const btnMute = document.getElementById('btn-mute');
  const btnMenu = document.getElementById('btn-menu');

  // Constants
  const BASE_TIMER = 10.0;
  const TIMER_STEP_EASY = 0.05;
  const TIMER_STEP_HARD = 0.1;
  const MIN_TIMER = 1.5;
  const SCROLL_BONUS_TIME = 2.0;
  const LEVEL_SPACING = 152;
  const PAD_WIDTH = 114;
  const PAD_HEIGHT = 36;
  const STORAGE_KEY = 'shinobi_math_jump_best_by_mode_v1';
  const COINS_KEY = 'shinobi_math_jump_coins_v1';
  const OWNED_KEY = 'shinobi_math_jump_owned_chars_v1';
  const EQUIPPED_KEY = 'shinobi_math_jump_equipped_char_v1';
  const EQUIPPED_TRAIL_KEY = 'shuriken_sums_equipped_trail_v1';

  const POWERUP_META = {
    spring: { icon: '🎋', label: '+3', color: '#45b557', border: '#21632c' },
    shield: { icon: '🥷', label: 'SHIELD', color: '#2799d8', border: '#145180' },
    scroll: { icon: '📜', label: '+2s', color: '#e69b24', border: '#8f550b' },
  };

  // Game configuration
  const config = {
    mode: 'multiplication', // multiplication | addition | subtraction | division | mixed
    number: 2,              // 2..12 or 'any'
    difficulty: 'easy',     // number range for add/sub/mixed: easy | medium | hard
    speed: 'easy',          // easy (-0.05s, up to x12) | dynamic (-0.05s, ramps x5->x20) | hard (-0.10s, up to x20)
  };

  // Canvas logical dimensions
  let W = 480;
  let H = 800;
  let dpr = 1;

  // Game state
  let state = 'menu'; // menu | ready | jumping | spring_boost | shield_return | falling | gameover
  let level = 0;
  let bestScores = loadBestScores();
  let coins = loadCoins();
  let ownedChars = loadOwnedChars();
  let equippedCharId = loadEquippedChar();
  let equippedTrailId = loadEquippedTrail();
  let activeShopTab = 'chars';
  let maxTime = BASE_TIMER;
  let effectiveMaxTime = BASE_TIMER;
  let timeLeft = BASE_TIMER;
  let lastTickSecond = 4;
  let lastAnswerUsed = null;

  // Power-ups & streak
  let hasShield = false;
  let scrollBonusActive = false;
  let streak = 0;
  let nextBonusLevel = 5;

  // Camera & screen shake
  let cameraY = 0;
  let targetCameraY = 0;
  let shakeMag = 0;

  let rows = [];
  let activeRowIndex = 1;
  let hoveredPadIndex = -1;

  // Ninja state
  const ninja = {
    x: 240,
    y: 0,
    vx: 0,
    vy: 0,
    safeX: 240,
    safeY: 0,
    startX: 240,
    startY: 0,
    targetX: 240,
    targetY: 0,
    jumpT: 0,
    jumpDuration: 0.33,
    jumpPeakOffset: 115,
    facing: 1,
    rotation: 0,
    squashX: 1,
    squashY: 1,
    idlePhase: 0,
    landT: 1,
    estVy: 0,
    surprised: false,
    chosenPad: null,
    willSucceed: true,
    trail: [],
    motionGhosts: [],
    boostTargetPad: null,
  };

  // Visual effects & ambient scenery
  let particles = [];
  let smokePuffs = [];
  let decoyLogs = [];
  let floatingTexts = [];
  let petals = [];
  let clouds = [];
  let stars = [];
  let lanterns = [];
  let globalTime = 0;

  // ==================== COLOR HELPERS ====================
  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpColor(hexA, hexB, t) {
    const c = Math.max(0, Math.min(1, t));
    const a = parseInt(hexA.slice(1), 16);
    const b = parseInt(hexB.slice(1), 16);
    const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
    const r = Math.round(lerp(ar, br, c));
    const g = Math.round(lerp(ag, bg, c));
    const bl = Math.round(lerp(ab, bb, c));
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
  }

  function addShake(amount) {
    shakeMag = Math.max(shakeMag, amount);
  }

  function loadBestScores() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveBestScores() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bestScores));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getCurrentModeKey() {
    const usesNumber = config.mode === 'multiplication' || config.mode === 'division';
    if (usesNumber) {
      return `${config.mode}:${config.number}:${config.speed}`;
    }
    if (config.speed === 'dynamic') {
      return `${config.mode}:dynamic`;
    }
    return `${config.mode}:${config.difficulty}:${config.speed}`;
  }

  function getCurrentModeDisplayName() {
    const modeNames = {
      multiplication: 'Multiplication',
      addition: 'Addition',
      subtraction: 'Subtraction',
      division: 'Division',
      mixed: 'Mixed',
    };
    const rangeNames = { easy: '1–12', medium: '1–30', hard: '1–60' };
    const speedNames = { easy: 'Easy', dynamic: 'Dynamic', hard: 'Hard' };
    const speedLabel = speedNames[config.speed] || 'Easy';
    const baseName = modeNames[config.mode] || config.mode;
    if (config.mode === 'multiplication' || config.mode === 'division') {
      return `${baseName} ${config.number === 'any' ? 'Any' : config.number} · ${speedLabel}`;
    }
    if (config.speed === 'dynamic') {
      return `${baseName} · Dynamic`;
    }
    return `${baseName} (${rangeNames[config.difficulty]}) · ${speedLabel}`;
  }

  function getBestForCurrentMode() {
    return Number(bestScores[getCurrentModeKey()] || 0);
  }

  function setBestForCurrentMode(val) {
    bestScores[getCurrentModeKey()] = val;
    saveBestScores();
  }

  function loadCoins() {
    try {
      return Math.max(0, Number(localStorage.getItem(COINS_KEY) || 0));
    } catch {
      return 0;
    }
  }

  function saveCoins() {
    try {
      localStorage.setItem(COINS_KEY, String(coins));
    } catch {}
  }

  function addCoins(amount) {
    if (amount <= 0) return;
    coins += amount;
    saveCoins();
    updateCoinDisplays();
  }

  function loadOwnedChars() {
    try {
      const raw = localStorage.getItem(OWNED_KEY);
      const list = raw ? JSON.parse(raw) : ['shadow_shinobi'];
      if (!Array.isArray(list) || !list.includes('shadow_shinobi')) {
        return ['shadow_shinobi'];
      }
      return list;
    } catch {
      return ['shadow_shinobi'];
    }
  }

  function saveOwnedChars() {
    try {
      localStorage.setItem(OWNED_KEY, JSON.stringify(ownedChars));
    } catch {}
  }

  function loadEquippedChar() {
    try {
      const id = localStorage.getItem(EQUIPPED_KEY) || 'shadow_shinobi';
      return ownedChars.includes(id) ? id : 'shadow_shinobi';
    } catch {
      return 'shadow_shinobi';
    }
  }

  function saveEquippedChar() {
    try {
      localStorage.setItem(EQUIPPED_KEY, equippedCharId);
    } catch {}
  }

  function loadEquippedTrail() {
    try {
      return localStorage.getItem(EQUIPPED_TRAIL_KEY) || 'default_cobalt';
    } catch {
      return 'default_cobalt';
    }
  }

  function saveEquippedTrail() {
    try {
      localStorage.setItem(EQUIPPED_TRAIL_KEY, equippedTrailId);
    } catch {}
  }

  function updateCoinDisplays() {
    if (startCoins) startCoins.textContent = coins.toLocaleString();
    if (shopCoins) shopCoins.textContent = coins.toLocaleString();
    if (questsCoins) questsCoins.textContent = coins.toLocaleString();
  }

  let activeQuestTab = 'daily';
  let toastTimer = null;

  function showQuestToast(message) {
    if (!questToast) return;
    questToast.textContent = message;
    questToast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      questToast.classList.add('hidden');
    }, 2800);
  }

  function updateQuestsBadge() {
    if (!window.questEngine || !questsBadge) return;
    const count = window.questEngine.getUnclaimedCount();
    questsBadge.textContent = String(count);
    questsBadge.classList.toggle('hidden', count === 0);
  }

  function openQuests() {
    renderQuestsList();
    updateCoinDisplays();
    startOverlay.classList.add('hidden');
    questsOverlay.classList.remove('hidden');
  }

  function closeQuests() {
    questsOverlay.classList.add('hidden');
    startOverlay.classList.remove('hidden');
    updateCoinDisplays();
    updateQuestsBadge();
  }

  function renderQuestsList() {
    if (!window.questEngine || !questsList) return;
    questsList.innerHTML = '';

    tabDaily.classList.toggle('active', activeQuestTab === 'daily');
    tabMedals.classList.toggle('active', activeQuestTab === 'medals');

    const totalUnclaimed = window.questEngine.getTotalUnclaimedCoins();
    const unclaimedCount = window.questEngine.getUnclaimedCount();
    if (unclaimedCount >= 2) {
      btnClaimAll.textContent = `✨ Claim All Rewards (+${totalUnclaimed} 🪙)`;
      btnClaimAll.classList.remove('hidden');
    } else {
      btnClaimAll.classList.add('hidden');
    }

    if (activeQuestTab === 'daily') {
      // Daily Sweep Bonus card at top
      const sweep = window.questEngine.getDailySweepState();
      questsList.appendChild(
        buildQuestRow({
          title: '🌟 Daily Sweep Bonus',
          desc: 'Complete all 3 Daily Missions today',
          current: sweep.doneCount,
          target: sweep.total,
          reward: sweep.reward,
          completed: sweep.completed,
          claimed: sweep.claimed,
          isSweep: true,
          onClaim: () => {
            const reward = window.questEngine.claimDailySweep();
            if (reward > 0) {
              addCoins(reward);
              window.soundEngine.playPowerupCollect();
              renderQuestsList();
            }
          },
        })
      );

      for (const m of window.questEngine.getDailyMissions()) {
        questsList.appendChild(
          buildQuestRow({
            title: m.title,
            desc: m.desc,
            current: m.current,
            target: m.target,
            reward: m.reward,
            completed: m.completed,
            claimed: m.claimed,
            onClaim: () => {
              const reward = window.questEngine.claimDaily(m.id);
              if (reward > 0) {
                addCoins(reward);
                window.soundEngine.playPowerupCollect();
                renderQuestsList();
              }
            },
          })
        );
      }
    } else {
      // Sort Achievements: claimable first, then in-progress, then already claimed
      const sorted = window.questEngine.getAchievements().sort((a, b) => {
        const rank = (x) => (x.completed && !x.claimed ? 0 : !x.completed ? 1 : 2);
        return rank(a) - rank(b);
      });
      for (const a of sorted) {
        questsList.appendChild(
          buildQuestRow({
            title: `${a.icon} ${a.name}`,
            desc: a.desc,
            tier: a.tier,
            trailId: a.trailId,
            current: a.current,
            target: a.target,
            reward: a.reward,
            completed: a.completed,
            claimed: a.claimed,
            onClaim: () => {
              const reward = window.questEngine.claimAchievement(a.id);
              if (reward > 0) {
                addCoins(reward);
                window.soundEngine.playPowerupCollect();
                renderQuestsList();
              }
            },
          })
        );
      }
    }
    updateQuestsBadge();
  }

  function buildQuestRow(item) {
    const row = document.createElement('div');
    const stateClass = item.claimed ? 'claimed' : item.completed ? 'ready' : '';
    row.className = `quest-row ${item.isSweep ? 'sweep' : ''} ${stateClass}`.trim();

    const info = document.createElement('div');
    info.className = 'quest-info';

    const titleLine = document.createElement('div');
    titleLine.className = 'quest-title-line';
    const titleEl = document.createElement('span');
    titleEl.className = 'quest-title';
    titleEl.textContent = item.title;
    titleLine.appendChild(titleEl);

    if (item.tier) {
      const tierEl = document.createElement('span');
      tierEl.className = `medal-tier tier-${item.tier.toLowerCase()}`;
      tierEl.textContent = item.tier;
      titleLine.appendChild(tierEl);
    }
    info.appendChild(titleLine);

    const descEl = document.createElement('div');
    descEl.className = 'quest-desc';
    descEl.textContent = item.desc;
    info.appendChild(descEl);

    if (item.trailId && window.getShinobiTrail) {
      const tr = window.getShinobiTrail(item.trailId);
      if (tr) {
        const trailTag = document.createElement('span');
        trailTag.className = 'quest-trail-tag';
        trailTag.textContent = `✨ Unlocks Trail: ${tr.name}`;
        info.appendChild(trailTag);
      }
    }

    const progWrap = document.createElement('div');
    progWrap.className = 'quest-progress-wrap';
    const track = document.createElement('div');
    track.className = 'quest-progress-track';
    const fill = document.createElement('div');
    fill.className = 'quest-progress-fill';
    fill.style.width = `${Math.min(100, (item.current / item.target) * 100)}%`;
    track.appendChild(fill);
    const progText = document.createElement('span');
    progText.className = 'quest-progress-text';
    progText.textContent = `${item.current}/${item.target}`;
    progWrap.appendChild(track);
    progWrap.appendChild(progText);
    info.appendChild(progWrap);

    row.appendChild(info);

    const btn = document.createElement('button');
    btn.type = 'button';
    if (item.claimed) {
      btn.className = 'quest-claim-btn claimed';
      btn.textContent = '✓ Claimed';
      btn.disabled = true;
    } else if (item.completed) {
      btn.className = 'quest-claim-btn ready';
      btn.textContent = `Claim +${item.reward} 🪙`;
      btn.addEventListener('click', item.onClaim);
    } else {
      btn.className = 'quest-claim-btn locked';
      btn.textContent = `+${item.reward} 🪙`;
      btn.disabled = true;
    }
    row.appendChild(btn);

    return row;
  }

  function openShop() {
    renderShopGrid();
    updateCoinDisplays();
    startOverlay.classList.add('hidden');
    shopOverlay.classList.remove('hidden');
  }

  function closeShop() {
    shopOverlay.classList.add('hidden');
    startOverlay.classList.remove('hidden');
    updateCoinDisplays();
  }

  function renderShopGrid() {
    tabShopChars.classList.toggle('active', activeShopTab === 'chars');
    tabShopTrails.classList.toggle('active', activeShopTab === 'trails');

    if (activeShopTab === 'trails') {
      renderTrailsShopGrid();
      return;
    }

    const allChars = window.SHINOBI_CHARACTERS || [];
    shopCount.textContent = `${ownedChars.length} / ${allChars.length} Characters`;
    shopGrid.innerHTML = '';

    allChars.forEach((ch) => {
      const isOwned = ownedChars.includes(ch.id);
      const isEquipped = equippedCharId === ch.id;
      const canAfford = coins >= ch.price;

      const card = document.createElement('div');
      card.className = 'shop-item' + (isEquipped ? ' equipped' : '');

      const tierBadge = document.createElement('span');
      const tierSlug = (ch.tier || 'common').toLowerCase();
      tierBadge.className = `shop-item-tier tier-${tierSlug}`;
      tierBadge.textContent = ch.tier;
      card.appendChild(tierBadge);

      const preview = document.createElement('canvas');
      preview.className = 'shop-preview';
      preview.width = 128;
      preview.height = 128;
      const pctx = preview.getContext('2d');
      pctx.save();
      pctx.translate(64, 112);
      pctx.scale(1.45, 1.45);
      window.drawShinobiCharacter(pctx, ch, {
        facing: 1,
        time: 0.4,
        surprised: false,
        state: 'preview',
      });
      pctx.restore();
      card.appendChild(preview);

      const nameEl = document.createElement('div');
      nameEl.className = 'shop-item-name';
      nameEl.textContent = ch.name;
      card.appendChild(nameEl);

      const btn = document.createElement('button');
      btn.type = 'button';
      if (isEquipped) {
        btn.className = 'shop-action-btn equipped';
        btn.textContent = '✓ Equipped';
        btn.disabled = true;
      } else if (isOwned) {
        btn.className = 'shop-action-btn equip';
        btn.textContent = 'Equip';
        btn.addEventListener('click', () => {
          equippedCharId = ch.id;
          saveEquippedChar();
          window.soundEngine.playJump();
          renderShopGrid();
        });
      } else {
        btn.className = 'shop-action-btn buy' + (canAfford ? '' : ' cant-afford');
        btn.textContent = `🪙 ${ch.price.toLocaleString()}`;
        btn.disabled = !canAfford;
        btn.addEventListener('click', () => {
          if (coins < ch.price) return;
          coins -= ch.price;
          saveCoins();
          ownedChars.push(ch.id);
          saveOwnedChars();
          equippedCharId = ch.id;
          saveEquippedChar();
          if (window.questEngine) {
            window.questEngine.recordCharacterCount(ownedChars.length);
          }
          window.soundEngine.playPowerupCollect();
          updateCoinDisplays();
          renderShopGrid();
        });
      }
      card.appendChild(btn);
      shopGrid.appendChild(card);
    });
  }

  function renderTrailsShopGrid() {
    const allTrails = window.SHINOBI_TRAILS || [];
    const unlockedCount = window.questEngine
      ? window.questEngine.getUnlockedTrailCount()
      : 1;
    shopCount.textContent = `${unlockedCount} / ${allTrails.length} Trails Unlocked`;
    shopGrid.innerHTML = '';

    allTrails.forEach((tr) => {
      const isUnlocked = window.questEngine
        ? window.questEngine.isTrailUnlocked(tr)
        : !tr.unlockedBy;
      const isEquipped = equippedTrailId === tr.id;

      const card = document.createElement('div');
      card.className = 'shop-item' + (isEquipped ? ' equipped' : '');

      const tierBadge = document.createElement('span');
      const tierSlug = (tr.tier || 'common').toLowerCase();
      tierBadge.className = `shop-item-tier tier-${tierSlug}`;
      tierBadge.textContent = tr.tier;
      card.appendChild(tierBadge);

      const preview = document.createElement('canvas');
      preview.className = 'shop-preview-trail';
      preview.width = 156;
      preview.height = 108;
      const pctx = preview.getContext('2d');
      if (window.drawShinobiTrailPreview) {
        window.drawShinobiTrailPreview(pctx, 156, 108, tr);
      }
      card.appendChild(preview);

      const nameEl = document.createElement('div');
      nameEl.className = 'shop-item-name';
      nameEl.textContent = tr.name;
      card.appendChild(nameEl);

      if (isUnlocked) {
        const btn = document.createElement('button');
        btn.type = 'button';
        if (isEquipped) {
          btn.className = 'shop-action-btn equipped';
          btn.textContent = '✓ Equipped';
          btn.disabled = true;
        } else {
          btn.className = 'shop-action-btn equip';
          btn.textContent = 'Equip';
          btn.addEventListener('click', () => {
            equippedTrailId = tr.id;
            saveEquippedTrail();
            window.soundEngine.playJump();
            renderShopGrid();
          });
        }
        card.appendChild(btn);
      } else {
        const ach = window.questEngine && tr.unlockedBy
          ? window.questEngine.getAchievementById(tr.unlockedBy)
          : null;
        const lockEl = document.createElement('div');
        lockEl.className = 'shop-trail-lock';
        lockEl.textContent = ach ? `🔒 ${ach.name}` : '🔒 Achievement';
        card.appendChild(lockEl);
      }

      shopGrid.appendChild(card);
    });
  }

  function updateStartBestDisplay() {
    startBestMode.textContent = getCurrentModeDisplayName();
    startBest.textContent = String(getBestForCurrentMode());
    updateCoinDisplays();
  }

  // ==================== SETUP UI ====================
  function initSetupUI() {
    const numbers = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 'any'];
    numberGrid.innerHTML = '';
    numbers.forEach((n) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip' + (n === config.number ? ' active' : '');
      btn.dataset.num = String(n);
      btn.textContent = n === 'any' ? 'Any' : String(n);
      numberGrid.appendChild(btn);
    });

    modeGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      config.mode = btn.dataset.mode;
      setActiveChip(modeGrid, btn);
      updateSetupVisibility();
      updateStartBestDisplay();
    });

    numberGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      const val = btn.dataset.num;
      config.number = val === 'any' ? 'any' : Number(val);
      setActiveChip(numberGrid, btn);
      updateStartBestDisplay();
    });

    difficultyGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      config.difficulty = btn.dataset.diff;
      setActiveChip(difficultyGrid, btn);
      updateStartBestDisplay();
    });

    speedGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      config.speed = btn.dataset.speed;
      setActiveChip(speedGrid, btn);
      updateSetupVisibility();
      updateStartBestDisplay();
    });

    btnStart.addEventListener('click', startGame);
    btnRetry.addEventListener('click', startGame);
    btnChangeMode.addEventListener('click', showMenu);
    btnOpenShop.addEventListener('click', openShop);
    btnCloseShop.addEventListener('click', closeShop);
    btnOpenQuests.addEventListener('click', openQuests);
    btnCloseQuests.addEventListener('click', closeQuests);
    btnMenu.addEventListener('click', showMenu);

    tabShopChars.addEventListener('click', () => {
      activeShopTab = 'chars';
      renderShopGrid();
    });
    tabShopTrails.addEventListener('click', () => {
      activeShopTab = 'trails';
      renderShopGrid();
    });

    tabDaily.addEventListener('click', () => {
      activeQuestTab = 'daily';
      renderQuestsList();
    });
    tabMedals.addEventListener('click', () => {
      activeQuestTab = 'medals';
      renderQuestsList();
    });
    btnClaimAll.addEventListener('click', () => {
      if (!window.questEngine) return;
      const reward = window.questEngine.claimAll();
      if (reward > 0) {
        addCoins(reward);
        window.soundEngine.playPowerupCollect();
        renderQuestsList();
      }
    });

    if (window.questEngine) {
      window.questEngine.onNotify = showQuestToast;
      window.questEngine.onUpdate = updateQuestsBadge;
      window.questEngine.recordCharacterCount(ownedChars.length);
      updateQuestsBadge();
    }

    btnMute.addEventListener('click', () => {
      const muted = window.soundEngine.toggleMute();
      btnMute.textContent = muted ? '🔇' : '🔊';
    });

    updateSetupVisibility();
    updateStartBestDisplay();
  }

  function setActiveChip(container, activeBtn) {
    container.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
    activeBtn.classList.add('active');
  }

  function updateSetupVisibility() {
    const usesNumber =
      config.mode === 'multiplication' || config.mode === 'division';

    numberSection.classList.toggle('hidden', !usesNumber);
    difficultySection.classList.toggle(
      'hidden',
      usesNumber || config.speed === 'dynamic'
    );

    if (config.mode === 'multiplication') {
      numberLabel.textContent = 'Choose Number (Multiples of…)';
    } else if (config.mode === 'division') {
      numberLabel.textContent = 'Divide By…';
    }
  }

  function showMenu() {
    state = 'menu';
    updateStartBestDisplay();
    updateQuestsBadge();
    hud.classList.add('hidden');
    controlsHint.classList.add('hidden');
    gameoverOverlay.classList.add('hidden');
    shopOverlay.classList.add('hidden');
    questsOverlay.classList.add('hidden');
    startOverlay.classList.remove('hidden');
  }

  // ==================== MATH GENERATOR ====================
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function pickDistinctWrongs(correct, generatorFn, maxVal = Infinity, forbiddenFn = null) {
    const wrongs = new Set();
    let safety = 0;
    while (wrongs.size < 2 && safety < 250) {
      safety++;
      const candidate = generatorFn();
      if (
        candidate !== correct &&
        candidate >= 1 &&
        candidate <= maxVal &&
        !wrongs.has(candidate) &&
        (!forbiddenFn || !forbiddenFn(candidate))
      ) {
        wrongs.add(candidate);
      }
    }
    let offset = 1;
    while (wrongs.size < 2 && offset < 200) {
      for (const candidate of [correct - offset, correct + offset]) {
        if (
          wrongs.size < 2 &&
          candidate !== correct &&
          candidate >= 1 &&
          candidate <= maxVal &&
          !wrongs.has(candidate) &&
          (!forbiddenFn || !forbiddenFn(candidate))
        ) {
          wrongs.add(candidate);
        }
      }
      offset++;
    }
    return Array.from(wrongs);
  }

  function generateQuestion(forLevel) {
    const mode =
      config.mode === 'mixed'
        ? ['addition', 'subtraction', 'multiplication', 'division'][randInt(0, 3)]
        : config.mode;

    const isDynamic = config.speed === 'dynamic';
    // Easy: up to x12 | Hard: up to x20 | Dynamic: starts super easy (x5) and adds +1 every 3 levels up to x20
    const maxMult = isDynamic
      ? Math.min(20, 5 + Math.floor(Math.max(0, forLevel - 1) / 3))
      : config.speed === 'hard'
      ? 20
      : 12;

    if (mode === 'multiplication' && config.mode !== 'mixed') {
      const maxAnyBase = isDynamic ? Math.min(12, 4 + Math.floor(forLevel / 4)) : 12;
      const base = config.number === 'any' ? randInt(2, maxAnyBase) : config.number;
      const maxVal = base * maxMult;
      let mult = randInt(1, maxMult);
      let correct = base * mult;
      if (correct === lastAnswerUsed && maxMult > 1) {
        mult = (mult % maxMult) + 1;
        correct = base * mult;
      }
      lastAnswerUsed = correct;

      const wrongs = pickDistinctWrongs(
        correct,
        () => {
          const delta = randInt(-Math.max(4, base), Math.max(4, base));
          return correct + delta;
        },
        maxVal,
        (val) => val % base === 0
      );

      return {
        subtitle: `MULTIPLICATION ${base} (×1–×${maxMult})`,
        prompt: `Jump on a multiple of ${base}`,
        correct,
        options: shuffle([correct, wrongs[0], wrongs[1]]),
        explanation: `${correct} is a multiple of ${base} (${base} × ${mult})`,
      };
    }

    if (mode === 'multiplication') {
      const maxA = isDynamic
        ? Math.min(12, 4 + Math.floor(forLevel / 4))
        : config.difficulty === 'easy'
        ? 6
        : config.difficulty === 'medium'
        ? 10
        : 12;
      const a = randInt(2, maxA);
      const maxVal = a * maxMult;
      const b = randInt(1, maxMult);
      const correct = a * b;
      const wrongs = pickDistinctWrongs(
        correct,
        () => {
          const offsetChoices = [-a, a, -2, -1, 1, 2, -a + 1, a - 1];
          return correct + offsetChoices[randInt(0, offsetChoices.length - 1)];
        },
        maxVal
      );

      return {
        subtitle: `MULTIPLICATION (×1–×${maxMult})`,
        prompt: `${a} × ${b} = ?`,
        correct,
        options: shuffle([correct, wrongs[0], wrongs[1]]),
        explanation: `${a} × ${b} = ${correct}`,
      };
    }

    if (mode === 'division') {
      const maxDiv = isDynamic ? Math.min(12, 4 + Math.floor(forLevel / 4)) : 12;
      const divisor =
        config.mode === 'mixed'
          ? randInt(2, isDynamic ? maxDiv : config.difficulty === 'easy' ? 6 : 10)
          : config.number === 'any'
          ? randInt(2, maxDiv)
          : config.number;
      const quotient = randInt(1, maxMult);
      const dividend = divisor * quotient;
      const wrongs = pickDistinctWrongs(
        quotient,
        () => quotient + randInt(-4, 4),
        maxMult
      );

      return {
        subtitle: `DIVISION (×1–×${maxMult})`,
        prompt: `${dividend} ÷ ${divisor} = ?`,
        correct: quotient,
        options: shuffle([quotient, wrongs[0], wrongs[1]]),
        explanation: `${dividend} ÷ ${divisor} = ${quotient}`,
      };
    }

    if (mode === 'addition') {
      const cap = isDynamic
        ? Math.min(60, 4 + Math.floor(forLevel * 1.8))
        : (config.difficulty === 'easy' ? 12 : config.difficulty === 'medium' ? 30 : 60) +
          Math.min(20, Math.floor(forLevel / 2));
      const a = randInt(1, cap);
      const b = randInt(1, cap);
      const correct = a + b;
      const wrongs = pickDistinctWrongs(correct, () => {
        const d = randInt(-6, 6);
        return correct + (d === 0 ? 1 : d);
      });

      return {
        subtitle: isDynamic ? 'ADDITION · DYNAMIC' : 'ADDITION',
        prompt: `${a} + ${b} = ?`,
        correct,
        options: shuffle([correct, wrongs[0], wrongs[1]]),
        explanation: `${a} + ${b} = ${correct}`,
      };
    }

    // Subtraction
    const cap = isDynamic
      ? Math.min(70, 5 + Math.floor(forLevel * 2))
      : (config.difficulty === 'easy' ? 15 : config.difficulty === 'medium' ? 35 : 70) +
        Math.min(25, Math.floor(forLevel / 2));
    const a = randInt(Math.min(4, cap), cap);
    const b = randInt(1, Math.max(1, a - 1));
    const correct = a - b;
    const wrongs = pickDistinctWrongs(correct, () => {
      const d = randInt(-5, 5);
      return correct + (d === 0 ? 1 : d);
    });

    return {
      subtitle: isDynamic ? 'SUBTRACTION · DYNAMIC' : 'SUBTRACTION',
      prompt: `${a} − ${b} = ?`,
      correct,
      options: shuffle([correct, wrongs[0], wrongs[1]]),
      explanation: `${a} − ${b} = ${correct}`,
    };
  }

  // ==================== LEVEL & PLATFORM MANAGEMENT ====================
  // Progressive Japanese platform tiers as you climb higher:
  // 0-9: Cedar Wood | 10-19: Bamboo | 20-29: Crimson Lacquer | 30-39: Moonlit Stone | 40+: Golden Shrine
  function getPadStyle(rowLevel) {
    if (rowLevel < 10) return 'wood';
    if (rowLevel < 20) return 'bamboo';
    if (rowLevel < 30) return 'lacquer';
    if (rowLevel < 40) return 'stone';
    return 'gold';
  }

  function getPadCenters() {
    const margin = Math.max(66, W * 0.165);
    return [margin, W / 2, W - margin];
  }

  function createStartRow() {
    const startY = H - 135;
    return {
      level: 0,
      y: startY,
      question: null,
      powerup: null,
      pads: [
        {
          x: W / 2,
          y: startY,
          w: 152,
          h: 36,
          value: null,
          isCorrect: true,
          style: 'wood',
          powerup: null,
          broken: false,
          breakProgress: 0,
          bounce: 0,
        },
      ],
    };
  }

  function createMathRow(rowLevel) {
    const baseStartY = H - 135;
    const y = baseStartY - rowLevel * LEVEL_SPACING;
    const q = generateQuestion(rowLevel);
    const centers = getPadCenters();
    const style = getPadStyle(rowLevel);
    const padW = Math.min(PAD_WIDTH, (W - 44) / 3 - 8);

    // Determine if this is a Shinobi Bonus Power-Up Row (every 5-7 levels)
    let rowPowerup = null;
    if (rowLevel === nextBonusLevel) {
      const pool = ['spring', 'shield', 'scroll'];
      rowPowerup = pool[randInt(0, pool.length - 1)];
      nextBonusLevel = rowLevel + randInt(5, 7);
    }

    const pads = q.options.map((val, idx) => ({
      x: centers[idx],
      y: y + (idx === 1 ? -8 : 4),
      w: padW,
      h: PAD_HEIGHT,
      value: val,
      isCorrect: val === q.correct,
      style,
      powerup: rowPowerup, // Shown on ALL 3 pads so the math answer is never spoiled!
      broken: false,
      breakProgress: 0,
      bounce: 0,
    }));

    return {
      level: rowLevel,
      y,
      question: q,
      powerup: rowPowerup,
      pads,
    };
  }

  function ensureRowsAhead() {
    while (rows.length - activeRowIndex < 7) {
      const highestLevel = rows[rows.length - 1].level;
      rows.push(createMathRow(highestLevel + 1));
    }
    while (rows.length > 14 && activeRowIndex > 4) {
      rows.shift();
      activeRowIndex -= 1;
    }
  }

  function startGame() {
    window.soundEngine.ensureContext();
    level = 0;
    streak = 0;
    hasShield = false;
    scrollBonusActive = false;
    nextBonusLevel = randInt(5, 7);
    lastAnswerUsed = null;
    maxTime = BASE_TIMER;
    effectiveMaxTime = BASE_TIMER;
    timeLeft = BASE_TIMER;
    lastTickSecond = 4;
    hoveredPadIndex = -1;
    shakeMag = 0;

    particles = [];
    smokePuffs = [];
    decoyLogs = [];
    floatingTexts = [];

    rows = [createStartRow()];
    activeRowIndex = 1;
    for (let i = 1; i <= 7; i++) {
      rows.push(createMathRow(i));
    }

    const startPad = rows[0].pads[0];
    ninja.x = startPad.x;
    ninja.y = startPad.y - startPad.h / 2;
    ninja.safeX = ninja.x;
    ninja.safeY = ninja.y;
    ninja.vx = 0;
    ninja.vy = 0;
    ninja.rotation = 0;
    ninja.squashX = 1;
    ninja.squashY = 1;
    ninja.landT = 1;
    ninja.estVy = 0;
    ninja.surprised = false;
    ninja.trail = [];
    ninja.motionGhosts = [];
    ninja.chosenPad = null;
    ninja.boostTargetPad = null;

    cameraY = 0;
    targetCameraY = 0;

    state = 'ready';
    startOverlay.classList.add('hidden');
    gameoverOverlay.classList.add('hidden');
    hud.classList.remove('hidden');
    controlsHint.classList.remove('hidden');

    if (window.questEngine) {
      window.questEngine.recordRunStart();
    }

    syncHUD();
  }

  function syncHUD() {
    hudScore.textContent = String(level);
    const activeRow = rows[activeRowIndex];
    if (activeRow && activeRow.question) {
      questionSubtitle.textContent = activeRow.powerup
        ? `${POWERUP_META[activeRow.powerup].icon} BONUS ROW · ${activeRow.question.subtitle}`
        : activeRow.question.subtitle;
      questionText.textContent = activeRow.question.prompt;
    }

    pillShield.classList.toggle('hidden', !hasShield);
    pillScroll.classList.toggle('hidden', !scrollBonusActive);
    pillStreak.classList.toggle('hidden', streak < 3);
    if (streak >= 3) {
      pillStreak.textContent = `🔥 ${streak}x Streak`;
    }

    updateTimerUI();
  }

  function updateTimerUI() {
    const pct = Math.max(0, Math.min(1, timeLeft / effectiveMaxTime));
    timerFill.style.width = `${pct * 100}%`;
    timerText.textContent = `${Math.max(0, timeLeft).toFixed(2)}s`;
    timerFill.classList.toggle('danger', timeLeft <= 2.5);
    timerFill.classList.toggle('scroll-boost', scrollBonusActive && timeLeft > 2.5);
  }

  function setupNextLevelTimer(withScrollBonus) {
    const timerStep = config.speed === 'hard' ? TIMER_STEP_HARD : TIMER_STEP_EASY;
    maxTime = Math.max(MIN_TIMER, Number((BASE_TIMER - level * timerStep).toFixed(2)));
    scrollBonusActive = Boolean(withScrollBonus);
    effectiveMaxTime = scrollBonusActive
      ? Number((maxTime + SCROLL_BONUS_TIME).toFixed(2))
      : maxTime;
    timeLeft = effectiveMaxTime;
    lastTickSecond = 4;
  }

  // ==================== PLAYER ACTIONS ====================
  function choosePad(padIndex) {
    if (state !== 'ready') return;
    const row = rows[activeRowIndex];
    if (!row || !row.pads[padIndex] || row.pads[padIndex].broken) return;

    const pad = row.pads[padIndex];
    state = 'jumping';
    hoveredPadIndex = -1;

    ninja.safeX = ninja.x;
    ninja.safeY = ninja.y;
    ninja.startX = ninja.x;
    ninja.startY = ninja.y;
    ninja.targetX = pad.x;
    ninja.targetY = pad.y - pad.h / 2;
    ninja.jumpT = 0;
    ninja.jumpDuration = 0.33;
    ninja.jumpPeakOffset = 115;
    ninja.facing = pad.x >= ninja.x ? 1 : -1;
    ninja.chosenPad = pad;
    ninja.willSucceed = pad.isCorrect;
    ninja.squashX = 0.78;
    ninja.squashY = 1.26;

    window.soundEngine.playJump();
  }

  function triggerTimeoutMiss() {
    if (state !== 'ready') return;

    // Shadow Clone Shield saves you from timeout too!
    if (hasShield) {
      activateKawarimiSave(null, 'TIME SAVED!');
      return;
    }

    state = 'jumping';
    hoveredPadIndex = -1;
    const row = rows[activeRowIndex];

    ninja.startX = ninja.x;
    ninja.startY = ninja.y;
    const missX = ninja.x < W / 2 ? ninja.x + 52 : ninja.x - 52;
    ninja.targetX = Math.max(40, Math.min(W - 40, missX));
    ninja.targetY = row.y + 10;
    ninja.jumpT = 0;
    ninja.jumpDuration = 0.32;
    ninja.jumpPeakOffset = 80;
    ninja.facing = ninja.targetX >= ninja.x ? 1 : -1;
    ninja.chosenPad = null;
    ninja.willSucceed = false;
    ninja.surprised = true;
    ninja.trail = [];

    window.soundEngine.playJump();
  }

  function activateKawarimiSave(wrongPad, labelText) {
    hasShield = false;
    streak = 0;
    if (window.questEngine) {
      window.questEngine.recordShieldSave();
    }
    window.soundEngine.playShieldSave();
    addShake(7);

    const poofX = wrongPad ? wrongPad.x : ninja.x;
    const poofY = wrongPad ? wrongPad.y - 16 : ninja.y - 20;

    spawnSmokePoof(poofX, poofY, 16);
    decoyLogs.push({
      x: poofX,
      y: poofY,
      vx: (Math.random() - 0.5) * 90,
      vy: -130,
      rot: 0,
      vrot: (Math.random() < 0.5 ? -1 : 1) * 9,
      life: 0.9,
      maxLife: 0.9,
    });

    if (wrongPad) {
      wrongPad.broken = true;
      spawnWoodSplinters(wrongPad.x, wrongPad.y, wrongPad.style);
    }

    floatingTexts.push({
      x: poofX,
      y: poofY - 26,
      text: labelText || 'SUBSTITUTION!',
      color: '#5ad1ff',
      life: 1.0,
      maxLife: 1.0,
    });

    // Bounce ninja safely back to previous pad
    state = 'shield_return';
    ninja.startX = poofX;
    ninja.startY = poofY;
    ninja.targetX = ninja.safeX;
    ninja.targetY = ninja.safeY;
    ninja.jumpT = 0;
    ninja.jumpDuration = 0.28;
    ninja.jumpPeakOffset = 65;
    ninja.surprised = false;
    ninja.chosenPad = null;
  }

  function beginFall(reason, detail) {
    state = 'falling';
    streak = 0;
    ninja.surprised = true;
    ninja.vx = (ninja.targetX - ninja.startX) * 0.45;
    ninja.vy = -120;
    ninja.failReason = reason;
    ninja.failDetail = detail;
    addShake(9);
    window.soundEngine.playFail();
  }

  function showGameOver() {
    state = 'gameover';
    let currentBest = getBestForCurrentMode();
    if (level > currentBest) {
      currentBest = level;
      setBestForCurrentMode(currentBest);
    }

    gameoverReason.textContent = ninja.failReason || 'MISSED THE PAD!';
    gameoverDetail.textContent = ninja.failDetail || '';
    finalScore.textContent = String(level);
    finalBestLabel.textContent = `BEST (${getCurrentModeDisplayName().toUpperCase()})`;
    finalBest.textContent = String(currentBest);
    finalCoinsEarned.textContent = `+${level} 🪙`;
    finalTimerLimit.textContent = `${maxTime.toFixed(2)}s`;

    controlsHint.classList.add('hidden');
    gameoverOverlay.classList.remove('hidden');
  }

  // ==================== PARTICLES & FX ====================
  function spawnBurst(x, y, colorSet, count = 14) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 75 + Math.random() * 155;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 45,
        size: 4 + Math.random() * 5,
        life: 0.55 + Math.random() * 0.35,
        maxLife: 0.9,
        color: colorSet[i % colorSet.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 8,
        petal: Math.random() < 0.65,
      });
    }
  }

  function spawnSmokePoof(x, y, count = 14) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const speed = 35 + Math.random() * 95;
      smokePuffs.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 20,
        r: 12 + Math.random() * 16,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
      });
    }
  }

  function spawnWoodSplinters(x, y, style) {
    const palette = {
      bamboo: ['#5ca34f', '#3d7635', '#9cd47f'],
      wood: ['#b87442', '#8c5128', '#d99e66'],
      lacquer: ['#d9381e', '#991d0c', '#f5c25b'],
      stone: ['#62769c', '#3c4c6b', '#b8cbe8'],
      gold: ['#f2bd42', '#262133', '#f9b8c8'],
    };
    const colors = palette[style] || palette.wood;
    for (let i = 0; i < 16; i++) {
      particles.push({
        x: x + (Math.random() - 0.5) * 70,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 230,
        vy: -70 - Math.random() * 150,
        size: 6 + Math.random() * 7,
        life: 0.7 + Math.random() * 0.3,
        maxLife: 1.0,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 12,
        petal: false,
      });
    }
  }

  function initAmbientElements() {
    petals = [];
    for (let i = 0; i < 24; i++) {
      petals.push({
        x: Math.random() * W,
        y: Math.random() * H,
        size: 4 + Math.random() * 4.5,
        vx: -12 - Math.random() * 18,
        vy: 18 + Math.random() * 24,
        swayPhase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 2.2,
        alpha: 0.55 + Math.random() * 0.4,
      });
    }

    clouds = [
      { x: 0.14, y: 0.18, s: 1.05, speed: 5 },
      { x: 0.78, y: 0.14, s: 0.9, speed: 3.5 },
      { x: 0.48, y: 0.28, s: 0.75, speed: 4.2 },
    ];

    stars = [];
    for (let i = 0; i < 42; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random() * 0.65,
        r: 1 + Math.random() * 1.8,
        twinkle: Math.random() * Math.PI * 2,
      });
    }

    lanterns = [];
    for (let i = 0; i < 7; i++) {
      lanterns.push({
        x: 0.08 + Math.random() * 0.84,
        y: Math.random(),
        vy: 0.02 + Math.random() * 0.025,
        sway: Math.random() * Math.PI * 2,
        scale: 0.7 + Math.random() * 0.55,
      });
    }
  }

  // ==================== UPDATE LOOP ====================
  function update(dt) {
    globalTime += dt;

    // Decay screen shake
    if (shakeMag > 0) {
      shakeMag = Math.max(0, shakeMag - dt * 28);
    }

    // Update ambient sakura petals
    for (const p of petals) {
      p.x += (p.vx + Math.sin(globalTime * 1.6 + p.swayPhase) * 18) * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;
      if (p.y > H + 20) {
        p.y = -14;
        p.x = Math.random() * (W + 80);
      }
      if (p.x < -25) p.x = W + 20;
    }

    // Update drifting clouds
    for (const c of clouds) {
      c.x += (c.speed * dt) / Math.max(W, 300);
      if (c.x > 1.2) c.x = -0.2;
    }

    // Update floating night lanterns
    for (const l of lanterns) {
      l.y -= l.vy * dt;
      if (l.y < -0.1) {
        l.y = 1.1;
        l.x = 0.08 + Math.random() * 0.84;
      }
    }

    // Smooth camera follow
    const camSpeed = state === 'spring_boost' ? 10.5 : 8.5;
    cameraY += (targetCameraY - cameraY) * Math.min(1, dt * camSpeed);

    // Update pad bounce & break animations
    for (const row of rows) {
      for (const pad of row.pads) {
        if (pad.bounce > 0) pad.bounce = Math.max(0, pad.bounce - dt * 6);
        if (pad.broken && pad.breakProgress < 1) {
          pad.breakProgress = Math.min(1, pad.breakProgress + dt * 3.0);
        }
      }
    }

    // Update particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 390 * dt;
      p.rot += p.vrot * dt;
    }

    // Update smoke puffs
    for (let i = smokePuffs.length - 1; i >= 0; i--) {
      const s = smokePuffs[i];
      s.life -= dt;
      if (s.life <= 0) {
        smokePuffs.splice(i, 1);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.r += 22 * dt;
    }

    // Update Kawarimi decoy wooden logs
    for (let i = decoyLogs.length - 1; i >= 0; i--) {
      const d = decoyLogs[i];
      d.life -= dt;
      if (d.life <= 0) {
        decoyLogs.splice(i, 1);
        continue;
      }
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.vy += 580 * dt;
      d.rot += d.vrot * dt;
    }

    // Update floating score/callout texts
    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const ft = floatingTexts[i];
      ft.life -= dt;
      ft.y -= 52 * dt;
      if (ft.life <= 0) floatingTexts.splice(i, 1);
    }

    // Decay lingering jump trail points smoothly even after landing
    for (let i = ninja.trail.length - 1; i >= 0; i--) {
      ninja.trail[i].life -= dt;
      if (ninja.trail[i].life <= 0) {
        ninja.trail.splice(i, 1);
      }
    }

    // Directional Motion Blur ghost frames during fast movement
    if (
      state === 'jumping' ||
      state === 'spring_boost' ||
      state === 'shield_return' ||
      state === 'falling'
    ) {
      ninja.motionGhosts.push({
        x: ninja.x,
        y: ninja.y,
        rotation: ninja.rotation,
        squashX: ninja.squashX,
        squashY: ninja.squashY,
        facing: ninja.facing,
        state,
        jumpT: ninja.jumpT,
        landT: ninja.landT,
        vy: ninja.estVy,
      });
      if (ninja.motionGhosts.length > 4) ninja.motionGhosts.shift();
    } else if (ninja.motionGhosts.length > 0) {
      ninja.motionGhosts.shift();
    }

    const prevNinjaY = ninja.y;

    // Landing crouch recovery
    if (state === 'ready' && ninja.landT < 1) {
      ninja.landT = Math.min(1, ninja.landT + dt / 0.24);
    }

    // Ninja squash recovery
    ninja.squashX += (1 - ninja.squashX) * Math.min(1, dt * 13);
    ninja.squashY += (1 - ninja.squashY) * Math.min(1, dt * 13);

    if (state === 'ready') {
      ninja.idlePhase += dt * 7.2;
      timeLeft -= dt;
      updateTimerUI();

      const sec = Math.ceil(timeLeft);
      if (sec <= 3 && sec >= 1 && sec < lastTickSecond) {
        lastTickSecond = sec;
        window.soundEngine.playTick();
      }

      if (timeLeft <= 0) {
        timeLeft = 0;
        updateTimerUI();
        triggerTimeoutMiss();
      }
    } else if (state === 'jumping') {
      ninja.jumpT += dt / ninja.jumpDuration;
      const t = Math.min(1, ninja.jumpT);

      const linearY = ninja.startY + (ninja.targetY - ninja.startY) * t;
      const arc = 4 * t * (1 - t) * ninja.jumpPeakOffset;
      ninja.x = ninja.startX + (ninja.targetX - ninja.startX) * t;
      ninja.y = linearY - arc;

      ninja.rotation = ninja.willSucceed
        ? t * Math.PI * 2 * ninja.facing
        : t * Math.PI * 0.65 * ninja.facing;

      ninja.trail.push({ x: ninja.x, y: ninja.y - 18, life: 0.55, maxLife: 0.55 });
      if (ninja.trail.length > 32) ninja.trail.shift();

      if (t >= 1) {
        ninja.rotation = 0;
        if (ninja.willSucceed && ninja.chosenPad) {
          handleCorrectLanding(ninja.chosenPad);
        } else {
          handleWrongOutcome();
        }
      }
    } else if (state === 'spring_boost') {
      ninja.jumpT += dt / ninja.jumpDuration;
      const t = Math.min(1, ninja.jumpT);

      // Smooth upward super-arc
      const easeOut = 1 - Math.pow(1 - t, 2.2);
      ninja.x = ninja.startX + (ninja.targetX - ninja.startX) * easeOut;
      ninja.y = ninja.startY + (ninja.targetY - ninja.startY) * easeOut - Math.sin(t * Math.PI) * 90;
      ninja.rotation = t * Math.PI * 4 * ninja.facing;

      ninja.trail.push({ x: ninja.x, y: ninja.y - 18, life: 0.65, maxLife: 0.65 });
      if (ninja.trail.length > 42) ninja.trail.shift();

      if (Math.random() < 0.6) {
        spawnBurst(ninja.x, ninja.y - 8, ['#8ad16d', '#ffd452', '#f9b8c8'], 2);
      }

      if (t >= 1) {
        ninja.rotation = 0;
        ninja.x = ninja.targetX;
        ninja.y = ninja.targetY;
        ninja.safeX = ninja.x;
        ninja.safeY = ninja.y;
        ninja.squashX = 1.35;
        ninja.squashY = 0.68;
        ninja.landT = 0;
        if (ninja.boostTargetPad) ninja.boostTargetPad.bounce = 1;
        addShake(5);
        window.soundEngine.playLandCorrect(level);
        spawnBurst(ninja.x, ninja.y, ['#8ad16d', '#ffd452', '#f9b8c8'], 18);

        setupNextLevelTimer(false);
        state = 'ready';
        syncHUD();
      }
    } else if (state === 'shield_return') {
      ninja.jumpT += dt / ninja.jumpDuration;
      const t = Math.min(1, ninja.jumpT);

      const linearY = ninja.startY + (ninja.targetY - ninja.startY) * t;
      const arc = 4 * t * (1 - t) * ninja.jumpPeakOffset;
      ninja.x = ninja.startX + (ninja.targetX - ninja.startX) * t;
      ninja.y = linearY - arc;
      ninja.rotation = -t * Math.PI * 2 * ninja.facing;

      if (t >= 1) {
        ninja.rotation = 0;
        ninja.x = ninja.safeX;
        ninja.y = ninja.safeY;
        ninja.squashX = 1.24;
        ninja.squashY = 0.78;
        ninja.landT = 0;

        // Reset timer for a fresh second chance on this level!
        setupNextLevelTimer(false);
        state = 'ready';
        syncHUD();
      }
    } else if (state === 'falling') {
      ninja.vy += 1280 * dt;
      ninja.x += ninja.vx * dt;
      ninja.y += ninja.vy * dt;
      ninja.rotation += 6.8 * dt * ninja.facing;

      const screenY = ninja.y - cameraY;
      if (screenY > H + 110) {
        showGameOver();
      }
    }

    ninja.estVy = (ninja.y - prevNinjaY) / Math.max(dt, 0.008);
  }

  function handleCorrectLanding(pad) {
    ninja.x = ninja.targetX;
    ninja.y = ninja.targetY;
    ninja.safeX = ninja.x;
    ninja.safeY = ninja.y;
    ninja.squashX = 1.3;
    ninja.squashY = 0.72;
    ninja.landT = 0;
    pad.bounce = 1;
    addShake(2.8);

    const earnedPowerup = pad.powerup;
    level += 1;
    addCoins(1);
    streak += 1;
    activeRowIndex += 1;
    ensureRowsAhead();

    if (window.questEngine) {
      window.questEngine.recordCorrectAnswer({
        level: earnedPowerup === 'spring' ? level + 2 : level,
        streak,
        speed: config.speed,
        mode: config.mode,
        powerup: earnedPowerup,
      });
    }

    spawnBurst(ninja.x, ninja.y, ['#f9b8c8', '#fde3ea', '#e83a1e', '#f5b942'], 15);

    // Handle Bamboo Spring (+3 levels total: +1 from landing +2 super-boost!)
    if (earnedPowerup === 'spring') {
      window.soundEngine.playSpringBoost();
      addShake(6.5);

      // Advance 2 more rows and land on the correct pad of that row
      level += 2;
      addCoins(2);
      activeRowIndex += 2;
      ensureRowsAhead();

      const landingRow = rows[activeRowIndex - 1];
      const landingPad = landingRow.pads.find((p) => p.isCorrect) || landingRow.pads[1];

      floatingTexts.push({
        x: ninja.x,
        y: ninja.y - 48,
        text: '🎋 SPRING +3!',
        color: '#6bf27f',
        life: 1.0,
        maxLife: 1.0,
      });

      state = 'spring_boost';
      ninja.startX = ninja.x;
      ninja.startY = ninja.y;
      ninja.targetX = landingPad.x;
      ninja.targetY = landingPad.y - landingPad.h / 2;
      ninja.boostTargetPad = landingPad;
      ninja.jumpT = 0;
      ninja.jumpDuration = 0.52;
      ninja.facing = landingPad.x >= ninja.x ? 1 : -1;
      ninja.trail = [];

      targetCameraY = -(level * LEVEL_SPACING);
      hudScore.textContent = String(level);
      return;
    }

    // Handle Shadow Clone Shield or Slow-Time Scroll
    let grantScrollNext = false;
    if (earnedPowerup === 'shield') {
      window.soundEngine.playPowerupCollect();
      if (!hasShield) {
        hasShield = true;
        floatingTexts.push({
          x: ninja.x,
          y: ninja.y - 48,
          text: '🥷 CLONE SHIELD!',
          color: '#6ce0ff',
          life: 0.95,
          maxLife: 0.95,
        });
      } else {
        // Already holding max 1 shield — convert bonus into +2s scroll so it still feels great!
        grantScrollNext = true;
        floatingTexts.push({
          x: ninja.x,
          y: ninja.y - 48,
          text: '📜 +2.00s BONUS!',
          color: '#ffd452',
          life: 0.95,
          maxLife: 0.95,
        });
      }
    } else if (earnedPowerup === 'scroll') {
      window.soundEngine.playPowerupCollect();
      grantScrollNext = true;
      floatingTexts.push({
        x: ninja.x,
        y: ninja.y - 48,
        text: '📜 +2.00s SCROLL!',
        color: '#ffd452',
        life: 0.95,
        maxLife: 0.95,
      });
    } else {
      window.soundEngine.playLandCorrect(level);
      floatingTexts.push({
        x: ninja.x,
        y: ninja.y - 44,
        text: streak >= 5 ? `+1 🔥` : '+1',
        color: '#ffffff',
        life: 0.75,
        maxLife: 0.75,
      });
    }

    targetCameraY = -(level * LEVEL_SPACING);
    setupNextLevelTimer(grantScrollNext);
    state = 'ready';
    syncHUD();
  }

  function handleWrongOutcome() {
    // Check Shadow Clone Shield first!
    if (hasShield) {
      activateKawarimiSave(ninja.chosenPad, '🥷 SUBSTITUTION!');
      return;
    }

    const activeRow = rows[activeRowIndex];
    const q = activeRow ? activeRow.question : null;
    if (ninja.chosenPad) {
      ninja.chosenPad.broken = true;
      spawnWoodSplinters(ninja.chosenPad.x, ninja.chosenPad.y, ninja.chosenPad.style);
      beginFall(
        'WRONG ANSWER!',
        q
          ? `You jumped on ${ninja.chosenPad.value}. Correct answer: ${q.explanation}.`
          : 'Wrong pad!'
      );
    } else {
      beginFall(
        'TIME RAN OUT!',
        q ? `Time expired! Correct answer: ${q.explanation}.` : 'Time expired!'
      );
    }
  }

  // ==================== DRAWING ====================
  function drawBackground(dt) {
    // Smooth 3-stage altitude sky transition:
    // 0..14: Crisp Morning Lake (attached photo)
    // 15..29: Golden-Sakura Sunset
    // 30+: Starry Japanese Night with Lanterns
    const sunsetT = Math.max(0, Math.min(1, (level - 12) / 14));
    const nightT = Math.max(0, Math.min(1, (level - 26) / 14));

    // Parallax offset for distant scenery
    const parallaxSlow = Math.min(H * 0.55, -cameraY * 0.075);
    const parallaxMid = Math.min(H * 0.8, -cameraY * 0.15);
    const horizonY = H * 0.72 + parallaxSlow;

    const sunX = W * 0.43;
    const sunY = horizonY - H * 0.21;
    const sunR = Math.min(W, H) * 0.175;

    // 1. HDRI Atmospheric Sky Dome + Solar/Lunar Aureole
    if (window.gfx) {
      window.gfx.drawHDRISky(ctx, W, H, sunX, sunY, sunsetT, nightT);
    }

    // Twinkling stars in high-altitude night sky
    if (nightT > 0.05) {
      ctx.save();
      for (const s of stars) {
        const twinkle = 0.45 + 0.55 * Math.sin(globalTime * 2.5 + s.twinkle);
        ctx.globalAlpha = nightT * twinkle * 0.9;
        ctx.fillStyle = '#fff9e6';
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Soft rim-lit fluffy clouds
    ctx.fillStyle =
      nightT > 0.5
        ? `rgba(180, 198, 235, ${lerp(0.55, 0.18, nightT)})`
        : sunsetT > 0.2
        ? 'rgba(255, 232, 214, 0.7)'
        : 'rgba(255, 255, 255, 0.78)';
    for (const c of clouds) {
      const cx = c.x * W;
      const cy = c.y * H + parallaxSlow * 0.35;
      drawCloud(cx, cy, 34 * c.s);
    }

    // Giant Vermilion Red Sun (morphs gently toward luminous moon at very high night levels)
    ctx.save();
    const sunGrad = ctx.createRadialGradient(
      sunX - sunR * 0.2,
      sunY - sunR * 0.2,
      sunR * 0.1,
      sunX,
      sunY,
      sunR
    );
    sunGrad.addColorStop(0, lerpColor('#f45125', '#fff2c2', nightT));
    sunGrad.addColorStop(1, lerpColor('#dd2c14', '#e8c474', nightT));
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 2. Volumetric Light (Crepuscular Sunbeams / God Rays)
    if (window.gfx) {
      window.gfx.drawVolumetricLight(ctx, W, H, sunX, sunY, globalTime, sunsetT, nightT);
    }

    // Floating warm paper lanterns (chochin) during twilight & night
    if (nightT > 0.15) {
      ctx.save();
      ctx.globalAlpha = nightT * 0.88;
      for (const l of lanterns) {
        const lx = l.x * W + Math.sin(globalTime * 1.1 + l.sway) * 14;
        const ly = l.y * H;
        drawPaperLantern(lx, ly, l.scale);
      }
      ctx.restore();
    }

    // Mount Fuji
    const fujiPeakX = W * 0.48;
    const fujiPeakY = horizonY - H * 0.23;
    const fujiBaseHalfW = W * 0.46;

    const fujiGrad = ctx.createLinearGradient(fujiPeakX, fujiPeakY, fujiPeakX, horizonY);
    fujiGrad.addColorStop(0, lerpColor('#2c92d8', '#2a4173', nightT));
    fujiGrad.addColorStop(0.55, lerpColor('#1b73ba', '#1d2d57', nightT));
    fujiGrad.addColorStop(1, lerpColor('#155c9c', '#142040', nightT));
    ctx.fillStyle = fujiGrad;
    ctx.beginPath();
    ctx.moveTo(fujiPeakX - fujiBaseHalfW, horizonY);
    ctx.quadraticCurveTo(
      fujiPeakX - fujiBaseHalfW * 0.34,
      fujiPeakY + (horizonY - fujiPeakY) * 0.32,
      fujiPeakX - 20,
      fujiPeakY
    );
    ctx.lineTo(fujiPeakX + 20, fujiPeakY);
    ctx.quadraticCurveTo(
      fujiPeakX + fujiBaseHalfW * 0.34,
      fujiPeakY + (horizonY - fujiPeakY) * 0.32,
      fujiPeakX + fujiBaseHalfW,
      horizonY
    );
    ctx.closePath();
    ctx.fill();

    // Snow cap
    ctx.fillStyle = lerpColor('#ffffff', '#dbe6fa', nightT);
    ctx.beginPath();
    ctx.moveTo(fujiPeakX - 20, fujiPeakY);
    ctx.lineTo(fujiPeakX + 20, fujiPeakY);
    ctx.lineTo(fujiPeakX + 74, fujiPeakY + 64);
    ctx.lineTo(fujiPeakX + 46, fujiPeakY + 52);
    ctx.lineTo(fujiPeakX + 34, fujiPeakY + 76);
    ctx.lineTo(fujiPeakX + 10, fujiPeakY + 54);
    ctx.lineTo(fujiPeakX - 10, fujiPeakY + 74);
    ctx.lineTo(fujiPeakX - 32, fujiPeakY + 50);
    ctx.lineTo(fujiPeakX - 52, fujiPeakY + 68);
    ctx.lineTo(fujiPeakX - 76, fujiPeakY + 60);
    ctx.closePath();
    ctx.fill();

    // Shoreline treeline
    ctx.fillStyle = lerpColor('#0e5b5c', '#0d2638', nightT);
    ctx.fillRect(0, horizonY - 12, W, 16);

    // 3. Planar Water Reflection (sun shimmer, Mount Fuji mirror, Fresnel wave ripples, shore AO)
    if (horizonY < H + 40) {
      if (window.gfx) {
        window.gfx.drawPlanarReflection(
          ctx,
          W,
          H,
          horizonY,
          sunX,
          sunY,
          sunR,
          fujiPeakX,
          fujiPeakY,
          fujiBaseHalfW,
          globalTime,
          sunsetT,
          nightT
        );
      }
      drawToriiGate(W * 0.77, horizonY + 76 + parallaxMid * 0.35, Math.min(1, W / 480));
    }

    // 4. Atmospheric Dust Motes / Night Fireflies
    if (window.gfx) {
      window.gfx.updateAndDrawMotes(ctx, W, H, dt || 0.016, globalTime, nightT);
    }

    // Framing Sakura branches (with Subsurface Scattering glow)
    drawSakuraCorner(false, nightT);
    drawSakuraCorner(true, nightT);

    return { sunsetT, nightT };
  }

  function drawPaperLantern(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Warm outer glow
    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 26);
    glow.addColorStop(0, 'rgba(255, 200, 95, 0.55)');
    glow.addColorStop(1, 'rgba(255, 130, 50, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();

    // Lantern body
    ctx.fillStyle = '#ff9d3b';
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff0b8';
    ctx.beginPath();
    ctx.ellipse(0, 0, 5, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dark caps
    ctx.fillStyle = '#361f18';
    ctx.fillRect(-5, -14, 10, 2.5);
    ctx.fillRect(-4, 11.5, 8, 2.5);

    ctx.restore();
  }

  function drawCloud(x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.arc(x + r * 0.85, y - r * 0.15, r * 0.8, 0, Math.PI * 2);
    ctx.arc(x + r * 1.65, y + r * 0.08, r * 0.68, 0, Math.PI * 2);
    ctx.arc(x - r * 0.75, y + r * 0.12, r * 0.65, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawToriiGate(cx, baseY, scale) {
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(scale, scale);

    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#c8341b';
    ctx.fillRect(-52, 2, 13, 62);
    ctx.fillRect(39, 2, 13, 62);
    ctx.restore();

    ctx.fillStyle = '#d43318';
    ctx.fillRect(-52, -135, 13, 138);
    ctx.fillRect(39, -135, 13, 138);

    ctx.fillStyle = '#ef5a37';
    ctx.fillRect(-50, -135, 3, 138);
    ctx.fillRect(41, -135, 3, 138);

    ctx.fillStyle = '#332522';
    ctx.fillRect(-55, -24, 19, 27);
    ctx.fillRect(36, -24, 19, 27);

    ctx.fillStyle = '#c92d14';
    ctx.fillRect(-74, -108, 148, 12);

    ctx.fillStyle = '#241b19';
    ctx.fillRect(-9, -132, 18, 28);
    ctx.strokeStyle = '#e7b357';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-7, -130, 14, 24);

    ctx.fillStyle = '#dc3619';
    ctx.beginPath();
    ctx.moveTo(-88, -142);
    ctx.quadraticCurveTo(0, -130, 88, -142);
    ctx.lineTo(84, -128);
    ctx.quadraticCurveTo(0, -118, -84, -128);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#261e1d';
    ctx.beginPath();
    ctx.moveTo(-96, -150);
    ctx.quadraticCurveTo(0, -135, 96, -150);
    ctx.lineTo(90, -139);
    ctx.quadraticCurveTo(0, -127, -90, -139);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawSakuraCorner(isRight, nightT = 0) {
    ctx.save();
    if (isRight) {
      ctx.translate(W, 0);
      ctx.scale(-1, 1);
    }

    ctx.strokeStyle = '#4c342b';
    ctx.lineCap = 'round';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-10, 42);
    ctx.quadraticCurveTo(55, 48, 128, 18);
    ctx.stroke();

    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(40, 42);
    ctx.quadraticCurveTo(78, 72, 118, 78);
    ctx.stroke();

    const blossoms = [
      { x: 18, y: 24, r: 11 },
      { x: 46, y: 40, r: 12 },
      { x: 76, y: 26, r: 10 },
      { x: 104, y: 20, r: 11 },
      { x: 130, y: 14, r: 9 },
      { x: 74, y: 66, r: 10 },
      { x: 106, y: 76, r: 9 },
      { x: 24, y: 64, r: 8 },
    ];
    for (const b of blossoms) {
      if (window.gfx) {
        window.gfx.drawSakuraFlowerSSS(ctx, b.x, b.y, b.r, nightT);
      } else {
        drawSakuraFlower(b.x, b.y, b.r);
      }
    }

    ctx.restore();
  }

  function drawSakuraFlower(x, y, r) {
    ctx.save();
    ctx.translate(x, y);
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 5);
      ctx.fillStyle = i % 2 === 0 ? '#fbd2df' : '#f7b2c7';
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.55, r * 0.42, r * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#d84f76';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawFallingPetals() {
    for (const p of petals) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = '#f9bfd0';
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawPlatform(pad, isActiveRow, padIndex, isFutureRow) {
    const screenY = pad.y - cameraY;
    if (screenY < 105 || screenY > H + 120) return;

    const bounceOffset = Math.sin(pad.bounce * Math.PI) * 10;
    const isHovered = isActiveRow && state === 'ready' && !pad.broken && hoveredPadIndex === padIndex;

    const hudFade = Math.max(0, Math.min(1, (screenY - 115) / 75));
    const baseAlpha = isFutureRow ? 0.62 * hudFade : hudFade;
    if (baseAlpha <= 0.02) return;

    ctx.save();
    ctx.globalAlpha = baseAlpha;
    ctx.translate(pad.x, screenY + bounceOffset);

    if (pad.broken) {
      const p = pad.breakProgress;
      ctx.globalAlpha = Math.max(0, (1 - p) * baseAlpha);
      ctx.translate(0, p * 48);
      ctx.rotate(p * 0.35);
    }

    if (isHovered) {
      ctx.scale(1.06, 1.06);
    }

    const hw = pad.w / 2;
    const hh = pad.h / 2;

    // Bonus row golden/glowing aura on ALL 3 pads
    if (pad.powerup && !pad.broken) {
      const pulse = 0.55 + 0.45 * Math.sin(globalTime * 5.5);
      const meta = POWERUP_META[pad.powerup];
      ctx.save();
      ctx.strokeStyle = meta.color;
      ctx.globalAlpha = baseAlpha * (0.45 + pulse * 0.45);
      ctx.lineWidth = 4;
      roundRect(ctx, -hw - 4, -hh - 4, pad.w + 8, pad.h + 8, 13);
      ctx.stroke();
      ctx.restore();
    }

    // Multi-layered Soft Shadow + Ambient Occlusion under platform
    ctx.save();
    ctx.fillStyle = 'rgba(12, 28, 50, 0.11)';
    roundRect(ctx, -hw + 2, -hh + 11, pad.w + 4, pad.h + 2, 13);
    ctx.fill();
    ctx.fillStyle = 'rgba(12, 28, 50, 0.19)';
    roundRect(ctx, -hw + 2, -hh + 6, pad.w, pad.h, 11);
    ctx.fill();
    ctx.restore();

    // Hover outline
    if (isHovered) {
      ctx.strokeStyle = 'rgba(33, 113, 181, 0.95)';
      ctx.lineWidth = 4;
      roundRect(ctx, -hw - 3, -hh - 3, pad.w + 6, pad.h + 6, 12);
      ctx.stroke();
    }

    // Draw PBR-baked surface (Procedural Noise + Normal Map + Roughness Specular + Baked AO)
    if (window.gfx) {
      const tex = window.gfx.getPlatformTexture(pad.style);
      ctx.save();
      roundRect(ctx, -hw, -hh, pad.w, pad.h, pad.style === 'bamboo' ? 10 : 8);
      ctx.clip();
      ctx.drawImage(tex, -hw, -hh, pad.w, pad.h);
      ctx.restore();
    }

    // Overlay crisp material trim details (bamboo rope lashings, studs, gold gems, crisp outline)
    ctx.save();
    ctx.globalAlpha = window.gfx ? baseAlpha * 0.42 : baseAlpha;
    if (pad.style === 'bamboo') {
      drawBambooBody(hw, hh, pad.w, pad.h);
    } else if (pad.style === 'lacquer') {
      drawLacquerBody(hw, hh, pad.w, pad.h);
    } else if (pad.style === 'stone') {
      drawStoneBody(hw, hh, pad.w, pad.h);
    } else if (pad.style === 'gold') {
      drawGoldShrineBody(hw, hh, pad.w, pad.h);
    } else {
      drawWoodBody(hw, hh, pad.w, pad.h);
    }
    ctx.restore();

    if (pad.value !== null) {
      const badgeW = Math.max(52, String(pad.value).length * 16 + 24);
      const badgeH = 28;
      ctx.fillStyle = isHovered ? '#e8f4ff' : '#f8fbff';
      ctx.strokeStyle = isActiveRow ? '#2171b5' : '#6e4e35';
      ctx.lineWidth = isActiveRow ? 2.4 : 1.6;
      roundRect(ctx, -badgeW / 2, -badgeH / 2 - 1, badgeW, badgeH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1a1f2b';
      ctx.font = '700 19px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(pad.value), 0, 0);

      // Key hint badge (1, 2, 3) on active row
      if (isActiveRow && state === 'ready' && !pad.broken) {
        ctx.fillStyle = 'rgba(26, 31, 43, 0.8)';
        roundRect(ctx, -hw + 5, -hh - 13, 18, 16, 4);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 10px Fredoka, sans-serif';
        ctx.fillText(String(padIndex + 1), -hw + 14, -hh - 4.5);
      }

      // Power-up badge sitting on top-right of ALL 3 pads in a bonus row
      if (pad.powerup && !pad.broken) {
        const meta = POWERUP_META[pad.powerup];
        const bob = Math.sin(globalTime * 5 + padIndex) * 2.5;
        ctx.save();
        ctx.translate(hw - 20, -hh - 10 + bob);
        ctx.fillStyle = meta.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        roundRect(ctx, -26, -11, 52, 20, 9);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 10px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${meta.icon} ${meta.label}`, 0, -0.5);
        ctx.restore();
      }
    } else {
      ctx.fillStyle = 'rgba(255, 248, 236, 0.9)';
      ctx.font = '700 11px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('START', 0, 1);
    }

    ctx.restore();
  }

  function drawBambooBody(hw, hh, w, h) {
    const grad = ctx.createLinearGradient(0, -hh, 0, hh);
    grad.addColorStop(0, '#8ad16d');
    grad.addColorStop(0.35, '#5ca34b');
    grad.addColorStop(0.85, '#3b7532');
    grad.addColorStop(1, '#2b5924');
    ctx.fillStyle = grad;
    roundRect(ctx, -hw, -hh, w, h, 10);
    ctx.fill();

    ctx.fillStyle = 'rgba(225, 255, 200, 0.35)';
    roundRect(ctx, -hw + 6, -hh + 3, w - 12, 5, 3);
    ctx.fill();

    ctx.strokeStyle = '#295422';
    ctx.lineWidth = 2.5;
    for (const nx of [-w * 0.24, w * 0.24]) {
      ctx.beginPath();
      ctx.moveTo(nx, -hh + 2);
      ctx.lineTo(nx, hh - 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(186, 238, 152, 0.65)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(nx + 2.5, -hh + 3);
      ctx.lineTo(nx + 2.5, hh - 3);
      ctx.stroke();
      ctx.strokeStyle = '#295422';
      ctx.lineWidth = 2.5;
    }

    ctx.fillStyle = '#d4a662';
    ctx.fillRect(-hw + 10, -hh - 1, 7, h + 2);
    ctx.fillRect(hw - 17, -hh - 1, 7, h + 2);
    ctx.strokeStyle = '#7a5425';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(-hw + 10, -hh - 1, 7, h + 2);
    ctx.strokeRect(hw - 17, -hh - 1, 7, h + 2);

    ctx.strokeStyle = '#234a1d';
    ctx.lineWidth = 2;
    roundRect(ctx, -hw, -hh, w, h, 10);
    ctx.stroke();
  }

  function drawWoodBody(hw, hh, w, h) {
    const grad = ctx.createLinearGradient(0, -hh, 0, hh);
    grad.addColorStop(0, '#d99a62');
    grad.addColorStop(0.4, '#b8723d');
    grad.addColorStop(0.88, '#8a4e24');
    grad.addColorStop(1, '#6c3b19');
    ctx.fillStyle = grad;
    roundRect(ctx, -hw, -hh, w, h, 8);
    ctx.fill();

    ctx.strokeStyle = 'rgba(82, 41, 14, 0.32)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-hw + 10, -hh + 9);
    ctx.quadraticCurveTo(0, -hh + 5, hw - 10, -hh + 10);
    ctx.moveTo(-hw + 12, hh - 9);
    ctx.quadraticCurveTo(0, hh - 5, hw - 12, hh - 10);
    ctx.stroke();

    ctx.fillStyle = '#3d281c';
    ctx.beginPath();
    ctx.arc(-hw + 10, 0, 3, 0, Math.PI * 2);
    ctx.arc(hw - 10, 0, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#4e2a11';
    ctx.lineWidth = 2;
    roundRect(ctx, -hw, -hh, w, h, 8);
    ctx.stroke();
  }

  function drawLacquerBody(hw, hh, w, h) {
    // Crimson Japanese Torii-style lacquered wood with gold caps
    const grad = ctx.createLinearGradient(0, -hh, 0, hh);
    grad.addColorStop(0, '#f05032');
    grad.addColorStop(0.45, '#cc2b16');
    grad.addColorStop(1, '#8c190c');
    ctx.fillStyle = grad;
    roundRect(ctx, -hw, -hh, w, h, 8);
    ctx.fill();

    // Glossy top highlight
    ctx.fillStyle = 'rgba(255, 220, 200, 0.32)';
    roundRect(ctx, -hw + 8, -hh + 3, w - 16, 4.5, 3);
    ctx.fill();

    // Dark charcoal end caps + gold studs
    ctx.fillStyle = '#261e1d';
    roundRect(ctx, -hw, -hh, 14, h, 6);
    ctx.fill();
    roundRect(ctx, hw - 14, -hh, 14, h, 6);
    ctx.fill();

    ctx.fillStyle = '#f5c25b';
    ctx.beginPath();
    ctx.arc(-hw + 7, 0, 3.2, 0, Math.PI * 2);
    ctx.arc(hw - 7, 0, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#5c1108';
    ctx.lineWidth = 2;
    roundRect(ctx, -hw, -hh, w, h, 8);
    ctx.stroke();
  }

  function drawStoneBody(hw, hh, w, h) {
    // Moonlit indigo pagoda stone with carved bevels & silver trim
    const grad = ctx.createLinearGradient(0, -hh, 0, hh);
    grad.addColorStop(0, '#8ba1c7');
    grad.addColorStop(0.4, '#5a6e94');
    grad.addColorStop(1, '#364461');
    ctx.fillStyle = grad;
    roundRect(ctx, -hw, -hh, w, h, 7);
    ctx.fill();

    // Stone block seam lines
    ctx.strokeStyle = 'rgba(25, 35, 56, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-w * 0.28, -hh + 2);
    ctx.lineTo(-w * 0.28, hh - 2);
    ctx.moveTo(w * 0.28, -hh + 2);
    ctx.lineTo(w * 0.28, hh - 2);
    ctx.stroke();

    // Pale moonlight top rim
    ctx.fillStyle = 'rgba(220, 236, 255, 0.4)';
    roundRect(ctx, -hw + 5, -hh + 2.5, w - 10, 4, 2);
    ctx.fill();

    ctx.strokeStyle = '#25314a';
    ctx.lineWidth = 2;
    roundRect(ctx, -hw, -hh, w, h, 7);
    ctx.stroke();
  }

  function drawGoldShrineBody(hw, hh, w, h) {
    // Master Shinobi Obsidian & Gold Shrine platform
    const grad = ctx.createLinearGradient(0, -hh, 0, hh);
    grad.addColorStop(0, '#3e3552');
    grad.addColorStop(0.5, '#251f33');
    grad.addColorStop(1, '#15111f');
    ctx.fillStyle = grad;
    roundRect(ctx, -hw, -hh, w, h, 9);
    ctx.fill();

    // Ornate gold top & bottom trim bars
    ctx.fillStyle = '#f5c249';
    roundRect(ctx, -hw + 4, -hh + 1.5, w - 8, 4.5, 2);
    ctx.fill();
    roundRect(ctx, -hw + 4, hh - 6, w - 8, 4.5, 2);
    ctx.fill();

    // Sakura-gold corner gems
    ctx.fillStyle = '#f9b8c8';
    ctx.beginPath();
    ctx.arc(-hw + 11, 0, 3.5, 0, Math.PI * 2);
    ctx.arc(hw - 11, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#d99e26';
    ctx.lineWidth = 2.2;
    roundRect(ctx, -hw, -hh, w, h, 9);
    ctx.stroke();
  }

  function drawNinja() {
    const screenY = ninja.y - cameraY;

    // Dynamic unlocked Jump Trail (lingers smoothly after landing!)
    if (ninja.trail.length > 1) {
      const screenPts = ninja.trail.map((pt) => ({
        x: pt.x,
        y: pt.y - cameraY,
        alpha: Math.max(0, pt.life / pt.maxLife),
      }));
      const trailDef = window.getShinobiTrail
        ? window.getShinobiTrail(equippedTrailId)
        : null;
      if (window.drawShinobiTrail) {
        window.drawShinobiTrail(
          ctx,
          screenPts,
          trailDef,
          globalTime,
          state === 'spring_boost'
        );
      }
    }

    const equippedChar = window.getShinobiCharacter(equippedCharId);

    // Directional Motion Blur afterimages during fast jumps, boosts & falls
    if (ninja.motionGhosts.length > 0) {
      for (let i = 0; i < ninja.motionGhosts.length; i++) {
        const g = ninja.motionGhosts[i];
        const ratio = (i + 1) / (ninja.motionGhosts.length + 1);
        ctx.save();
        ctx.globalAlpha = ratio * 0.26;
        ctx.translate(g.x, g.y - cameraY);
        ctx.translate(0, -26);
        ctx.rotate(g.rotation);
        ctx.translate(0, 26);
        ctx.scale(g.squashX * 1.18, g.squashY * 1.18);
        window.drawShinobiCharacter(ctx, equippedChar, {
          facing: g.facing,
          time: globalTime - (ninja.motionGhosts.length - i) * 0.016,
          surprised: ninja.surprised,
          state: g.state,
          jumpT: g.jumpT,
          landT: g.landT,
          vy: g.vy,
        });
        ctx.restore();
      }
    }

    // Grounded athletic stance (breathing & landing crouch handled by articulated joints)
    const idleY = 0;
    const idleScaleX = 1;
    const idleScaleY = 1;
    const bob = state === 'ready' ? Math.abs(Math.sin(ninja.idlePhase)) : 0;

    // Dynamic Soft Penumbra Shadow + Contact Ambient Occlusion under ninja on pad
    if (state === 'ready') {
      const shadowScale = 1 - bob * 0.14;
      ctx.save();
      ctx.translate(ninja.x, screenY + 2);
      // Soft outer penumbra
      const penGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, 26 * shadowScale);
      penGrad.addColorStop(0, `rgba(14, 24, 42, ${0.34 * shadowScale})`);
      penGrad.addColorStop(0.55, `rgba(14, 24, 42, ${0.14 * shadowScale})`);
      penGrad.addColorStop(1, 'rgba(14, 24, 42, 0)');
      ctx.fillStyle = penGrad;
      ctx.scale(1, 0.32);
      ctx.beginPath();
      ctx.arc(0, 0, 26 * shadowScale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(ninja.x, screenY + idleY);

    // Shadow Clone Shield glowing aura ring
    if (hasShield && state !== 'falling') {
      const pulse = 1 + Math.sin(globalTime * 6) * 0.06;
      ctx.save();
      ctx.translate(0, -28);
      ctx.scale(pulse, pulse);
      ctx.strokeStyle = 'rgba(90, 212, 255, 0.85)';
      ctx.fillStyle = 'rgba(90, 212, 255, 0.14)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Hot streak fiery-sakura aura (streak >= 5)
    if (streak >= 5 && state !== 'falling') {
      ctx.save();
      ctx.translate(0, -28);
      const auraGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, 38);
      auraGrad.addColorStop(0, 'rgba(255, 160, 60, 0.34)');
      auraGrad.addColorStop(1, 'rgba(255, 80, 30, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.translate(0, -26);
    ctx.rotate(ninja.rotation);
    ctx.translate(0, 26);
    ctx.scale(ninja.squashX * idleScaleX * 1.18, ninja.squashY * idleScaleY * 1.18);

    window.drawShinobiCharacter(ctx, equippedChar, {
      facing: ninja.facing,
      time: globalTime,
      surprised: ninja.surprised,
      state,
      jumpT: ninja.jumpT,
      landT: ninja.landT,
      vy: ninja.estVy,
    });

    ctx.restore();
  }

  function drawParticlesAndTexts() {
    // Kawarimi wooden decoy logs
    for (const d of decoyLogs) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, d.life / d.maxLife);
      ctx.translate(d.x, d.y - cameraY);
      ctx.rotate(d.rot);
      ctx.fillStyle = '#9c6234';
      ctx.strokeStyle = '#4e2c12';
      ctx.lineWidth = 2;
      roundRect(ctx, -16, -8, 32, 16, 4);
      ctx.fill();
      ctx.stroke();
      // Bark lines
      ctx.strokeStyle = '#6e401c';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-10, -2);
      ctx.lineTo(10, -2);
      ctx.moveTo(-8, 3);
      ctx.lineTo(8, 3);
      ctx.stroke();
      ctx.restore();
    }

    // Smoke puffs
    for (const s of smokePuffs) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, (s.life / s.maxLife) * 0.85);
      ctx.fillStyle = '#f2f6fa';
      ctx.beginPath();
      ctx.arc(s.x, s.y - cameraY, s.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Petals & splinters
    for (const p of particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.translate(p.x, p.y - cameraY);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.petal) {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      ctx.restore();
    }

    // Floating score & power-up callouts
    for (const ft of floatingTexts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.font = '700 22px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = ft.color || '#ffffff';
      ctx.strokeStyle = '#1f2330';
      ctx.lineWidth = 4.5;
      ctx.strokeText(ft.text, ft.x, ft.y - cameraY);
      ctx.fillText(ft.text, ft.x, ft.y - cameraY);
      ctx.restore();
    }
  }

  function roundRect(context, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + width, y, x + width, y + height, r);
    context.arcTo(x + width, y + height, x, y + height, r);
    context.arcTo(x, y + height, x, y, r);
    context.arcTo(x, y, x + width, y, r);
    context.closePath();
  }

  function render(dt) {
    ctx.clearRect(0, 0, W, H);

    ctx.save();
    if (shakeMag > 0.2) {
      const sx = (Math.random() - 0.5) * shakeMag * 2;
      const sy = (Math.random() - 0.5) * shakeMag * 2;
      ctx.translate(sx, sy);
    }

    const skyPhase = drawBackground(dt);
    drawFallingPetals();

    if (state !== 'menu') {
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const isActive = i === activeRowIndex;
        const isFuture = i > activeRowIndex;
        for (let j = 0; j < row.pads.length; j++) {
          drawPlatform(row.pads[j], isActive, j, isFuture);
        }
      }
      drawNinja();
      drawParticlesAndTexts();
    }

    // Filmic Color Grade & Subtle Vignette Post-Process
    if (window.gfx && skyPhase) {
      window.gfx.drawColorGrade(ctx, W, H, skyPhase.sunsetT, skyPhase.nightT);
    }

    ctx.restore();
  }

  // ==================== INPUT HANDLERS ====================
  function getCanvasCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * W,
      y: ((clientY - rect.top) / rect.height) * H,
    };
  }

  function hitTestActivePad(cx, cy) {
    if (state !== 'ready') return -1;
    const row = rows[activeRowIndex];
    if (!row) return -1;

    for (let i = 0; i < row.pads.length; i++) {
      const pad = row.pads[i];
      if (pad.broken) continue;
      const py = pad.y - cameraY;
      const padHalfW = pad.w / 2 + 12;
      const padHalfH = pad.h / 2 + 22;
      if (
        cx >= pad.x - padHalfW &&
        cx <= pad.x + padHalfW &&
        cy >= py - padHalfH &&
        cy <= py + padHalfH
      ) {
        return i;
      }
    }
    return -1;
  }

  canvas.addEventListener('mousemove', (e) => {
    const { x, y } = getCanvasCoords(e.clientX, e.clientY);
    hoveredPadIndex = hitTestActivePad(x, y);
    canvas.style.cursor = hoveredPadIndex >= 0 ? 'pointer' : 'default';
  });

  canvas.addEventListener('mouseleave', () => {
    hoveredPadIndex = -1;
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (state !== 'ready') return;
    const { x, y } = getCanvasCoords(e.clientX, e.clientY);
    const idx = hitTestActivePad(x, y);
    if (idx >= 0) choosePad(idx);
  });

  window.addEventListener('keydown', (e) => {
    if (state === 'ready') {
      if (e.key === '1' || e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        choosePad(0);
      } else if (
        e.key === '2' ||
        e.key === 'ArrowUp' ||
        e.key === 'ArrowDown' ||
        e.key.toLowerCase() === 'w' ||
        e.key.toLowerCase() === 's'
      ) {
        e.preventDefault();
        choosePad(1);
      } else if (e.key === '3' || e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        choosePad(2);
      }
    } else if (state === 'gameover' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      startGame();
    }
  });

  // ==================== RESIZE & MAIN LOOP ====================
  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    W = Math.round(rect.width);
    H = Math.round(rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (rows.length > 0) {
      const centers = getPadCenters();
      const padW = Math.min(PAD_WIDTH, (W - 44) / 3 - 8);
      for (const row of rows) {
        if (row.level === 0) {
          row.pads[0].x = W / 2;
        } else {
          row.pads.forEach((pad, idx) => {
            pad.x = centers[idx];
            pad.w = padW;
          });
        }
      }
    }

    if (petals.length === 0) initAmbientElements();
  }

  let lastFrame = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    update(dt);
    render(dt);
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  initSetupUI();
  resize();
  requestAnimationFrame(loop);
})();
