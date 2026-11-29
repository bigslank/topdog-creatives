/* Series 65 exam blueprint.
 * Keep every exam fact in this one file so it can be updated when NASAA revises the outline.
 * Sources: NASAA Series 65 exam page and study guide (2023): 140 items = 130 scored + 10 unscored
 * pretest, 180 minutes, passing score 92 of 130 scored items (NASAA lowered it from 94 in 2023).
 * Domain weights follow NASAA's published test specifications (15 / 25 / 30 / 30).
 * Check these against the current NASAA content outline before your test date.
 */
window.S65 = window.S65 || {};

S65.EXAM = {
  name: 'Series 65 (Uniform Investment Adviser Law Examination)',
  scoredItems: 130,
  pretestItems: 10,
  minutes: 180,
  passCorrect: 92, // out of the 130 scored items
  get passPct() { return this.passCorrect / this.scoredItems; },
  domains: [
    { id: 'ECON', name: 'Economic Factors & Business Information', short: 'Economics', weight: 0.15, items: 20 },
    { id: 'VEH',  name: 'Investment Vehicle Characteristics',      short: 'Vehicles',  weight: 0.25, items: 32 },
    { id: 'REC',  name: 'Client Investment Recommendations & Strategies', short: 'Strategies', weight: 0.30, items: 39 },
    { id: 'LAW',  name: 'Laws, Regulations & Guidelines (incl. Unethical Practices)', short: 'Law & Ethics', weight: 0.30, items: 39 },
  ],
  // Final title rule from the brief: three consecutive fresh simulations at 85%+ with every domain adequate.
  championship: { examsInARow: 3, minPct: 0.85, minDomainPct: 0.75 },
};

S65.domain = (id) => S65.EXAM.domains.find((d) => d.id === id);
