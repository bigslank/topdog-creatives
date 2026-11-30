/* Match runner: drives every practice mode from S65.MODES. */
window.S65 = window.S65 || {};

(function () {
  const U = () => S65.UI;
  const st = () => S65.Store.state;
  const KEYS = ['A', 'B', 'C', 'D'];
  const stars = (d) => '★'.repeat(d) + '☆'.repeat(3 - d);

  const Match = {
    active: false,
    stop() { this.active = false; clearInterval(this.timerId); document.removeEventListener('keydown', this.keyHandler); },
  };

  function randomJobber(i) {
    const r = S65.Gen.rng(i * 7919 + 13);
    const pal = ['#e8213a', '#2a5cff', '#f5c542', '#2bd576', '#9b59b6', '#ff7f11', '#111111', '#e0e0e0', '#00bcd4'];
    const skins = ['#f1c6a3', '#e0a882', '#c68642', '#8d5524', '#f3c9a5', '#a0663f'];
    const p = (a) => a[Math.floor(r() * a.length)];
    S65.ROSTER.__jobber = { name: S65.JOBBERS[i % S65.JOBBERS.length], nick: 'Battle Royal entrant', role: '', specialty: [], lines: { intro: ['...'] },
      sprite: { skin: p(skins), hair: p(['#111', '#5a3a1a', '#d9b36c', '#777']), hairStyle: p(['short', 'bald', 'mullet', 'flattop', 'wild', 'long']), facial: p(['none', 'mustache', 'beard', 'goatee', 'none']),
        top: p(['bare', 'singlet', 'tank', 'bare']), topColor: p(pal), trim: p(pal), pants: p(['trunks', 'tights']), pantsColor: p(pal), boots: p(['#111', '#fff', '#e8213a']), acc: r() < 0.3 ? ['kneepads'] : [], build: [0.95 + r() * 0.25, 0.95 + r() * 0.1] } };
    return '__jobber';
  }

  U().register('match', (el, { mode, opts }) => {
    const M = S65.MODES[mode];
    const s = M.setup(opts || {});
    const me = st().player.partner || 'mentor';
    const host = M.host;
    let opponent = s.opponent || host;
    if (opponent === me) opponent = host === me ? 'flair' : host;
    const startedAt = Date.now();
    const answered = [];
    let q = null, qStart = 0, locked = false, remaining = M.timer || 0, paused = true;
    Match.active = true;

    const modTitle = opts && opts.module && S65.MODULE_BY_ID[opts.module] ? S65.MODULE_BY_ID[opts.module].title : null;
    el.innerHTML = `<div class="row between"><h1 style="margin:0">${modTitle ? `📚 Module ${opts.count >= 25 ? 'test' : 'quiz'}: ${U().h(modTitle)}` : `${M.icon} ${U().h(M.name)}`}</h1><button class="btn ghost small" id="quit">Leave ring</button></div>
      <div id="arena-slot">${U().arenaHTML(me, mode === 'rumble' ? randomJobber(0) : opponent, '')}</div>
      <div class="hud" id="hud"></div>
      <div id="stage"></div>`;
    U().mountArena(el);
    const L = () => U().$('#w-left', el), Rt = () => U().$('#w-right', el);
    U().$('#quit', el).onclick = async () => { if (!answered.length || await U().ask('Leave the ring? This match won\'t count as finished.', 'Leave', 'Keep fighting')) { Match.stop(); U().go('matches'); } };

    function setCenter(t) { const c = U().$('#ring-center', el); if (c) c.textContent = t; }

    function hud() {
      let html = M.hud(s);
      if (M.timer) html = `<div class="clock ${remaining <= 15 ? 'low' : ''}" id="clock" role="timer" aria-label="Time remaining">${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}</div>` + html;
      if (mode === 'million' && s.rung > 0 && !locked) html += `<button class="btn gold small" id="walk">Walk away with $${S65.MODES.million.ladder[s.rung - 1].toLocaleString()}</button>`;
      U().$('#hud', el).innerHTML = html;
      const w = U().$('#walk', el); if (w) w.onclick = () => { M.walkAway(s); finish(); };
    }

    function intro() {
      const line = U().pickLine(host, 'intro');
      U().$('#stage', el).innerHTML = `<div class="speech"><span class="who">${U().h(S65.ROSTER[host].name)}, ${U().h(S65.ROSTER[host].nick)}</span>${U().h(line)}</div>
        <p class="small muted">${U().h(M.desc)}</p><button class="btn red block" id="go">🔔 Ring the bell</button>`;
      hud();
      if (host === 'mentor') setTimeout(() => S65.Audio.play('laugh'), 300);
      if (host === 'deadman' || host === 'giant') S65.Audio.play('boss');
      U().$('#go', el).onclick = () => { S65.Audio.play('bell', 1); next(); startTimer(); };
      U().$('#go', el).focus();
    }

    function startTimer() {
      if (!M.timer) return;
      paused = false;
      Match.timerId = setInterval(() => {
        if (paused || !Match.active) return;
        remaining = Math.max(0, remaining - 1);
        const c = U().$('#clock', el);
        if (c) { c.textContent = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`; c.classList.toggle('low', remaining <= 15); }
        if (remaining <= 10 && remaining > 0) S65.Audio.play('tick');
        if (remaining === 0) { clearInterval(Match.timerId); s.timedOut = true; finish(); }
      }, 1000);
    }

    function next() {
      q = M.next(s);
      if (!q) return finish();
      locked = false; qStart = Date.now();
      if (M.timer && !M.rapid) paused = false;
      if (mode === 'rumble') {
        const r = Rt(); S65.Sprite.mount(r, randomJobber(s.eliminated), 'entrance');
        setCenter(`#${s.eliminated + 1} ${S65.JOBBERS[s.eliminated % S65.JOBBERS.length]}`);
      } else if (mode === 'tag' && s.partner) {
        S65.Sprite.mount(L(), s.partner, 'entrance'); setCenter(`${S65.ROSTER[s.partner].name} tags in!`);
      } else setCenter(mode === 'million' ? `$${S65.MODES.million.ladder[s.rung].toLocaleString()} question` : '');
      const d = S65.domain(q.domain);
      U().$('#stage', el).innerHTML = `<div class="question" aria-live="polite">
        <div class="meta"><span class="tag blue">${U().h(d.short)}</span><span class="tag gray">${U().h(q.topic)}</span><span class="tag gold" title="Difficulty">${stars(q.difficulty)}</span>${q.rematchNote ? `<span class="tag green">${U().h(q.rematchNote)}</span>` : ''}${q.generated ? '<span class="tag gray">fresh numbers</span>' : ''}</div>
        <div class="stem">${U().h(q.stem)}</div>
        <div class="choices">${q.choices.map((c, i) => `<button class="choice" data-i="${i}"><span class="k">${KEYS[i]}</span><span>${U().h(c)}</span></button>`).join('')}</div>
        <div id="fb"></div></div>`;
      U().$$('.choice', el).forEach((b) => { b.onclick = () => choose(Number(b.dataset.i)); });
      hud();
      const first = U().$('.choice', el); if (first) first.focus({ preventScroll: true });
    }

    function choose(i) {
      if (locked || !q) return;
      locked = true;
      if (M.timer && !M.rapid) paused = true;
      const ok = i === q.answer;
      const ms = Date.now() - qStart;
      const mult = M.multiplier ? M.multiplier(s) : 1;
      S65.Game.onAnswer(q, ok, { ms, rematch: mode === 'rematch', mult });
      answered.push({ q, chosen: i, ok });
      const res = M.answer(s, ok) || {};
      U().$$('.choice', el).forEach((b) => {
        b.disabled = true;
        const k = Number(b.dataset.i);
        if (k === q.answer) b.classList.add('correct');
        else if (k === i) b.classList.add('wrong');
      });
      // animation + sound
      const streak = st().streak.current;
      if (ok) {
        S65.Sprite.set(L(), streak >= 5 && streak % 5 === 0 ? 'streak' : 'correct');
        S65.Sprite.set(Rt(), mode === 'rumble' ? 'defeated' : 'wrong');
        S65.Audio.play(mode === 'rumble' ? 'elimination' : 'correct');
        U().flash(res.msg && mode !== 'tag' ? res.msg : streak >= 5 && streak % 5 === 0 ? `${streak} IN A ROW!` : 'CORRECT!', true);
      } else {
        S65.Sprite.set(L(), 'wrong'); S65.Sprite.set(Rt(), 'taunt');
        S65.Audio.play('wrong');
        if (host === 'mentor') setTimeout(() => S65.Audio.play('laugh'), 350);
        U().flash('MISSED!', false);
      }
      hud();
      if (M.rapid) { setTimeout(() => (res.end ? finish() : next()), ok ? 450 : 1100); return; }
      const speaker = mode === 'tag' && s.partner ? s.partner : host;
      const line = U().pickLine(speaker, ok ? (streak >= 5 && streak % 5 === 0 ? 'streak' : 'correct') : 'incorrect');
      U().$('#fb', el).innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}" role="status"><h3>${ok ? '✅ Correct!' : `❌ Correct answer: ${KEYS[q.answer]}`}</h3>${ok ? '' : `<p style="margin:0 0 6px;font-weight:700">${U().h(q.choices[q.answer])}</p>`}
        <div>${U().h(q.explanation)}</div>${q.ref ? `<div class="ref">Source: ${U().h(q.ref)}</div>` : ''}
        ${!ok ? '<div class="note">Added to your Championship Rematch file. You\'ll see this concept again in a new scenario.</div>' : ''}
        <p style="margin:8px 0 0"><i>${U().h(S65.ROSTER[speaker].name)}: "${U().h(line)}"</i></p>
        <button class="btn ${res.end ? 'gold' : ''} block" id="nextq" style="margin-top:10px">${res.end ? 'Final bell →' : 'Next question →'}</button></div>`;
      const nb = U().$('#nextq', el); nb.focus({ preventScroll: true });
      nb.onclick = () => (res.end ? finish() : next());
      nb.scrollIntoView({ behavior: st().settings.anim ? 'smooth' : 'auto', block: 'nearest' });
    }

    Match.keyHandler = (e) => {
      if (!Match.active || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      const k = e.key.toUpperCase();
      const idx = KEYS.indexOf(k) >= 0 ? KEYS.indexOf(k) : ['1', '2', '3', '4'].indexOf(k);
      if (idx >= 0 && !locked && q) { e.preventDefault(); choose(idx); }
    };
    document.addEventListener('keydown', Match.keyHandler);

    let finished = false;
    async function finish() {
      if (finished) return; finished = true;
      Match.stop();
      const result = M.finish(s);
      const correct = answered.filter((a) => a.ok).length;
      const total = answered.length;
      const G = S65.Game;
      let bills = 0;
      if (total) {
        bills += G.award(G.REWARD.sessionComplete, 'Match completed');
        if (result.bills) bills += G.award(result.bills, result.win ? `${M.name} victory` : `${M.name} payout`);
        if (total >= 10 && correct === total) bills += G.award(G.REWARD.perfectSession, 'Perfect match!');
        if (result.win) G.trophy(mode);
        st().sessions.push({ date: Date.now(), mode, total, correct, win: !!result.win, seconds: Math.round((Date.now() - startedAt) / 1000) });
        if (st().sessions.length > 300) st().sessions.shift();
        G.Daily.progress('match', { mode });
        if (opts && opts.module) {
          const rec = (st().modules[opts.module] = st().modules[opts.module] || { quizBest: 0, quizzes: 0 });
          const firstTry = s.base ? s.correct / s.base : correct / total;
          rec.quizzes++; rec.quizBest = Math.max(rec.quizBest, firstTry);
        }
      }
      S65.Store.save();
      const newBelts = G.checkRanks();

      // celebration
      if (result.win) {
        S65.Sprite.set(L(), 'victory'); S65.Sprite.set(Rt(), 'defeated');
        S65.Audio.play('bell', 3); setTimeout(() => S65.Audio.play('fanfare'), 900); setTimeout(() => S65.Audio.play(host === 'flair' || mode === 'career' ? 'woo' : 'crowd'), 1700);
        U().celebrate(mode === 'million' ? 'cash' : null);
      } else { S65.Sprite.set(L(), 'wrong'); S65.Sprite.set(Rt(), 'victory'); S65.Audio.play('bell', 2); if (host === 'mentor') setTimeout(() => S65.Audio.play('laugh'), 700); }

      const missed = answered.filter((a) => !a.ok);
      U().$('#hud', el).innerHTML = M.hud(s);
      U().$('#stage', el).innerHTML = `<div class="card ${result.win ? 'gold' : 'red'}" style="margin-top:14px"><div class="result-hero">
        <div class="verdict ${result.win ? 'win' : 'lose'}">${result.win ? 'VICTORY!' : 'DEFEAT'}</div>
        <h2 style="margin-top:10px">${U().h(result.headline)}</h2>
        <p>${correct}/${total} correct · +${U().fmt(bills)} ${U().h(S65.BRAND.currencyShort)} this match</p>
        <div class="speech" style="text-align:left"><span class="who">${U().h(S65.ROSTER[host].name)}</span>${U().h(result.win ? U().pickLine(host, 'victory') : U().pickLine(host, 'incorrect'))}</div></div>
        ${missed.length ? `<h3>Review your misses (${missed.length}) · queued for Championship Rematch</h3>` : total ? '<p style="text-align:center">No misses. Flawless technique.</p>' : ''}
        ${missed.map((a) => `<details class="review"><summary>${U().h(a.q.stem.slice(0, 110))}${a.q.stem.length > 110 ? '…' : ''}</summary><p class="ans-no">Your answer: ${U().h(a.q.choices[a.chosen])}</p><p class="ans-ok">Correct: ${U().h(a.q.choices[a.q.answer])}</p><p>${U().h(a.q.explanation)}</p></details>`).join('')}
        ${M.rapid && answered.length ? `<details class="review"><summary>All ${answered.length} lightning questions with explanations</summary>${answered.map((a) => `<p><b>${a.ok ? '✅' : '❌'} ${U().h(a.q.stem)}</b><br>${U().h(a.q.choices[a.q.answer])}: ${U().h(a.q.explanation)}</p>`).join('')}</details>` : ''}
        <div class="row" style="margin-top:14px"><button class="btn red" id="again">Rematch this mode</button><button class="btn" id="dash">Back to career</button><button class="btn ghost" id="cards">Match card</button></div></div>`;
      U().$('#again', el).onclick = () => U().go('match', { mode, opts });
      U().$('#dash', el).onclick = () => U().go('dashboard');
      U().$('#cards', el).onclick = () => U().go('matches');
      if (opts && opts.module) { const c = U().$('#cards', el); c.textContent = 'Back to module'; c.onclick = () => U().go('module', { id: opts.module }); }
      if (newBelts.length) await U().presentBelts(newBelts);
      await U().milestones();
    }

    intro();
  });

  S65.Match = Match;
})();
