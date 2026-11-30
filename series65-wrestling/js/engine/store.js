/* Persistent player state (localStorage) with export/import. */
window.S65 = window.S65 || {};

(function () {
  const KEY = 's65-wrestling-save-v1';

  function today(d = new Date()) {
    const z = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  }

  function fresh() {
    return {
      version: 1,
      createdAt: Date.now(),
      player: { name: 'Rookie', partner: 'mentor' },
      settings: { anim: true, sound: true, volume: 0.6, dailyGoal: 20, examDate: '' },
      bills: 0,
      lifetimeBills: 0,
      items: {},        // qid -> SRS + history record
      concepts: {},     // concept -> { seen, correct, recent: [bool] }
      rematch: {},      // concept -> { qid, missedAt, clears }
      sessions: [],     // finished sessions (capped)
      exams: [],        // full simulations
      streak: { current: 0, best: 0 },
      study: { days: {}, current: 0, best: 0, lastDay: '' }, // days: date -> answered count
      belts: {},        // beltId -> timestamp earned
      trophies: {},     // mode trophy id -> count
      masteryAwards: {},// `${domain}-${threshold}` -> true
      owned: { 'arena-civic': true, 'theme-classic': true, 'belt-gold': true, 'fx-confetti': true, 'ent-spotlight': true },
      equipped: { arena: 'arena-civic', theme: 'theme-classic', belt: 'belt-gold', fx: 'fx-confetti', entrance: 'ent-spotlight', outfits: {} },
      records: { rumbleBest: 0, millionBest: 0, perfectBest: 0, hardcoreBest: 0, enduranceBest: 0 },
      daily: { date: '', list: [] },
      cards: {},        // flashcard id -> SRS record
      matchSets: {},    // matching set id -> { plays, best, last, due }
      modules: {},      // module id -> { quizBest, quizzes }
      cardDay: { date: '', fresh: 0 },
      customQuestions: [],
      log: [],          // recent answers {t, qid, domain, ok} capped for trend charts
    };
  }

  function merge(base, saved) {
    // Shallow-deep merge so new fields appear for old saves.
    for (const k of Object.keys(saved || {})) {
      if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && saved[k] && typeof saved[k] === 'object' && !Array.isArray(saved[k])) {
        base[k] = merge(base[k], saved[k]);
      } else {
        base[k] = saved[k];
      }
    }
    return base;
  }

  let memoryOnly = false;
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return merge(fresh(), JSON.parse(raw));
    } catch (e) { memoryOnly = true; }
    return fresh();
  }

  const Store = {
    KEY, today, fresh,
    state: null,
    init() { this.state = load(); return this.state; },
    save() {
      if (memoryOnly) return;
      try { localStorage.setItem(KEY, JSON.stringify(this.state)); } catch (e) { memoryOnly = true; }
    },
    get persistent() { return !memoryOnly; },
    exportJSON() { return JSON.stringify(this.state, null, 1); },
    importJSON(text) {
      const obj = JSON.parse(text);
      if (!obj || typeof obj !== 'object' || obj.version !== 1) throw new Error('Not a Million Dollar Mat save file.');
      this.state = merge(fresh(), obj);
      this.save();
    },
    reset() { this.state = fresh(); this.save(); },
  };

  S65.Store = Store;
})();
