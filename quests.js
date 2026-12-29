// Daily Missions (3/day + Sweep Bonus) & 35 Permanent Achievements / Medals (with Jump Trail unlocks)
(() => {
  const DAILY_KEY = 'shuriken_sums_daily_v1';
  const ACHIEVEMENTS_KEY = 'shuriken_sums_achievements_v1';
  const STATS_KEY = 'shuriken_sums_stats_v1';

  const DAILY_SWEEP_REWARD = 50;

  const DAILY_POOL = [
    {
      id: 'daily_q_15',
      title: 'Warm-Up Training',
      desc: 'Answer 15 questions correctly today',
      target: 15,
      reward: 30,
      stat: 'todayCorrect',
    },
    {
      id: 'daily_q_35',
      title: 'Dojo Grinder',
      desc: 'Answer 35 questions correctly today',
      target: 35,
      reward: 55,
      stat: 'todayCorrect',
    },
    {
      id: 'daily_lvl_10',
      title: 'Above the Bamboo',
      desc: 'Reach Level 10 in a single run',
      target: 10,
      reward: 35,
      stat: 'todayBestLevel',
    },
    {
      id: 'daily_lvl_18',
      title: 'Sunset Climber',
      desc: 'Reach Level 18 in a single run',
      target: 18,
      reward: 60,
      stat: 'todayBestLevel',
    },
    {
      id: 'daily_streak_8',
      title: 'Flow State',
      desc: 'Reach an 8x streak in a run',
      target: 8,
      reward: 35,
      stat: 'todayBestStreak',
    },
    {
      id: 'daily_runs_3',
      title: 'Persistent Shinobi',
      desc: 'Play 3 runs today',
      target: 3,
      reward: 25,
      stat: 'todayRuns',
    },
    {
      id: 'daily_powerup_2',
      title: 'Ninja Tools',
      desc: 'Collect 2 power-ups today',
      target: 2,
      reward: 40,
      stat: 'todayPowerups',
    },
    {
      id: 'daily_hard_or_dyn',
      title: 'Step Up the Pace',
      desc: 'Reach Level 8 on Hard or Dynamic',
      target: 8,
      reward: 50,
      stat: 'todayBestChallengeLevel',
    },
  ];

  // 35 Permanent Achievements (15 original + 20 new including tough endgame challenges)
  const ACHIEVEMENTS = [
    // --- CLIMB HEIGHT ---
    {
      id: 'ach_lvl_5',
      name: 'First Leap',
      desc: 'Reach Level 5 in a single run',
      tier: 'Bronze',
      icon: '🎋',
      reward: 30,
      trailId: 'sakura_petals',
      target: 5,
      getValue: (s) => s.bestLevel,
    },
    {
      id: 'ach_lvl_15',
      name: 'Bamboo Climber',
      desc: 'Reach Level 15 in a single run',
      tier: 'Bronze',
      icon: '🌿',
      reward: 30,
      target: 15,
      getValue: (s) => s.bestLevel,
    },
    {
      id: 'ach_lvl_25',
      name: 'Torii Ascendant',
      desc: 'Reach Level 25 in a single run',
      tier: 'Silver',
      icon: '⛩️',
      reward: 100,
      trailId: 'torii_vermilion',
      target: 25,
      getValue: (s) => s.bestLevel,
    },
    {
      id: 'ach_lvl_40',
      name: 'Starry Summit',
      desc: 'Reach Level 40 in a single run',
      tier: 'Gold',
      icon: '🏮',
      reward: 250,
      trailId: 'starlight',
      target: 40,
      getValue: (s) => s.bestLevel,
    },
    {
      id: 'ach_lvl_60',
      name: 'Cloud Walker',
      desc: 'Reach Level 60 in a single run',
      tier: 'Gold',
      icon: '☁️',
      reward: 350,
      trailId: 'cloud_ribbon',
      target: 60,
      getValue: (s) => s.bestLevel,
    },
    {
      id: 'ach_lvl_80',
      name: 'Sky Sovereign',
      desc: 'Reach Level 80 in a single run',
      tier: 'Master',
      icon: '🌈',
      reward: 500,
      trailId: 'aurora_prism',
      target: 80,
      getValue: (s) => s.bestLevel,
    },
    {
      id: 'ach_lvl_100',
      name: 'Centurion Shinobi',
      desc: 'Reach Level 100 in a single run',
      tier: 'Mythic',
      icon: '🐉',
      reward: 1000,
      trailId: 'celestial_dragon',
      target: 100,
      getValue: (s) => s.bestLevel,
    },

    // --- STREAKS ---
    {
      id: 'ach_streak_10',
      name: 'Hot Hands',
      desc: 'Hit a 10x answer streak',
      tier: 'Bronze',
      icon: '🔥',
      reward: 30,
      trailId: 'ember_flame',
      target: 10,
      getValue: (s) => s.bestStreak,
    },
    {
      id: 'ach_streak_25',
      name: 'Unstoppable Shinobi',
      desc: 'Hit a 25x answer streak',
      tier: 'Silver',
      icon: '⚡',
      reward: 100,
      target: 25,
      getValue: (s) => s.bestStreak,
    },
    {
      id: 'ach_streak_40',
      name: 'Untouchable',
      desc: 'Hit a 40x answer streak without a mistake',
      tier: 'Gold',
      icon: '☄️',
      reward: 300,
      trailId: 'solar_flare',
      target: 40,
      getValue: (s) => s.bestStreak,
    },
    {
      id: 'ach_streak_60',
      name: 'Mythic Focus',
      desc: 'Hit a 60x answer streak without a mistake',
      tier: 'Mythic',
      icon: '🌩️',
      reward: 600,
      trailId: 'void_lightning',
      target: 60,
      getValue: (s) => s.bestStreak,
    },

    // --- HARD & DYNAMIC DIFFICULTY ---
    {
      id: 'ach_hard_15',
      name: 'Hard Mode Master',
      desc: 'Reach Level 15 on Hard difficulty',
      tier: 'Silver',
      icon: '⚔️',
      reward: 100,
      target: 15,
      getValue: (s) => s.bestHardLevel,
    },
    {
      id: 'ach_hard_30',
      name: 'Hard Mode Legend',
      desc: 'Reach Level 30 on Hard difficulty',
      tier: 'Gold',
      icon: '🗡️',
      reward: 350,
      trailId: 'crimson_shuriken',
      target: 30,
      getValue: (s) => s.bestHardLevel,
    },
    {
      id: 'ach_hard_50',
      name: 'Impossible Speed',
      desc: 'Reach Level 50 on Hard difficulty',
      tier: 'Mythic',
      icon: '💠',
      reward: 800,
      trailId: 'phantom_steel',
      target: 50,
      getValue: (s) => s.bestHardLevel,
    },
    {
      id: 'ach_dyn_20',
      name: 'Dynamic Climber',
      desc: 'Reach Level 20 on Dynamic difficulty',
      tier: 'Silver',
      icon: '🌀',
      reward: 100,
      target: 20,
      getValue: (s) => s.bestDynamicLevel,
    },
    {
      id: 'ach_dyn_35',
      name: 'Dynamic Master',
      desc: 'Reach Level 35 on Dynamic difficulty',
      tier: 'Gold',
      icon: '🍃',
      reward: 350,
      trailId: 'jade_wind',
      target: 35,
      getValue: (s) => s.bestDynamicLevel,
    },
    {
      id: 'ach_dyn_55',
      name: 'Dynamic God',
      desc: 'Reach Level 55 on Dynamic difficulty',
      tier: 'Mythic',
      icon: '🌪️',
      reward: 750,
      target: 55,
      getValue: (s) => s.bestDynamicLevel,
    },

    // --- POWER-UPS & SURVIVAL ---
    {
      id: 'ach_shield_save',
      name: 'Kawarimi Escape',
      desc: 'Survive a mistake with a Clone Shield',
      tier: 'Bronze',
      icon: '🥷',
      reward: 30,
      trailId: 'cyan_clone',
      target: 1,
      getValue: (s) => s.shieldSaves,
    },
    {
      id: 'ach_shield_5',
      name: 'Shadow Tactician',
      desc: 'Survive 5 mistakes using Clone Shields',
      tier: 'Silver',
      icon: '💨',
      reward: 120,
      trailId: 'shadow_smoke',
      target: 5,
      getValue: (s) => s.shieldSaves,
    },
    {
      id: 'ach_shield_15',
      name: 'Nine Lives',
      desc: 'Survive 15 mistakes using Clone Shields',
      tier: 'Gold',
      icon: '🦊',
      reward: 300,
      trailId: 'kitsune_foxfire',
      target: 15,
      getValue: (s) => s.shieldSaves,
    },
    {
      id: 'ach_spring_1',
      name: 'Spring Flyer',
      desc: 'Launch with a Bamboo Spring boost',
      tier: 'Bronze',
      icon: '🚀',
      reward: 30,
      trailId: 'emerald_spring',
      target: 1,
      getValue: (s) => s.springsUsed,
    },
    {
      id: 'ach_spring_10',
      name: 'Sky Hopper',
      desc: 'Trigger 10 Bamboo Spring boosts',
      tier: 'Silver',
      icon: '🌱',
      reward: 120,
      trailId: 'bamboo_leaves',
      target: 10,
      getValue: (s) => s.springsUsed,
    },
    {
      id: 'ach_scroll_10',
      name: 'Time Bender',
      desc: 'Collect 10 Slow-Time Scrolls',
      tier: 'Silver',
      icon: '⏳',
      reward: 120,
      trailId: 'golden_scroll',
      target: 10,
      getValue: (s) => s.scrollsUsed,
    },

    // --- QUESTION MODES & TOTALS ---
    {
      id: 'ach_div_15',
      name: 'Division Sensei',
      desc: 'Reach Level 15 in Division mode',
      tier: 'Silver',
      icon: '❄️',
      reward: 120,
      trailId: 'cobalt_frost',
      target: 15,
      getValue: (s) => s.bestDivisionLevel,
    },
    {
      id: 'ach_add_20',
      name: 'Addition Ace',
      desc: 'Reach Level 20 in Addition mode',
      tier: 'Silver',
      icon: '➕',
      reward: 120,
      target: 20,
      getValue: (s) => s.bestAdditionLevel,
    },
    {
      id: 'ach_sub_20',
      name: 'Subtraction Sleuth',
      desc: 'Reach Level 20 in Subtraction mode',
      tier: 'Silver',
      icon: '➖',
      reward: 120,
      target: 20,
      getValue: (s) => s.bestSubtractionLevel,
    },
    {
      id: 'ach_mixed_20',
      name: 'Mixed Grandmaster',
      desc: 'Reach Level 20 in Mixed mode',
      tier: 'Gold',
      icon: '🌸',
      reward: 250,
      trailId: 'sakura_storm',
      target: 20,
      getValue: (s) => s.bestMixedLevel,
    },
    {
      id: 'ach_total_100',
      name: 'Math Scholar',
      desc: 'Answer 100 total questions correctly',
      tier: 'Silver',
      icon: '📜',
      reward: 100,
      target: 100,
      getValue: (s) => s.totalCorrect,
    },
    {
      id: 'ach_total_500',
      name: 'Grandmaster',
      desc: 'Answer 500 total questions correctly',
      tier: 'Gold',
      icon: '👑',
      reward: 250,
      target: 500,
      getValue: (s) => s.totalCorrect,
    },
    {
      id: 'ach_total_1000',
      name: 'Thousand Cuts',
      desc: 'Answer 1,000 total questions correctly',
      tier: 'Gold',
      icon: '✨',
      reward: 400,
      target: 1000,
      getValue: (s) => s.totalCorrect,
    },
    {
      id: 'ach_total_2500',
      name: 'Eternal Sage',
      desc: 'Answer 2,500 total questions correctly',
      tier: 'Mythic',
      icon: '☀️',
      reward: 900,
      trailId: 'amaterasu_sun',
      target: 2500,
      getValue: (s) => s.totalCorrect,
    },

    // --- DEDICATION & COLLECTION ---
    {
      id: 'ach_runs_25',
      name: 'Dedicated Trainee',
      desc: 'Play 25 total runs',
      tier: 'Silver',
      icon: '🥋',
      reward: 100,
      target: 25,
      getValue: (s) => s.totalRuns,
    },
    {
      id: 'ach_runs_75',
      name: 'Veteran Shinobi',
      desc: 'Play 75 total runs',
      tier: 'Gold',
      icon: '🎆',
      reward: 300,
      trailId: 'midnight_lantern',
      target: 75,
      getValue: (s) => s.totalRuns,
    },
    {
      id: 'ach_chars_2',
      name: 'First Recruit',
      desc: 'Unlock 2 characters in the Shop',
      tier: 'Bronze',
      icon: '🎭',
      reward: 30,
      target: 2,
      getValue: (s) => s.unlockedChars,
    },
    {
      id: 'ach_chars_10',
      name: 'Dojo Collector',
      desc: 'Unlock 10 characters in the Shop',
      tier: 'Silver',
      icon: '🏯',
      reward: 100,
      target: 10,
      getValue: (s) => s.unlockedChars,
    },
    {
      id: 'ach_chars_20',
      name: 'Legend of Japan',
      desc: 'Unlock 20 characters in the Shop',
      tier: 'Gold',
      icon: '🌟',
      reward: 250,
      target: 20,
      getValue: (s) => s.unlockedChars,
    },
    {
      id: 'ach_chars_30',
      name: 'Full Dojo',
      desc: 'Unlock all 30 characters in the Shop',
      tier: 'Mythic',
      icon: '🏆',
      reward: 1000,
      trailId: 'imperial_gold',
      target: 30,
      getValue: (s) => s.unlockedChars,
    },
  ];

  function getTodayDateString() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function pickDailyMissionIds(dateStr) {
    const seed = hashString(dateStr);
    const pool = DAILY_POOL.map((m) => m.id);
    const chosen = [];
    let s = seed;
    while (chosen.length < 3 && pool.length > 0) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const idx = s % pool.length;
      chosen.push(pool.splice(idx, 1)[0]);
    }
    return chosen;
  }

  class QuestEngine {
    constructor() {
      this.stats = this.loadStats();
      this.daily = this.loadDaily();
      this.achState = this.loadAchievements();
      this.onNotify = null;
      this.onUpdate = null;
    }

    loadStats() {
      const defaults = {
        totalCorrect: 0,
        totalRuns: 0,
        bestLevel: 0,
        bestStreak: 0,
        bestHardLevel: 0,
        bestDynamicLevel: 0,
        bestDivisionLevel: 0,
        bestAdditionLevel: 0,
        bestSubtractionLevel: 0,
        bestMixedLevel: 0,
        shieldSaves: 0,
        springsUsed: 0,
        scrollsUsed: 0,
        unlockedChars: 1,
      };
      try {
        const raw = localStorage.getItem(STATS_KEY);
        return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
      } catch {
        return defaults;
      }
    }

    saveStats() {
      try {
        localStorage.setItem(STATS_KEY, JSON.stringify(this.stats));
      } catch {}
    }

    loadDaily() {
      const today = getTodayDateString();
      try {
        const raw = localStorage.getItem(DAILY_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.date === today) {
            return parsed;
          }
        }
      } catch {}
      const fresh = {
        date: today,
        missionIds: pickDailyMissionIds(today),
        claimed: {},
        notified: {},
        sweepClaimed: false,
        progress: {
          todayCorrect: 0,
          todayBestLevel: 0,
          todayBestStreak: 0,
          todayRuns: 0,
          todayPowerups: 0,
          todayBestChallengeLevel: 0,
        },
      };
      this.saveDaily(fresh);
      return fresh;
    }

    saveDaily(obj = this.daily) {
      try {
        localStorage.setItem(DAILY_KEY, JSON.stringify(obj));
      } catch {}
    }

    ensureToday() {
      if (this.daily.date !== getTodayDateString()) {
        this.daily = this.loadDaily();
      }
    }

    loadAchievements() {
      try {
        const raw = localStorage.getItem(ACHIEVEMENTS_KEY);
        return raw ? JSON.parse(raw) : { claimed: {}, notified: {} };
      } catch {
        return { claimed: {}, notified: {} };
      }
    }

    saveAchievements() {
      try {
        localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(this.achState));
      } catch {}
    }

    getDailyMissions() {
      this.ensureToday();
      return this.daily.missionIds.map((id) => {
        const def = DAILY_POOL.find((m) => m.id === id) || DAILY_POOL[0];
        const current = Math.min(def.target, this.daily.progress[def.stat] || 0);
        const completed = current >= def.target;
        const claimed = Boolean(this.daily.claimed[def.id]);
        return { ...def, current, completed, claimed };
      });
    }

    getDailySweepState() {
      const missions = this.getDailyMissions();
      const doneCount = missions.filter((m) => m.completed).length;
      return {
        doneCount,
        total: missions.length,
        completed: doneCount === missions.length,
        claimed: Boolean(this.daily.sweepClaimed),
        reward: DAILY_SWEEP_REWARD,
      };
    }

    getAchievements() {
      return ACHIEVEMENTS.map((a) => {
        const current = Math.min(a.target, a.getValue(this.stats) || 0);
        const completed = current >= a.target;
        const claimed = Boolean(this.achState.claimed[a.id]);
        return { ...a, current, completed, claimed };
      });
    }

    getAchievementById(id) {
      return ACHIEVEMENTS.find((a) => a.id === id) || null;
    }

    isTrailUnlocked(trail) {
      if (!trail || !trail.unlockedBy) return true;
      const a = this.getAchievements().find((x) => x.id === trail.unlockedBy);
      return Boolean(a && (a.completed || a.claimed));
    }

    getUnlockedTrailCount() {
      const trails = window.SHINOBI_TRAILS || [];
      return trails.filter((t) => this.isTrailUnlocked(t)).length;
    }

    getUnclaimedCount() {
      let count = 0;
      for (const m of this.getDailyMissions()) {
        if (m.completed && !m.claimed) count++;
      }
      const sweep = this.getDailySweepState();
      if (sweep.completed && !sweep.claimed) count++;
      for (const a of this.getAchievements()) {
        if (a.completed && !a.claimed) count++;
      }
      return count;
    }

    getTotalUnclaimedCoins() {
      let sum = 0;
      for (const m of this.getDailyMissions()) {
        if (m.completed && !m.claimed) sum += m.reward;
      }
      const sweep = this.getDailySweepState();
      if (sweep.completed && !sweep.claimed) sum += sweep.reward;
      for (const a of this.getAchievements()) {
        if (a.completed && !a.claimed) sum += a.reward;
      }
      return sum;
    }

    claimDaily(id) {
      this.ensureToday();
      const m = this.getDailyMissions().find((x) => x.id === id);
      if (!m || !m.completed || m.claimed) return 0;
      this.daily.claimed[id] = true;
      this.saveDaily();
      if (this.onUpdate) this.onUpdate();
      return m.reward;
    }

    claimDailySweep() {
      this.ensureToday();
      const sweep = this.getDailySweepState();
      if (!sweep.completed || sweep.claimed) return 0;
      this.daily.sweepClaimed = true;
      this.saveDaily();
      if (this.onUpdate) this.onUpdate();
      return sweep.reward;
    }

    claimAchievement(id) {
      const a = this.getAchievements().find((x) => x.id === id);
      if (!a || !a.completed || a.claimed) return 0;
      this.achState.claimed[id] = true;
      this.saveAchievements();
      if (this.onUpdate) this.onUpdate();
      return a.reward;
    }

    claimAll() {
      let total = 0;
      for (const m of this.getDailyMissions()) {
        if (m.completed && !m.claimed) total += this.claimDaily(m.id);
      }
      const sweep = this.getDailySweepState();
      if (sweep.completed && !sweep.claimed) total += this.claimDailySweep();
      for (const a of this.getAchievements()) {
        if (a.completed && !a.claimed) total += this.claimAchievement(a.id);
      }
      return total;
    }

    checkNewlyCompleted() {
      this.ensureToday();
      for (const m of this.getDailyMissions()) {
        if (m.completed && !this.daily.notified[m.id]) {
          this.daily.notified[m.id] = true;
          this.saveDaily();
          if (this.onNotify) {
            this.onNotify(`📜 Daily Quest Complete: ${m.title}! (+${m.reward} 🪙)`);
          }
        }
      }
      for (const a of this.getAchievements()) {
        if (a.completed && !this.achState.notified[a.id]) {
          this.achState.notified[a.id] = true;
          this.saveAchievements();
          if (this.onNotify) {
            const trail = a.trailId && window.getShinobiTrail ? window.getShinobiTrail(a.trailId) : null;
            const extra = trail ? ` + ✨ ${trail.name} Trail` : '';
            this.onNotify(`${a.icon} Medal: ${a.name}! (+${a.reward} 🪙${extra})`);
          }
        }
      }
      if (this.onUpdate) this.onUpdate();
    }

    // Gameplay hooks
    recordRunStart() {
      this.ensureToday();
      this.stats.totalRuns += 1;
      this.saveStats();
      this.daily.progress.todayRuns += 1;
      this.saveDaily();
      this.checkNewlyCompleted();
    }

    recordCorrectAnswer({ level, streak, speed, mode, powerup }) {
      this.ensureToday();
      this.stats.totalCorrect += 1;
      if (level > this.stats.bestLevel) this.stats.bestLevel = level;
      if (streak > this.stats.bestStreak) this.stats.bestStreak = streak;
      if (speed === 'hard' && level > this.stats.bestHardLevel) {
        this.stats.bestHardLevel = level;
      }
      if (speed === 'dynamic' && level > this.stats.bestDynamicLevel) {
        this.stats.bestDynamicLevel = level;
      }
      if (mode === 'division' && level > this.stats.bestDivisionLevel) {
        this.stats.bestDivisionLevel = level;
      }
      if (mode === 'addition' && level > this.stats.bestAdditionLevel) {
        this.stats.bestAdditionLevel = level;
      }
      if (mode === 'subtraction' && level > this.stats.bestSubtractionLevel) {
        this.stats.bestSubtractionLevel = level;
      }
      if (mode === 'mixed' && level > this.stats.bestMixedLevel) {
        this.stats.bestMixedLevel = level;
      }
      if (powerup === 'spring') {
        this.stats.springsUsed += 1;
      }
      if (powerup === 'scroll') {
        this.stats.scrollsUsed += 1;
      }
      this.saveStats();

      this.daily.progress.todayCorrect += 1;
      if (level > this.daily.progress.todayBestLevel) {
        this.daily.progress.todayBestLevel = level;
      }
      if (streak > this.daily.progress.todayBestStreak) {
        this.daily.progress.todayBestStreak = streak;
      }
      if ((speed === 'hard' || speed === 'dynamic') && level > this.daily.progress.todayBestChallengeLevel) {
        this.daily.progress.todayBestChallengeLevel = level;
      }
      if (powerup) {
        this.daily.progress.todayPowerups += 1;
      }
      this.saveDaily();
      this.checkNewlyCompleted();
    }

    recordShieldSave() {
      this.stats.shieldSaves += 1;
      this.saveStats();
      this.checkNewlyCompleted();
    }

    recordCharacterCount(count) {
      if (count > this.stats.unlockedChars) {
        this.stats.unlockedChars = count;
        this.saveStats();
        this.checkNewlyCompleted();
      }
    }
  }

  window.questEngine = new QuestEngine();
})();
