/* Game layer: Million Dollar Bills economy, mastery-gated championship progression,
 * cosmetics shop and daily training challenges. No real money, no randomized paid rewards. */
window.S65 = window.S65 || {};

(function () {
  const st = () => S65.Store.state;
  const L = () => S65.Learn;

  // ---------- Economy ----------
  const REWARD = { correct: 10, streakEvery: 5, streakBonus: 5, streakCap: 50, sessionComplete: 50, perfectSession: 250,
    examComplete: 200, examPassed: 1000, studyDay: 20, studyDayCap: 10, masteryStep: 150 };

  const listeners = [];
  function on(fn) { listeners.push(fn); }
  function emit(ev) { listeners.forEach((fn) => { try { fn(ev); } catch (e) { console.error(e); } }); }

  function award(amount, reason) {
    if (!amount) return 0;
    const s = st();
    s.bills += amount; s.lifetimeBills += amount;
    emit({ type: 'bills', amount, reason });
    return amount;
  }

  function spend(amount) {
    const s = st();
    if (s.bills < amount) return false;
    s.bills -= amount; return true;
  }

  /* Called by the match runner after every practice answer. Returns bills earned. */
  function onAnswer(q, ok, ctx = {}) {
    const s = st();
    const firstToday = !s.study.days[S65.Store.today()];
    const before = masterySnapshot();
    L().record(q, ok, ctx.ms || 0, ctx);
    let earned = 0;
    if (!ctx.exam) {
      if (ok) {
        earned += award(REWARD.correct * (ctx.mult || 1), null);
        const k = s.streak.current;
        if (k > 0 && k % REWARD.streakEvery === 0) {
          earned += award(Math.min(REWARD.streakCap, REWARD.streakBonus * k), `${k}-answer streak bonus`);
          emit({ type: 'streak', count: k });
        }
      }
      if (firstToday) {
        const ds = L().studyStreak();
        earned += award(REWARD.studyDay * Math.min(ds, REWARD.studyDayCap), `Day ${ds} training streak`);
      }
      // Weak-area improvement: first time each domain's mastery crosses 60/70/80/90% (with enough evidence)
      const after = masterySnapshot();
      for (const d of Object.keys(after)) {
        for (const th of [0.6, 0.7, 0.8, 0.9]) {
          const key = `${d}-${th}`;
          if (!s.masteryAwards[key] && after[d].n >= 15 && after[d].m >= th && before[d].m < th) {
            s.masteryAwards[key] = true;
            earned += award(REWARD.masteryStep, `${S65.domain(d).short} mastery reached ${Math.round(th * 100)}%`);
          }
        }
      }
      Daily.progress('answer', { q, ok });
    }
    S65.Store.save();
    return earned;
  }

  function masterySnapshot() {
    const out = {};
    for (const d of S65.EXAM.domains) { const x = L().domainStats(d.id); out[d.id] = { m: x.mastery, n: x.attempts }; }
    return out;
  }

  // ---------- Championship progression ----------
  const pct = (x) => `${Math.round(x * 100)}%`;

  function domainReq(id, attempts, cov, mastery) {
    const x = L().domainStats(id);
    const name = S65.domain(id).short;
    return [
      { label: `${name} questions answered`, cur: x.attempts, target: attempts, ok: x.attempts >= attempts },
      { label: `${name} concepts covered`, cur: pct(x.coverage), target: pct(cov), ok: x.coverage >= cov },
      { label: `${name} mastery (recent, weighted)`, cur: pct(x.mastery), target: pct(mastery), ok: x.mastery >= mastery && x.attempts >= attempts },
    ];
  }

  function examReq(minPct, minDomain, count) {
    const exams = st().exams.filter((e) => e.complete && e.official !== false);
    const qualifies = (e) => e.pct >= minPct && Object.values(e.per).every((p) => p.t === 0 || p.c / p.t >= minDomain);
    if (count === 1) {
      const best = exams.find(qualifies);
      const top = exams.reduce((m, e) => Math.max(m, e.pct), 0);
      return [{ label: `Simulated exam ≥ ${pct(minPct)} with every domain ≥ ${pct(minDomain)}`, cur: best ? 'Done' : exams.length ? `best ${pct(top)}` : 'none yet', target: '1 exam', ok: !!best }];
    }
    const run = titleRun(exams, minPct, minDomain);
    return [{ label: `Consecutive fresh simulations ≥ ${pct(minPct)}, every domain ≥ ${pct(minDomain)} (≤ ${Math.round(MAX_OVERLAP * 100)}% repeat questions)`, cur: run, target: count, ok: run >= count }];
  }

  /* Length of the current title run: most recent exams, each qualifying, each a distinct form,
   * and each sharing at most MAX_OVERLAP of its questions with the other exams in the run. */
  const MAX_OVERLAP = 0.25;
  function titleRun(exams, minPct, minDomain) {
    const qualifies = (e) => e.pct >= minPct && Object.values(e.per).every((p) => p.t === 0 || p.c / p.t >= minDomain);
    const run = [];
    for (let i = exams.length - 1; i >= 0; i--) {
      const e = exams[i];
      if (!qualifies(e) || run.some((r) => r.seed === e.seed || S65.Learn.examOverlap(r, e) > MAX_OVERLAP)) break;
      run.push(e);
    }
    return run.length;
  }

  const RANKS = [
    { id: 'dev', name: 'Developmental Wrestler', belt: null, color: '#8a8f98', reqs: () => [] },
    { id: 'rookie', name: 'Rookie Superstar', belt: 'Rookie of the Year Trophy', color: '#4fb3ff', reqs: () => {
      const recent = st().log.filter((e) => !e.x).slice(-40);
      const acc = recent.length ? recent.reduce((a, e) => a + e.ok, 0) / recent.length : 0;
      const doms = S65.EXAM.domains.map((d) => L().domainStats(d.id).attempts);
      return [
        { label: 'Practice questions answered', cur: st().log.filter((e) => !e.x).length, target: 40, ok: st().log.filter((e) => !e.x).length >= 40 },
        { label: 'Every domain attempted (≥ 5 each)', cur: `${doms.filter((n) => n >= 5).length}/4`, target: '4/4', ok: doms.every((n) => n >= 5) },
        { label: 'Accuracy over last 40 answers', cur: pct(acc), target: '60%', ok: recent.length >= 40 && acc >= 0.6 },
      ];
    } },
    { id: 'mdc', name: 'Million Dollar Champion', belt: 'Million Dollar Championship', color: '#f5c542', reqs: () => domainReq('ECON', 25, 0.6, 0.7) },
    { id: 'ic', name: 'Intercontinental Champion', belt: 'Intercontinental Championship', color: '#e6e6f0', reqs: () => domainReq('VEH', 35, 0.6, 0.7) },
    { id: 'us', name: 'United States Champion', belt: 'United States Championship', color: '#d33', reqs: () => domainReq('REC', 40, 0.6, 0.7) },
    { id: 'main', name: 'Main Event Superstar', belt: 'Main Event Ring Jacket', color: '#6b3fb8', reqs: () => domainReq('LAW', 40, 0.6, 0.7).concat(
      S65.EXAM.domains.map((d) => { const m = L().domainStats(d.id).mastery; return { label: `${d.short} mastery holds ≥ 65%`, cur: pct(m), target: '65%', ok: m >= 0.65 }; })) },
    { id: 'world', name: 'World Heavyweight Champion', belt: 'World Heavyweight Championship', color: '#ffd84a', reqs: () => examReq(0.8, 0.7, 1) },
    { id: 'undisputed', name: 'Undisputed Series 65 Champion', belt: 'Undisputed Series 65 Championship', color: '#fff3b0', reqs: () => {
      const c = S65.EXAM.championship; return examReq(c.minPct, c.minDomainPct, c.examsInARow);
    } },
  ];

  function rankIndex() {
    const s = st();
    let i = 0;
    for (let k = 1; k < RANKS.length; k++) if (s.belts[RANKS[k].id]) i = k; else break;
    return i;
  }

  /* Award any newly earned ranks (in order). Returns list of newly earned ranks. */
  function checkRanks() {
    const s = st();
    const earned = [];
    for (let k = 1; k < RANKS.length; k++) {
      const r = RANKS[k];
      if (s.belts[r.id]) continue;
      const reqs = r.reqs();
      if (reqs.length && reqs.every((x) => x.ok)) { s.belts[r.id] = Date.now(); earned.push(r); award(250 * k, `${r.name} title won`); }
      else break; // titles are won in order
    }
    if (earned.length) S65.Store.save();
    return earned;
  }

  /* Titles already held whose mastery requirement has slipped — "title defense" warning. */
  function titlesInJeopardy() {
    const s = st();
    return RANKS.filter((r, k) => k >= 2 && k <= 5 && s.belts[r.id]).filter((r) => !r.reqs().every((x) => x.ok));
  }

  // ---------- Trophies (mode achievements shown in the belt collection) ----------
  const TROPHIES = {
    rumble: { name: 'Battle Royal Winner', icon: '👑' },
    cage: { name: 'Steel Cage Escape Artist', icon: '⛓️' },
    million: { name: 'Million Dollar Jackpot', icon: '💰' },
    hardcore: { name: 'Hardcore Survivor', icon: '🔥' },
    tag: { name: 'Tag Team Gold', icon: '🤝' },
    perfect: { name: 'Flawless Victory', icon: '💎' },
    rematch: { name: 'Comeback Kid', icon: '🔁' },
    endurance: { name: 'Mountain Mover', icon: '⛰️' },
    mania: { name: 'Main Event Victor', icon: '⚰️' },
  };
  function trophy(mode) { const s = st(); s.trophies[mode] = (s.trophies[mode] || 0) + 1; }

  // ---------- Cosmetics ----------
  const SHOP = [
    // arenas (backgrounds)
    { id: 'arena-civic', cat: 'Arenas', name: 'Civic Center \'87', price: 0, desc: 'Smoky house-show lighting.' },
    { id: 'arena-stadium', cat: 'Arenas', name: 'Summer Stadium', price: 600, desc: 'Open-air supercard under the sun.' },
    { id: 'arena-vault', cat: 'Arenas', name: 'The Money Vault', price: 900, desc: 'Gold bars and vault doors. The mentor approves.' },
    { id: 'arena-neon', cat: 'Arenas', name: 'Neon Arcade Hall', price: 900, desc: 'Synthwave grid and laser lights.' },
    { id: 'arena-cage', cat: 'Arenas', name: 'Steel Cage Night', price: 1200, desc: 'Chain-link and a single spotlight.' },
    // themes
    { id: 'theme-classic', cat: 'Retro Themes', name: 'Classic Broadcast', price: 0, desc: 'Red, white & blue.' },
    { id: 'theme-crt', cat: 'Retro Themes', name: 'CRT Arcade Cabinet', price: 500, desc: 'Scanlines and phosphor glow.' },
    { id: 'theme-16bit', cat: 'Retro Themes', name: '16-Bit Console', price: 700, desc: 'Chunky pixel UI.' },
    { id: 'theme-handheld', cat: 'Retro Themes', name: 'Pocket Handheld', price: 700, desc: 'Four shades of green.' },
    // belts
    { id: 'belt-gold', cat: 'Championship Belts', name: 'Classic Gold Plates', price: 0, desc: 'The original gold.' },
    { id: 'belt-diamond', cat: 'Championship Belts', name: 'Diamond Money Belt', price: 2500, desc: 'Encrusted with (virtual) diamonds and dollar signs.' },
    { id: 'belt-neon', cat: 'Championship Belts', name: 'Neon Arcade Belt', price: 1200, desc: 'Glows in the dark.' },
    { id: 'belt-silver', cat: 'Championship Belts', name: 'Silver Spinner', price: 1500, desc: 'The centre plate spins.' },
    // celebration fx
    { id: 'fx-confetti', cat: 'Celebration Effects', name: 'Confetti Cannon', price: 0, desc: 'Red, white & blue confetti.' },
    { id: 'fx-cash', cat: 'Celebration Effects', name: 'Cash Rain', price: 800, desc: 'It\'s raining Million Dollar Bills.' },
    { id: 'fx-stars', cat: 'Celebration Effects', name: 'Starburst', price: 600, desc: 'Gold stars everywhere.' },
    { id: 'fx-lightning', cat: 'Celebration Effects', name: 'Lightning Storm', price: 1000, desc: 'Pure voltage.' },
    // entrances
    { id: 'ent-spotlight', cat: 'Entrance Animations', name: 'Spotlight Sweep', price: 0, desc: 'Classic spotlight entrance.' },
    { id: 'ent-pyro', cat: 'Entrance Animations', name: 'Pyro Blast', price: 900, desc: 'Fireworks on the stage.' },
    { id: 'ent-cash', cat: 'Entrance Animations', name: 'Money Shower', price: 900, desc: 'Enter through a shower of bills.' },
    { id: 'ent-lightning', cat: 'Entrance Animations', name: 'Thunderstrike', price: 1100, desc: 'Lightning hits the ring.' },
    // outfits & alternate skins
    { id: 'out-mentor-tux', cat: 'Outfits & Skins', name: 'Mentor: Midnight Tuxedo', price: 1000, char: 'mentor', sprite: { topColor: '#111', trim: '#f5c542', pantsColor: '#111' } },
    { id: 'out-mentor-white', cat: 'Outfits & Skins', name: 'Mentor: White Dinner Jacket', price: 1000, char: 'mentor', sprite: { topColor: '#f3f0e8', trim: '#c8a23a', pantsColor: '#1a1a1a' } },
    { id: 'out-flair-red', cat: 'Outfits & Skins', name: 'Silverfox: Ruby Robe', price: 800, char: 'flair', sprite: { topColor: '#b3001b', trim: '#ffd84a' } },
    { id: 'out-hitman-pink', cat: 'Outfits & Skins', name: 'Accurato: Hot-Pink Gear', price: 800, char: 'hitman', sprite: { topColor: '#ff4fa0', pantsColor: '#ff4fa0' } },
    { id: 'out-macho-blue', cat: 'Outfits & Skins', name: 'Mach-5: Electric Blue', price: 800, char: 'macho', sprite: { topColor: '#1fb6ff', trim: '#fff', pantsColor: '#1fb6ff', boots: '#fff' } },
    { id: 'out-hulk-red', cat: 'Outfits & Skins', name: 'Brody: Patriot Red', price: 800, char: 'hulk', sprite: { topColor: '#d61f26', trim: '#ffd400', pantsColor: '#d61f26', boots: '#ffd400' } },
    { id: 'out-deadman-purple', cat: 'Outfits & Skins', name: 'Auditor: Purple Shroud', price: 1500, char: 'deadman', sprite: { topColor: '#2a0e4a', trim: '#b38cff' } },
    { id: 'out-warrior-green', cat: 'Outfits & Skins', name: 'Voltage: Toxic Green', price: 800, char: 'warrior', sprite: { topColor: '#39ff14', pantsColor: '#39ff14', trim: '#ff00e6', boots: '#ff00e6' } },
  ];

  function buy(id) {
    const s = st();
    const it = SHOP.find((x) => x.id === id);
    if (!it || s.owned[id]) return false;
    if (!spend(it.price)) return false;
    s.owned[id] = true; equip(id); S65.Store.save(); return true;
  }

  function equip(id) {
    const s = st();
    const it = SHOP.find((x) => x.id === id);
    if (!it || !s.owned[id]) return;
    const slot = { Arenas: 'arena', 'Retro Themes': 'theme', 'Championship Belts': 'belt', 'Celebration Effects': 'fx', 'Entrance Animations': 'entrance' }[it.cat];
    if (slot) s.equipped[slot] = id;
    else if (it.char) s.equipped.outfits[it.char] = s.equipped.outfits[it.char] === id ? null : id;
    S65.Store.save();
  }

  // ---------- Daily training challenges ----------
  const Daily = {
    ensure() {
      const s = st();
      const d = S65.Store.today();
      if (s.daily.date === d) return s.daily.list;
      const r = S65.Gen.rng(Number(d.replace(/-/g, '')));
      const weak = L().weakestDomains(1)[0] || 'LAW';
      const modes = ['rumble', 'cage', 'perfect', 'tag', 'hardcore', 'million'];
      const mode = modes[Math.floor(r() * modes.length)];
      const list = [
        { id: 'answer', title: `Answer ${s.settings.dailyGoal} questions`, target: s.settings.dailyGoal, progress: 0, reward: 100 },
        { id: 'weak', title: `Get 6 right in ${S65.domain(weak).short} (your weakest domain)`, domain: weak, target: 6, progress: 0, reward: 150 },
        { id: 'streak', title: `Get ${5 + Math.floor(r() * 4)} correct in a row`, target: 0, progress: 0, reward: 100 },
        { id: 'mode', title: `Finish a ${S65.MODES[mode] ? S65.MODES[mode].name : mode}`, mode, target: 1, progress: 0, reward: 125 },
      ];
      list[2].target = Number(list[2].title.match(/\d+/)[0]);
      if ((window.S65_CARDS || []).length) list.push({ id: 'cards', title: 'Review 15 memory flashcards', target: 15, progress: 0, reward: 100 });
      if (Object.keys(s.rematch).length >= 3) list.push({ id: 'rematch', title: 'Win 3 Championship Rematch questions', target: 3, progress: 0, reward: 125 });
      s.daily = { date: d, list };
      S65.Store.save();
      return list;
    },
    progress(kind, data) {
      const list = this.ensure();
      const s = st();
      for (const c of list) {
        if (c.done) continue;
        if (kind === 'answer') {
          if (c.id === 'answer') c.progress++;
          if (c.id === 'weak' && data.ok && data.q.domain === c.domain) c.progress++;
          if (c.id === 'streak') c.progress = Math.max(c.progress, s.streak.current);
          if (c.id === 'rematch' && data.ok && data.q.rematchNote) c.progress++;
        }
        if (kind === 'match' && c.id === 'mode' && data.mode === c.mode) c.progress++;
        if (kind === 'card' && c.id === 'cards') c.progress++;
        if (c.progress >= c.target) { c.done = true; c.progress = c.target; award(c.reward, `Daily challenge: ${c.title}`); }
      }
    },
  };

  S65.Game = { titleRun, MAX_OVERLAP, REWARD, on, emit, award, spend, onAnswer, RANKS, rankIndex, checkRanks, titlesInJeopardy, TROPHIES, trophy, SHOP, buy, equip, Daily };
})();
