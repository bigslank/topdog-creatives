# Million Dollar Mat: Series 65 Championship Wrestling

A retro wrestling-video-game study app for the **Series 65 (NASAA Uniform Investment Adviser Law Examination)**.
It follows Operation 65's wrestling direction, and educational accuracy stays the top priority.

It runs as static files: no build, no server and no account. Open it with any static web server:

```bash
cd series65-wrestling
python3 -m http.server 8000   # then visit http://localhost:8000
```

Or publish the folder with GitHub Pages. Progress is saved in your browser's localStorage. Use **Settings → Export progress** to back it up or move it to another device.

## What's inside

| Area | What it does |
|---|---|
| **Question bank** | 325 hand-written exam-style questions (ECON 65, VEH 80, REC 85, LAW 95) across 123 concepts, plus **18 calculation generators**. The generators cover current yield, TEY, after-tax yield, real return, total return, Sharpe, Treynor, alpha, CAPM, conversion parity, sales charge %, EPS, P/E, quick ratio, payout ratio, FV, PV and the Rule of 72, and each one produces unlimited fresh scenarios. |
| **Validation** | Every question, including ones you import, is checked before use: 4 distinct choices, one valid key, an explanation, a known domain, a concept tag, and no "all/none of the above". Failures are excluded and listed in **Settings → Question Bank Health**. |
| **Spaced repetition** | An SM-2 variant per question. Misses come back in 10 minutes, and correct answers move to 1 → 3 → ~8 days and beyond. |
| **Adaptive learning** | Question selection weighs due reviews, unseen material, weak concepts, rematch concepts and domain weakness against the exam blueprint. |
| **Mastery & readiness** | Recency-weighted domain mastery, shrunk toward 50% when data is thin, plus concept coverage. Readiness is the blueprint-weighted prediction blended with your recent simulations, shown with a confidence level. |
| **Analytics** | Scouting Report: domain table, topic table, weakest concepts, 30-day activity and accuracy chart, SRS maturity, and exam history. |
| **Exam simulator** | The Main Event: 140 items (130 scored + 10 hidden unscored pretest), 180-minute clock, blueprint domain counts (20/32/39/39), no feedback until you submit, flag and navigator, auto-submit at time-out, and pass at 92/130. Each form is newly generated with the least recently seen items first. |

Exam facts live in one file, `js/config/exam.js`. **Check them against NASAA's current Series 65 content outline before your test date.**

## Game modes

| Mode | Host | Rules |
|---|---|---|
| Championship Career (Career Match) | Maxwell Montague, the Million Dollar Mentor | Adaptive 10-question matches aimed at the domain you need for your next title |
| Battle Royal 30 (the "Royal Rumble" mode) | Marcus Mach-5 | Eliminate 30 opponents with correct answers; each miss costs 25% momentum |
| Steel Cage Challenge | "Steel Rule" Rusty Ruckus | One domain, hard questions only: 9 correct escapes, 4 misses locks the cage |
| Million Dollar Challenge | Maxwell Montague | 12-rung prize ladder of rising difficulty, with safe rungs and walk-away. You never lose bills you already own. |
| Main Event: Full Exam (the "WrestleMania" mode) | The Grim Auditor (final boss) | Full simulation under exam conditions |
| Hardcore Match | Voltage | 15 hard questions from your two weakest domains on a 10-minute clock |
| Tag Team Training | Domain coaches tag in | Alternates two domains to practice switching between concepts |
| Perfection Challenge (the "Mr. Perfect" mode) | Felix Flawless | 10 questions; one miss ends it |
| Championship Rematch | Thunder Brody | Missed concepts come back as **different questions on the same concept**, and calculations get new numbers. Two later correct answers clear a concept. |
| Giant's Gauntlet | Colossus Kowalski | 50-question endurance set with a pace tracker at real exam pace |
| Lightning Round | Marcus Mach-5 | 90 seconds of rapid fire with streak multipliers |

## Championship progression (mastery-gated, never points-gated)

1. **Developmental Wrestler**: where every career starts.
2. **Rookie Superstar**: 40+ answers, every domain attempted, and 60%+ over your last 40.
3. **Million Dollar Champion**: Economics mastery ≥ 70%, 25+ answers, 60%+ concept coverage.
4. **Intercontinental Champion**: Investment Vehicles at the same standard.
5. **United States Champion**: Strategies at the same standard.
6. **Main Event Superstar**: Law & Ethics at the same standard, with every domain holding ≥ 65%.
7. **World Heavyweight Champion**: one simulation at ≥ 80% with every domain ≥ 70%.
8. **Undisputed Series 65 Champion**: your **last three** completed simulations are each a newly generated form taken without interruption, scoring **≥ 85%** with **every domain ≥ 75%**. Any weaker exam resets the run.

You keep a title once it's won. The dashboard warns you if your mastery slips below a title's standard ("title defense needed").

## Million Dollar Bills (virtual only)

You earn bills for correct answers, streak bonuses, finished matches, perfect matches, completed and passed exams, daily training streaks, weak-area improvement (crossing 60/70/80/90% mastery in a domain), daily challenges, milestones and new titles. You spend them on cosmetics: arenas, retro themes (CRT, 16-bit, handheld), belt designs, celebration effects, entrance animations and character outfits. There is no real money anywhere, no loot boxes and nothing random to buy, and cosmetics never affect scoring.

## Characters, animation & sound

* **Original fictional characters.** Each one fills an archetype from the brief (money-mad mentor, flamboyant champion, technical master, intense showman, rule-enforcer, motivational hero, face-painted powerhouse, perfectionist, supernatural final boss, gentle giant, loyal valet). Names, costumes and lines are original.
* **Art is code.** One parametric SVG rig (`js/ui/sprites.js`) is recoloured and costumed per character. The animation states are entrance, idle, correct, wrong, streak, victory, belt presentation, level spin and boss defeat. They're CSS transform-only animations, so they're light on phones. Turn them off in Settings; your OS "reduce motion" setting is also respected.
* **Sound is synthesized** with Web Audio (`js/ui/audio.js`): ring bell, cash register, crowd, a formant-synth "WOOO!", an original villain laugh, a boss entrance and an original fanfare. There are no recordings, licensed music or cloned voices. Nothing plays until you press Start, and the speaker button mutes everything.

### Intellectual property

The brief named real performers (Ted DiBiase, Ric Flair, The Undertaker and others) and WWE event names. Their names, likenesses, catchphrases and entrance music are protected by trademark, copyright and right-of-publicity law, and many of the names and event titles are registered WWE trademarks. So this build uses original characters and generic mode names. All branding is modular:

* `js/config/roster.js`: every name, nickname, line, colour and costume.
* `S65.BRAND` in the same file: app title and currency name.
* `js/config/roster.local.example.js`: copy it to `roster.local.js` (git-ignored) to re-skin characters privately without touching code. Keep personal re-skins private.

Get legal advice before distributing a version that uses recognizable wrestler likenesses or WWE marks.

## Adding questions

Write a new `js/data/q_*.js` file in the existing format and add a `<script>` tag to `index.html`, or import a JSON array at runtime in **Settings → Add your own questions**. Give related questions the same `concept` key so Championship Rematch can rotate between them.

```js
{ id: "LAW-200", domain: "LAW", topic: "Custody", concept: "custody-rules", difficulty: 2,
  stem: "…?", choices: ["…", "…", "…", "…"], answer: 1,
  explanation: "Why the key is right and the distractors are wrong.", ref: "NASAA model custody rule" }
```

## Tests

```bash
node series65-wrestling/tests/run.js
```

The tests cover bank validation, answer-key spread, shuffle integrity, 36,000 generated items, SRS behaviour, rematch alternates, exam blueprint and 92/130 scoring, form freshness, the full title ladder (including the three-in-a-row reset and interrupted-exam rules), economy guards and every mode's setup.

## Layout

```
series65-wrestling/
  index.html              app shell
  css/styles.css          retro arena UI, themes, animation states
  js/config/              exam blueprint, roster & branding (swap characters here)
  js/data/                question bank + Locker Room study notes
  js/engine/              store, validation, generators, bank, learning (SRS/adaptive/exam), game (economy/titles/shop/daily), modes
  js/ui/                  audio, sprites, app screens, match runner, exam simulator
  tests/run.js            engine tests (Node, no dependencies)
```
