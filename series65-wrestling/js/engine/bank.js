/* Question bank: validates built-in + imported questions and indexes them. */
window.S65 = window.S65 || {};

(function () {
  const Bank = {
    all: [], byId: {}, byConcept: {}, byDomain: {}, topicsByDomain: {}, health: { valid: 0, invalid: [] },

    build(custom = []) {
      const raw = (window.S65_QUESTIONS || []).concat(custom || []);
      const { valid, invalid } = S65.Validate.validateBank(raw);
      // sanity-check generators too
      for (const k of S65.Gen.keys) {
        for (let s = 1; s <= 25; s++) {
          const errs = S65.Validate.validateQuestion(S65.Gen.generate(k, s));
          if (errs.length) { invalid.push({ id: `GEN-${k}`, errors: errs }); break; }
        }
      }
      this.all = valid.map((q) => Object.assign({ srsKey: q.id }, q));
      this.byId = {}; this.byConcept = {}; this.byDomain = {}; this.topicsByDomain = {};
      for (const d of S65.EXAM.domains) { this.byDomain[d.id] = []; this.topicsByDomain[d.id] = new Set(); }
      for (const q of this.all) {
        this.byId[q.id] = q;
        (this.byConcept[q.concept] = this.byConcept[q.concept] || []).push(q);
        this.byDomain[q.domain].push(q);
        this.topicsByDomain[q.domain].add(q.topic);
      }
      for (const k of S65.Gen.keys) {
        const t = S65.Gen.templates[k];
        this.topicsByDomain[t.domain].add(t.topic);
      }
      this.health = { valid: this.all.length, generators: S65.Gen.keys.length, invalid };
      return this;
    },

    /* All concept keys for a domain (static + generated). */
    concepts(domain) {
      const set = new Set(this.byDomain[domain].map((q) => q.concept));
      S65.Gen.keysFor(domain).forEach((k) => set.add(`calc-${k}`));
      return [...set];
    },

    conceptDomain(concept) {
      const g = S65.Gen.keyForConcept(concept);
      if (g) return S65.Gen.templates[g].domain;
      const list = this.byConcept[concept];
      return list && list[0] ? list[0].domain : null;
    },

    conceptTopic(concept) {
      const g = S65.Gen.keyForConcept(concept);
      if (g) return S65.Gen.templates[g].topic;
      const list = this.byConcept[concept];
      return list && list[0] ? list[0].topic : concept;
    },

    /* Present a question: a copy with shuffled choices. `seed` makes it reproducible. */
    present(q, seed) {
      const r = S65.Gen.rng(seed || (Math.random() * 2 ** 31) | 0);
      if (q.generated) return q; // generator already shuffled
      const order = [0, 1, 2, 3];
      for (let i = 3; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      // Don't shuffle Roman-numeral combination answers; their order is meaningful to readers.
      const roman = q.choices.every((c) => /^(I|II|III|IV)((\s*,\s*and\s+|\s*,\s*|\s+and\s+)(I|II|III|IV))*(\s+only)?$/.test(c.trim()));
      const ord = roman ? [0, 1, 2, 3] : order;
      return Object.assign({}, q, { choices: ord.map((i) => q.choices[i]), answer: ord.indexOf(q.answer) });
    },
  };

  S65.Bank = Bank;
})();
