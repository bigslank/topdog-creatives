/* Parametric calculation questions. Each template produces unlimited fresh scenarios that test
 * the same concept, which Championship Rematch, exam forms and drills all draw on.
 * Exam convention notes are included in explanations where the exam uses an approximation. */
window.S65 = window.S65 || {};

(function () {
  // Seeded RNG (mulberry32) so an exam form can be regenerated from its seed.
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
  const int = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
  const pct = (x, d = 2) => `${(x * 100).toFixed(d)}%`;
  const usd = (x, d = 2) => `$${x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })}`;
  const num = (x, d = 2) => x.toFixed(d);

  /* Build 4 unique formatted choices: the correct value plus distractors (common mistakes).
   * Falls back to nudged values if two distractors format identically. */
  function choices(r, correct, distractors, fmt) {
    const out = [fmt(correct)];
    const pool = distractors.slice();
    let nudge = 1;
    while (out.length < 4) {
      let v;
      if (pool.length) v = pool.shift();
      else { v = correct === 0 ? 0.01 * nudge : correct * (1 + 0.13 * nudge * (nudge % 2 ? 1 : -1)); nudge++; }
      if (nudge > 60) throw new Error('could not build distinct choices');
      if (!Number.isFinite(v)) continue;
      const s = fmt(v);
      if (!out.includes(s)) out.push(s);
    }
    // shuffle, tracking the correct answer
    const order = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    return { choices: order.map((i) => out[i]), answer: order.indexOf(0) };
  }

  const T = {};

  T['current-yield'] = { domain: 'VEH', topic: 'Bond Yields', difficulty: 1, make(r) {
    const c = pick(r, [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8]);
    const price = pick(r, [850, 880, 900, 920, 950, 975, 1025, 1050, 1080, 1100, 1125]);
    const cy = (c * 10) / price;
    const ch = choices(r, cy, [c / 100, (c * 10) / 1000 + (1000 - price) / 1000 / 10, (c * 10) / (price + (1000 - price) * 2)], (v) => pct(v));
    return { stem: `A ${c}% corporate bond with a $1,000 par value is trading at ${usd(price, 0)}. What is its current yield?`,
      ...ch, explanation: `Current yield = annual interest ÷ current market price = $${(c * 10).toFixed(2)} ÷ ${usd(price, 0)} = ${pct(cy)}. The ${c}% nominal (coupon) yield is based on par, not the market price. Bond is at a ${price < 1000 ? 'discount, so CY is above' : 'premium, so CY is below'} the coupon rate.`,
      ref: 'Bond yield relationships' };
  } };

  T['tax-equivalent-yield'] = { domain: 'REC', topic: 'Taxation', difficulty: 2, make(r) {
    const m = pick(r, [2.5, 2.8, 3, 3.2, 3.5, 3.6, 4, 4.2]);
    const t = pick(r, [0.22, 0.24, 0.32, 0.35, 0.37]);
    const tey = m / 100 / (1 - t);
    const ch = choices(r, tey, [(m / 100) * (1 - t), (m / 100) * (1 + t), m / 100 + t / 10], (v) => pct(v));
    return { stem: `A client in the ${Math.round(t * 100)}% federal tax bracket is considering a municipal bond yielding ${m.toFixed(1)}% (federally tax-exempt). What is the tax-equivalent yield a taxable bond would need to match it?`,
      ...ch, explanation: `Tax-equivalent yield = municipal yield ÷ (1 − tax rate) = ${m.toFixed(1)}% ÷ (1 − ${t.toFixed(2)}) = ${pct(tey)}. Multiplying by (1 − tax rate) gives an after-tax yield, which is the wrong direction for a tax-free bond.`,
      ref: 'Municipal bond tax-equivalent yield' };
  } };

  T['after-tax-yield'] = { domain: 'REC', topic: 'Taxation', difficulty: 1, make(r) {
    const y = pick(r, [4, 4.5, 5, 5.5, 6, 6.5, 7]);
    const t = pick(r, [0.22, 0.24, 0.32, 0.35]);
    const at = (y / 100) * (1 - t);
    const ch = choices(r, at, [y / 100 / (1 - t), (y / 100) * t, y / 100 - t / 10], (v) => pct(v));
    return { stem: `A client in the ${Math.round(t * 100)}% federal bracket owns a fully taxable corporate bond yielding ${y.toFixed(1)}%. What is the after-tax yield (ignoring state taxes)?`,
      ...ch, explanation: `After-tax yield = taxable yield × (1 − tax rate) = ${y.toFixed(1)}% × ${(1 - t).toFixed(2)} = ${pct(at)}. Dividing by (1 − t) is the tax-equivalent yield formula used for municipal bonds.`,
      ref: 'After-tax yield' };
  } };

  T['real-return'] = { domain: 'ECON', topic: 'Inflation', difficulty: 1, make(r) {
    const n = pick(r, [3, 4, 5, 6, 7, 8, 9]);
    const i = pick(r, [2, 2.5, 3, 3.5, 4, 5]);
    const real = (n - i) / 100;
    const ch = choices(r, real, [(n + i) / 100, n / 100, (i - n) / 100 === real ? -0.011 : (i - n) / 100], (v) => pct(v, 1));
    return { stem: `An investment earned a nominal return of ${n}% during a year in which the CPI rose ${i}%. Using the convention tested on the exam, what was the investor's real (inflation-adjusted) return?`,
      ...ch, explanation: `Real return ≈ nominal return − inflation = ${n}% − ${i}% = ${(n - i).toFixed(1)}%. (The precise figure is (1+${n / 100})/(1+${i / 100}) − 1 = ${pct((1 + n / 100) / (1 + i / 100) - 1)}, but the exam uses simple subtraction unless told otherwise.) Inflation is the purchasing-power risk.`,
      ref: 'Real vs nominal return' };
  } };

  T['total-return'] = { domain: 'REC', topic: 'Performance Measurement', difficulty: 2, make(r) {
    const p0 = pick(r, [20, 25, 30, 40, 50, 60, 80]);
    const p1 = p0 + pick(r, [-5, -3, -2, 2, 3, 4, 5, 6]);
    const d = pick(r, [0.5, 0.8, 1, 1.2, 1.5, 2]);
    const tr = (p1 - p0 + d) / p0;
    const ch = choices(r, tr, [(p1 - p0) / p0, d / p0, (p1 - p0 + d) / p1], (v) => pct(v));
    return { stem: `An investor bought stock at ${usd(p0)} per share, received ${usd(d)} per share in dividends during the year, and sold it one year later at ${usd(p1)}. What was the total (holding period) return?`,
      ...ch, explanation: `Total return = (ending price − beginning price + income) ÷ beginning price = (${usd(p1)} − ${usd(p0)} + ${usd(d)}) ÷ ${usd(p0)} = ${pct(tr)}. Leaving out the dividend gives only the capital-gain return; dividing by the ending price uses the wrong base.`,
      ref: 'Holding period return' };
  } };

  T['sharpe-ratio'] = { domain: 'REC', topic: 'Risk-Adjusted Returns', difficulty: 2, make(r) {
    const R = pick(r, [8, 9, 10, 11, 12, 14]);
    const rf = pick(r, [2, 3, 4]);
    const sd = pick(r, [10, 12, 15, 16, 20]);
    const beta = pick(r, [0.8, 0.9, 1.1, 1.2, 1.4]);
    const s = (R - rf) / sd;
    const ch = choices(r, s, [(R - rf) / beta / 100, R / sd, (R - rf) / (sd + rf)], (v) => num(v));
    return { stem: `A portfolio returned ${R}% with a standard deviation of ${sd}% and a beta of ${beta}. The risk-free rate was ${rf}%. What is the portfolio's Sharpe ratio?`,
      ...ch, explanation: `Sharpe ratio = (portfolio return − risk-free rate) ÷ standard deviation = (${R}% − ${rf}%) ÷ ${sd}% = ${num(s)}. Sharpe uses total risk (standard deviation); dividing by beta would give the Treynor ratio.`,
      ref: 'Sharpe ratio' };
  } };

  T['treynor-ratio'] = { domain: 'REC', topic: 'Risk-Adjusted Returns', difficulty: 3, make(r) {
    const R = pick(r, [8, 9, 10, 11, 12, 13]);
    const rf = pick(r, [2, 3, 4]);
    const sd = pick(r, [12, 15, 18, 20]);
    const beta = pick(r, [0.8, 1.2, 1.25, 1.5]);
    const t = (R - rf) / beta;
    const ch = choices(r, t, [(R - rf) / sd, R / beta, (R - rf) * beta], (v) => num(v));
    return { stem: `A manager's fund returned ${R}% last year. Its beta is ${beta} and its standard deviation is ${sd}%. With a risk-free rate of ${rf}%, what is the fund's Treynor ratio?`,
      ...ch, explanation: `Treynor ratio = (return − risk-free rate) ÷ beta = (${R} − ${rf}) ÷ ${beta} = ${num(t)}. Treynor measures excess return per unit of systematic (market) risk; standard deviation belongs in the Sharpe ratio.`,
      ref: 'Treynor ratio' };
  } };

  T['jensen-alpha'] = { domain: 'REC', topic: 'Risk-Adjusted Returns', difficulty: 3, make(r) {
    const rf = pick(r, [2, 3, 4]);
    const rm = pick(r, [8, 9, 10, 11]);
    const beta = pick(r, [0.8, 1.2, 1.5]);
    const exp = rf + beta * (rm - rf);
    const actual = Math.round(exp + pick(r, [-3, -2, -1.5, 1, 1.5, 2, 3]));
    const a = actual - exp;
    const ch = choices(r, a / 100, [(actual - rm) / 100, (actual - beta * rm) / 100, exp / 100], (v) => pct(v, 1));
    return { stem: `A portfolio with a beta of ${beta} returned ${actual}%. The market returned ${rm}% and the risk-free rate was ${rf}%. What was the portfolio's alpha?`,
      ...ch, explanation: `Expected return (CAPM) = ${rf}% + ${beta} × (${rm}% − ${rf}%) = ${exp.toFixed(1)}%. Alpha = actual − expected = ${actual}% − ${exp.toFixed(1)}% = ${a.toFixed(1)}%. Comparing directly to the market return ignores the portfolio's beta.`,
      ref: 'CAPM / Jensen\'s alpha' };
  } };

  T['capm-expected-return'] = { domain: 'REC', topic: 'Capital Market Theory', difficulty: 2, make(r) {
    const rf = pick(r, [2, 3, 4, 5]);
    const rm = pick(r, [8, 9, 10, 12]);
    const beta = pick(r, [0.5, 0.8, 1.2, 1.5, 2]);
    const e = rf + beta * (rm - rf);
    const ch = choices(r, e / 100, [(beta * rm) / 100, (rf + beta * rm) / 100, (rm - rf) / 100], (v) => pct(v, 1));
    return { stem: `Using the Capital Asset Pricing Model, what is the expected return of a stock with a beta of ${beta} if the risk-free rate is ${rf}% and the expected market return is ${rm}%?`,
      ...ch, explanation: `CAPM: E(R) = Rf + β(Rm − Rf) = ${rf}% + ${beta} × (${rm}% − ${rf}%) = ${e.toFixed(1)}%. The market risk premium (Rm − Rf) is what beta scales — not the full market return.`,
      ref: 'Capital Asset Pricing Model' };
  } };

  T['conversion-parity'] = { domain: 'VEH', topic: 'Convertible Securities', difficulty: 2, make(r) {
    const cp = pick(r, [20, 25, 40, 50]);
    const ratio = 1000 / cp;
    const bond = pick(r, [960, 1000, 1040, 1080, 1100, 1200]);
    const parity = bond / ratio;
    const ch = choices(r, parity, [cp, ratio, bond / cp], (v) => usd(v));
    return { stem: `A $1,000 par convertible bond is convertible into common stock at ${usd(cp, 0)} per share. The bond is trading at ${usd(bond, 0)}. What is the parity price of the common stock?`,
      ...ch, explanation: `Conversion ratio = $1,000 ÷ ${usd(cp, 0)} = ${ratio} shares. Parity stock price = bond market price ÷ conversion ratio = ${usd(bond, 0)} ÷ ${ratio} = ${usd(parity)}. The conversion price (${usd(cp, 0)}) is only parity when the bond trades at par.`,
      ref: 'Convertible bond parity' };
  } };

  T['sales-charge-pct'] = { domain: 'VEH', topic: 'Investment Companies', difficulty: 2, make(r) {
    const nav = pick(r, [9.4, 10, 12, 14.2, 18.8, 23.5]);
    const scp = pick(r, [0.04, 0.045, 0.05, 0.0575]);
    const pop = Math.round((nav / (1 - scp)) * 100) / 100;
    const sc = (pop - nav) / pop;
    const ch = choices(r, sc, [(pop - nav) / nav, (pop - nav) / 10, sc + 0.01], (v) => pct(v));
    return { stem: `A Class A mutual fund share has a net asset value of ${usd(nav)} and a public offering price of ${usd(pop)}. What is the sales charge as a percentage?`,
      ...ch, explanation: `Sales charge % = (POP − NAV) ÷ POP = (${usd(pop)} − ${usd(nav)}) ÷ ${usd(pop)} = ${pct(sc)}. Sales charges are expressed as a percentage of the offering price, not of NAV — dividing by NAV overstates it.`,
      ref: 'Mutual fund sales charges (FINRA Rule 2341)' };
  } };

  T['eps'] = { domain: 'ECON', topic: 'Financial Ratios', difficulty: 2, make(r) {
    const ni = pick(r, [4, 5, 6, 8, 10, 12]) * 1e6;
    const pref = pick(r, [0.5, 1, 1.5, 2]) * 1e6;
    const sh = pick(r, [1, 2, 2.5, 4]) * 1e6;
    const eps = (ni - pref) / sh;
    const ch = choices(r, eps, [ni / sh, (ni + pref) / sh, pref / sh], (v) => usd(v));
    return { stem: `A corporation reports net income of ${usd(ni, 0)}, pays ${usd(pref, 0)} in preferred dividends, and has ${(sh / 1e6).toFixed(1)} million common shares outstanding. What is its earnings per share?`,
      ...ch, explanation: `EPS = (net income − preferred dividends) ÷ common shares outstanding = (${usd(ni, 0)} − ${usd(pref, 0)}) ÷ ${sh.toLocaleString()} = ${usd(eps)}. Preferred dividends are paid before common holders and must be subtracted.`,
      ref: 'Earnings per share' };
  } };

  T['pe-ratio'] = { domain: 'ECON', topic: 'Financial Ratios', difficulty: 1, make(r) {
    const eps = pick(r, [1.5, 2, 2.5, 3, 4, 5]);
    const pe = pick(r, [10, 12, 15, 18, 20, 25]);
    const price = eps * pe;
    const div = Math.round(eps * pick(r, [0.3, 0.4, 0.5]) * 100) / 100;
    const ch = choices(r, pe, [eps / price * 100, price / div, pe * 1.5], (v) => num(v, 1));
    return { stem: `A stock trades at ${usd(price)}. The company earned ${usd(eps)} per share and paid ${usd(div)} per share in dividends. What is the price-to-earnings (P/E) ratio?`,
      ...ch, explanation: `P/E = market price ÷ EPS = ${usd(price)} ÷ ${usd(eps)} = ${pe.toFixed(1)}. Price ÷ dividend is not a standard ratio; dividend ÷ price is the dividend yield.`,
      ref: 'Price-to-earnings ratio' };
  } };

  T['quick-ratio'] = { domain: 'ECON', topic: 'Financial Ratios', difficulty: 2, make(r) {
    const cash = pick(r, [100, 150, 200, 250]) * 1000;
    const ar = pick(r, [150, 200, 300]) * 1000;
    const inv = pick(r, [200, 250, 400, 500]) * 1000;
    const cl = pick(r, [200, 250, 300, 400]) * 1000;
    const ca = cash + ar + inv;
    const q = (ca - inv) / cl;
    const ch = choices(r, q, [ca / cl, cash / cl, (ca - inv) / (cl + inv)], (v) => num(v));
    return { stem: `A company's balance sheet shows cash of ${usd(cash, 0)}, accounts receivable of ${usd(ar, 0)}, inventory of ${usd(inv, 0)}, and current liabilities of ${usd(cl, 0)}. What is its quick (acid-test) ratio?`,
      ...ch, explanation: `Quick ratio = (current assets − inventory) ÷ current liabilities = (${usd(ca, 0)} − ${usd(inv, 0)}) ÷ ${usd(cl, 0)} = ${num(q)}. Including inventory gives the current ratio (${num(ca / cl)}), a less conservative liquidity measure.`,
      ref: 'Liquidity ratios' };
  } };

  T['dividend-payout'] = { domain: 'ECON', topic: 'Financial Ratios', difficulty: 1, make(r) {
    const eps = pick(r, [2, 2.5, 3, 4, 5, 6]);
    const ratio = pick(r, [0.2, 0.25, 0.4, 0.5, 0.6]);
    const dps = eps * ratio;
    const price = eps * pick(r, [12, 15, 20]);
    const ch = choices(r, ratio, [dps / price, eps / dps / 10, 1 - ratio], (v) => pct(v, 1));
    return { stem: `A company with EPS of ${usd(eps)} pays an annual dividend of ${usd(dps)} per share. The stock trades at ${usd(price)}. What is its dividend payout ratio?`,
      ...ch, explanation: `Dividend payout ratio = dividends per share ÷ EPS = ${usd(dps)} ÷ ${usd(eps)} = ${pct(ratio, 1)}. Dividend ÷ price (${pct(dps / price, 1)}) is the dividend yield; 1 − payout is the retention ratio.`,
      ref: 'Dividend payout ratio' };
  } };

  T['future-value'] = { domain: 'ECON', topic: 'Time Value of Money', difficulty: 2, make(r) {
    const pv = pick(r, [5000, 10000, 20000, 25000]);
    const rate = pick(r, [4, 5, 6, 7, 8]);
    const n = pick(r, [3, 5, 8, 10]);
    const fv = pv * Math.pow(1 + rate / 100, n);
    const ch = choices(r, fv, [pv * (1 + (rate / 100) * n), pv / Math.pow(1 + rate / 100, n), pv * (1 + rate / 100) * n / 2], (v) => usd(v, 0));
    return { stem: `A client invests ${usd(pv, 0)} today at ${rate}% compounded annually. Approximately what will it be worth in ${n} years?`,
      ...ch, explanation: `FV = PV × (1 + r)^n = ${usd(pv, 0)} × (1.${String(rate).padStart(2, '0')})^${n} = ${usd(fv, 0)}. Simple interest (${usd(pv * (1 + (rate / 100) * n), 0)}) ignores compounding; dividing by (1 + r)^n would be a present value.`,
      ref: 'Time value of money' };
  } };

  T['present-value'] = { domain: 'ECON', topic: 'Time Value of Money', difficulty: 2, make(r) {
    const fv = pick(r, [50000, 100000, 150000, 200000]);
    const rate = pick(r, [4, 5, 6, 7, 8]);
    const n = pick(r, [5, 8, 10, 15]);
    const pv = fv / Math.pow(1 + rate / 100, n);
    const ch = choices(r, pv, [fv * (1 - (rate / 100) * n), fv * Math.pow(1 + rate / 100, n) / 4, fv / (1 + rate / 100) ], (v) => usd(v, 0));
    return { stem: `A client wants ${usd(fv, 0)} in ${n} years. If she can earn ${rate}% compounded annually, approximately how much must she invest today?`,
      ...ch, explanation: `PV = FV ÷ (1 + r)^n = ${usd(fv, 0)} ÷ (1.${String(rate).padStart(2, '0')})^${n} = ${usd(pv, 0)}. Discounting for only one period, or subtracting simple interest, gives the wrong value.`,
      ref: 'Time value of money' };
  } };

  T['rule-of-72'] = { domain: 'ECON', topic: 'Time Value of Money', difficulty: 1, make(r) {
    const rate = pick(r, [3, 4, 6, 8, 9, 12]);
    const yrs = 72 / rate;
    const ch = choices(r, yrs, [100 / rate, rate * 2, 72 / rate / 2], (v) => `${num(v, 1)} years`);
    return { stem: `Using the Rule of 72, approximately how long will it take an investment earning ${rate}% per year, compounded, to double?`,
      ...ch, explanation: `Rule of 72: years to double ≈ 72 ÷ annual rate = 72 ÷ ${rate} = ${num(yrs, 1)} years. It is an approximation of compound growth.`,
      ref: 'Rule of 72' };
  } };

  T['dividend-yield'] = { domain: 'VEH', topic: 'Equity Securities', difficulty: 1, make(r) {
    const q = pick(r, [0.25, 0.3, 0.4, 0.5, 0.6, 0.75]);
    const price = pick(r, [25, 30, 40, 48, 50, 60, 80]);
    const y = (q * 4) / price;
    const ch = choices(r, y, [q / price, (q * 4) / (price * 4) * 2, (q * 12) / price], (v) => pct(v));
    return { stem: `A common stock pays a quarterly dividend of ${usd(q)} and trades at ${usd(price)}. What is its current dividend yield?`,
      ...ch, explanation: `Dividend yield = annual dividends ÷ market price = (${usd(q)} × 4) ÷ ${usd(price)} = ${pct(y)}. Using only one quarterly payment understates the yield.`,
      ref: 'Current yield on equity' };
  } };

  // ---------------------------------------------------------------------------
  const KEYS = Object.keys(T);

  function generate(key, seed) {
    const t = T[key];
    const r = rng(seed);
    const body = t.make(r);
    return Object.assign({
      id: `GEN-${key}-${seed}`,
      srsKey: `gen:${key}`,
      generated: true,
      template: key,
      domain: t.domain,
      topic: t.topic,
      concept: `calc-${key}`,
      difficulty: t.difficulty,
    }, body);
  }

  S65.Gen = { rng, generate, templates: T, keys: KEYS,
    keysFor: (domain) => KEYS.filter((k) => T[k].domain === domain),
    keyForConcept: (c) => (c && c.startsWith('calc-') && T[c.slice(5)] ? c.slice(5) : null),
  };
})();
