/* Game mode definitions. Every practice mode runs on one match runner (js/ui/match.js).
 * Hooks: setup(opts) -> state; next(state) -> question|null; answer(state, ok) -> {end, win, msg};
 * hud(state) -> html; finish(state) -> {win, headline, bills}. The full exam runs in js/ui/exam.js. */
window.S65 = window.S65 || {};

(function () {
  const L = () => S65.Learn;
  const all = () => S65.EXAM.domains.map((d) => d.id);
  const meter = (label, val, max, cls = '') => `<div class="meter ${cls}"><span>${label}</span><div class="bar"><i style="width:${Math.max(0, Math.min(100, (val / max) * 100))}%"></i></div><b>${val}/${max}</b></div>`;

  function queueMode(qs) { return { queue: qs, i: 0, correct: 0, wrong: 0, base: qs.length, relearned: 0 }; }
  const nextFromQueue = (s) => s.queue[s.i++] || null;
  /* Learning step: a missed question comes back once (choices reshuffled) before the match ends.
   * Re-asks don't change the match score; they're there to lock the fact in. */
  function relearn(s, ok) {
    const q = s.queue[s.i - 1];
    if (q && q.relearn) { if (ok) s.relearned++; return; }
    if (ok) s.correct++; else s.wrong++;
    if (!ok && q) {
      const again = q.generated ? Object.assign({}, q) : S65.Bank.present(S65.Bank.byId[q.id] || q);
      again.relearn = true; again.rematchNote = 'Learning step: try it again';
      const at = Math.min(s.queue.length, s.i + 3);
      s.queue.splice(at, 0, again);
    }
  }

  S65.MODES = {
    career: {
      name: 'Career Match', icon: '🏆', host: 'mentor', tagline: 'Adaptive 10-question match against the coach of your weakest area.',
      desc: 'The core of Championship Career Mode. Each match is built from your due reviews, weak concepts and unseen material, and it\'s weighted toward the domain you need for your next title.',
      setup(o) {
        const weak = L().weakestDomains(1)[0];
        const s = queueMode(L().pick({ count: o.count || 10, domains: o.domains, module: o.module }));
        s.module = o.module || null;
        s.opponent = S65.DOMAIN_COACH[weak] || 'flair';
        return s;
      },
      next: nextFromQueue,
      answer(s, ok) { relearn(s, ok); return { end: s.i >= s.queue.length }; },
      hud: (s) => meter('Score', s.correct, s.base),
      finish: (s) => ({ win: s.correct / s.base >= 0.7, headline: `${s.correct}/${s.base} correct${s.relearned ? ` · ${s.relearned} fixed on the re-ask` : ''}`, bills: 0 }),
    },

    review: {
      name: 'Daily Review', icon: '🧠', host: 'hitman', tagline: 'Spaced-repetition reviews that are due today, so you remember them for good.',
      desc: 'Only questions your memory schedule says are due, most overdue first. Misses come back again within the same session. Do this every day, before new material, and your memory curve stays flat.',
      requires: () => S65.Learn.dueCount() > 0,
      setup() {
        const t = Date.now(); const st = S65.Store.state;
        const keys = Object.entries(st.items).filter(([, it]) => it.seen && it.due <= t).sort((a, b) => a[1].due - b[1].due).slice(0, 20).map(([k]) => k);
        const qs = keys.map((k) => {
          if (k.startsWith('gen:')) return S65.Gen.generate(k.slice(4), (Math.random() * 2 ** 31) | 1);
          return S65.Bank.byId[k] ? S65.Bank.present(S65.Bank.byId[k]) : null;
        }).filter(Boolean);
        return queueMode(qs);
      },
      next: nextFromQueue,
      answer(s, ok) { relearn(s, ok); return { end: s.i >= s.queue.length }; },
      hud: (s) => meter('Remembered', s.correct, s.base),
      finish: (s) => ({ win: s.correct / Math.max(1, s.base) >= 0.8, headline: `${s.correct}/${s.base} remembered`, bills: s.base * 3 }),
    },

    rumble: {
      name: 'Battle Royal 30', icon: '🤼', host: 'macho', tagline: 'Eliminate all 30 opponents. Wrong answers drain your momentum.',
      desc: 'Every correct answer throws the next entrant over the top rope. Each miss costs 25% momentum, so four misses and you\'re eliminated. Questions get harder as the ring empties.',
      setup() { return { eliminated: 0, health: 100, correct: 0, wrong: 0, used: new Set(), n: 0 }; },
      next(s) {
        if (s.eliminated >= 30 || s.health <= 0) return null;
        const minD = s.eliminated < 10 ? 1 : s.eliminated < 20 ? 1 : 2;
        const maxD = s.eliminated < 10 ? 2 : 3;
        const q = L().pick({ count: 1, minD, maxD, exclude: s.used })[0];
        if (q) s.used.add(q.srsKey || q.id);
        s.opponentName = S65.JOBBERS[s.eliminated % S65.JOBBERS.length];
        return q;
      },
      answer(s, ok) {
        if (ok) { s.correct++; s.eliminated++; } else { s.wrong++; s.health -= 25; }
        const win = s.eliminated >= 30;
        return { end: win || s.health <= 0, win, msg: ok ? `${s.opponentName} ELIMINATED! (${s.eliminated}/30)` : `${s.opponentName} hits you hard! Momentum ${Math.max(0, s.health)}%` };
      },
      hud: (s) => meter('Eliminated', s.eliminated, 30) + meter('Momentum', Math.max(0, s.health), 100, 'hp'),
      finish(s) {
        S65.Store.state.records.rumbleBest = Math.max(S65.Store.state.records.rumbleBest, s.eliminated);
        return { win: s.eliminated >= 30, headline: s.eliminated >= 30 ? 'Last wrestler standing!' : `Eliminated after ${s.eliminated} eliminations`, bills: s.eliminated >= 30 ? 500 : s.eliminated * 5 };
      },
    },

    cage: {
      name: 'Steel Cage Challenge', icon: '⛓️', host: 'rattler', tagline: 'Hard questions in one subject. 9 correct escapes the cage; 4 misses locks it.',
      desc: 'Pick a domain and climb out. Only difficulty 2–3 questions. Every correct answer climbs the cage wall; four wrong answers and the door slams shut.',
      needsDomain: true,
      setup(o) {
        const d = o.domain || L().weakestDomains(1)[0];
        return Object.assign(queueMode(L().pick({ count: 12, domains: [d], minD: 2, domainBias: 'even' })), { domain: d });
      },
      next(s) { return s.correct >= 9 || s.wrong >= 4 ? null : nextFromQueue(s); },
      answer(s, ok) {
        ok ? s.correct++ : s.wrong++;
        const win = s.correct >= 9;
        return { end: win || s.wrong >= 4 || s.i >= s.queue.length, win, msg: ok ? 'You climb higher up the cage!' : 'Dragged back down!' };
      },
      hud: (s) => meter('Climb', s.correct, 9) + meter('Misses', s.wrong, 4, 'hp-bad'),
      finish: (s) => ({ win: s.correct >= 9, headline: s.correct >= 9 ? `Escaped the ${S65.domain(s.domain).short} cage!` : 'The cage door slammed shut.', bills: s.correct >= 9 ? 300 : 0 }),
    },

    million: {
      name: 'Million Dollar Challenge', icon: '💰', host: 'mentor', tagline: '12 rungs, rising difficulty, up to $1,000,000 in prize money.',
      desc: 'The mentor\'s private game show. Each rung is harder and pays more. A wrong answer ends the challenge, but you keep any prize you\'ve banked at a safe rung ($1,000 and $50,000). You can walk away any time. You can never lose bills you already have.',
      ladder: [100, 250, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 1000000],
      safe: [3, 8],
      setup() { return { rung: 0, banked: 0, correct: 0, wrong: 0, used: new Set(), walked: false }; },
      next(s) {
        if (s.rung >= 12 || s.wrong || s.walked) return null;
        const d = s.rung < 4 ? [1, 1] : s.rung < 8 ? [2, 2] : [3, 3];
        let q = L().pick({ count: 1, minD: d[0], maxD: d[1], exclude: s.used })[0];
        if (q) s.used.add(q.srsKey || q.id);
        return q;
      },
      answer(s, ok) {
        const lad = S65.MODES.million.ladder;
        if (ok) { s.correct++; s.rung++; if (S65.MODES.million.safe.includes(s.rung - 1) || s.rung === 12) s.banked = lad[s.rung - 1]; }
        else s.wrong++;
        return { end: !ok || s.rung >= 12, win: s.rung >= 12, msg: ok ? `$${lad[s.rung - 1].toLocaleString()} answer!` : `Wrong! You leave with $${s.banked.toLocaleString()}.` };
      },
      walkAway(s) { s.walked = true; s.banked = s.rung ? S65.MODES.million.ladder[s.rung - 1] : 0; },
      hud(s) {
        const lad = S65.MODES.million.ladder;
        return `<ol class="ladder">${lad.map((v, i) => `<li class="${i === s.rung ? 'now' : ''} ${i < s.rung ? 'won' : ''} ${S65.MODES.million.safe.includes(i) ? 'safe' : ''}">$${v.toLocaleString()}</li>`).reverse().join('')}</ol>`;
      },
      finish(s) {
        const prize = s.banked;
        S65.Store.state.records.millionBest = Math.max(S65.Store.state.records.millionBest, prize);
        return { win: s.rung >= 12, headline: `Prize money: $${prize.toLocaleString()}`, bills: Math.round(prize / 2500) };
      },
    },

    hardcore: {
      name: 'Hardcore Match', icon: '🔥', host: 'warrior', tagline: '15 hard questions from your weakest subjects. 10-minute clock.',
      desc: 'No disqualifications, no easy questions. Difficulty 2–3 questions from your two weakest domains and weakest concepts, against a 10-minute match clock. The clock pauses while you read each explanation. Win with 11 or more correct.',
      timer: 600,
      setup() { return queueMode(L().pick({ count: 15, domains: L().weakestDomains(2), minD: 2, domainBias: 'even' })); },
      next: nextFromQueue,
      answer(s, ok) { ok ? s.correct++ : s.wrong++; return { end: s.i >= s.queue.length }; },
      hud: (s) => meter('Score', s.correct, 15),
      finish(s) {
        S65.Store.state.records.hardcoreBest = Math.max(S65.Store.state.records.hardcoreBest, s.correct);
        return { win: s.correct >= 11 && !s.timedOut, headline: s.timedOut ? `Time! ${s.correct} correct` : `${s.correct}/15 survived`, bills: s.correct >= 11 ? 300 : 0 };
      },
    },

    tag: {
      name: 'Tag Team Training', icon: '🤝', host: 'hitman', tagline: 'Alternate between two subjects to practice switching concepts.',
      desc: 'Two coaches tag in and out. Questions alternate between two domains, which drills the context-switching the real exam demands. Win with 12/16 and at least 5 correct for each partner.',
      needsTwoDomains: true,
      setup(o) {
        const [a, b] = o.domains && o.domains.length === 2 ? o.domains : L().weakestDomains(2);
        const qa = L().pick({ count: 8, domains: [a], domainBias: 'even' });
        const qb = L().pick({ count: 8, domains: [b], domainBias: 'even' });
        const queue = []; for (let i = 0; i < 8; i++) queue.push(qa[i], qb[i]);
        return Object.assign(queueMode(queue.filter(Boolean)), { pair: [a, b], per: { [a]: 0, [b]: 0 } });
      },
      next(s) { const q = nextFromQueue(s); if (q) s.partner = S65.DOMAIN_COACH[q.domain]; return q; },
      answer(s, ok) { if (ok) { s.correct++; s.per[s.queue[s.i - 1].domain]++; } else s.wrong++; return { end: s.i >= s.queue.length, msg: s.i < s.queue.length ? 'TAG! Switch subjects!' : '' }; },
      hud: (s) => s.pair.map((d) => meter(S65.domain(d).short, s.per[d], 8)).join(''),
      finish: (s) => ({ win: s.correct >= 12 && s.pair.every((d) => s.per[d] >= 5), headline: `${s.correct}/${s.queue.length} as a team`, bills: s.correct >= 12 ? 250 : 0 }),
    },

    perfect: {
      name: 'Perfection Challenge', icon: '💎', host: 'perfect', tagline: '10 questions. One mistake and it\'s over.',
      desc: 'Mr. Flawless accepts nothing less than 10 for 10. Mixed domains, difficulty 2+. The first wrong answer ends the challenge.',
      setup() { return queueMode(L().pick({ count: 10, minD: 2, domainBias: 'blueprint' })); },
      next(s) { return s.wrong ? null : nextFromQueue(s); },
      answer(s, ok) { ok ? s.correct++ : s.wrong++; return { end: !ok || s.i >= s.queue.length, win: ok && s.i >= s.queue.length }; },
      hud: (s) => meter('Perfect', s.correct, s.queue.length),
      finish(s) {
        S65.Store.state.records.perfectBest = Math.max(S65.Store.state.records.perfectBest, s.correct);
        const win = !s.wrong && s.correct === s.queue.length;
        return { win, headline: win ? 'ABSOLUTELY FLAWLESS!' : `Streak ended at ${s.correct}`, bills: win ? 250 : 0 };
      },
    },

    rematch: {
      name: 'Championship Rematch', icon: '🔁', host: 'hulk', tagline: 'Revisit concepts you missed, using new scenarios.',
      desc: 'Every concept you\'ve missed goes into the rematch file. Here you face a DIFFERENT question on the same concept. Calculation concepts get brand-new numbers. Two later correct answers on a concept clear it from the file.',
      requires: () => Object.keys(S65.Store.state.rematch).length > 0,
      setup() { return Object.assign(queueMode(L().pickRematch(10)), {}); },
      next: nextFromQueue,
      answer(s, ok) { ok ? s.correct++ : s.wrong++; return { end: s.i >= s.queue.length }; },
      hud: (s) => meter('Won back', s.correct, s.queue.length),
      finish: (s) => ({ win: s.correct / Math.max(1, s.queue.length) >= 0.7, headline: `${s.correct}/${s.queue.length} rematches won`, bills: s.correct * 5 }),
    },

    endurance: {
      name: 'Giant\'s Gauntlet', icon: '⛰️', host: 'giant', tagline: '50-question endurance set at exam pace.',
      desc: 'Build stamina for the real thing. 50 questions weighted like the exam blueprint, with a pace tracker set to real exam pace (about 77 seconds a question). Win with 72% or better.',
      setup() { return Object.assign(queueMode(L().pick({ count: 50, domainBias: 'blueprint' })), { started: Date.now() }); },
      next: nextFromQueue,
      answer(s, ok) { ok ? s.correct++ : s.wrong++; return { end: s.i >= s.queue.length }; },
      hud(s) {
        const pace = S65.EXAM.minutes * 60 / (S65.EXAM.scoredItems + S65.EXAM.pretestItems);
        const el = (Date.now() - s.started) / 1000;
        const ahead = s.i * pace - el;
        return meter('Progress', s.i, s.queue.length) + `<div class="pace ${ahead >= 0 ? 'good' : 'bad'}">Pace: ${ahead >= 0 ? 'ahead' : 'behind'} by ${Math.abs(Math.round(ahead / 60))} min</div>`;
      },
      finish(s) {
        S65.Store.state.records.enduranceBest = Math.max(S65.Store.state.records.enduranceBest, s.correct);
        return { win: s.correct / s.queue.length >= 0.72, headline: `${s.correct}/${s.queue.length} (${Math.round((s.correct / s.queue.length) * 100)}%)`, bills: s.correct >= 36 ? 400 : 50 };
      },
    },

    lightning: {
      name: 'Lightning Round', icon: '⚡', host: 'macho', tagline: '90 seconds of rapid fire. Streaks multiply your bills.',
      desc: 'As many questions as you can answer in 90 seconds, difficulty 1–2. Explanations are saved for the review screen. Each 3-answer streak raises your bill multiplier.',
      timer: 90, rapid: true,
      setup() { return { correct: 0, wrong: 0, used: new Set(), mult: 1, run: 0, i: 0 }; },
      next(s) { const q = L().pick({ count: 1, maxD: 2, exclude: s.used })[0]; if (q) s.used.add(q.srsKey || q.id); s.i++; return q; },
      answer(s, ok) {
        if (ok) { s.correct++; s.run++; if (s.run % 3 === 0) s.mult = Math.min(5, s.mult + 1); } else { s.wrong++; s.run = 0; s.mult = 1; }
        return { end: false, msg: ok ? `x${s.mult}` : 'Combo broken!' };
      },
      multiplier: (s) => s.mult,
      hud: (s) => `<div class="combo">Combo x${s.mult}</div>` + meter('Correct', s.correct, Math.max(10, s.correct)),
      finish: (s) => ({ win: s.correct >= 10, headline: `${s.correct} correct in 90 seconds`, bills: s.correct >= 10 ? 150 : 0 }),
    },
  };

  S65.MODE_ORDER = ['career', 'review', 'rumble', 'cage', 'million', 'hardcore', 'tag', 'perfect', 'rematch', 'endurance', 'lightning'];
})();
