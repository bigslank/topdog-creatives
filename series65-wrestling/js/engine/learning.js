/* Learning engine: spaced repetition (SM-2 variant), mastery estimates, readiness,
 * adaptive question selection, exam-form assembly and Championship Rematch queue. */
window.S65 = window.S65 || {};

(function () {
  const DAY = 86400000;
  const MIN = 60000;
  const st = () => S65.Store.state;
  const now = () => Date.now();

  // ---------- Spaced repetition ----------
  function item(key) {
    const s = st();
    return (s.items[key] = s.items[key] || { reps: 0, ease: 2.5, interval: 0, due: 0, lapses: 0, seen: 0, correct: 0, last: 0, hist: [], exams: 0, lastExam: 0, avgMs: 0 });
  }

  function schedule(it, ok, ms) {
    const q = ok ? (ms < 45000 ? 5 : 4) : 1;
    if (ok) {
      it.reps += 1;
      it.interval = it.reps === 1 ? 1 : it.reps === 2 ? 3 : Math.round(it.interval * it.ease);
      it.due = now() + it.interval * DAY;
    } else {
      it.reps = 0; it.lapses += 1; it.interval = 0;
      it.due = now() + 10 * MIN; // relearn soon
    }
    it.ease = Math.max(1.3, it.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  }

  // ---------- Recording answers ----------
  function record(q, ok, ms, ctx = {}) {
    const s = st();
    const it = item(q.srsKey || q.id);
    it.seen += 1; if (ok) it.correct += 1; it.last = now();
    it.hist.push(ok ? 1 : 0); if (it.hist.length > 10) it.hist.shift();
    it.avgMs = it.avgMs ? Math.round(it.avgMs * 0.7 + ms * 0.3) : ms;
    if (!ctx.exam) schedule(it, ok, ms); // exams don't disturb SRS intervals, only history
    else { it.exams += 1; it.lastExam = now(); }

    const c = (s.concepts[q.concept] = s.concepts[q.concept] || { seen: 0, correct: 0, recent: [] });
    c.seen += 1; if (ok) c.correct += 1;
    c.recent.push(ok ? 1 : 0); if (c.recent.length > 10) c.recent.shift();

    // Championship Rematch queue: concept-level, cleared by two later correct answers.
    if (!ok) s.rematch[q.concept] = { qid: q.srsKey || q.id, missedAt: now(), clears: 0, domain: q.domain };
    else if (s.rematch[q.concept] && !ctx.exam) {
      const r = s.rematch[q.concept];
      if ((q.srsKey || q.id) !== r.qid || ctx.rematch) r.clears += 1;
      if (r.clears >= 2) delete s.rematch[q.concept];
    }

    if (!ctx.exam) {
      if (ok) { s.streak.current += 1; s.streak.best = Math.max(s.streak.best, s.streak.current); } else s.streak.current = 0;
    }

    // study-day streak
    const d = S65.Store.today();
    s.study.days[d] = (s.study.days[d] || 0) + 1;
    if (s.study.lastDay !== d) {
      const y = S65.Store.today(new Date(now() - DAY));
      s.study.current = s.study.lastDay === y ? s.study.current + 1 : 1;
      s.study.best = Math.max(s.study.best, s.study.current);
      s.study.lastDay = d;
    }

    s.log.push({ t: now(), d: q.domain, k: q.srsKey || q.id, c: q.concept, ok: ok ? 1 : 0, x: ctx.exam ? 1 : 0 });
    if (s.log.length > 4000) s.log.splice(0, s.log.length - 4000);
  }

  /* Study streak is "alive" if last study day is today or yesterday. */
  function studyStreak() {
    const s = st();
    const t = S65.Store.today();
    const y = S65.Store.today(new Date(now() - DAY));
    return s.study.lastDay === t || s.study.lastDay === y ? s.study.current : 0;
  }

  // ---------- Mastery ----------
  /* Recency-weighted accuracy with a Beta(1,1) prior, over the last N attempts in a domain. */
  function domainStats(domain, N = 60) {
    const log = st().log.filter((e) => e.d === domain);
    const recent = log.slice(-N);
    let w = 0, ws = 0;
    recent.forEach((e, i) => { const wt = Math.pow(0.97, recent.length - 1 - i); w += wt; ws += wt * e.ok; });
    const mastery = (ws + 1) / (w + 2);
    const concepts = S65.Bank.concepts(domain);
    const seenConcepts = concepts.filter((c) => st().concepts[c]).length;
    const raw = recent.length ? recent.reduce((a, e) => a + e.ok, 0) / recent.length : 0;
    return { attempts: log.length, recentN: recent.length, mastery, raw, coverage: concepts.length ? seenConcepts / concepts.length : 0, concepts: concepts.length, seenConcepts };
  }

  function allDomainStats() {
    const out = {};
    for (const d of S65.EXAM.domains) out[d.id] = domainStats(d.id);
    return out;
  }

  function topicStats() {
    const s = st();
    const rows = {};
    for (const [concept, c] of Object.entries(s.concepts)) {
      const domain = S65.Bank.conceptDomain(concept);
      if (!domain) continue;
      const topic = S65.Bank.conceptTopic(concept);
      const k = `${domain}|${topic}`;
      const r = (rows[k] = rows[k] || { domain, topic, seen: 0, correct: 0, recent: [] });
      r.seen += c.seen; r.correct += c.correct; r.recent = r.recent.concat(c.recent);
    }
    return Object.values(rows).map((r) => ({ ...r, acc: r.seen ? r.correct / r.seen : 0, recentAcc: r.recent.length ? r.recent.reduce((a, b) => a + b, 0) / r.recent.length : 0 }));
  }

  function weakConcepts(limit = 8) {
    const s = st();
    return Object.entries(s.concepts)
      .filter(([k, c]) => c.seen >= 1 && S65.Bank.conceptDomain(k))
      .map(([k, c]) => ({ concept: k, domain: S65.Bank.conceptDomain(k), topic: S65.Bank.conceptTopic(k), seen: c.seen,
        acc: (c.recent.reduce((a, b) => a + b, 0) + 1) / (c.recent.length + 2) }))
      .sort((a, b) => a.acc - b.acc || b.seen - a.seen)
      .slice(0, limit);
  }

  function weakestDomains(n = 2) {
    const ds = allDomainStats();
    return S65.EXAM.domains.map((d) => ({ id: d.id, m: ds[d.id].mastery - (ds[d.id].attempts < 10 ? 0.05 : 0) }))
      .sort((a, b) => a.m - b.m).slice(0, n).map((x) => x.id);
  }

  /* Exam readiness: blueprint-weighted practice mastery blended with recent simulated exams. */
  function readiness() {
    const ds = allDomainStats();
    let practice = 0;
    for (const d of S65.EXAM.domains) practice += d.weight * ds[d.id].mastery;
    const exams = st().exams.slice(-2);
    const examAvg = exams.length ? exams.reduce((a, e) => a + e.pct, 0) / exams.length : null;
    const predicted = examAvg == null ? practice : 0.5 * practice + 0.5 * examAvg;
    const total = S65.EXAM.domains.reduce((a, d) => a + ds[d.id].attempts, 0);
    const coverage = S65.EXAM.domains.reduce((a, d) => a + d.weight * ds[d.id].coverage, 0);
    const confidence = total < 60 || coverage < 0.4 ? 'low' : total < 250 || coverage < 0.75 || !exams.length ? 'medium' : 'high';
    const pass = S65.EXAM.passPct;
    const weakest = Math.min(...S65.EXAM.domains.map((d) => ds[d.id].mastery));
    let label = total < 20 ? 'Calibrating: play a few matches' : 'In Training';
    if (total < 20) { /* keep calibrating label */ } else if (predicted >= 0.85 && weakest >= 0.75) label = 'Main Event Ready';
    else if (predicted >= pass + 0.05) label = 'Title Contender';
    else if (predicted >= pass - 0.03) label = 'On the Bubble';
    return { predicted, practice, examAvg, confidence, coverage, total, label, pass, domains: ds };
  }

  // ---------- Selection ----------
  function candidates(domains, minD = 1, maxD = 3, module = null) {
    const list = [];
    const inModule = (d, topic) => !module || S65.moduleOf(d, topic) === module;
    for (const d of domains) {
      for (const q of S65.Bank.byDomain[d] || []) if (q.difficulty >= minD && q.difficulty <= maxD && inModule(d, q.topic)) list.push({ q, d });
      for (const k of S65.Gen.keysFor(d)) {
        const t = S65.Gen.templates[k];
        if (t.difficulty >= minD && t.difficulty <= maxD && inModule(d, t.topic)) list.push({ gen: k, d, srsKey: `gen:${k}`, concept: `calc-${k}` });
      }
    }
    return list;
  }

  function scoreCandidate(c, mode) {
    const s = st();
    const key = c.q ? c.q.srsKey : c.srsKey;
    const concept = c.q ? c.q.concept : c.concept;
    const it = s.items[key];
    const con = s.concepts[concept];
    let score = Math.random();
    if (!it) score += mode === 'review' ? 0 : 2.2;
    else {
      if (it.due <= now()) score += 3 + Math.min(3, (now() - it.due) / DAY / 3);
      if (now() - it.last < 15 * MIN) score -= 6;
      score += (1 - (it.hist.reduce((a, b) => a + b, 0) + 1) / (it.hist.length + 2)) * 2;
    }
    if (con) score += (1 - (con.recent.reduce((a, b) => a + b, 0) + 1) / (con.recent.length + 2)) * 2.5;
    if (s.rematch[concept]) score += 1.5;
    if (c.gen) score -= 0.4; // keep static questions the majority
    return score;
  }

  function materialize(c) {
    if (c.q) return S65.Bank.present(c.q);
    return S65.Gen.generate(c.gen, (Math.random() * 2 ** 31) | 1);
  }

  /* Adaptive picker. options: count, domains, minD, maxD, exclude(Set of srsKeys), domainBias ('blueprint'|'weak'|'even') */
  function pick(opts = {}) {
    const count = opts.count || 10;
    const domains = opts.domains || S65.EXAM.domains.map((d) => d.id);
    const exclude = new Set(opts.exclude || []);
    if (opts.module && S65.MODULE_BY_ID[opts.module]) opts = Object.assign({}, opts, { domains: [S65.MODULE_BY_ID[opts.module].domain], domainBias: 'even' });
    const domains2 = opts.domains || domains;
    const pool = candidates(domains2, opts.minD || 1, opts.maxD || 3, opts.module || null);
    const ds = allDomainStats();
    const weights = domains2.map((d) => {
      const bp = opts.domainBias === 'even' ? 1 : S65.domain(d).weight;
      const weak = 1.6 - ds[d].mastery; // weaker → more questions
      return opts.domainBias === 'blueprint' ? bp : bp * weak;
    });
    const out = [];
    const usedGen = {};
    let guard = 0;
    while (out.length < count && guard++ < count * 20) {
      // choose domain
      let r = Math.random() * weights.reduce((a, b) => a + b, 0), di = 0;
      for (; di < weights.length - 1; di++) { r -= weights[di]; if (r <= 0) break; }
      const d = domains2[di];
      const opts2 = pool.filter((c) => c.d === d && !exclude.has(c.q ? c.q.srsKey : c.srsKey) && !(c.gen && (usedGen[c.gen] || 0) >= 1));
      if (!opts2.length) { weights[di] = 0; if (weights.every((w) => w === 0)) break; continue; }
      const scored = opts2.map((c) => ({ c, s: scoreCandidate(c, opts.mode) })).sort((a, b) => b.s - a.s);
      const chosen = scored[Math.floor(Math.random() * Math.min(3, scored.length))].c;
      if (chosen.q) exclude.add(chosen.q.srsKey); else usedGen[chosen.gen] = (usedGen[chosen.gen] || 0) + 1;
      out.push(materialize(chosen));
    }
    // fallback: if pool exhausted (tiny bank), allow generated repeats
    while (out.length < count) {
      const ks = domains2.flatMap((d) => S65.Gen.keysFor(d)).filter((k) => !opts.module || S65.moduleOf(S65.Gen.templates[k].domain, S65.Gen.templates[k].topic) === opts.module);
      if (!ks.length) break;
      out.push(S65.Gen.generate(ks[Math.floor(Math.random() * ks.length)], (Math.random() * 2 ** 31) | 1));
    }
    return out;
  }

  /* Rematch: a DIFFERENT question on each missed concept (new numbers for calculation concepts). */
  function pickRematch(count = 10) {
    const s = st();
    const entries = Object.entries(s.rematch).sort((a, b) => a[1].missedAt - b[1].missedAt).slice(0, count);
    const out = [];
    for (const [concept, r] of entries) {
      const g = S65.Gen.keyForConcept(concept);
      if (g) { out.push(Object.assign(S65.Gen.generate(g, (Math.random() * 2 ** 31) | 1), { rematchNote: 'New numbers, same concept' })); continue; }
      const list = (S65.Bank.byConcept[concept] || []).filter((q) => q.srsKey !== r.qid);
      if (list.length) {
        list.sort((a, b) => ((s.items[a.srsKey] || {}).last || 0) - ((s.items[b.srsKey] || {}).last || 0));
        out.push(Object.assign(S65.Bank.present(list[0]), { rematchNote: 'New scenario, same concept' }));
      } else if (S65.Bank.byId[r.qid]) {
        out.push(Object.assign(S65.Bank.present(S65.Bank.byId[r.qid]), { rematchNote: 'Same question, choices reshuffled (add more questions on this concept for fresh scenarios)' }));
      }
    }
    return out;
  }

  /* Full exam form: blueprint item counts, freshness-first ordering, 10 hidden unscored pretest items. */
  function buildExam(seed) {
    const r = S65.Gen.rng(seed);
    const s = st();
    const E = S65.EXAM;
    const preByDomain = { ECON: 1, VEH: 3, REC: 3, LAW: 3 };
    const form = [];
    const notes = [];
    for (const d of E.domains) {
      const need = d.items + (preByDomain[d.id] || 0);
      const stat = (S65.Bank.byDomain[d.id] || []).slice();
      const freshness = (q) => { const it = s.items[q.srsKey]; return it ? (it.lastExam ? 2 : 1) + r() * 0.9 : r() * 0.9; };
      stat.sort((a, b) => freshness(a) - freshness(b));
      const gens = S65.Gen.keysFor(d.id);
      let genTarget = Math.min(gens.length, Math.round(need * 0.2));
      let staticTake = Math.min(stat.length, need - genTarget);
      genTarget = need - staticTake;
      const items = stat.slice(0, staticTake).map((q) => S65.Bank.present(q, (r() * 2 ** 31) | 1));
      for (let i = 0; i < genTarget && gens.length; i++) items.push(S65.Gen.generate(gens[i % gens.length], (r() * 2 ** 31) | 1));
      if (items.length < need) notes.push(`${d.short}: only ${items.length} of ${need} items available`);
      items.forEach((q) => { q._domainSlot = d.id; });
      form.push(...items);
    }
    // shuffle whole form
    for (let i = form.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [form[i], form[j]] = [form[j], form[i]]; }
    // choose hidden pretest items proportionally (first static items found per domain)
    const pre = { ...preByDomain };
    for (const q of form) { if (pre[q.domain] > 0 && !q.generated) { q.pretest = true; pre[q.domain]--; } }
    for (const q of form) { if (pre[q.domain] > 0 && !q.pretest) { q.pretest = true; pre[q.domain]--; } }
    return { seed, items: form, notes };
  }

  /* Score an exam: items = [{q, chosen}] */
  function scoreExam(results) {
    const per = {};
    for (const d of S65.EXAM.domains) per[d.id] = { c: 0, t: 0 };
    let correct = 0, scored = 0;
    for (const { q, chosen } of results) {
      if (q.pretest) continue;
      scored++;
      per[q.domain].t++;
      if (chosen === q.answer) { correct++; per[q.domain].c++; }
    }
    const pct = scored ? correct / scored : 0;
    const passed = scored === S65.EXAM.scoredItems ? correct >= S65.EXAM.passCorrect : pct >= S65.EXAM.passPct;
    return { correct, scored, pct, passed, per };
  }


  // ---------- Flashcards (separate SRS deck) ----------
  const CARD_NEW_PER_DAY = 25;
  function cardRec(id) {
    const s = st();
    return (s.cards[id] = s.cards[id] || { reps: 0, ease: 2.5, interval: 0, due: 0, lapses: 0, seen: 0, last: 0 });
  }
  /* grade: 0 again, 1 hard, 2 good, 3 easy */
  function gradeCard(id, grade) {
    const c = cardRec(id);
    const q = [1, 3, 4, 5][grade];
    c.seen++; c.last = now();
    if (grade === 0) { c.reps = 0; c.lapses++; c.interval = 0; c.due = now() + 5 * MIN; }
    else {
      c.reps++;
      const base = c.reps === 1 ? 1 : c.reps === 2 ? (grade === 3 ? 4 : 3) : Math.round(c.interval * c.ease * (grade === 1 ? 0.6 : grade === 3 ? 1.3 : 1));
      c.interval = Math.max(1, grade === 1 ? Math.max(1, Math.round(base * 0.6)) : base);
      c.due = now() + c.interval * DAY;
    }
    c.ease = Math.max(1.3, c.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  }
  function cardsDue() { const t = now(); return (window.S65_CARDS || []).filter((c) => { const r = st().cards[c.id]; return r && r.seen && r.due <= t; }); }
  function newCardsLeftToday() {
    const s = st(); const d = S65.Store.today();
    if (s.cardDay.date !== d) s.cardDay = { date: d, fresh: 0 };
    return Math.max(0, CARD_NEW_PER_DAY - s.cardDay.fresh);
  }
  /* Deck for a session: due cards first (most overdue first), then new cards (weakest domain first). */
  function pickCards(limit = 20, domain, module) {
    const s = st();
    const keep = (c) => (!domain || c.domain === domain) && (!module || S65.moduleOf(c.domain, c.topic) === module);
    const all = (window.S65_CARDS || []).filter(keep);
    const due = cardsDue().filter(keep).sort((a, b) => s.cards[a.id].due - s.cards[b.id].due);
    const out = due.slice(0, limit);
    if (out.length < limit) {
      const weakOrder = weakestDomains(4);
      const fresh = all.filter((c) => !s.cards[c.id]).sort((a, b) => weakOrder.indexOf(a.domain) - weakOrder.indexOf(b.domain) || (Math.random() - 0.5));
      out.push(...fresh.slice(0, Math.min(limit - out.length, newCardsLeftToday())));
    }
    return out;
  }
  function noteNewCard() { const s = st(); newCardsLeftToday(); s.cardDay.fresh++; }
  function cardStats() {
    const s = st(); const all = window.S65_CARDS || [];
    const seen = all.filter((c) => s.cards[c.id]);
    return { total: all.length, seen: seen.length, due: cardsDue().length, mature: seen.filter((c) => s.cards[c.id].interval >= 21).length };
  }

  // ---------- Study plan ----------
  function plan() {
    const s = st();
    const bank = S65.Bank.all.length;
    const seenQ = S65.Bank.all.filter((q) => s.items[q.srsKey] && s.items[q.srsKey].seen).length;
    const unseen = bank - seenQ;
    const dueQ = (function () { const t = now(); return Object.values(s.items).filter((i) => i.seen && i.due <= t).length; })();
    const cs = cardStats();
    const exam = s.settings.examDate ? new Date(s.settings.examDate + 'T09:00') : null;
    const days = exam ? Math.ceil((exam - now()) / DAY) : null;
    let newPerDay = Math.max(15, Math.round(s.settings.dailyGoal * 0.6));
    let phase = 'Build';
    if (days != null && days > 0) {
      const firstPassDays = Math.max(1, days - 14); // finish first pass two weeks out
      newPerDay = Math.max(10, Math.ceil(unseen / firstPassDays));
      phase = days <= 14 ? 'Peak' : days <= 35 ? 'Sharpen' : 'Build';
    }
    const simsDone = s.exams.filter((e) => now() - e.date < 21 * DAY).length;
    let simAdvice = 'Take your first full simulation once readiness reaches about 70%.';
    if (days != null && days > 0 && days <= 35) simAdvice = days <= 14 ? 'Peak phase: a full simulation every 2–3 days, and review every miss.' : 'Sharpen phase: one full simulation a week, plus rematches.';
    return { bank, seenQ, unseen, dueQ, cards: cs, days, newPerDay: unseen ? Math.min(newPerDay, unseen) : 0, phase, simAdvice, simsDone,
      cardsToday: Math.min(cs.due + newCardsLeftToday(), 40) };
  }

  /* Overlap between two exam records' static item ids (fraction of the smaller form). */
  function examOverlap(a, b) {
    if (!a.items || !b.items) return 0;
    const sa = new Set(a.items); const shared = b.items.filter((x) => sa.has(x)).length;
    return shared / Math.max(1, Math.min(a.items.length, b.items.length));
  }

  S65.Learn = { gradeCard, cardRec, pickCards, cardsDue, noteNewCard, cardStats, newCardsLeftToday, plan, examOverlap, record, item, studyStreak, domainStats, allDomainStats, topicStats, weakConcepts, weakestDomains, readiness,
    pick, pickRematch, buildExam, scoreExam, dueCount() { const t = now(); return Object.values(st().items).filter((i) => i.seen && i.due <= t).length; } };
})();
