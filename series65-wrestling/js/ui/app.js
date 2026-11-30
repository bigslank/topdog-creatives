/* App shell, router and all non-match screens. */
window.S65 = window.S65 || {};

(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const h = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pct = (x) => `${Math.round(x * 100)}%`;
  const st = () => S65.Store.state;
  const R = (id) => S65.ROSTER[id];
  const pickLine = (id, kind) => { const l = (R(id).lines[kind] || R(id).lines.intro); return l[Math.floor(Math.random() * l.length)]; };
  const fmt = (n) => Number(n).toLocaleString('en-US');

  // ---------- Feedback utilities ----------
  function toast(text, kind = '') {
    const stack = $('#toasts');
    const t = document.createElement('div');
    t.className = `toast ${kind}`; t.textContent = text;
    stack.appendChild(t);
    setTimeout(() => t.remove(), 3200);
    while (stack.children.length > 4) stack.firstChild.remove();
  }

  function celebrate(kind) {
    if (!st().settings.anim) return;
    const fx = kind || ({ 'fx-confetti': 'confetti', 'fx-cash': 'cash', 'fx-stars': 'star', 'fx-lightning': 'bolt' }[st().equipped.fx] || 'confetti');
    const box = document.createElement('div'); box.className = 'fx';
    const colors = ['#e8213a', '#ffffff', '#2a5cff', '#f5c542'];
    for (let i = 0; i < 40; i++) {
      const p = document.createElement('i');
      if (fx !== 'confetti') p.className = fx; else p.style.background = colors[i % 4];
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDuration = `${1.6 + Math.random() * 1.8}s`;
      p.style.animationDelay = `${Math.random() * 0.6}s`;
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 4200);
  }

  function flash(text, ok) {
    if (!st().settings.anim) return;
    const f = document.createElement('div'); f.className = `flash ${ok ? 'ok' : 'no'}`; f.textContent = text;
    document.body.appendChild(f); setTimeout(() => f.remove(), 700);
  }

  /* Modal with a wrestler. Returns a promise resolved on close. */
  function overlay({ char, state = 'victory', title, body, button = 'Continue', extra = '' }) {
    return new Promise((resolve) => {
      const o = document.createElement('div');
      o.className = 'overlay'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
      o.innerHTML = `<div class="panel card gold">${char ? '<div class="w"></div>' : ''}<h2>${h(title)}</h2>${body ? `<div class="speech"><span class="who">${char ? h(R(char).name) : ''}</span>${h(body)}</div>` : ''}${extra}<button class="btn gold block">${h(button)}</button></div>`;
      document.body.appendChild(o);
      if (char) S65.Sprite.mount($('.w', o), char, 'entrance'), setTimeout(() => S65.Sprite.set($('.w', o), state), 1000);
      const btn = $('button.btn', o); btn.focus();
      btn.onclick = () => { o.remove(); resolve(); };
    });
  }

  /* In-page confirmation (native confirm() is unavailable in some viewers). Resolves true/false. */
  function ask(question, yes = 'Yes', no = 'Cancel', danger = false) {
    return new Promise((resolve) => {
      const o = document.createElement('div');
      o.className = 'overlay'; o.setAttribute('role', 'alertdialog'); o.setAttribute('aria-modal', 'true');
      o.innerHTML = `<div class="panel card ${danger ? 'red' : 'gold'}"><p style="font-size:1.05rem;font-weight:700">${h(question)}</p><div class="row" style="justify-content:center"><button class="btn ${danger ? 'red' : 'gold'}" data-y>${h(yes)}</button><button class="btn ghost" data-n>${h(no)}</button></div></div>`;
      document.body.appendChild(o);
      const done = (v) => { o.remove(); document.removeEventListener('keydown', esc); resolve(v); };
      const esc = (e) => { if (e.key === 'Escape') done(false); };
      document.addEventListener('keydown', esc);
      $('[data-y]', o).onclick = () => done(true);
      $('[data-n]', o).onclick = () => done(false);
      $('[data-n]', o).focus();
    });
  }

  function beltSVG(color = '#f5c542', label = '') {
    return `<svg viewBox="0 0 120 54" aria-hidden="true"><rect x="2" y="16" width="116" height="22" rx="10" fill="#151515"/><circle cx="18" cy="27" r="7" fill="${color}"/><circle cx="102" cy="27" r="7" fill="${color}"/>
      <path d="M38 6 H82 L92 27 L82 48 H38 L28 27Z" fill="${color}" stroke="#000" stroke-width="1.5"/><path d="M42 11 H78 L86 27 L78 43 H42 L34 27Z" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.2"/>
      <text x="60" y="31" text-anchor="middle" font-size="11" font-weight="900" font-family="Impact,sans-serif" fill="rgba(0,0,0,.6)">${h(label || '$')}</text></svg>`;
  }

  // ---------- Theme / settings application ----------
  function applySettings() {
    const s = st();
    document.body.classList.toggle('no-anim', !s.settings.anim);
    ['theme-crt', 'theme-16bit', 'theme-handheld', 'theme-classic'].forEach((t) => document.body.classList.toggle(t, s.equipped.theme === t));
    $('#btn-sound').setAttribute('aria-pressed', String(s.settings.sound));
    $('#btn-sound').textContent = s.settings.sound ? '🔊' : '🔇';
    $('#btn-anim').setAttribute('aria-pressed', String(s.settings.anim));
    S65.Audio.setVolume(s.settings.volume);
    updateWallet();
  }
  function updateWallet() { $('#wallet-amt').textContent = fmt(st().bills); }

  function arenaHTML(left, right, center = '') {
    const a = st().equipped.arena || 'arena-civic';
    return `<div class="arena ${a}"><div class="crowd"></div><div class="lights"></div><div class="fighters"><div class="wrestler" id="w-left" data-c="${left}"></div><div class="ring-center" id="ring-center">${center}</div><div class="wrestler flip" id="w-right" data-c="${right || ''}"></div></div></div>`;
  }
  function mountArena(root) {
    const l = $('#w-left', root), r = $('#w-right', root);
    if (l && l.dataset.c) S65.Sprite.mount(l, l.dataset.c, 'entrance');
    if (r && r.dataset.c) S65.Sprite.mount(r, r.dataset.c, 'entrance'); else if (r) r.style.visibility = 'hidden';
  }

  // ---------- Router ----------
  const SCREENS = {};
  let current = 'title';
  function go(name, params = {}) {
    if (S65.Match && S65.Match.active && name !== 'match') S65.Match.stop();
    if (S65.ExamUI && S65.ExamUI.active && name !== 'exam') S65.ExamUI.suspend();
    current = name;
    $$('nav.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.go === name));
    const view = $('#view');
    view.innerHTML = '';
    const sec = document.createElement('section'); sec.className = 'screen';
    view.appendChild(sec);
    SCREENS[name](sec, params);
    $('nav.tabs').classList.toggle('hidden', name === 'title' || name === 'exam');
    window.scrollTo({ top: 0 });
  }

  // ---------- Title ----------
  SCREENS.title = (el) => {
    el.innerHTML = `<div class="title-screen"><div>
      <div class="marquee">${h(S65.BRAND.title.split(' ')[0])} <span class="m">${h(S65.BRAND.title.split(' ').slice(1).join(' '))}</span></div>
      <div class="display" style="margin-top:10px;color:var(--muted)">${h(S65.BRAND.subtitle)}</div>
      <div class="title-cast"><div class="wrestler" data-c="flair"></div><div class="wrestler big" data-c="mentor"></div><div class="wrestler" data-c="deadman"></div></div>
      <button class="btn gold" id="start" style="font-size:1.1rem;padding:16px 28px">Press Start</button>
      <p class="press display small">Insert knowledge to continue</p>
      <p class="small muted">Sound plays only after you press start. You can turn it off any time with the speaker button.</p></div></div>`;
    $$('.title-cast .wrestler', el).forEach((w, i) => setTimeout(() => S65.Sprite.mount(w, w.dataset.c, 'entrance'), i * 250));
    $('#start', el).onclick = async () => {
      S65.Audio.unlock();
      S65.Audio.play('bell', 3);
      const first = !st().log.length;
      if (first) {
        setTimeout(() => S65.Audio.play('laugh'), 900);
        await overlay({ char: 'mentor', state: 'taunt', title: 'Welcome to the Million Dollar Mat',
          body: `${pickLine('mentor', 'intro')} I'm ${R('mentor').name}. I'll turn you from a developmental wrestler into the Undisputed Series 65 Champion. Every title here is won by proving what you know, not by grinding points. Let's see what you've got.`,
          button: 'Let\'s go!' });
      }
      if (st().activeExam) { go('exam', { resume: true }); return; }
      go('dashboard');
    };
  };

  // ---------- Recommendation ----------
  function recommend() {
    const s = st();
    const L = S65.Learn;
    const practice = s.log.filter((e) => !e.x).length;
    if (practice < 10) return { mode: 'career', why: 'Your first career match. Let\'s find your baseline across all four domains.' };
    const rem = Object.keys(s.rematch).length;
    const due = L.dueCount();
    const r = L.readiness();
    const lastExam = s.exams[s.exams.length - 1];
    const daysSince = lastExam ? (Date.now() - lastExam.date) / 86400000 : 99;
    if (r.predicted >= 0.78 && r.confidence !== 'low' && daysSince > 2 && practice >= 150) return { mode: 'mania', why: `Predicted score ${pct(r.predicted)}. Test yourself under real exam conditions.` };
    if (due >= 10) return { mode: 'review', why: `${due} questions are due for spaced review. Do these first so they stick for good.` };
    if (rem >= 6) return { mode: 'rematch', why: `${rem} missed concepts are waiting in the rematch file. Win them back while they're fresh.` };
    if (S65.Learn.cardsDue().length >= 15) return { mode: 'cards', why: `${S65.Learn.cardsDue().length} memory flashcards are due today.` };
    const wk = L.weakestDomains(1)[0];
    const m = L.domainStats(wk).mastery;
    if (m < 0.6) return { mode: 'career', opts: { domains: [wk] }, why: `${S65.domain(wk).short} is your weakest domain (${pct(m)}). A focused match will help most.` };
    if (m < 0.75) return { mode: 'cage', opts: { domain: wk }, why: `Push ${S65.domain(wk).short} from ${pct(m)} into title range with harder questions.` };
    return { mode: 'hardcore', why: 'Your fundamentals are solid. Pressure-test your weakest material against the clock.' };
  }

  function upcoming() {
    const rec = recommend();
    const daily = S65.Game.Daily.ensure().find((c) => c.id === 'mode');
    const list = [rec];
    if (daily && !daily.done && daily.mode !== rec.mode) list.push({ mode: daily.mode, why: 'Today\'s featured match (daily challenge).' });
    const wk = S65.Learn.weakestDomains(2);
    const extra = [{ mode: 'tag', opts: { domains: wk }, why: `Tag team: ${wk.map((d) => S65.domain(d).short).join(' + ')}.` },
      { mode: 'perfect', why: 'Can you go 10 for 10?' }, { mode: 'rumble', why: 'Survive 30 opponents.' }, { mode: 'lightning', why: '90 seconds of rapid fire.' }];
    for (const x of extra) if (list.length < 3 && !list.some((y) => y.mode === x.mode)) list.push(x);
    return list;
  }

  function startMode(mode, opts) {
    if (mode === 'mania') return go('exam', { intro: true });
    if (mode === 'cards') return go('cards', { start: true });
    const M = S65.MODES[mode];
    if (M.requires && !M.requires()) { toast(mode === 'review' ? 'No reviews due right now. Your memory is up to date!' : 'Nothing in the rematch file yet. Keep training!', 'info'); return; }
    go('match', { mode, opts: opts || {} });
  }

  function matchCardHTML(x, i) {
    const M = x.mode === 'mania' ? { name: 'Main Event: Full Exam', icon: '⚰️', host: 'deadman' } : x.mode === 'cards' ? { name: 'Memory Drills', icon: '🗂️', host: 'valet' } : S65.MODES[x.mode];
    return `<button class="matchcard" data-i="${i}"><div class="mini wrestler" data-c="${M.host}"></div><div><h3>${M.icon} ${h(M.name)}</h3><p>${h(x.why)}</p></div></button>`;
  }

  // ---------- Dashboard ----------
  SCREENS.dashboard = (el) => {
    const s = st();
    const L = S65.Learn;
    const G = S65.Game;
    const newly = G.checkRanks();
    const ri = G.rankIndex();
    const rank = G.RANKS[ri];
    const next = G.RANKS[ri + 1];
    const r = L.readiness();
    const partner = s.player.partner || 'mentor';
    const rec = recommend();
    const ups = upcoming();
    const daily = G.Daily.ensure();
    const practice = s.log.filter((e) => !e.x);
    const acc = practice.length ? practice.reduce((a, e) => a + e.ok, 0) / practice.length : 0;
    const jeopardy = G.titlesInJeopardy();
    const plan = L.plan();
    const nextMod = S65.Course ? S65.Course.nextModule() : null;
    const matchDue = S65.Course ? S65.Course.setsDue().length : 0;
    const examDays = s.settings.examDate ? Math.ceil((new Date(s.settings.examDate + 'T09:00') - Date.now()) / 86400000) : null;

    el.innerHTML = `
      <div class="grid g2">
        <div class="card gold">
          <div class="superstar"><div class="wrestler" id="partner"></div>
            <div><div class="tag gold">Current Title</div><div class="rank-name" style="margin-top:6px">${h(rank.name)}</div>
              <div class="muted small">${h(s.player.name)} · trained by ${h(R(partner).name)}</div>
              <div class="row" style="margin-top:10px"><div><div class="bigstat">${fmt(s.bills)}</div><div class="small muted">${h(S65.BRAND.currency)}</div></div></div>
              ${examDays != null ? `<div class="small" style="margin-top:6px">📅 Exam ${examDays >= 0 ? `in <b>${examDays}</b> day${examDays === 1 ? '' : 's'}` : 'date passed'}</div>` : ''}
            </div></div>
          <div class="speech"><span class="who">${h(R(partner).name)}</span>${h(practice.length ? (r.predicted >= 0.8 ? pickLine(partner, 'victory') : pickLine(partner, 'intro')) : pickLine(partner, 'intro'))}</div>
        </div>
        <div class="card blue">
          <h2>Exam Readiness <span class="tag ${r.confidence === 'high' ? 'green' : r.confidence === 'medium' ? 'blue' : 'gray'}">${r.confidence} confidence</span></h2>
          <div class="readiness" title="Predicted score"><i style="width:${pct(r.predicted)}"></i><span class="passline" style="left:${pct(r.pass)}"></span><b>Predicted ${pct(r.predicted)} · ${h(r.label)}</b></div>
          <p class="small muted">The white line is the passing standard (${S65.EXAM.passCorrect}/${S65.EXAM.scoredItems} ≈ ${pct(r.pass)}). The prediction weights your recent mastery by the exam blueprint${r.examAvg != null ? ' and blends in your last simulations' : ''}.</p>
          ${S65.EXAM.domains.map((d) => { const x = r.domains[d.id]; const col = x.mastery >= 0.75 ? 'var(--good)' : x.mastery >= 0.6 ? 'var(--gold)' : 'var(--bad)';
            return `<div class="mastery-row"><span>${h(d.short)} <span class="muted small">${Math.round(d.weight * 100)}%</span></span><div class="mbar" title="Mastery ${pct(x.mastery)} · coverage ${pct(x.coverage)}"><i style="width:${pct(x.mastery)};background:${col}"></i><u style="width:${pct(x.coverage)};opacity:.5"></u></div><b>${pct(x.mastery)}</b></div>`; }).join('')}
          <p class="small muted">Bar = mastery · stripes = concept coverage</p>
        </div>
      </div>

      <div class="card gold" style="margin-top:14px">
        <div class="row between"><h2 style="margin:0">Today's Game Plan</h2><span class="tag gold">${h(plan.phase)} phase${plan.days != null && plan.days >= 0 ? ` · ${plan.days} days to exam` : ''}</span></div>
        <div class="stripe"></div>
        <div class="grid g2">
          <button class="matchcard" data-plan="review"><div class="icon">🧠</div><div><h3>1. Reviews due: ${plan.dueQ}</h3><p>${plan.dueQ ? 'Clear these first. They are about to slip from memory.' : 'All caught up. Nice!'}</p></div></button>
          <button class="matchcard" data-plan="cards"><div class="icon">🗂️</div><div><h3>2. Flashcards: ${plan.cards.due} due</h3><p>About ${plan.cardsToday} cards today, with memory hooks. ${plan.cards.seen}/${plan.cards.total} started.</p></div></button>
          <button class="matchcard" data-plan="course"><div class="icon">📚</div><div><h3>3. Course: ${nextMod ? h(nextMod.title) : 'all modules cleared'}</h3><p>${matchDue ? `${matchDue} Match-Up set(s) due for review. ` : ''}Key facts, Match-Up and a module quiz.</p></div></button>
          <button class="matchcard" data-plan="career"><div class="icon">🏆</div><div><h3>4. New questions: ${plan.newPerDay}</h3><p>${plan.unseen} of ${plan.bank} questions still unseen.${plan.days != null && plan.days > 0 ? ' This pace finishes your first pass two weeks before the exam.' : ' Set your exam date in Settings for an exact daily target.'}</p></div></button>
        </div>
        <p class="small muted" style="margin-bottom:0">📅 ${h(plan.simAdvice)}</p>
      </div>

      <div class="card red" style="margin-top:14px">
        <div class="row between"><h2 style="margin:0">Recommended Next Match</h2><span class="tag">Tonight's Main Event</span></div>
        <div class="stripe"></div>
        <div id="upcoming" class="grid g3">${ups.map(matchCardHTML).join('')}</div>
      </div>

      <div class="grid g2" style="margin-top:14px">
        <div class="card">
          <h2>${next ? `Road to: ${h(next.name)}` : 'Undisputed Champion!'}</h2>
          ${next ? next.reqs().map((q) => `<div class="check ${q.ok ? 'ok' : ''}"><span class="box">${q.ok ? '✓' : ''}</span><span>${h(q.label)}</span><span class="val">${h(q.cur)} / ${h(q.target)}</span></div>`).join('') : '<p>You hold every title. Keep defending them until exam day.</p>'}
          ${jeopardy.length ? `<p class="small" style="color:var(--bad)">⚠️ Title defense needed: ${jeopardy.map((j) => h(j.name)).join(', ')}. Your recent mastery dipped below the title standard.</p>` : ''}
          <p class="small muted">Titles are won by demonstrated mastery and simulated exam scores. They can't be bought or earned by grinding points.</p>
        </div>
        <div class="card">
          <h2>Daily Training</h2>
          <div class="daily">${daily.map((c) => `<div class="ch ${c.done ? 'done' : ''}"><span>${c.done ? '✅' : '🎯'} ${h(c.title)}</span><b class="small">+${c.reward}</b><div class="mbar"><i style="width:${pct(Math.min(1, c.progress / c.target))};background:var(--gold)"></i></div></div>`).join('')}</div>
        </div>
      </div>

      <div class="card" style="margin-top:14px">
        <h2>Championship Belt Collection</h2>
        <div class="belt-strip">${G.RANKS.slice(1).map((rk) => `<div class="belt-chip ${s.belts[rk.id] ? '' : 'locked'}">${beltSVG(rk.color)}<div>${h(rk.belt)}</div></div>`).join('')}
          ${Object.entries(G.TROPHIES).map(([k, t]) => `<div class="belt-chip ${s.trophies[k] ? '' : 'locked'}"><div style="font-size:2.2rem;height:50px">${t.icon}</div><div>${h(t.name)}${s.trophies[k] > 1 ? ` ×${s.trophies[k]}` : ''}</div></div>`).join('')}</div>
      </div>

      <div class="card" style="margin-top:14px">
        <h2>Career Statistics</h2>
        <div class="statgrid">
          <div class="stat"><b>${s.streak.current}</b><span>Win streak (best ${s.streak.best})</span></div>
          <div class="stat"><b>${S65.Learn.studyStreak()}🔥</b><span>Training days in a row (best ${s.study.best})</span></div>
          <div class="stat"><b>${fmt(practice.length)}</b><span>Questions answered</span></div>
          <div class="stat"><b>${pct(acc)}</b><span>Lifetime accuracy</span></div>
          <div class="stat"><b>${L.dueCount()}</b><span>Reviews due</span></div>
          <div class="stat"><b>${Object.keys(s.rematch).length}</b><span>Rematch file</span></div>
          <div class="stat"><b>${s.exams.length}</b><span>Exams simulated</span></div>
          <div class="stat"><b>${s.exams.length ? pct(Math.max(...s.exams.map((e) => e.pct))) : '—'}</b><span>Best exam</span></div>
          <div class="stat"><b>${fmt(s.lifetimeBills)}</b><span>Lifetime bills</span></div>
          <div class="stat"><b>${s.sessions.length}</b><span>Matches finished</span></div>
        </div>
      </div>`;

    S65.Sprite.mount($('#partner', el), partner, 'entrance');
    $$('#upcoming .wrestler', el).forEach((w) => S65.Sprite.mount(w, w.dataset.c, 'idle'));
    $$('[data-plan]', el).forEach((b) => { b.onclick = () => (b.dataset.plan === 'course' ? (nextMod ? go('module', { id: nextMod.id }) : go('course')) : startMode(b.dataset.plan)); });
    $$('#upcoming .matchcard', el).forEach((b) => { b.onclick = () => { const x = ups[Number(b.dataset.i)]; startMode(x.mode, x.opts); }; });
    if (newly.length) presentBelts(newly);
  };

  async function presentBelts(list) {
    for (const rk of list) {
      S65.Audio.play('fanfare'); setTimeout(() => S65.Audio.play('woo'), 700);
      celebrate();
      await overlay({ char: 'flair', state: 'belt', title: `NEW CHAMPION: ${rk.name}!`, body: `${pickLine('flair', 'victory')} You've earned the ${rk.belt}!`, extra: `<div style="width:220px;margin:0 auto">${beltSVG(rk.color, rk.id === 'undisputed' ? 'S65' : '$')}</div>`, button: 'Raise the gold!' });
    }
    if (current === 'dashboard') go('dashboard');
  }

  // ---------- Matches (mode select) ----------
  SCREENS.matches = (el) => {
    const rem = Object.keys(st().rematch).length;
    const dueN = S65.Learn.dueCount();
    el.innerHTML = `<h1>Match Card</h1><p class="muted">Every mode uses validated Series 65 questions, adaptive selection and spaced repetition. Pick your fight.</p>
      <div class="grid g2">${S65.MODE_ORDER.map((k) => { const M = S65.MODES[k]; return `<div class="card"><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><div class="wrestler" data-c="${M.host}" style="width:70px;height:100px;flex:0 0 70px"></div>
        <div style="min-width:0"><h2>${M.icon} ${h(M.name)}</h2><p class="small muted" style="margin:0 0 6px">Hosted by ${h(R(M.host).name)}</p><p class="small">${h(M.desc)}</p>
        ${M.needsDomain ? `<select data-dom="${k}" aria-label="Domain">${S65.EXAM.domains.map((d) => `<option value="${d.id}">${h(d.short)}</option>`).join('')}</select>` : ''}
        ${M.needsTwoDomains ? `<div class="row"><select data-dom2a="${k}" aria-label="First domain">${S65.EXAM.domains.map((d, i) => `<option value="${d.id}" ${i === 2 ? 'selected' : ''}>${h(d.short)}</option>`).join('')}</select><select data-dom2b="${k}" aria-label="Second domain">${S65.EXAM.domains.map((d, i) => `<option value="${d.id}" ${i === 3 ? 'selected' : ''}>${h(d.short)}</option>`).join('')}</select></div>` : ''}
        <button class="btn ${(k === 'rematch' && !rem) || (k === 'review' && !dueN) ? 'ghost' : 'red'}" style="margin-top:8px" data-mode="${k}" ${(k === 'rematch' && !rem) || (k === 'review' && !dueN) ? 'disabled' : ''}>${k === 'rematch' ? `Rematch (${rem})` : k === 'review' ? `Review (${dueN} due)` : 'Ring the bell'}</button></div></div></div>`; }).join('')}
        <div class="card blue"><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><div class="wrestler" data-c="valet" style="width:70px;height:100px;flex:0 0 70px"></div><div>
          <h2>🗂️ Memory Drills</h2><p class="small muted" style="margin:0 0 6px">Hosted by ${h(R('valet').name)}</p>
          <p class="small">Spaced-repetition flashcards for the facts, numbers and formulas you must memorize, each with a memory hook. ${S65.Learn.cardStats().due} due now.</p>
          <button class="btn" data-go-cards="1">Open the briefcase</button></div></div></div>
        <div class="card gold"><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><div class="wrestler" data-c="deadman" style="width:70px;height:100px;flex:0 0 70px"></div><div>
          <h2>⚰️ Main Event: Full Exam</h2><p class="small muted" style="margin:0 0 6px">Final boss: ${h(R('deadman').name)}</p>
          <p class="small">${S65.EXAM.scoredItems + S65.EXAM.pretestItems} questions (${S65.EXAM.pretestItems} hidden unscored pretest items), ${S65.EXAM.minutes} minutes, no feedback until you submit, blueprint domain weighting, and pass at ${S65.EXAM.passCorrect}/${S65.EXAM.scoredItems}.</p>
          <button class="btn gold" data-mode="mania">Enter the Main Event</button></div></div></div>
      </div>`;
    $$('.wrestler', el).forEach((w) => S65.Sprite.mount(w, w.dataset.c, 'idle'));
    const gc = $('[data-go-cards]', el); if (gc) gc.onclick = () => go('cards');
    $$('button[data-mode]', el).forEach((b) => {
      b.onclick = () => {
        const k = b.dataset.mode;
        const opts = {};
        const sel = $(`select[data-dom="${k}"]`, el); if (sel) opts.domain = sel.value;
        const a = $(`select[data-dom2a="${k}"]`, el), bb = $(`select[data-dom2b="${k}"]`, el);
        if (a && bb) { if (a.value === bb.value) { toast('Pick two different domains for a tag team.', 'info'); return; } opts.domains = [a.value, bb.value]; }
        startMode(k, opts);
      };
    });
  };

  // ---------- Analytics ----------
  SCREENS.stats = (el) => {
    const s = st(); const L = S65.Learn; const r = L.readiness();
    const topics = L.topicStats().sort((a, b) => a.recentAcc - b.recentAcc);
    const weak = L.weakConcepts(10);
    const items = Object.values(s.items);
    const learned = items.filter((i) => i.reps >= 2).length, mature = items.filter((i) => i.interval >= 21).length;
    // daily accuracy, last 30 days
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const d = S65.Store.today(new Date(Date.now() - i * 86400000));
      const es = s.log.filter((e) => S65.Store.today(new Date(e.t)) === d);
      days.push({ d, n: es.length, acc: es.length ? es.reduce((a, e) => a + e.ok, 0) / es.length : null });
    }
    const maxN = Math.max(1, ...days.map((d) => d.n));
    const W = 300, H = 110;
    const bars = days.map((d, i) => `<rect x="${i * 10 + 1}" y="${H - (d.n / maxN) * 80}" width="8" height="${(d.n / maxN) * 80}" fill="rgba(126,162,255,.45)"><title>${d.d}: ${d.n} answered</title></rect>`).join('');
    const pts = days.map((d, i) => (d.acc == null ? null : `${i * 10 + 5},${H - d.acc * 100}`)).filter(Boolean);
    const passY = H - S65.EXAM.passPct * 100;
    el.innerHTML = `<h1>Scouting Report</h1>
      <div class="grid g2">
        <div class="card blue"><h2>Readiness</h2>
          <div class="readiness"><i style="width:${pct(r.predicted)}"></i><span class="passline" style="left:${pct(r.pass)}"></span><b>${pct(r.predicted)} predicted · ${h(r.label)}</b></div>
          <table style="margin-top:10px"><tr><th>Domain</th><th class="num">Weight</th><th class="num">Mastery</th><th class="num">Last-60 raw</th><th class="num">Answered</th><th class="num">Coverage</th></tr>
          ${S65.EXAM.domains.map((d) => { const x = r.domains[d.id]; return `<tr><td>${h(d.short)}</td><td class="num">${Math.round(d.weight * 100)}%</td><td class="num">${pct(x.mastery)}</td><td class="num">${x.recentN ? pct(x.raw) : '—'}</td><td class="num">${x.attempts}</td><td class="num">${x.seenConcepts}/${x.concepts}</td></tr>`; }).join('')}</table>
          <p class="small muted">Mastery is recency-weighted accuracy over your last 60 answers in a domain, shrunk toward 50% when there's little data, so a few lucky answers can't inflate it.</p></div>
        <div class="card"><h2>Last 30 Days</h2>
          <svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Daily questions answered and accuracy">${bars}<line x1="0" x2="${W}" y1="${passY}" y2="${passY}" stroke="#fff" stroke-dasharray="3 3" opacity=".6"/>${pts.length > 1 ? `<polyline points="${pts.join(' ')}" fill="none" stroke="#f5c542" stroke-width="2"/>` : ''}${pts.map((p) => `<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="2.5" fill="#f5c542"/>`).join('')}</svg>
          <p class="small muted">Bars: questions per day · gold line: daily accuracy · dashed: passing standard</p>
          <div class="statgrid"><div class="stat"><b>${L.dueCount()}</b><span>Due now</span></div><div class="stat"><b>${learned}</b><span>Learned (2+ reps)</span></div><div class="stat"><b>${mature}</b><span>Mature (21d+)</span></div><div class="stat"><b>${Object.keys(s.rematch).length}</b><span>Rematch file</span></div></div></div>
      </div>
      <div class="grid g2" style="margin-top:14px">
        <div class="card red"><h2>Weakest Concepts</h2>${weak.length ? `<table><tr><th>Concept</th><th>Domain</th><th class="num">Recent</th></tr>${weak.map((w) => `<tr><td>${h(w.topic)}<div class="small muted">${h(w.concept)}</div></td><td>${h(S65.domain(w.domain).short)}</td><td class="num">${pct(w.acc)}</td></tr>`).join('')}</table>` : '<p class="muted">Answer some questions first.</p>'}</div>
        <div class="card"><h2>Topics</h2><div class="tablewrap" style="max-height:360px;overflow:auto"><table><tr><th>Topic</th><th class="num">Answered</th><th class="num">Accuracy</th><th class="num">Recent</th></tr>${topics.map((t) => `<tr><td>${h(t.topic)} <span class="muted small">${h(S65.domain(t.domain).short)}</span></td><td class="num">${t.seen}</td><td class="num">${pct(t.acc)}</td><td class="num">${pct(t.recentAcc)}</td></tr>`).join('') || '<tr><td colspan="4" class="muted">No data yet.</td></tr>'}</table></div></div>
      </div>
      <div class="card" style="margin-top:14px"><h2>Simulated Exams</h2>${s.exams.length ? `<div class="tablewrap"><table><tr><th>Date</th><th class="num">Score</th><th>Result</th>${S65.EXAM.domains.map((d) => `<th class="num">${h(d.short)}</th>`).join('')}<th class="num">Time</th></tr>
        ${s.exams.slice().reverse().map((e) => `<tr><td>${new Date(e.date).toLocaleDateString()}</td><td class="num">${e.correct}/${e.scored} (${pct(e.pct)})</td><td>${e.passed ? '<span class="tag green">Pass</span>' : '<span class="tag">Fail</span>'}${e.pct >= 0.85 ? ' <span class="tag gold">85+</span>' : ''}</td>${S65.EXAM.domains.map((d) => `<td class="num">${e.per[d.id].t ? pct(e.per[d.id].c / e.per[d.id].t) : '—'}</td>`).join('')}<td class="num">${Math.round(e.seconds / 60)}m</td></tr>`).join('')}</table></div>` : '<p class="muted">No simulations yet. The Main Event awaits.</p>'}</div>`;
  };

  // ---------- Locker room notes ----------
  SCREENS.notes = (el) => {
    el.innerHTML = `<h1>Locker Room Notes</h1><div class="speech"><span class="who">${h(R('valet').name)}</span>The boss asked me to keep these study cards ready. They're high-yield summaries; the explanations after every question go deeper.</div>
      ${S65.EXAM.domains.map((d) => `<div class="card" style="margin-top:14px"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="wrestler" data-c="${S65.DOMAIN_COACH[d.id]}" style="width:60px;height:86px;flex:0 0 60px"></div><div><h2>${h(d.name)}</h2><p class="small muted" style="margin:0">Coach: ${h(R(S65.DOMAIN_COACH[d.id]).name)} · ~${Math.round(d.weight * 100)}% of the exam (${d.items} scored items)</p></div></div>
        ${S65.NOTES[d.id].map(([t, b]) => `<details class="review"><summary>${h(t)}</summary><p>${h(b)}</p></details>`).join('')}
        <div class="row" style="margin-top:8px"><button class="btn small" data-drill="${d.id}">Drill ${h(d.short)} questions</button><button class="btn small ghost" data-cards="${d.id}">${h(d.short)} flashcards</button></div></div>`).join('')}
      <p class="small muted" style="margin-top:14px">Exam facts (item counts, time, passing score, weights) live in <code>js/config/exam.js</code>. Confirm them against NASAA's current Series 65 content outline before test day.</p>`;
    $$('.wrestler', el).forEach((w) => S65.Sprite.mount(w, w.dataset.c, 'idle'));
    $$('[data-drill]', el).forEach((b) => { b.onclick = () => startMode('career', { domains: [b.dataset.drill] }); });
    $$('[data-cards]', el).forEach((b) => { b.onclick = () => go('cards', { start: true, domain: b.dataset.cards }); });
  };

  // ---------- Roster ----------
  SCREENS.roster = (el) => {
    el.innerHTML = `<h1>The Roster</h1><p class="muted">Original characters. Each one has a training specialty, an entrance and a victory celebration. Tap a button to preview.</p>
      <div class="grid g3">${Object.entries(S65.ROSTER).filter(([id]) => !id.startsWith('__')).map(([id, c]) => `<div class="card"><div class="wrestler" data-c="${id}" style="width:120px;height:170px;display:block;margin:0 auto"></div>
        <h2 style="text-align:center;margin-top:8px">${h(c.name)}</h2><div class="display small" style="text-align:center;color:var(--gold)">${h(c.nick)}</div>
        <p class="small"><b>${h(c.role)}</b></p><p class="small muted">${h(c.personality)}</p>
        <div class="row"><button class="btn small" data-a="entrance" data-id="${id}">Entrance</button><button class="btn small red" data-a="victory" data-id="${id}">Victory</button><button class="btn small ghost" data-a="wrong" data-id="${id}">Miss</button><button class="btn small ghost" data-a="belt" data-id="${id}">Belt</button>
        <button class="btn small ${st().player.partner === id ? 'gold' : 'ghost'}" data-partner="${id}">${st().player.partner === id ? '★ My coach' : 'Pick as coach'}</button></div></div>`).join('')}</div>`;
    $$('.wrestler', el).forEach((w) => S65.Sprite.mount(w, w.dataset.c, 'idle'));
    $$('[data-a]', el).forEach((b) => {
      b.onclick = () => {
        const w = b.closest('.card').querySelector('.wrestler'); const id = b.dataset.id; const a = b.dataset.a;
        S65.Audio.unlock();
        if (a === 'entrance') { S65.Sprite.set(w, 'entrance'); S65.Audio.play(id === 'deadman' ? 'boss' : 'bell', 1); if (id === 'mentor') setTimeout(() => S65.Audio.play('laugh'), 600); }
        if (a === 'victory') { S65.Sprite.set(w, 'victory'); S65.Audio.play(id === 'flair' ? 'woo' : 'fanfare'); if (id === 'mentor') S65.Audio.play('cash'); setTimeout(() => S65.Sprite.set(w, 'idle'), 2200); }
        if (a === 'wrong') { S65.Sprite.set(w, 'wrong'); S65.Audio.play('wrong'); }
        if (a === 'belt') { S65.Sprite.set(w, 'belt'); S65.Audio.play('fanfare'); }
        toast(`${R(id).name}: "${pickLine(id, a === 'wrong' ? 'incorrect' : a === 'entrance' ? 'intro' : 'victory')}"`, 'info');
      };
    });
    $$('[data-partner]', el).forEach((b) => { b.onclick = () => { st().player.partner = b.dataset.partner; S65.Store.save(); go('roster'); }; });
  };

  // ---------- Shop ----------
  SCREENS.shop = (el) => {
    const s = st();
    const cats = [...new Set(S65.Game.SHOP.map((i) => i.cat))];
    const slotOf = { Arenas: 'arena', 'Retro Themes': 'theme', 'Championship Belts': 'belt', 'Celebration Effects': 'fx', 'Entrance Animations': 'entrance' };
    const isEquipped = (it) => (it.char ? s.equipped.outfits[it.char] === it.id : s.equipped[slotOf[it.cat]] === it.id);
    el.innerHTML = `<h1>Million Dollar Merch Stand</h1><div class="speech"><span class="who">${h(R('mentor').name)}</span>Everything here costs Million Dollar Bills you've earned by learning. No real money changes hands. Ever. Heh heh heh.</div>
      <p class="muted">Balance: <b>${fmt(s.bills)}</b> ${h(S65.BRAND.currency)} · cosmetic only, nothing here affects scoring or titles.</p>
      ${cats.map((c) => `<h2 style="margin-top:18px">${h(c)}</h2><div class="grid g4">${S65.Game.SHOP.filter((i) => i.cat === c).map((it) => `<div class="card shop-item">
        ${it.char ? `<div class="wrestler" data-c="${it.char}" data-outfit="${it.id}" style="width:70px;height:100px;margin:0 auto"></div>` : c === 'Arenas' ? `<div class="swatch arena ${it.id}" style="min-height:70px"><div class="crowd"></div></div>` : c === 'Championship Belts' ? `<div style="text-align:center">${beltSVG({ 'belt-gold': '#f5c542', 'belt-diamond': '#bff5ff', 'belt-neon': '#39ff14', 'belt-silver': '#d8d8e0' }[it.id])}</div>` : ''}
        <b>${h(it.name)}</b>${it.desc ? `<span class="small muted">${h(it.desc)}</span>` : ''}
        ${s.owned[it.id] ? `<button class="btn small ${isEquipped(it) ? 'gold' : 'ghost'}" data-equip="${it.id}">${isEquipped(it) ? 'Equipped' : 'Equip'}</button>` : `<button class="btn small" data-buy="${it.id}" ${s.bills < it.price ? 'disabled' : ''}>Buy · ${fmt(it.price)}</button>`}</div>`).join('')}</div>`).join('')}`;
    $$('.wrestler', el).forEach((w) => {
      const id = w.dataset.c;
      const prev = s.equipped.outfits[id];
      s.equipped.outfits[id] = w.dataset.outfit; // temporarily preview
      S65.Sprite.mount(w, id, 'idle');
      s.equipped.outfits[id] = prev;
    });
    $$('[data-buy]', el).forEach((b) => { b.onclick = () => { if (S65.Game.buy(b.dataset.buy)) { S65.Audio.play('cash'); toast('Purchased and equipped!'); applySettings(); go('shop'); } }; });
    $$('[data-equip]', el).forEach((b) => { b.onclick = () => { S65.Game.equip(b.dataset.equip); applySettings(); go('shop'); }; });
  };

  // ---------- Belts / career ladder ----------
  SCREENS.belts = (el) => {
    const s = st(); const G = S65.Game; G.checkRanks(); const ri = G.rankIndex();
    el.innerHTML = `<h1>Championship Career</h1><p class="muted">Eight steps from developmental wrestler to undisputed champion. Each title is gated by demonstrated mastery, never by points alone.</p>
      ${G.RANKS.map((rk, i) => `<div class="card ${i === ri ? 'gold' : ''}" style="margin-top:12px;${i > ri + 1 ? 'opacity:.6' : ''}"><div class="row" style="flex-wrap:nowrap;align-items:flex-start">
        <div style="width:120px;flex:0 0 120px">${rk.belt ? beltSVG(rk.color) : '<div style="font-size:2.5rem;text-align:center">🎽</div>'}</div>
        <div style="flex:1;min-width:0"><h2>${i + 1}. ${h(rk.name)} ${s.belts[rk.id] || i === 0 ? '<span class="tag green">Won</span>' : i === ri + 1 ? '<span class="tag blue">Next</span>' : '<span class="tag gray">Locked</span>'}</h2>
        ${rk.belt ? `<div class="small muted">${h(rk.belt)}${s.belts[rk.id] ? ` · won ${new Date(s.belts[rk.id]).toLocaleDateString()}` : ''}</div>` : '<div class="small muted">Where every career starts.</div>'}
        ${rk.reqs().map((q) => `<div class="check ${q.ok ? 'ok' : ''}"><span class="box">${q.ok ? '✓' : ''}</span><span>${h(q.label)}</span><span class="val">${h(q.cur)} / ${h(q.target)}</span></div>`).join('')}</div></div></div>`).join('')}
      <p class="small muted" style="margin-top:12px">Undisputed rule: your last ${S65.EXAM.championship.examsInARow} completed simulations must each be a newly generated exam form scoring at least ${pct(S65.EXAM.championship.minPct)}, with every domain at ${pct(S65.EXAM.championship.minDomainPct)} or better. Any simulation below that standard resets the run.</p>`;
  };

  // ---------- Settings ----------
  SCREENS.settings = (el) => {
    const s = st(); const H = S65.Bank.health;
    el.innerHTML = `<h1>Settings</h1>
      <div class="grid g2"><div class="card">
        <h2>Presentation</h2>
        <label class="switch"><span>Animations</span><input type="checkbox" id="set-anim" ${s.settings.anim ? 'checked' : ''}></label>
        <label class="switch"><span>Sound effects</span><input type="checkbox" id="set-sound" ${s.settings.sound ? 'checked' : ''}></label>
        <div class="form-row"><label for="set-vol">Volume</label><input type="range" id="set-vol" min="0" max="1" step="0.05" value="${s.settings.volume}"></div>
        <div class="row">${['bell', 'cash', 'woo', 'laugh', 'crowd', 'boss', 'fanfare'].map((n) => `<button class="btn small ghost" data-sfx="${n}">${n}</button>`).join('')}</div>
        <p class="small muted">All audio is synthesized in your browser. No recordings, licensed music or cloned voices. Your device's "reduce motion" setting is also respected.</p>
      </div><div class="card">
        <h2>Your Career</h2>
        <div class="form-row"><label for="set-name">Ring name</label><input type="text" id="set-name" maxlength="30" value="${h(s.player.name)}"></div>
        <div class="form-row"><label for="set-goal">Daily question goal</label><input type="number" id="set-goal" min="5" max="200" value="${s.settings.dailyGoal}"></div>
        <div class="form-row"><label for="set-date">Exam date (optional)</label><input type="date" id="set-date" value="${h(s.settings.examDate)}"></div>
        <button class="btn" id="save-prof">Save</button>
      </div></div>
      <div class="grid g2" style="margin-top:14px"><div class="card">
        <h2>Save Data</h2><p class="small muted">Progress is stored in this browser${S65.Store.persistent ? '' : ' (storage is blocked here, so progress lasts only this session)'}. Export a backup or move it to another device.</p>
        <div class="row"><button class="btn" id="exp">Export progress</button><label class="btn ghost" for="imp">Import progress</label><input type="file" id="imp" accept="application/json" class="sr"></div>
        <button class="btn red small" id="reset" style="margin-top:12px">Reset all progress</button>
      </div><div class="card">
        <h2>Question Bank Health</h2>
        <p>${H.valid} validated questions + ${H.generators} calculation generators (unlimited fresh scenarios).</p>
        <table>${S65.EXAM.domains.map((d) => `<tr><td>${h(d.short)}</td><td class="num">${S65.Bank.byDomain[d.id].length} questions</td><td class="num">${S65.Bank.concepts(d.id).length} concepts</td></tr>`).join('')}</table>
        ${H.invalid.length ? `<details class="review" open><summary style="color:var(--bad)">${H.invalid.length} item(s) failed validation and were excluded</summary>${H.invalid.map((x) => `<div class="small"><b>${h(x.id)}</b>: ${h(x.errors.join('; '))}</div>`).join('')}</details>` : '<p class="small" style="color:var(--good)">✓ Every question passed validation.</p>'}
        <h3 style="margin-top:12px">Add your own questions</h3>
        <p class="small muted">Import a JSON array in the same format as <code>js/data/q_*.js</code> (id, domain, topic, concept, difficulty, stem, 4 choices, answer index, explanation). Each one is validated before use.</p>
        <div class="row"><label class="btn ghost small" for="impq">Import questions</label><input type="file" id="impq" accept="application/json" class="sr">${s.customQuestions.length ? `<button class="btn ghost small" id="clrq">Remove ${s.customQuestions.length} custom</button>` : ''}</div>
      </div></div>
      <div class="card" style="margin-top:14px"><h2>About & Intellectual Property</h2>
        <p class="small">${h(S65.BRAND.title)} is a private study tool. All characters are original fictional wrestlers built on archetypes. They use no real performer's name, likeness, catchphrase, music or trademark, and all artwork is generated in code. Character names, lines, colours and branding are kept in <code>js/config/roster.js</code> so they're easy to replace. Never buy Million Dollar Bills with real money: there's no way to, and there never will be.</p>
        <p class="small muted">Educational content is written to the NASAA Series 65 content outline. It doesn't replace the official outline or a full study course, so check exam logistics with NASAA and FINRA.</p></div>`;
    $('#set-anim', el).onchange = (e) => { s.settings.anim = e.target.checked; S65.Store.save(); applySettings(); };
    $('#set-sound', el).onchange = (e) => { s.settings.sound = e.target.checked; S65.Store.save(); applySettings(); if (s.settings.sound) { S65.Audio.unlock(); S65.Audio.play('bell', 1); } };
    $('#set-vol', el).oninput = (e) => { s.settings.volume = Number(e.target.value); S65.Store.save(); applySettings(); };
    $$('[data-sfx]', el).forEach((b) => { b.onclick = () => { S65.Audio.unlock(); if (!s.settings.sound) toast('Sound is off. Turn it on above.', 'info'); S65.Audio.play(b.dataset.sfx); }; });
    $('#save-prof', el).onclick = () => {
      s.player.name = $('#set-name', el).value.trim() || 'Rookie';
      s.settings.dailyGoal = Math.max(5, Math.min(200, Number($('#set-goal', el).value) || 20));
      s.settings.examDate = $('#set-date', el).value;
      if (s.daily.list[0]) { s.daily.list[0].target = s.settings.dailyGoal; s.daily.list[0].title = `Answer ${s.settings.dailyGoal} questions`; }
      S65.Store.save(); toast('Saved.', 'info');
    };
    $('#exp', el).onclick = () => {
      const json = S65.Store.exportJSON();
      const o = document.createElement('div'); o.className = 'overlay';
      o.innerHTML = `<div class="panel card blue" style="text-align:left"><h2>Back up your progress</h2>
        <p class="small">Copy this text and keep it somewhere safe (a note or an email to yourself). To restore it, save it as a <code>.json</code> file and use Import progress.</p>
        <textarea id="exp-text" rows="8" readonly style="font-family:monospace;font-size:.75rem">${h(json)}</textarea>
        <div class="row" style="margin-top:10px"><button class="btn gold" id="exp-copy">Copy to clipboard</button><button class="btn ghost" id="exp-file">Download file</button><button class="btn ghost" id="exp-close">Close</button></div></div>`;
      document.body.appendChild(o);
      const ta = $('#exp-text', o);
      $('#exp-copy', o).onclick = () => {
        navigator.clipboard.writeText(json).then(() => toast('Copied. Paste it somewhere safe.', 'info'))
          .catch(() => { ta.focus(); ta.select(); toast('Text selected. Press Ctrl/Cmd+C to copy.', 'info'); });
      };
      $('#exp-file', o).onclick = () => {
        try {
          const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
          a.download = `million-dollar-mat-save-${S65.Store.today()}.json`; a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        } catch (e) { /* downloads can be blocked; copying still works */ }
        toast('If no file appeared, use Copy instead (some viewers block downloads).', 'info');
      };
      $('#exp-close', o).onclick = () => o.remove();
    };
    $('#imp', el).onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { S65.Store.importJSON(await f.text()); S65.Bank.build(st().customQuestions); applySettings(); toast('Progress imported.', 'info'); go('dashboard'); } catch (err) { toast(`Import failed: ${err.message}`, 'info'); }
    };
    $('#impq', el).onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const arr = JSON.parse(await f.text());
        if (!Array.isArray(arr)) throw new Error('Expected a JSON array of questions.');
        const { valid, invalid } = S65.Validate.validateBank(arr.map((q) => Object.assign({}, q, { id: String(q.id || '').startsWith('USER-') ? q.id : `USER-${q.id}` })));
        const existing = new Set(st().customQuestions.map((q) => q.id));
        const add = valid.filter((q) => !existing.has(q.id));
        st().customQuestions.push(...add); S65.Store.save(); S65.Bank.build(st().customQuestions);
        toast(`Imported ${add.length} question(s). ${invalid.length} rejected.`, 'info');
        if (invalid.length) console.warn('Rejected questions', invalid);
        go('settings');
      } catch (err) { toast(`Import failed: ${err.message}`, 'info'); }
    };
    const clr = $('#clrq', el); if (clr) clr.onclick = () => { st().customQuestions = []; S65.Store.save(); S65.Bank.build([]); go('settings'); };
    $('#reset', el).onclick = async () => { if (await ask('Erase ALL progress, bills, titles and settings? This cannot be undone.', 'Erase everything', 'Keep my progress', true)) { S65.Store.reset(); applySettings(); go('title'); } };
  };

  // ---------- Global event wiring ----------
  let coinTimer = 0;
  function wireGame() {
    S65.Game.on((ev) => {
      if (ev.type !== 'bills') return;
      updateWallet();
      if (ev.reason) { toast(`+${fmt(ev.amount)} ${S65.BRAND.currencyShort} · ${ev.reason}`); S65.Audio.play('cash'); }
      else if (Date.now() - coinTimer > 250) { coinTimer = Date.now(); S65.Audio.play('coin'); }
    });
  }

  /* Milestones hosted by the motivational coach. */
  async function milestones() {
    const s = st();
    s.milestones = s.milestones || {};
    const n = s.log.filter((e) => !e.x).length;
    const ds = S65.Learn.studyStreak();
    const hits = [];
    for (const m of [100, 250, 500, 1000, 2000, 5000]) if (n >= m && !s.milestones[`q${m}`]) { s.milestones[`q${m}`] = 1; hits.push(`${fmt(m)} questions answered!`); }
    for (const m of [3, 7, 14, 30, 60]) if (ds >= m && !s.milestones[`d${m}`]) { s.milestones[`d${m}`] = 1; hits.push(`${m}-day training streak!`); }
    if (!hits.length) return;
    S65.Store.save();
    for (const t of hits) {
      S65.Game.award(100, `Milestone: ${t}`);
      S65.Audio.play('crowd'); celebrate();
      await overlay({ char: 'hulk', state: 'victory', title: 'MILESTONE!', body: `${t} ${pickLine('hulk', 'victory')}`, button: 'Keep training!' });
    }
  }

  function init() {
    S65.Store.init();
    // Optional private roster overrides (roster.local.js).
    const ov = window.S65_ROSTER_OVERRIDES || {};
    for (const [id, o] of Object.entries(ov)) if (S65.ROSTER[id]) { const sp = Object.assign({}, S65.ROSTER[id].sprite, o.sprite || {}); Object.assign(S65.ROSTER[id], o, { sprite: sp }); }
    S65.Bank.build(st().customQuestions);
    wireGame();
    $$('nav.tabs button').forEach((b) => { b.onclick = () => { S65.Audio.unlock(); go(b.dataset.go); }; });
    $('#logo').onclick = () => go(current === 'title' ? 'title' : 'dashboard');
    $('#btn-sound').onclick = () => { st().settings.sound = !st().settings.sound; S65.Store.save(); S65.Audio.unlock(); applySettings(); };
    $('#btn-anim').onclick = () => { st().settings.anim = !st().settings.anim; S65.Store.save(); applySettings(); };
    applySettings();
    go('title');
  }

  S65.UI = { ask, register: (n, f) => { SCREENS[n] = f; }, go, toast, celebrate, flash, overlay, arenaHTML, mountArena, h, pct, fmt, pickLine, beltSVG, presentBelts, milestones, updateWallet, startMode, recommend, $, $$ };
  document.addEventListener('DOMContentLoaded', init);
})();
