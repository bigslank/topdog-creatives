/* Study modules: the course is organized into chapter-style modules per exam domain.
 * Every question, flashcard and matching set belongs to exactly one module. Questions and cards
 * carry free-text `topic` labels; TOPICS maps each label (case-insensitive) to its module. */
window.S65 = window.S65 || {};

S65.MODULES = [
  // Economic Factors & Business Information
  { id: 'econ-policy', domain: 'ECON', title: 'Monetary & Fiscal Policy', topics: ['monetary policy', 'fiscal policy'] },
  { id: 'econ-cycle', domain: 'ECON', title: 'Business Cycle, Indicators & Inflation', topics: ['business cycle', 'economic indicators', 'indicators', 'gdp', 'inflation'] },
  { id: 'econ-rates', domain: 'ECON', title: 'Interest Rates & International Economics', topics: ['interest rates', 'yield curve', 'international economics', 'currency'] },
  { id: 'econ-statements', domain: 'ECON', title: 'Financial Statements & Ratios', topics: ['financial ratios', 'ratios', 'financial reporting', 'financial statements'] },
  { id: 'econ-quant', domain: 'ECON', title: 'Quantitative Methods', topics: ['quantitative methods', 'statistics', 'time value of money', 'portfolio theory'] },
  { id: 'econ-risk', domain: 'ECON', title: 'Investment Risk & Business Entities', topics: ['investment risk', 'risk', 'business entities'] },
  // Investment Vehicle Characteristics
  { id: 'veh-cash', domain: 'VEH', title: 'Cash Equivalents & Money Market', topics: ['cash equivalents', 'money market'] },
  { id: 'veh-bonds', domain: 'VEH', title: 'Bonds, Yields & Fixed-Income Risk', topics: ['fixed income', 'bond yields', 'bonds', 'corporate bonds', 'credit quality', 'duration', 'zero-coupon bonds', 'treasuries', 'convertibles', 'convertible securities'] },
  { id: 'veh-munis', domain: 'VEH', title: 'Municipals, Agencies & Mortgage-Backed', topics: ['municipal bonds', 'municipals', 'agency & mortgage-backed', 'mortgage-backed'] },
  { id: 'veh-equity', domain: 'VEH', title: 'Stocks & Equity Securities', topics: ['equities', 'equity', 'common stock', 'preferred stock', 'equity securities', 'reits'] },
  { id: 'veh-funds', domain: 'VEH', title: 'Investment Companies & Pooled Investments', topics: ['pooled investments', 'investment companies', 'mutual funds', 'mutual fund fees', 'sales charges', 'share classes', 'education savings'] },
  { id: 'veh-derivatives', domain: 'VEH', title: 'Options & Derivatives', topics: ['derivatives', 'options', 'structured products'] },
  { id: 'veh-insurance', domain: 'VEH', title: 'Annuities & Insurance Products', topics: ['insurance products', 'annuities', 'life insurance'] },
  { id: 'veh-alts', domain: 'VEH', title: 'Alternative Investments', topics: ['alternative investments', 'alternatives', 'limited partnerships'] },
  // Client Investment Recommendations & Strategies
  { id: 'rec-client', domain: 'REC', title: 'Client Profiles & Behavioral Finance', topics: ['client profile & suitability', 'client profile & behavioral finance', 'know your client', 'behavioral finance'] },
  { id: 'rec-theory', domain: 'REC', title: 'Capital Market Theory', topics: ['capital market theory', 'efficient market hypothesis'] },
  { id: 'rec-portfolio', domain: 'REC', title: 'Portfolio Management & Analysis', topics: ['portfolio management', 'asset allocation', 'investment style', 'securities analysis', 'analysis'] },
  { id: 'rec-strategies', domain: 'REC', title: 'Fixed-Income, Equity & Options Strategies', topics: ['fixed income strategies', 'bond strategies', 'equity strategies', 'options strategies', 'margin'] },
  { id: 'rec-performance', domain: 'REC', title: 'Performance & Risk Measurement', topics: ['performance measurement', 'return measures', 'risk-adjusted returns', 'risk measurement'] },
  { id: 'rec-trading', domain: 'REC', title: 'Trading & Orders', topics: ['trading & orders', 'trading', 'orders'] },
  { id: 'rec-tax', domain: 'REC', title: 'Taxation', topics: ['taxation', 'taxes'] },
  { id: 'rec-retire', domain: 'REC', title: 'Retirement Plans', topics: ['retirement plans', 'retirement - iras', 'retirement - distributions', 'retirement - rollovers', 'employer plans', 'erisa'] },
  { id: 'rec-estate', domain: 'REC', title: 'Ownership, Estates & Education Funding', topics: ['ownership & estate', 'accounts', 'estate planning', 'education planning', 'education savings'] },
  // Laws, Regulations & Guidelines
  { id: 'law-defs', domain: 'LAW', title: 'Definitions: Persons & Securities', topics: ['definitions', 'offer and sale'] },
  { id: 'law-reg', domain: 'LAW', title: 'Registration of Advisers, IARs, BDs & Agents', topics: ['registration process', 'state registration', 'federal vs. state registration', 'ia registration', 'registration', 'form adv', 'financial requirements', 'books and records', 'books & records', 'administrator jurisdiction', 'jurisdiction'] },
  { id: 'law-secreg', domain: 'LAW', title: 'Securities Registration & Exemptions', topics: ['securities registration', 'exempt securities', 'exempt transactions'] },
  { id: 'law-admin', domain: 'LAW', title: 'Administrator Powers & Penalties', topics: ['administrator powers', 'civil and criminal liability', 'penalties'] },
  { id: 'law-ethics', domain: 'LAW', title: 'Unethical Business Practices', topics: ['unethical practices — advisers', 'unethical practices — agents', 'unethical practices — general', 'unethical practices', 'fees & conflicts', 'advisory fees'] },
  { id: 'law-fiduciary', domain: 'LAW', title: 'Fiduciary Duty, Contracts, Custody & Marketing', topics: ['fiduciary standards', 'fiduciary duty', 'advisory contracts', 'custody', 'discretion', 'solicitors', 'advertising'] },
  { id: 'law-federal', domain: 'LAW', title: 'Federal Law, Insider Trading, AML & Privacy', topics: ['federal securities laws', 'federal law', 'insider trading', 'anti-money laundering', 'privacy and cybersecurity', 'business continuity', 'senior investors'] },
];

(function () {
  const map = {};
  for (const m of S65.MODULES) for (const t of m.topics) map[`${m.domain}|${t}`] = m.id;
  S65.MODULE_BY_ID = Object.fromEntries(S65.MODULES.map((m) => [m.id, m]));
  /* Module id for an item with {domain, topic}; null if the topic isn't mapped. */
  S65.moduleOf = (domain, topic) => map[`${domain}|${String(topic || '').trim().toLowerCase()}`] || null;
})();
