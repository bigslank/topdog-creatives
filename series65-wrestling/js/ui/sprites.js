/* Parametric SVG cartoon wrestlers. One reusable rig drives every character, which is recoloured
 * and costumed from its roster `sprite` spec. Animation states are CSS classes on the wrapper
 * (transform/opacity only, which keeps it cheap on phones):
 *   st-entrance st-idle st-correct st-wrong st-streak st-victory st-belt st-level st-defeated */
window.S65 = window.S65 || {};

(function () {
  function spec(id) {
    const c = S65.ROSTER[id];
    if (!c) return null;
    const out = Object.assign({}, c.sprite);
    const outfitId = S65.Store.state && S65.Store.state.equipped.outfits[id];
    const outfit = outfitId && S65.Game.SHOP.find((x) => x.id === outfitId);
    if (outfit) Object.assign(out, outfit.sprite);
    return out;
  }

  const shade = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    const f = (v) => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
    return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join('')}`;
  };

  function hair(s) {
    const h = s.hair, k = shade(h, -0.15);
    switch (s.hairStyle) {
      case 'bald': return `<ellipse cx="50" cy="20" rx="9" ry="3" fill="#fff" opacity=".25"/>`;
      case 'slick': return `<path d="M36 26 Q36 12 50 12 Q64 12 64 26 Q60 18 50 18 Q41 18 36 26Z" fill="${h}"/><path d="M43 14 Q50 12 57 15" stroke="${k}" stroke-width="1.2" fill="none"/>`;
      case 'short': return `<path d="M37 25 Q37 13 50 13 Q63 13 63 25 Q62 18 50 17 Q38 18 37 25Z" fill="${h}"/>`;
      case 'long': return `<path d="M35 30 Q33 11 50 11 Q67 11 65 30 L67 52 Q62 46 61 34 Q60 19 50 19 Q40 19 39 34 Q38 46 33 52Z" fill="${h}"/>`;
      case 'mullet': return `<path d="M37 24 Q38 12 50 12 Q62 12 63 24 L66 44 Q60 40 60 30 Q58 20 50 20 Q42 20 40 30 Q40 40 34 44Z" fill="${h}"/>`;
      case 'ponytail': return `<path d="M36 26 Q36 12 50 12 Q64 12 64 26 Q60 17 50 17 Q40 17 36 26Z" fill="${h}"/><path d="M62 20 Q74 26 70 44 Q66 34 61 28Z" fill="${h}"/>`;
      case 'wild': return `<path d="M32 34 L30 22 L36 24 L35 12 L42 17 L46 7 L51 15 L57 7 L59 17 L66 12 L65 24 L71 22 L68 34 Q64 20 50 19 Q37 20 32 34Z" fill="${h}"/>`;
      case 'flattop': return `<rect x="37" y="10" width="26" height="9" rx="2" fill="${h}"/>`;
      default: return '';
    }
  }

  function facial(s) {
    const h = s.hair;
    switch (s.facial) {
      case 'mustache': return `<path d="M43 37 Q50 34 57 37 Q50 39 43 37Z" fill="${h}"/>`;
      case 'horseshoe': return `<path d="M43 36 Q50 33 57 36 L57 44 L55 44 L55 38 Q50 37 45 38 L45 44 L43 44Z" fill="${h}"/>`;
      case 'goatee': return `<path d="M46 41 Q50 47 54 41 Q52 44 50 44 Q48 44 46 41Z" fill="${h}"/><path d="M45 37 Q50 35 55 37" stroke="${h}" stroke-width="1.5" fill="none"/>`;
      case 'beard': return `<path d="M38 32 Q38 47 50 48 Q62 47 62 32 Q60 42 50 43 Q40 42 38 32Z" fill="${h}"/>`;
      default: return '';
    }
  }

  function acc(s, a) { return (s.acc || []).includes(a); }

  function headwear(s) {
    let out = '';
    if (acc(s, 'facepaint')) out += `<path d="M38 26 L44 22 L50 27 L56 22 L62 26 L60 32 L54 29 L50 33 L46 29 L40 32Z" fill="${s.trim}" opacity=".9"/>`;
    if (acc(s, 'shades')) out += `<rect x="39" y="25" width="22" height="6" rx="3" fill="#0b0b0b"/><rect x="41" y="26" width="6" height="2" rx="1" fill="#6cf" opacity=".6"/>`;
    if (acc(s, 'bandana')) out += `<path d="M36 20 Q50 12 64 20 L64 24 Q50 18 36 24Z" fill="${s.topColor}"/><path d="M64 21 L72 26 L66 27Z" fill="${s.topColor}"/>`;
    if (acc(s, 'hat')) out += `<ellipse cx="50" cy="16" rx="21" ry="4" fill="${s.topColor === '#141414' || s.top === 'trench' ? '#0d0d0d' : s.trim}"/><path d="M39 16 Q40 3 50 3 Q60 3 61 16Z" fill="${s.top === 'trench' ? '#111' : s.trim}"/><rect x="39" y="12" width="22" height="3" fill="${s.top === 'trench' ? s.trim : s.topColor}"/>`;
    if (acc(s, 'crown')) out += `<path d="M41 13 L43 5 L47 10 L50 3 L53 10 L57 5 L59 13Z" fill="#ffd84a" stroke="#b8860b" stroke-width=".8"/>`;
    return out;
  }

  function torso(s) {
    const c = s.topColor, t = s.trim, sk = s.skin;
    const bareChest = `<path d="M32 48 Q50 42 68 48 L66 86 Q50 90 34 86Z" fill="${sk}"/><path d="M40 58 Q45 61 50 58 Q55 61 60 58" stroke="${shade(sk, -0.12)}" stroke-width="1.2" fill="none"/>`;
    switch (s.top) {
      case 'suit': return `<path d="M30 48 Q50 42 70 48 L68 92 Q50 96 32 92Z" fill="${c}"/><path d="M44 46 L50 70 L56 46Z" fill="#fafafa"/><path d="M44 46 L48 64 L41 58Z M56 46 L52 64 L59 58Z" fill="${shade(c, -0.12)}" stroke="${t}" stroke-width=".8"/><circle cx="50" cy="74" r="1.2" fill="${t}"/><circle cx="50" cy="81" r="1.2" fill="${t}"/>${acc(s, 'bowtie') ? `<path d="M45 47 L50 50 L55 47 L55 53 L50 50 L45 53Z" fill="${t}"/>` : ''}<text x="62" y="60" font-size="6" fill="${t}" font-weight="bold">$</text>`;
      case 'robe': return `<path d="M26 50 Q50 40 74 50 L84 118 Q50 126 16 118Z" fill="${c}"/><path d="M26 50 L16 118 M74 50 L84 118" stroke="${t}" stroke-width="3"/><path d="M42 46 L50 72 L58 46" fill="${sk}"/>${[[30, 70], [70, 74], [36, 100], [64, 104], [50, 112], [26, 90], [76, 92]].map(([x, y]) => `<path d="M${x} ${y - 3} L${x + 1} ${y} L${x} ${y + 3} L${x - 1} ${y}Z" fill="${t}"/>`).join('')}<path d="M18 115 Q50 124 82 115" stroke="#fff" stroke-width="2.5" fill="none" stroke-dasharray="2 2"/>`;
      case 'trench': return `${bareChest}<path d="M28 48 Q50 42 72 48 L76 128 L56 128 L54 62 L50 52 L46 62 L44 128 L24 128Z" fill="${c}"/><path d="M46 60 L44 128 M54 60 L56 128" stroke="${t}" stroke-width="1"/>`;
      case 'vest': return `${bareChest}<path d="M31 48 Q38 45 44 46 L44 88 L34 87Z M69 48 Q62 45 56 46 L56 88 L66 87Z" fill="${c}" stroke="${t}" stroke-width="1"/>`;
      case 'singlet': return `<path d="M33 48 Q50 44 67 48 L66 92 Q50 96 34 92Z" fill="${c}"/><path d="M36 48 Q50 64 64 48" fill="${sk}"/><path d="M34 70 L66 70" stroke="${t}" stroke-width="3"/>`;
      case 'tank': return `<path d="M33 48 Q50 44 67 48 L66 92 Q50 96 34 92Z" fill="${c}"/><path d="M40 47 Q50 56 60 47" fill="${sk}"/><text x="50" y="76" font-size="8" text-anchor="middle" fill="${t}" font-weight="900" font-family="Impact, sans-serif">TRAIN</text>`;
      case 'tassels': return `<path d="M30 48 Q50 42 70 48 L68 90 Q50 94 32 90Z" fill="${c}"/><path d="M44 46 L50 66 L56 46Z" fill="${sk}"/>${[34, 38, 42, 58, 62, 66].map((x) => `<path d="M${x} 72 L${x - 1} 84" stroke="${t}" stroke-width="1.5"/>`).join('')}<path d="M32 70 L68 70" stroke="${t}" stroke-width="2" stroke-dasharray="3 2"/>`;
      default: return bareChest;
    }
  }

  function sleeve(s) { return ['suit', 'trench', 'tassels'].includes(s.top) ? s.topColor : s.top === 'robe' ? s.topColor : s.skin; }

  function arms(s) {
    const sl = sleeve(s), sk = s.skin, t = s.trim;
    const fringe = s.top === 'tassels' || acc(s, 'tassels') ? `<path d="M-3 8 L-8 10 M-3 14 L-8 16 M-3 20 L-8 22" stroke="${t}" stroke-width="1.5"/>` : '';
    const glove = acc(s, 'gloves') ? '#111' : sk;
    const arm = (side) => `<g class="arm arm-${side}" style="transform-origin:${side === 'l' ? 33 : 67}px 52px"><g transform="translate(${side === 'l' ? 33 : 67} 50) scale(${side === 'l' ? 1 : -1} 1)">
      <rect x="-9" y="0" width="9" height="32" rx="4.5" fill="${sl}"/>${fringe}<circle cx="-4.5" cy="34" r="5" fill="${glove}"/></g></g>`;
    return arm('l') + arm('r');
  }

  function legs(s) {
    const p = s.pants === 'trunks' ? s.skin : s.pantsColor;
    let out = `<rect x="36" y="88" width="12" height="36" rx="4" fill="${p}"/><rect x="52" y="88" width="12" height="36" rx="4" fill="${p}"/>`;
    if (s.pants === 'trunks') out += `<path d="M34 86 Q50 90 66 86 L66 100 L52 100 L50 96 L48 100 L34 100Z" fill="${s.pantsColor}"/>`;
    else out += `<path d="M34 86 Q50 90 66 86 L66 94 L34 94Z" fill="${shade(s.pantsColor, -0.08)}"/>`;
    if (acc(s, 'kneepads')) out += `<rect x="35" y="104" width="14" height="7" rx="3" fill="#111"/><rect x="51" y="104" width="14" height="7" rx="3" fill="#111"/>`;
    out += `<path d="M34 120 L49 120 L50 132 L32 132Z M51 120 L66 120 L68 132 L50 132Z" fill="${s.boots}"/>`;
    return out;
  }

  function belt(s, held) {
    const plate = (S65.Store.state && S65.Store.state.equipped.belt) || 'belt-gold';
    const col = { 'belt-gold': '#f5c542', 'belt-diamond': '#bff5ff', 'belt-neon': '#39ff14', 'belt-silver': '#d8d8e0' }[plate] || '#f5c542';
    const strap = plate === 'belt-neon' ? '#1a0033' : '#1b1b1b';
    const b = `<rect x="-22" y="-5" width="44" height="10" rx="4" fill="${strap}"/><ellipse cx="0" cy="0" rx="11" ry="9" fill="${col}" stroke="${shade(col, -0.3)}" stroke-width="1.2"/><text x="0" y="3.5" font-size="9" text-anchor="middle" font-weight="900" fill="${shade(col, -0.45)}">$</text><circle cx="-16" cy="0" r="3" fill="${col}"/><circle cx="16" cy="0" r="3" fill="${col}"/>`;
    if (held) return `<g class="belt-held" transform="translate(50 6)">${b}</g>`;
    return acc(s, 'belt') ? `<g transform="translate(50 88)">${b}</g>` : '';
  }

  function svg(id, opts = {}) {
    const s = spec(id);
    if (!s) return '';
    const [bw, bh] = s.build || [1, 1];
    const sk = s.skin;
    const face = `
      <ellipse cx="36.5" cy="30" rx="2.5" ry="3.5" fill="${shade(sk, -0.08)}"/><ellipse cx="63.5" cy="30" rx="2.5" ry="3.5" fill="${shade(sk, -0.08)}"/>
      <ellipse cx="50" cy="29" rx="13.5" ry="15" fill="${sk}"/>
      <g class="eyes"><ellipse cx="45" cy="28" rx="1.6" ry="2" fill="#111"/><ellipse cx="55" cy="28" rx="1.6" ry="2" fill="#111"/></g>
      <path class="brow" d="M41.5 24 L47.5 25 M52.5 25 L58.5 24" stroke="${shade(s.hair, -0.1)}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M49 31 Q50 34 51.5 32" stroke="${shade(sk, -0.25)}" stroke-width="1" fill="none"/>
      <path class="mouth mouth-happy" d="M45 37 Q50 41 55 37" stroke="#5a1a1a" stroke-width="1.6" fill="#7a1f1f"/>
      <path class="mouth mouth-sad" d="M45 39.5 Q50 36 55 39.5" stroke="#5a1a1a" stroke-width="1.6" fill="none"/>
      <path class="mouth mouth-shout" d="M45.5 36 Q50 45 54.5 36Z" fill="#4a0d0d"/>`;
    const neck = `<rect x="45" y="40" width="10" height="8" fill="${shade(sk, -0.06)}"/>`;
    const body = `
      <ellipse class="shadow" cx="50" cy="134" rx="${26 * bw}" ry="4" fill="#000" opacity=".35"/>
      <g class="body" style="transform-origin:50px 134px" transform="translate(50 134) scale(${bw} ${bh}) translate(-50 -134)">
        ${legs(s)}${neck}${torso(s)}${belt(s)}${arms(s)}
        <g class="head" style="transform-origin:50px 40px">${face}${hair(s)}${facial(s)}${headwear(s)}</g>
        ${belt(s, true)}
      </g>`;
    const title = S65.ROSTER[id].name;
    return `<svg class="wrestler-svg" viewBox="0 -6 100 146" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  }

  /* Wrestler element with a state machine. el = container element. */
  function mount(el, id, state = 'entrance') {
    el.classList.add('wrestler');
    el.dataset.char = id;
    el.innerHTML = svg(id);
    set(el, state);
    return el;
  }

  const ONE_SHOT = { entrance: 1100, correct: 900, wrong: 800, level: 1200, belt: 2200, streak: 1200 };
  function set(el, state) {
    if (!el) return;
    el.className = el.className.replace(/\bst-\S+/g, '').trim() + ` st-${state}`;
    clearTimeout(el._t);
    if (ONE_SHOT[state]) el._t = setTimeout(() => set(el, 'idle'), ONE_SHOT[state]);
  }

  S65.Sprite = { svg, mount, set, spec };
})();
