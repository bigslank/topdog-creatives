/* Study Course: chapter-style modules (key facts → Match-Up → flashcards → module quiz → module test),
 * plus the Match-Up game (click a term on the left, then its match on the right). */
window.S65 = window.S65 || {};

(function () {
  const U = () => S65.UI;
  const st = () => S65.Store.state;
  const DAY = 86400000;
  const h = (s) => U().h(s);
  const pct = (x) => `${Math.round(x * 100)}%`;
  const sets = () => window.S65_MATCH || [];

  // ---------- Module progress ----------
  function moduleQuestions(id) {
    const m = S65.MODULE_BY_ID[id];
    return (S65.Bank.byDomain[m.domain] || []).filter((q) => S65.moduleOf(q.domain, q.topic) === id);
  }
  function moduleCards(id) { return (window.S65_CARDS || []).filter((c) => S65.moduleOf(c.domain, c.topic) === id); }
  function moduleSets(id) { return sets().filter((x) => x.module === id); }

  function topicOfKey(k) {
    if (k && k.startsWith('gen:')) { const t = S65.Gen.templates[k.slice(4)]; return t ? [t.domain, t.topic] : null; }
    const q = S65.Bank.byId[k]; return q ? [q.domain, q.topic] : null;
  }

  function moduleStats(id) {
    const s = st();
    const qs = moduleQuestions(id);
    const seen = qs.filter((q) => s.items[q.srsKey] && s.items[q.srsKey].seen).length;
    const log = s.log.filter((e) => { const t = topicOfKey(e.k); return t && S65.moduleOf(t[0], t[1]) === id; }).slice(-30);
    const acc = log.length ? log.reduce((a, e) => a + e.ok, 0) / log.length : null;
    const ms = moduleSets(id);
    const setsDone = ms.filter((x) => s.matchSets[x.id]).length;
    const setsClean = ms.filter((x) => s.matchSets[x.id] && s.matchSets[x.id].best <= 1).length;
    const quizBest = (s.modules[id] && s.modules[id].quizBest) || 0;
    const cardsSeen = moduleCards(id).filter((c) => s.cards[c.id]).length;
    const cleared = ms.length > 0 && setsClean === ms.length && quizBest >= 0.8 && seen >= Math.min(qs.length, Math.ceil(qs.length * 0.5));
    const started = seen > 0 || setsDone > 0 || cardsSeen > 0;
    const setsDue = ms.filter((x) => s.matchSets[x.id] && s.matchSets[x.id].due <= Date.now()).length;
    return { total: qs.length, seen, acc, sets: ms.length, setsDone, setsClean, setsDue, quizBest, cards: moduleCards(id).length, cardsSeen, cleared, started };
  }

  function statusPill(ms) {
    if (ms.cleared) return '<span class="tag green">Cleared</span>';
    if (ms.started) return '<span class="tag blue">In progress</span>';
    return '<span class="tag gray">Not started</span>';
  }

  /* Next module to study: first uncleared module in the weakest domain, then anywhere. */
  function nextModule() {
    const order = S65.Learn.weakestDomains(4);
    for (const d of order) { const m = S65.MODULES.find((x) => x.domain === d && !moduleStats(x.id).cleared); if (m) return m; }
    return null;
  }

  // ---------- Course index ----------
  U().register('course', (el) => {
    const cleared = S65.MODULES.filter((m) => moduleStats(m.id).cleared).length;
    const nm = nextModule();
    el.innerHTML = `<h1>Study Course</h1>
      <p class="muted">${S65.MODULES.length} modules, organized like the chapters of a study guide. Work through each one: <b>key facts → Match-Up → flashcards → module quiz → module test</b>. A module is cleared when every Match-Up set is done with at most one miss, you've scored 80%+ on its quiz, and you've seen at least half its questions.</p>
      <div class="card gold"><div class="row between"><div><div class="tag gold">Course progress</div><div class="bigstat" style="margin-top:6px">${cleared}/${S65.MODULES.length}</div><div class="small muted">modules cleared</div></div>
        ${nm ? `<div style="max-width:420px"><div class="small muted">Up next</div><div class="rank-name">${h(nm.title)}</div><button class="btn red" data-open="${nm.id}" style="margin-top:8px">Continue course</button></div>` : '<div class="rank-name">Every module cleared!</div>'}</div></div>
      ${S65.EXAM.domains.map((d) => `<div class="row between" style="margin-top:20px"><h2 style="margin:0">${h(d.name)}</h2><span class="tag blue">${Math.round(d.weight * 100)}% of exam</span></div>
        <div class="grid g3" style="margin-top:10px">${S65.MODULES.filter((m) => m.domain === d.id).map((m, i) => { const ms = moduleStats(m.id); return `
          <button class="matchcard" data-open="${m.id}" style="flex-direction:column;align-items:stretch">
            <div class="row between" style="width:100%"><span class="small muted">Module ${i + 1}</span>${statusPill(ms)}</div>
            <h3 style="margin:4px 0 2px">${h(m.title)}</h3>
            <div class="mbar" title="Questions seen"><i style="width:${pct(ms.total ? ms.seen / ms.total : 0)};background:var(--gold)"></i></div>
            <p>${ms.seen}/${ms.total} questions seen · Match-Up ${ms.setsClean}/${ms.sets}${ms.acc != null ? ` · ${pct(ms.acc)} recent` : ''}${ms.setsDue ? ` · <b style="color:var(--gold)">${ms.setsDue} review due</b>` : ''}</p>
          </button>`; }).join('')}</div>
        <button class="btn ghost small" data-notes="1" style="margin-top:8px">${h(d.short)} review notes</button>`).join('')}`;
    U().$$('[data-open]', el).forEach((b) => { b.onclick = () => U().go('module', { id: b.dataset.open }); });
    U().$$('[data-notes]', el).forEach((b) => { b.onclick = () => U().go('notes'); });
  });

  // ---------- Module detail ----------
  U().register('module', (el, { id }) => {
    const m = S65.MODULE_BY_ID[id];
    if (!m) return U().go('course');
    const ms = moduleStats(id);
    const coach = S65.DOMAIN_COACH[m.domain];
    const list = S65.MODULES.filter((x) => x.domain === m.domain);
    const n = list.indexOf(m) + 1;
    const cards = moduleCards(id);
    const mset = moduleSets(id);
    const s = st();
    el.innerHTML = `<button class="btn ghost small" id="back">← All modules</button>
      <div class="card gold" style="margin-top:10px"><div class="row" style="flex-wrap:nowrap;align-items:flex-start">
        <div class="wrestler" id="coach" style="width:84px;height:120px;flex:0 0 84px"></div>
        <div style="min-width:0"><div class="small muted">${h(S65.domain(m.domain).short)} · Module ${n} of ${list.length}</div><h1 style="margin:2px 0 6px">${h(m.title)}</h1>${statusPill(ms)}
          <div class="speech" style="margin-top:10px"><span class="who">${h(S65.ROSTER[coach].name)}</span>${h(ms.cleared ? 'Module cleared. Come back for the Match-Up reviews when they come due.' : 'Read the key facts, win the Match-Ups, drill the cards, then take the quiz. That\'s how champions are made.')}</div></div></div>
        <div class="statgrid"><div class="stat"><b>${ms.seen}/${ms.total}</b><span>Questions seen</span></div><div class="stat"><b>${ms.acc == null ? '—' : pct(ms.acc)}</b><span>Recent accuracy</span></div><div class="stat"><b>${ms.setsClean}/${ms.sets}</b><span>Match-Ups won (≤1 miss)</span></div><div class="stat"><b>${ms.quizBest ? pct(ms.quizBest) : '—'}</b><span>Best quiz</span></div></div></div>

      <div class="card" style="margin-top:14px"><h2>1. Key facts <span class="tag gray">${cards.length}</span></h2>
        ${cards.length ? `<p class="small muted">Read these first. Each one is also a flashcard in step 3.</p>${cards.map((c) => `<details class="review"><summary>${h(c.front)}</summary><p>${h(c.back)}</p>${c.hook ? `<p class="small"><b>🧠 Memory hook:</b> ${h(c.hook)}</p>` : ''}</details>`).join('')}`
          : '<p class="small muted">No flashcards for this module yet. Use the review notes and Match-Ups.</p>'}
        <button class="btn ghost small" id="notes">${h(S65.domain(m.domain).short)} review notes</button></div>

      <div class="card" style="margin-top:14px"><h2>2. Match-Up <span class="tag gray">${mset.length} sets</span></h2>
        <p class="small muted">Click a term on the left, then its match on the right. Win each set with at most one miss.</p>
        <div class="grid g2">${mset.map((x, i) => { const r = s.matchSets[x.id]; const due = r && r.due <= Date.now();
          return `<button class="matchcard" data-set="${i}"><div class="icon">${r ? (r.best === 0 ? '⭐' : r.best <= 1 ? '✅' : '🔁') : '🧩'}</div><div><h3>${h(x.title)}</h3><p>${r ? `Best: ${r.best} miss${r.best === 1 ? '' : 'es'} · played ${r.plays}×` : '6 pairs · not played yet'}${due ? ' · <b style="color:var(--gold)">review due</b>' : ''}</p></div></button>`; }).join('') || '<p class="small muted">Match-Up sets for this module are on the way.</p>'}</div></div>

      <div class="card" style="margin-top:14px"><h2>3. Flashcards</h2><p class="small muted">Spaced-repetition drill of this module's ${cards.length} cards (${ms.cardsSeen} started).</p>
        <button class="btn" id="cards" ${cards.length ? '' : 'disabled'}>Drill this module's cards</button></div>

      <div class="card" style="margin-top:14px"><h2>4. Module quiz</h2><p class="small muted">10 questions from this module only, adaptive, with full explanations. Score 80%+ to count toward clearing the module.</p>
        <button class="btn red" id="quiz">Start module quiz</button></div>

      <div class="card" style="margin-top:14px"><h2>5. Module test</h2><p class="small muted">25 questions from this module. Use it once the quiz feels easy.</p>
        <button class="btn" id="test">Start module test</button></div>`;
    S65.Sprite.mount(U().$('#coach', el), coach, 'entrance');
    U().$('#back', el).onclick = () => U().go('course');
    U().$('#notes', el).onclick = () => U().go('notes');
    U().$$('[data-set]', el).forEach((b) => { b.onclick = () => U().go('matchup', { module: id, i: Number(b.dataset.set) }); });
    U().$('#cards', el).onclick = () => U().go('cards', { start: true, module: id });
    U().$('#quiz', el).onclick = () => U().go('match', { mode: 'career', opts: { module: id, count: 10 } });
    U().$('#test', el).onclick = () => U().go('match', { mode: 'career', opts: { module: id, count: 25 } });
  });

  // ---------- Match-Up game ----------
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  U().register('matchup', (el, { module, i = 0 }) => {
    const mset = moduleSets(module);
    const set = mset[i];
    if (!set) return U().go('module', { id: module });
    const m = S65.MODULE_BY_ID[module];
    const coach = S65.DOMAIN_COACH[m.domain];
    const left = shuffle(set.pairs.map((p, k) => ({ k, t: p.a })));
    const right = shuffle(set.pairs.map((p, k) => ({ k, t: p.b })));
    const matched = new Set();
    let sel = null; // { side, k, el }
    let misses = 0, busy = false;
    const started = Date.now();

    el.innerHTML = `<div class="row between"><button class="btn ghost small" id="back">← ${h(m.title)}</button><span class="small muted">Set ${i + 1} of ${mset.length}</span></div>
      <div class="row" style="flex-wrap:nowrap;align-items:flex-end;margin-top:10px"><div class="wrestler" id="coach" style="width:70px;height:100px;flex:0 0 70px"></div>
        <div style="min-width:0;flex:1"><h1 style="margin:0">🧩 ${h(set.title)}</h1><div class="speech" id="say"><span class="who">${h(S65.ROSTER[coach].name)}</span>Tag a term on the left, then its partner on the right. Six pairs, as few misses as you can.</div></div></div>
      <div class="hud"><div class="meter"><span>Matched</span><div class="bar"><i id="mbar" style="width:0%"></i></div><b id="mcount">0/6</b></div><div class="meter hp-bad"><span>Misses</span><b id="miss">0</b></div></div>
      <div class="mu-grid">
        <div class="mu-col" aria-label="Terms">${left.map((x) => `<button class="mu-item" data-side="a" data-k="${x.k}">${h(x.t)}</button>`).join('')}</div>
        <div class="mu-col" aria-label="Matches">${right.map((x) => `<button class="mu-item mu-b" data-side="b" data-k="${x.k}">${h(x.t)}</button>`).join('')}</div>
      </div>
      <div id="done"></div>`;
    S65.Sprite.mount(U().$('#coach', el), coach, 'idle');
    U().$('#back', el).onclick = () => U().go('module', { id: module });

    function say(t) { U().$('#say', el).innerHTML = `<span class="who">${h(S65.ROSTER[coach].name)}</span>${h(t)}`; }

    function pickItem(b) {
      if (busy || b.classList.contains('matched')) return;
      const side = b.dataset.side, k = Number(b.dataset.k);
      if (!sel || sel.side === side) {
        if (sel) sel.el.classList.remove('sel');
        if (sel && sel.el === b) { sel = null; return; }
        sel = { side, k, el: b }; b.classList.add('sel'); return;
      }
      const other = sel; sel = null; other.el.classList.remove('sel');
      if (other.k === k) {
        matched.add(k);
        [other.el, b].forEach((x) => { x.classList.add('matched'); x.disabled = true; x.setAttribute('aria-label', `Matched: ${x.textContent}`); });
        S65.Audio.play('correct');
        S65.Sprite.set(U().$('#coach', el), 'correct');
        U().$('#mbar', el).style.width = `${(matched.size / 6) * 100}%`;
        U().$('#mcount', el).textContent = `${matched.size}/6`;
        if (matched.size === set.pairs.length) finish();
      } else {
        misses++; busy = true;
        U().$('#miss', el).textContent = misses;
        [other.el, b].forEach((x) => x.classList.add('bad'));
        S65.Audio.play('wrong');
        S65.Sprite.set(U().$('#coach', el), 'wrong');
        say(U().pickLine(coach, 'incorrect'));
        setTimeout(() => { [other.el, b].forEach((x) => x.classList.remove('bad')); busy = false; }, 650);
      }
    }
    U().$$('.mu-item', el).forEach((b) => { b.onclick = () => pickItem(b); });

    function finish() {
      const s = st();
      const secs = Math.round((Date.now() - started) / 1000);
      const r = (s.matchSets[set.id] = s.matchSets[set.id] || { plays: 0, best: 99, last: 0, due: 0, streak: 0 });
      r.plays++; r.best = Math.min(r.best, misses); r.last = Date.now();
      r.streak = misses <= 1 ? r.streak + 1 : 0;
      r.due = Date.now() + (misses <= 1 ? Math.min(30, Math.pow(2, r.streak)) : 1) * DAY; // clean wins space out: 2, 4, 8, 16, 30 days
      const stars = misses === 0 ? 3 : misses <= 2 ? 2 : 1;
      const bills = 25 + (misses === 0 ? 25 : misses <= 1 ? 10 : 0);
      S65.Game.award(bills, misses === 0 ? 'Flawless Match-Up!' : 'Match-Up complete');
      S65.Store.save();
      S65.Sprite.set(U().$('#coach', el), misses === 0 ? 'victory' : 'correct');
      if (misses === 0) { S65.Audio.play('fanfare'); U().celebrate(); } else S65.Audio.play('bell', 1);
      say(misses === 0 ? U().pickLine(coach, 'victory') : misses <= 1 ? 'One miss. That still counts as a win. Clean it up next time.' : 'Done, but too many misses to count as a win. Review the pairs below and run it back.');
      U().$('#done', el).innerHTML = `<div class="card ${misses <= 1 ? 'gold' : 'red'}" style="margin-top:14px">
        <div class="row between"><h2 style="margin:0">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} ${misses === 0 ? 'Flawless!' : misses <= 1 ? 'Won' : 'Finished'}</h2><span class="small muted">${misses} miss${misses === 1 ? '' : 'es'} · ${secs}s · +${bills} ${h(S65.BRAND.currencyShort)}</span></div>
        <table style="margin-top:10px">${set.pairs.map((p) => `<tr><td><b>${h(p.a)}</b></td><td>${h(p.b)}</td></tr>`).join('')}</table>
        <p class="small muted">${misses <= 1 ? `Next review in ${Math.round((r.due - Date.now()) / DAY)} day(s).` : 'This set will come back for review tomorrow.'}</p>
        <div class="row">${i + 1 < mset.length ? '<button class="btn red" id="next">Next set →</button>' : ''}<button class="btn" id="again">Replay (reshuffled)</button><button class="btn ghost" id="mod">Back to module</button></div></div>`;
      const nx = U().$('#next', el); if (nx) nx.onclick = () => U().go('matchup', { module, i: i + 1 });
      U().$('#again', el).onclick = () => U().go('matchup', { module, i });
      U().$('#mod', el).onclick = () => U().go('module', { id: module });
      U().$('#done', el).scrollIntoView({ behavior: st().settings.anim ? 'smooth' : 'auto', block: 'nearest' });
      U().milestones();
    }
  });

  /* Matching sets due for review across the course (for the dashboard plan). */
  function setsDue() { const s = st(); return sets().filter((x) => s.matchSets[x.id] && s.matchSets[x.id].due <= Date.now()); }

  S65.Course = { moduleStats, nextModule, setsDue, moduleSets, moduleCards, moduleQuestions };
})();
