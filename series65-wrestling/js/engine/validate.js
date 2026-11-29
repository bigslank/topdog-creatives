/* Question validation. Every question (built-in, imported or generated) passes through here;
 * invalid items are excluded from play and listed in Settings → Question Bank Health. */
window.S65 = window.S65 || {};

(function () {
  const DOMAINS = () => S65.EXAM.domains.map((d) => d.id);
  const BANNED = [/\ball of the above\b/i, /\bnone of the above\b/i];

  function validateQuestion(q) {
    const errors = [];
    if (!q || typeof q !== 'object') return ['not an object'];
    if (!q.id || typeof q.id !== 'string') errors.push('missing id');
    if (!DOMAINS().includes(q.domain)) errors.push(`unknown domain "${q.domain}"`);
    if (!q.concept || typeof q.concept !== 'string') errors.push('missing concept key');
    if (!q.topic || typeof q.topic !== 'string') errors.push('missing topic');
    if (![1, 2, 3].includes(q.difficulty)) errors.push('difficulty must be 1, 2 or 3');
    if (!q.stem || typeof q.stem !== 'string' || q.stem.trim().length < 10) errors.push('stem too short');
    if (!Array.isArray(q.choices) || q.choices.length !== 4) errors.push('needs exactly 4 choices');
    else {
      if (q.choices.some((c) => typeof c !== 'string' || !c.trim())) errors.push('empty choice');
      const norm = q.choices.map((c) => String(c).trim().toLowerCase());
      if (new Set(norm).size !== 4) errors.push('duplicate choices');
      if (q.choices.some((c) => BANNED.some((re) => re.test(c)))) errors.push('"all/none of the above" not allowed (choices are shuffled)');
      if (q.choices.some((c) => /^(both )?[a-d] and [a-d]$/i.test(String(c).trim()))) errors.push('choice refers to other choices by letter (choices are shuffled)');
    }
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) errors.push('answer must be an index 0-3');
    if (!q.explanation || typeof q.explanation !== 'string' || q.explanation.trim().length < 20) errors.push('explanation missing or too short');
    return errors;
  }

  function validateBank(list) {
    const valid = [];
    const invalid = [];
    const seen = new Set();
    for (const q of list) {
      const errs = validateQuestion(q);
      if (q && q.id && seen.has(q.id)) errs.push('duplicate id');
      if (errs.length) invalid.push({ id: (q && q.id) || '(no id)', errors: errs });
      else { valid.push(q); seen.add(q.id); }
    }
    return { valid, invalid };
  }

  S65.Validate = { validateQuestion, validateBank };
})();
