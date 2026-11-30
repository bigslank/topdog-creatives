/* Main Event: full Series 65 simulation under exam conditions. */
window.S65 = window.S65 || {};

(function () {
  const U = () => S65.UI;
  const st = () => S65.Store.state;
  const KEYS = ['A', 'B', 'C', 'D'];

  const ExamUI = {
    active: false,
    suspend() {
      const a = st().activeExam;
      if (a) { a.interrupted = true; S65.Store.save(); }
      this.active = false; clearInterval(this.tid); document.removeEventListener('keydown', this.kh);
    },
  };

  function fmtTime(sec) { const m = Math.floor(sec / 60), s = sec % 60; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}:${String(s).padStart(2, '0')}`; }

  U().register('exam', (el, params) => {
    const E = S65.EXAM;
    if (params.resume && st().activeExam) return run(el, true);
    // Intro / entrance of the final boss
    el.innerHTML = `${U().arenaHTML(st().player.partner || 'mentor', 'deadman', 'MAIN EVENT')}
      <div class="card gold" style="margin-top:14px"><h1>The Main Event</h1>
        <div class="speech"><span class="who">${U().h(S65.ROSTER.deadman.name)}</span>${U().h(U().pickLine('deadman', 'intro'))}</div>
        <ul>
          <li><b>${E.scoredItems + E.pretestItems} questions</b>: ${E.scoredItems} scored plus ${E.pretestItems} unscored pretest items, mixed in and unlabeled, just like the real exam.</li>
          <li><b>${E.minutes} minutes</b>. The clock keeps running, and when it hits zero the exam is submitted automatically.</li>
          <li>No feedback until you submit. You can flag questions, change answers and jump around with the navigator.</li>
          <li>Domain mix follows the blueprint: ${E.domains.map((d) => `${U().h(d.short)} ${d.items}`).join(' · ')}.</li>
          <li>Passing standard: <b>${E.passCorrect} of ${E.scoredItems}</b> scored items.</li>
          <li>Every simulation uses a newly generated form: the least recently seen questions come first, and calculations get new numbers.</li>
          <li>Leaving mid-exam saves your place, but the exam no longer counts as official conditions toward the Undisputed title.</li>
        </ul>
        ${st().activeExam ? '<p style="color:var(--bad)">You have an unfinished exam. Starting a new one discards it.</p>' : ''}
        <div class="row">${st().activeExam ? '<button class="btn" id="resume">Resume unfinished exam</button>' : ''}<button class="btn gold" id="begin">Begin examination</button><button class="btn ghost" id="back">Not tonight</button></div></div>`;
    U().mountArena(el);
    setTimeout(() => { S65.Sprite.set(U().$('#w-right', el), 'taunt'); }, 1100);
    S65.Audio.play('boss');
    U().$('#back', el).onclick = () => U().go('matches');
    const rs = U().$('#resume', el); if (rs) rs.onclick = () => run(el, true);
    U().$('#begin', el).onclick = () => {
      const seed = (Date.now() % 2147483647) | 1;
      const form = S65.Learn.buildExam(seed);
      st().activeExam = { seed, items: form.items, answers: Array(form.items.length).fill(null), flags: Array(form.items.length).fill(false), elapsed: 0, idx: 0, started: Date.now(), interrupted: false, notes: form.notes };
      S65.Store.save();
      S65.Audio.play('bell', 1);
      run(el);
    };
  });

  function run(el, resumed) {
    const A = st().activeExam;
    if (resumed) { A.interrupted = true; S65.Store.save(); }
    const E = S65.EXAM;
    const limit = E.minutes * 60;
    ExamUI.active = true;
    let showNav = false;
    let last = Date.now();

    el.innerHTML = `<div class="exam-bar"><b>Series 65 Simulation</b><span id="pos"></span><span class="clock" id="eclock"></span>
      <div class="row"><button class="btn small ghost" id="nav">Navigator</button><button class="btn small red" id="submit">Submit exam</button></div></div>
      ${A.notes && A.notes.length ? `<p class="small" style="color:var(--gold)">Note: ${U().h(A.notes.join('; '))}. Add more questions to reach the full blueprint.</p>` : ''}
      <div class="exam-wrap"><div id="navwrap" class="hidden"><div class="small">Answered: <span id="cnt"></span> · flagged in yellow</div><div class="navgrid" id="navgrid"></div></div><div id="eq"></div>
      <div class="row between" style="margin-top:12px"><button class="btn ghost" id="prev" style="color:#111;border-color:#999">← Previous</button><button class="btn small ghost" id="flag" style="color:#111;border-color:#999">⚑ Flag</button><button class="btn" id="nextb">Next →</button></div></div>`;

    function tick() {
      const now = Date.now(); A.elapsed += (now - last) / 1000; last = now;
      const rem = Math.max(0, Math.round(limit - A.elapsed));
      const c = U().$('#eclock', el); if (c) { c.textContent = fmtTime(rem); c.classList.toggle('low', rem < 600); }
      if (rem <= 0) submit(true);
      if (Math.round(A.elapsed) % 15 === 0) S65.Store.save();
    }

    function render() {
      const q = A.items[A.idx];
      U().$('#pos', el).textContent = `Question ${A.idx + 1} of ${A.items.length}`;
      U().$('#eq', el).innerHTML = `<div class="question"><div class="stem">${U().h(q.stem)}</div>
        <div class="choices">${q.choices.map((c, i) => `<button class="choice ${A.answers[A.idx] === i ? 'picked' : ''}" data-i="${i}" aria-pressed="${A.answers[A.idx] === i}"><span class="k">${KEYS[i]}</span><span>${U().h(c)}</span></button>`).join('')}</div></div>`;
      U().$$('#eq .choice', el).forEach((b) => { b.onclick = () => { A.answers[A.idx] = Number(b.dataset.i); S65.Store.save(); render(); }; });
      U().$('#flag', el).textContent = A.flags[A.idx] ? '⚑ Unflag' : '⚑ Flag';
      U().$('#prev', el).disabled = A.idx === 0;
      U().$('#nextb', el).textContent = A.idx === A.items.length - 1 ? 'Review & submit' : 'Next →';
      U().$('#cnt', el).textContent = `${A.answers.filter((x) => x != null).length}/${A.items.length}`;
      if (showNav) U().$('#navgrid', el).innerHTML = A.items.map((_, i) => `<button class="${A.answers[i] != null ? 'ans' : ''} ${A.flags[i] ? 'flag' : ''} ${i === A.idx ? 'cur' : ''}" data-j="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join('');
      U().$$('#navgrid button', el).forEach((b) => { b.onclick = () => { A.idx = Number(b.dataset.j); render(); }; });
    }

    U().$('#prev', el).onclick = () => { if (A.idx > 0) { A.idx--; render(); } };
    U().$('#nextb', el).onclick = () => { if (A.idx < A.items.length - 1) { A.idx++; render(); window.scrollTo({ top: 0 }); } else { showNav = true; U().$('#navwrap', el).classList.remove('hidden'); render(); } };
    U().$('#flag', el).onclick = () => { A.flags[A.idx] = !A.flags[A.idx]; S65.Store.save(); render(); };
    U().$('#nav', el).onclick = () => { showNav = !showNav; U().$('#navwrap', el).classList.toggle('hidden', !showNav); render(); };
    U().$('#submit', el).onclick = async () => {
      const blank = A.answers.filter((x) => x == null).length;
      const flagged = A.flags.filter(Boolean).length;
      if (await U().ask(`Submit your exam?${blank ? ` ${blank} unanswered question(s) will be scored as wrong.` : ''}${flagged ? ` ${flagged} flagged for review.` : ''}`, 'Submit exam', 'Keep working')) submit(false);
    };
    ExamUI.kh = (e) => {
      if (!ExamUI.active) return;
      const k = e.key.toUpperCase();
      const idx = KEYS.indexOf(k) >= 0 ? KEYS.indexOf(k) : ['1', '2', '3', '4'].indexOf(k);
      if (idx >= 0) { A.answers[A.idx] = idx; S65.Store.save(); render(); }
      if (e.key === 'ArrowRight') U().$('#nextb', el).click();
      if (e.key === 'ArrowLeft') U().$('#prev', el).click();
    };
    document.addEventListener('keydown', ExamUI.kh);

    let done = false;
    async function submit(timeUp) {
      if (done) return; done = true;
      ExamUI.active = false; clearInterval(ExamUI.tid); document.removeEventListener('keydown', ExamUI.kh);
      const results = A.items.map((q, i) => ({ q, chosen: A.answers[i] }));
      const sc = S65.Learn.scoreExam(results);
      // Record each scored response into analytics / rematch file (exams don't move SRS intervals or award per-answer bills)
      for (const { q, chosen } of results) S65.Game.onAnswer(q, chosen === q.answer, { exam: true, ms: 0 });
      const official = !A.interrupted;
      const rec = { date: Date.now(), seed: A.seed, correct: sc.correct, scored: sc.scored, pct: sc.pct, passed: sc.passed, per: sc.per, seconds: Math.round(A.elapsed), complete: true, official, timeUp, items: A.items.filter((q) => !q.generated).map((q) => q.id) };
      st().exams.push(rec);
      const G = S65.Game;
      let bills = G.award(G.REWARD.examComplete, 'Full exam completed');
      if (sc.passed) { bills += G.award(G.REWARD.examPassed, 'Simulated exam PASSED'); G.trophy('mania'); }
      st().activeExam = null;
      S65.Store.save();
      const newBelts = G.checkRanks();
      showResults(el, results, sc, rec, bills, timeUp);
      if (newBelts.length) await U().presentBelts(newBelts);
      await U().milestones();
    }

    render();
    last = Date.now();
    ExamUI.tid = setInterval(tick, 1000);
    tick();
  }

  function showResults(el, results, sc, rec, bills, timeUp) {
    const E = S65.EXAM;
    const c = E.championship;
    const exams = st().exams.filter((e) => e.complete && e.official !== false);
    const run = Math.min(c.examsInARow, S65.Game.titleRun(exams, c.minPct, c.minDomainPct));
    const P = U().pct;
    el.innerHTML = `${U().arenaHTML(st().player.partner || 'mentor', 'deadman', sc.passed ? 'THE AUDITOR FALLS!' : 'THE AUDITOR STANDS')}
      <div class="card ${sc.passed ? 'gold' : 'red'}" style="margin-top:14px"><div class="result-hero">
        <div class="verdict ${sc.passed ? 'win' : 'lose'}">${sc.passed ? 'PASS' : 'NOT YET'}</div>
        <h2 style="margin-top:8px">${sc.correct} / ${sc.scored} scored (${P(sc.pct)})</h2>
        <p class="muted">Passing standard ${E.passCorrect}/${E.scoredItems} · time used ${Math.round(rec.seconds / 60)} of ${E.minutes} min${timeUp ? ' (time expired)' : ''} · ${E.pretestItems} pretest items were not scored · +${U().fmt(bills)} ${U().h(S65.BRAND.currencyShort)}</p>
        ${rec.official ? '' : '<p style="color:var(--gold)">This exam was interrupted, so it does not count toward the Undisputed title run.</p>'}
        <p><b>Undisputed title run:</b> ${run}/${c.examsInARow} consecutive simulations at ${P(c.minPct)}+ with every domain ≥ ${P(c.minDomainPct)}.</p></div>
        <div class="tablewrap"><table><tr><th>Domain</th><th class="num">Correct</th><th class="num">Score</th><th>Status</th></tr>
        ${E.domains.map((d) => { const p = sc.per[d.id]; const v = p.t ? p.c / p.t : 0; return `<tr><td>${U().h(d.name)}</td><td class="num">${p.c}/${p.t}</td><td class="num">${P(v)}</td><td>${v >= c.minDomainPct ? '<span class="tag green">Strong</span>' : v >= E.passPct ? '<span class="tag blue">Passing</span>' : '<span class="tag">Needs work</span>'}</td></tr>`; }).join('')}</table></div>
        <div class="row" style="margin-top:12px"><button class="btn" id="dash">Back to career</button><button class="btn red" id="rem">Rematch my misses</button><select id="filter" aria-label="Review filter"><option value="wrong">Review: missed only</option><option value="all">Review: all questions</option></select></div>
        <div id="review"></div></div>`;
    U().mountArena(el);
    setTimeout(() => {
      if (sc.passed) { S65.Sprite.set(U().$('#w-right', el), 'defeated'); S65.Sprite.set(U().$('#w-left', el), 'victory'); S65.Audio.play('bell', 3); setTimeout(() => S65.Audio.play('crowd', 3.5), 600); setTimeout(() => S65.Audio.play('fanfare'), 1200); U().celebrate(); }
      else { S65.Sprite.set(U().$('#w-left', el), 'wrong'); S65.Sprite.set(U().$('#w-right', el), 'victory'); S65.Audio.play('boss'); }
    }, 1100);
    const renderReview = () => {
      const f = U().$('#filter', el).value;
      const list = results.filter((r) => f === 'all' || r.chosen !== r.q.answer);
      U().$('#review', el).innerHTML = list.map((r) => `<details class="review"><summary><span class="${r.chosen === r.q.answer ? 'ans-ok' : 'ans-no'}">${r.chosen === r.q.answer ? '✓' : '✗'}</span> [${U().h(S65.domain(r.q.domain).short)}${r.q.pretest ? ', pretest' : ''}] ${U().h(r.q.stem.slice(0, 100))}${r.q.stem.length > 100 ? '…' : ''}</summary>
        <p class="small">${U().h(r.q.stem)}</p><p class="ans-no">${r.chosen == null ? 'Not answered' : `Your answer: ${U().h(r.q.choices[r.chosen])}`}</p><p class="ans-ok">Correct: ${U().h(r.q.choices[r.q.answer])}</p><p>${U().h(r.q.explanation)}</p></details>`).join('') || '<p>Nothing to review. Perfect exam!</p>';
    };
    U().$('#filter', el).onchange = renderReview; renderReview();
    U().$('#dash', el).onclick = () => U().go('dashboard');
    U().$('#rem', el).onclick = () => U().startMode('rematch');
  }

  S65.ExamUI = ExamUI;
})();
