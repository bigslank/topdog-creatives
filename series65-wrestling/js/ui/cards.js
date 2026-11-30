/* Memory Drills: spaced-repetition flashcards with memory hooks, hosted by the Loyal Valet. */
window.S65 = window.S65 || {};

(function () {
  const U = () => S65.UI;
  const st = () => S65.Store.state;
  const GRADES = [['Again', 'red', 'Forgot it: see it again in a few minutes'], ['Hard', 'ghost', 'Got it, barely'], ['Good', '', 'Got it'], ['Easy', 'gold', 'Instant recall']];

  U().register('cards', (el, params = {}) => {
    const L = S65.Learn;
    const stats = L.cardStats();
    if (!stats.total) { el.innerHTML = '<h1>Memory Drills</h1><p class="muted">No flashcards loaded.</p>'; return; }
    if (!params.start) {
      el.innerHTML = `<h1>🗂️ Memory Drills</h1>
        <div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="wrestler" id="host" style="width:90px;height:128px;flex:0 0 90px"></div>
        <div class="speech" style="flex:1"><span class="who">${U().h(S65.ROSTER.valet.name)}</span>I keep the flashcards in the briefcase. Read the front, say the answer out loud, then flip. Grade yourself honestly: the schedule only works if you do. The little memory hooks are how the boss remembers everything.</div></div>
        <div class="statgrid" style="margin:12px 0"><div class="stat"><b>${stats.due}</b><span>Due now</span></div><div class="stat"><b>${L.newCardsLeftToday()}</b><span>New left today</span></div><div class="stat"><b>${stats.seen}/${stats.total}</b><span>Cards started</span></div><div class="stat"><b>${stats.mature}</b><span>Long-term (21d+)</span></div></div>
        <div class="row"><button class="btn red" data-d="">Start drill (all domains)</button>${S65.EXAM.domains.map((d) => `<button class="btn ghost small" data-d="${d.id}">${U().h(d.short)}</button>`).join('')}</div>
        <p class="small muted">Why this works: active recall (answering before you look) plus spaced repetition (reviewing just before you'd forget) are the two best-supported memory techniques. Up to ${25} new cards a day keeps the review load manageable.</p>`;
      S65.Sprite.mount(U().$('#host', el), 'valet', 'entrance');
      U().$$('[data-d]', el).forEach((b) => { b.onclick = () => U().go('cards', { start: true, domain: b.dataset.d || null }); });
      return;
    }

    const deck = L.pickCards(20, params.domain, params.module);
    if (!deck.length) { U().toast('No cards due right now. Come back later or learn new cards tomorrow!', 'info'); U().go(params.module ? 'module' : 'cards', { id: params.module }); return; }
    let i = 0, revealed = false, done = 0, again = 0;
    const graded = new Set();
    let active = true;

    function render() {
      const c = deck[i];
      const d = S65.domain(c.domain);
      const isNew = !st().cards[c.id];
      el.innerHTML = `<div class="row between"><h1 style="margin:0">🗂️ Memory Drill</h1><button class="btn ghost small" id="quit">Finish</button></div>
        <div class="hud"><div class="meter"><span>Card</span><div class="bar"><i style="width:${(i / deck.length) * 100}%"></i></div><b>${i + 1}/${deck.length}</b></div></div>
        <div class="question" style="min-height:220px">
          <div class="meta"><span class="tag blue">${U().h(d.short)}</span><span class="tag gray">${U().h(c.topic)}</span>${isNew ? '<span class="tag green">new</span>' : ''}</div>
          <div class="stem" style="font-size:1.2rem">${U().h(c.front)}</div>
          ${revealed ? `<hr style="border:0;border-top:2px dashed #c9cde0;margin:14px 0"><div style="font-size:1.08rem">${U().h(c.back)}</div>
            ${c.hook ? `<div class="feedback ok" style="margin-top:12px"><b>🧠 Memory hook:</b> ${U().h(c.hook)}</div>` : ''}` : ''}
        </div>
        ${revealed ? `<div class="grid g4" style="margin-top:12px">${GRADES.map(([g, cls, tip], k) => `<button class="btn ${cls}" data-g="${k}" title="${tip}">${k + 1} · ${g}</button>`).join('')}</div>`
          : '<button class="btn gold block" id="reveal" style="margin-top:12px">Flip card (space)</button>'}`;
      U().$('#quit', el).onclick = () => finish();
      const rv = U().$('#reveal', el); if (rv) { rv.onclick = () => { revealed = true; render(); }; rv.focus({ preventScroll: true }); }
      U().$$('[data-g]', el).forEach((b) => { b.onclick = () => grade(Number(b.dataset.g)); });
    }

    function grade(g) {
      const c = deck[i];
      if (!st().cards[c.id]) L.noteNewCard();
      L.gradeCard(c.id, g);
      if (!graded.has(c.id)) { graded.add(c.id); S65.Game.award(2, null); S65.Game.Daily.progress('card', {}); done++; }
      if (g === 0) { again++; deck.splice(Math.min(deck.length, i + 4), 0, c); S65.Audio.play('wrong'); } else S65.Audio.play(g === 3 ? 'coin' : 'correct');
      S65.Store.save();
      i++; revealed = false;
      if (i >= deck.length) finish(); else render();
    }

    function finish() {
      if (!active) return; active = false;
      document.removeEventListener('keydown', key);
      if (done) { S65.Game.award(25, 'Memory drill completed'); S65.Store.save(); }
      el.innerHTML = `<div class="card gold result-hero"><div class="verdict win">DRILL COMPLETE</div><h2 style="margin-top:8px">${done} cards reviewed${again ? ` · ${again} sent back for another look` : ''}</h2>
        <div class="wrestler" id="host" style="width:120px;height:170px;margin:0 auto"></div>
        <div class="speech" style="text-align:left"><span class="who">${U().h(S65.ROSTER.valet.name)}</span>Logged. Each card comes back right before you'd forget it. Same time tomorrow?</div>
        <div class="row" style="justify-content:center"><button class="btn red" id="more">Another drill</button><button class="btn" id="dash">Back to career</button></div></div>`;
      S65.Sprite.mount(U().$('#host', el), 'valet', 'victory');
      if (done) { S65.Audio.play('cash'); U().celebrate(); }
      U().$('#more', el).onclick = () => U().go('cards', { start: true, domain: params.domain, module: params.module });
      if (params.module) { U().$('#dash', el).textContent = 'Back to module'; }
      U().$('#dash', el).onclick = () => (params.module ? U().go('module', { id: params.module }) : U().go('dashboard'));
      U().milestones();
    }

    function key(e) {
      if (!active || !document.body.contains(el)) { document.removeEventListener('keydown', key); return; }
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); revealed = true; render(); return; }
      if (revealed && ['1', '2', '3', '4'].includes(e.key)) { e.preventDefault(); grade(Number(e.key) - 1); }
    }
    document.addEventListener('keydown', key);
    render();
  });
})();
