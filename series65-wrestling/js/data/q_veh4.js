/* Series 65 question bank — Domain VEH (part 4): equities, pooled vehicles, derivatives, insurance & alternatives */
window.S65_QUESTIONS = (window.S65_QUESTIONS || []).concat([
  {
    id: "VEH-166",
    domain: "VEH",
    topic: "Equities",
    concept: "common-stock-voting",
    difficulty: 3,
    stem: "A shareholder owns 200 shares of a corporation that uses cumulative voting. Three director seats are up for election. How may she cast her votes?",
    choices: [
      "Up to 600 votes in any combination, including all 600 for a single candidate",
      "200 votes for each of the three seats, and no more than 200 for any one candidate",
      "200 votes in total, which must all go to one candidate",
      "600 votes, but they must be split evenly among the three seats"
    ],
    answer: 0,
    explanation: "Under cumulative voting, total votes equal shares owned times seats up for election (200 x 3 = 600), and the shareholder may concentrate them however she wants, even all on one candidate. Limiting her to 200 per seat describes statutory voting. Concentration is the whole point of cumulative voting, so an even split is not required.",
    ref: "Common stock voting rights — cumulative voting"
  },
  {
    id: "VEH-167",
    domain: "VEH",
    topic: "Equities",
    concept: "common-stock-voting",
    difficulty: 1,
    stem: "The main benefit of cumulative voting compared with statutory voting is that it:",
    choices: [
      "Gives every shareholder one vote regardless of how many shares he or she owns",
      "Allows preferred shareholders to vote on dividend declarations",
      "Guarantees every shareholder the right to elect at least one director",
      "Gives minority shareholders a better chance of electing at least one director"
    ],
    answer: 3,
    explanation: "Cumulative voting lets a shareholder pile all of his or her votes onto one candidate, which helps smaller (minority) shareholders win board representation. Votes are still based on shares owned, not one per person. It improves the odds of electing a director but guarantees nothing.",
    ref: "Common stock voting rights — cumulative vs statutory"
  },
  {
    id: "VEH-168",
    domain: "VEH",
    topic: "Equities",
    concept: "common-stock-voting",
    difficulty: 1,
    stem: "An investor owns 500 shares of a company that uses statutory voting. Four directors are being elected. The investor may cast:",
    choices: [
      "2,000 votes for a single candidate",
      "125 votes for each of the four seats",
      "500 votes in total, divided among the candidates as desired",
      "Up to 500 votes for each of the four seats"
    ],
    answer: 3,
    explanation: "Statutory (straight) voting gives one vote per share for each seat, so this investor may cast up to 500 votes per director but cannot move votes from one seat to another. Putting all 2,000 votes on one candidate is only possible under cumulative voting.",
    ref: "Common stock voting rights — statutory voting"
  },
  {
    id: "VEH-169",
    domain: "VEH",
    topic: "Equities",
    concept: "common-stock-voting",
    difficulty: 2,
    stem: "Holders of common stock typically have the right to vote on all of the following EXCEPT:",
    choices: [
      "Election of the board of directors",
      "A proposed merger of the company",
      "The amount and timing of cash dividends",
      "Amendments to the corporate charter, such as authorizing additional shares"
    ],
    answer: 2,
    explanation: "Dividends are declared by the board of directors, not voted on by shareholders. Common stockholders do vote on electing directors and on major corporate changes such as mergers and charter amendments (for example, authorizing more shares).",
    ref: "Common stock voting rights"
  },
  {
    id: "VEH-170",
    domain: "VEH",
    topic: "Equities",
    concept: "common-stock-rights",
    difficulty: 1,
    stem: "An investor buys $5,000 of a corporation's common stock. The corporation later goes bankrupt with debts far greater than its assets. The investor's maximum loss is:",
    choices: [
      "$5,000, the amount invested, because shareholders have limited liability",
      "Her pro rata share of the corporation's unpaid debts",
      "$5,000 plus any dividends she received from the corporation in prior years",
      "Unlimited, because common stockholders are the residual owners"
    ],
    answer: 0,
    explanation: "Common stockholders have limited liability: they can lose what they invested but are not personally responsible for the corporation's debts. Being the residual owner means being paid last in liquidation, not owing the creditors.",
    ref: "Common stock — limited liability"
  },
  {
    id: "VEH-171",
    domain: "VEH",
    topic: "Equities",
    concept: "common-stock-rights",
    difficulty: 1,
    stem: "If a corporation is liquidated, its common stockholders are paid:",
    choices: [
      "Before preferred stockholders but after secured and unsecured bondholders",
      "Last, after creditors, bondholders, and preferred stockholders",
      "Equally with the corporation's general creditors",
      "First, because they are the owners of the company"
    ],
    answer: 1,
    explanation: "Common stock is the most junior claim on a company's assets. In liquidation, creditors (including bondholders) are paid first, then preferred stockholders, and common stockholders receive whatever is left, if anything.",
    ref: "Common stock — residual claim / liquidation priority"
  },
  {
    id: "VEH-172",
    domain: "VEH",
    topic: "Equities",
    concept: "common-stock-rights",
    difficulty: 2,
    stem: "A shareholder owns 2% of a company's outstanding common stock. The company plans to sell additional common shares. Her preemptive right entitles her to:",
    choices: [
      "Buy enough new shares to keep her 2% ownership before they are offered publicly",
      "Receive 2% of the new shares free of charge",
      "Veto the offering if it would dilute her ownership",
      "Receive a cash payment from the company equal to the value of the dilution of her stake"
    ],
    answer: 0,
    explanation: "A preemptive right lets existing shareholders buy new shares in proportion to their current holdings, usually through subscription rights priced below market, so they can avoid dilution. The shares are not free, and the right does not let a shareholder block the offering or demand compensation.",
    ref: "Common stock — preemptive rights"
  },
  {
    id: "VEH-173",
    domain: "VEH",
    topic: "Equities",
    concept: "common-stock-rights",
    difficulty: 2,
    stem: "Which of the following are rights of common stockholders?\nI. To receive dividends when the board declares them\nII. To transfer (sell or give) their shares\nIII. To receive a fixed dividend each year\nIV. To inspect certain corporate books and records",
    choices: [
      "I and III only",
      "I, II, and IV",
      "II and III only",
      "I, II, III, and IV"
    ],
    answer: 1,
    explanation: "Common stockholders may receive dividends if and when declared, may transfer their shares, and may inspect certain corporate records such as the shareholder list and meeting minutes. There is no right to a fixed dividend; a stated dividend rate is a feature of preferred stock, and even that is not a legal obligation.",
    ref: "Common stock — shareholder rights"
  },
  {
    id: "VEH-174",
    domain: "VEH",
    topic: "Equities",
    concept: "dividend-dates",
    difficulty: 1,
    stem: "To receive a cash dividend that has already been declared, an investor buying the stock in a regular-way trade must buy it:",
    choices: [
      "On the ex-dividend date",
      "On or before the payable date",
      "Within 30 days after the declaration date",
      "Before the ex-dividend date"
    ],
    answer: 3,
    explanation: "The ex-dividend date is the first day the stock trades without the right to the upcoming dividend. A buyer must purchase before the ex-date to be the owner of record in time. Buying on the ex-date, or later up to the payable date, is too late.",
    ref: "Dividend dates — ex-dividend date"
  },
  {
    id: "VEH-175",
    domain: "VEH",
    topic: "Equities",
    concept: "dividend-dates",
    difficulty: 2,
    stem: "A stock closes at $50.00 on the day before its ex-dividend date. The company has declared a $0.80 per share cash dividend. All else equal, the stock would be expected to open on the ex-dividend date at about:",
    choices: [
      "$49.20",
      "$50.80",
      "$50.00",
      "$40.00"
    ],
    answer: 0,
    explanation: "On the ex-dividend date, new buyers no longer get the dividend, so the share price typically drops by about the dividend amount: $50.00 - $0.80 = $49.20. The value of the dividend has moved from the share price to the shareholders entitled to it.",
    ref: "Dividend dates — price adjustment on ex-date"
  },
  {
    id: "VEH-176",
    domain: "VEH",
    topic: "Equities",
    concept: "dividend-dates",
    difficulty: 3,
    stem: "An investor buys shares on the ex-dividend date in a regular-way trade. Who is entitled to the upcoming dividend?",
    choices: [
      "The buyer, because she will own the shares on the payable date",
      "The buyer and seller, who split it in proportion to days held",
      "The buyer, as long as the regular-way trade settles before the payable date",
      "The seller, because the buyer purchased on or after the ex-dividend date"
    ],
    answer: 3,
    explanation: "A purchase on or after the ex-dividend date does not carry the right to the declared dividend, so the seller receives it. What matters is whether the trade occurred before the ex-date, not who owns the shares when the dividend is paid. This is also why the price normally drops by about the dividend amount on the ex-date.",
    ref: "Dividend dates — ex-dividend date"
  },
  {
    id: "VEH-177",
    domain: "VEH",
    topic: "Equities",
    concept: "preferred-stock-features",
    difficulty: 2,
    stem: "Compared with an otherwise identical noncallable preferred stock, a callable preferred stock typically:",
    choices: [
      "Pays a lower dividend rate because the investor may get par back early if called",
      "Pays a higher dividend rate to compensate investors for the risk of being called",
      "Has more price appreciation potential when interest rates fall",
      "Gives the holder the right to force the issuer to repurchase the shares"
    ],
    answer: 1,
    explanation: "Issuers tend to call preferred when rates fall, replacing it with cheaper financing, which takes away the investor's high-yielding security. Investors demand a higher dividend for accepting this call risk. The call feature also caps price gains when rates fall, and the call right belongs to the issuer; it gives the holder no right to force a repurchase.",
    ref: "Preferred stock — callable preferred"
  },
  {
    id: "VEH-178",
    domain: "VEH",
    topic: "Equities",
    concept: "preferred-stock-features",
    difficulty: 2,
    stem: "Why does convertible preferred stock typically pay a lower dividend rate than straight (nonconvertible) preferred of the same issuer?",
    choices: [
      "Convertible preferred has priority over bonds in liquidation",
      "Convertible preferred dividends are tax-free to the holder",
      "Investors accept less income in exchange for the ability to convert into common stock and share in its price gains",
      "Convertible preferred cannot be called by the issuer"
    ],
    answer: 2,
    explanation: "The conversion feature has value: if the common stock rises, the convertible preferred rises with it. Investors pay for that upside by accepting a lower dividend. Convertible preferred still ranks below bonds, its dividends are generally taxable, and it may be callable.",
    ref: "Preferred stock — convertible preferred"
  },
  {
    id: "VEH-179",
    domain: "VEH",
    topic: "Equities",
    concept: "preferred-stock-features",
    difficulty: 3,
    stem: "A company has $100 par, 5% cumulative preferred stock outstanding. It skipped the full preferred dividend in each of the past two years and now wants to pay a common stock dividend this year. How much per preferred share must it pay first?",
    choices: [
      "$15",
      "$5",
      "$10",
      "$20"
    ],
    answer: 0,
    explanation: "Annual dividend = 5% x $100 = $5. Cumulative preferred must receive all dividends in arrears plus the current year's before common gets anything: 2 missed years ($10) + this year ($5) = $15. Paying only $5 or $10 ignores either the arrears or the current dividend.",
    ref: "Preferred stock — cumulative preferred"
  },
  {
    id: "VEH-180",
    domain: "VEH",
    topic: "Equities",
    concept: "rights-warrants",
    difficulty: 2,
    stem: "Which statement about warrants is TRUE?",
    choices: [
      "Warrants are usually issued with an exercise price below the stock's market price",
      "Warrants typically expire within a few weeks of issuance",
      "Warrants are created by an options exchange rather than by the issuing corporation itself",
      "Warrant holders get no dividends or votes unless they exercise and become shareholders"
    ],
    answer: 3,
    explanation: "A warrant is only a right to buy stock, so its holder gets no dividends or votes until exercising it. Warrants are issued by the corporation, usually with an exercise price above market, and are long-term, often lasting years. A short life and a below-market price describe preemptive rights.",
    ref: "Warrants"
  },
  {
    id: "VEH-181",
    domain: "VEH",
    topic: "Equities",
    concept: "adr-basics",
    difficulty: 1,
    stem: "American Depositary Receipts (ADRs) are created and issued by:",
    choices: [
      "The foreign company's home-country government",
      "The Securities and Exchange Commission",
      "An options clearing organization",
      "A U.S. depositary bank that holds the underlying foreign shares"
    ],
    answer: 3,
    explanation: "A U.S. bank buys and holds shares of a foreign company, usually through a custodian abroad, and issues receipts representing them that trade in U.S. dollars in the U.S. market. Governments, the SEC, and options clearing organizations do not issue ADRs.",
    ref: "ADRs — depositary bank"
  },
  {
    id: "VEH-182",
    domain: "VEH",
    topic: "Equities",
    concept: "adr-basics",
    difficulty: 2,
    stem: "A U.S. investor holds ADRs of a foreign company, which pays a dividend in its home currency. Which statement is TRUE?",
    choices: [
      "The depositary bank converts the dividend into U.S. dollars, and foreign taxes may be withheld",
      "The investor receives the dividend in the foreign currency and must convert it into dollars herself",
      "ADR holders are not entitled to the dividends paid on the underlying shares",
      "The depositary bank guarantees the dividend against losses from currency changes"
    ],
    answer: 0,
    explanation: "ADR holders receive dividends in U.S. dollars after the depositary bank converts them, and the foreign country may withhold tax first (a U.S. investor may be able to claim a foreign tax credit). Because the dollar amount depends on the exchange rate, the investor bears currency risk; the bank does not guarantee against it.",
    ref: "ADRs — dividends and currency risk"
  },
  {
    id: "VEH-183",
    domain: "VEH",
    topic: "Equities",
    concept: "reit-types",
    difficulty: 1,
    stem: "A REIT that mainly owns and operates income-producing properties such as apartment complexes and office buildings, earning most of its income from rents, is a(n):",
    choices: [
      "Mortgage REIT",
      "Hybrid REIT",
      "Equity REIT",
      "Real estate limited partnership"
    ],
    answer: 2,
    explanation: "Equity REITs own properties and earn mainly rental income, plus potential gains from property appreciation. Mortgage REITs hold real estate loans and earn interest, and hybrid REITs do both. A limited partnership is a different structure, not a REIT.",
    ref: "REITs — equity, mortgage, hybrid"
  },
  {
    id: "VEH-184",
    domain: "VEH",
    topic: "Equities",
    concept: "reit-types",
    difficulty: 2,
    stem: "Which type of REIT would generally be MOST directly affected by changes in interest rates because its income comes mainly from interest on real estate loans?",
    choices: [
      "Equity REIT",
      "Mortgage REIT",
      "Hybrid REIT",
      "Non-traded equity REIT"
    ],
    answer: 1,
    explanation: "Mortgage REITs lend money or buy mortgages and mortgage-backed securities, so their income and values behave much like fixed-income investments and are highly sensitive to interest rates. Equity REITs earn rents from properties; they are affected by rates too, but less directly. A hybrid REIT holds both properties and mortgages.",
    ref: "REITs — mortgage REITs"
  },
  {
    id: "VEH-185",
    domain: "VEH",
    topic: "Equities",
    concept: "reit-types",
    difficulty: 2,
    stem: "Compared with exchange-listed REITs, non-traded REITs typically:",
    choices: [
      "Are exempt from the requirement to distribute most of their taxable income to shareholders",
      "Can pass operating losses through to their investors",
      "Trade throughout the day at prices close to their net asset value",
      "Have limited liquidity, often high up-front fees, and values not set by daily trading"
    ],
    answer: 3,
    explanation: "Non-traded REITs are registered but not listed on an exchange, so investors may have difficulty selling, may face high sales loads and fees, and see share values that are only estimated periodically. They must meet the same income distribution requirement as listed REITs to keep their tax status, and no REIT passes losses through to investors.",
    ref: "REITs — traded vs non-traded"
  },
  {
    id: "VEH-186",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "investment-company-types",
    difficulty: 2,
    stem: "Under the Investment Company Act of 1940, an investment company that issues certificates promising to pay a stated amount at maturity, in exchange for a lump sum or periodic installment payments, is a:",
    choices: [
      "Face-amount certificate company",
      "Unit investment trust",
      "Closed-end management company",
      "Open-end management company"
    ],
    answer: 0,
    explanation: "The 1940 Act classifies investment companies as face-amount certificate companies, unit investment trusts, and management companies (open-end or closed-end). A face-amount certificate company promises the holder a fixed face amount at maturity in return for payments made over time or up front. This type is now rare but still a tested category.",
    ref: "Investment Company Act of 1940 — classification of investment companies"
  },
  {
    id: "VEH-187",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "investment-company-types",
    difficulty: 2,
    stem: "Which statement about a unit investment trust (UIT) is TRUE?",
    choices: [
      "It has no board of directors and does not actively manage its portfolio",
      "Its units cannot be redeemed and trade only on exchanges",
      "It charges an ongoing advisory fee for active security selection by a portfolio manager",
      "It may issue bonds to add leverage to its portfolio"
    ],
    answer: 0,
    explanation: "A UIT is organized under a trust indenture, buys a fixed (supervised, not managed) portfolio, and has no board of directors or investment adviser making ongoing selections. Its units are redeemable with the trust. Active management and leverage through debt are features of management companies, particularly closed-end funds.",
    ref: "Investment Company Act of 1940 — unit investment trusts"
  },
  {
    id: "VEH-188",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "investment-company-types",
    difficulty: 1,
    stem: "After receiving a proper redemption request, an open-end mutual fund generally must pay the redemption proceeds within:",
    choices: [
      "7 days",
      "1 business day",
      "3 business days",
      "30 days"
    ],
    answer: 0,
    explanation: "The Investment Company Act generally requires open-end funds to pay redemption proceeds within seven days of receiving a proper request, except in limited emergency situations. Redeemability at the next computed NAV is a defining feature of open-end funds.",
    ref: "Investment Company Act of 1940 — redemption of open-end fund shares"
  },
  {
    id: "VEH-189",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "investment-company-types",
    difficulty: 3,
    stem: "Which of the following statements about closed-end funds are TRUE?\nI. They may issue preferred stock or debt to add leverage.\nII. The fund continuously offers new shares and redeems shares on request.\nIII. The market price of their shares is set by supply and demand.\nIV. Their shares can be purchased on margin.",
    choices: [
      "I and II only",
      "II and IV only",
      "I, III, and IV",
      "I, II, III, and IV"
    ],
    answer: 2,
    explanation: "Closed-end funds issue a fixed number of shares that then trade on an exchange like stock, so prices are set by supply and demand (often at a premium or discount to NAV) and shares can be bought on margin. Unlike open-end funds, they may issue senior securities such as preferred stock or debt. Continuous offering and redemption describe open-end funds.",
    ref: "Closed-end funds"
  },
  {
    id: "VEH-190",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "nav-pop-sales-charge",
    difficulty: 2,
    stem: "A mutual fund has a public offering price of $10.50 and a net asset value of $10.00. What is its sales charge as a percentage of the offering price?",
    choices: [
      "5.00%",
      "4.76%",
      "5.25%",
      "0.50%"
    ],
    answer: 1,
    explanation: "Sales charge % = (POP - NAV) / POP = $0.50 / $10.50 = 4.76%. Sales charges are expressed as a percentage of the offering price, not NAV; dividing by NAV would give 5.00%, a common mistake.",
    ref: "Mutual fund sales charge calculation"
  },
  {
    id: "VEH-191",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "nav-pop-sales-charge",
    difficulty: 3,
    stem: "A client invests $12,000 in a fund's Class A shares. The NAV is $14.10 and the sales charge at this purchase size is 6%. Assuming fractional shares, how many shares does the client buy?",
    choices: [
      "851.06",
      "752.00",
      "800.00",
      "900.00"
    ],
    answer: 2,
    explanation: "POP = NAV / (1 - sales charge) = $14.10 / 0.94 = $15.00. Shares = $12,000 / $15.00 = 800. Dividing by NAV ($14.10) gives 851.06 shares, which ignores the sales charge that Class A buyers pay on purchase.",
    ref: "Mutual fund sales charge calculation — POP"
  },
  {
    id: "VEH-192",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "breakpoints-loi-roa",
    difficulty: 2,
    stem: "A client signs a letter of intent (LOI) to invest $50,000 in a fund family's Class A shares. Which statement is TRUE?",
    choices: [
      "The letter legally obligates her to invest the full $50,000",
      "She has 13 months; if she falls short, the sales charge is reset to the rate for the amount invested",
      "She has up to 24 months to complete the purchases",
      "Once she signs the letter, rights of accumulation are no longer available to her for this fund family"
    ],
    answer: 1,
    explanation: "An LOI lets an investor get a breakpoint's reduced sales charge immediately if she completes the stated amount within 13 months. It is not binding: if she invests less, the fund collects the higher sales charge that applies to the actual amount, usually from shares held in escrow. Signing an LOI does not take away rights of accumulation.",
    ref: "Mutual funds — letter of intent"
  },
  {
    id: "VEH-193",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "breakpoints-loi-roa",
    difficulty: 2,
    stem: "A client already owns Class A shares in a fund family that are currently worth $80,000. She now invests another $30,000 in the same family. The family offers a breakpoint at $100,000. Which feature lets her new purchase qualify for the reduced sales charge?",
    choices: [
      "Letter of intent",
      "Rights of accumulation",
      "Exchange privilege",
      "Breakpoint selling"
    ],
    answer: 1,
    explanation: "Rights of accumulation let an investor combine the value of shares she already holds in the fund family with a new purchase to reach a breakpoint: $80,000 + $30,000 = $110,000. A letter of intent covers future purchases, not existing holdings. Breakpoint selling is a prohibited practice, not a benefit.",
    ref: "Mutual funds — rights of accumulation"
  },
  {
    id: "VEH-194",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "breakpoints-loi-roa",
    difficulty: 3,
    stem: "Which purchases would generally be eligible to be combined to qualify for a mutual fund breakpoint?",
    choices: [
      "A husband and wife each buying shares of funds in the same fund family",
      "Members of an investment club formed to pool money for buying fund shares",
      "Two unrelated friends buying the same fund on the same day",
      "A client's purchases in two different, unaffiliated fund families"
    ],
    answer: 0,
    explanation: "Funds generally allow purchases by an investor and immediate family members (such as a spouse and minor children) in the same fund family to be aggregated for breakpoints. Groups formed just to buy shares at a discount, such as investment clubs, and unrelated individuals generally do not qualify. Breakpoints apply within one fund family, not across unaffiliated families.",
    ref: "Mutual funds — breakpoint eligibility"
  },
  {
    id: "VEH-195",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "breakpoints-loi-roa",
    difficulty: 3,
    stem: "A fund family's Class A sales charges are: under $25,000, 5.5%; $25,000 to $49,999, 4.5%; $50,000 and up, 3.5%. A client signs a $50,000 letter of intent but invests only $40,000 in total during the 13-month period. What sales charge ultimately applies to her purchases?",
    choices: [
      "3.5%",
      "5.5%",
      "4.5%",
      "Each purchase is charged the rate for its own size"
    ],
    answer: 2,
    explanation: "Because she did not complete the $50,000 letter, she loses the 3.5% rate and is charged the rate for the amount she actually invested. Her total of $40,000 falls in the $25,000 to $49,999 tier, so 4.5% applies, with the difference typically collected from escrowed shares. She does not lose all breakpoint benefit and revert to 5.5%.",
    ref: "Mutual funds — letter of intent"
  },
  {
    id: "VEH-196",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "share-classes-breakpoints",
    difficulty: 2,
    stem: "A client is investing $20,000 in a mutual fund and expects to need the money in about three years. Which share class is generally the most cost-effective?",
    choices: [
      "Class A",
      "Class B",
      "Class C",
      "Any class, since all share classes have the same total cost over three years"
    ],
    answer: 2,
    explanation: "Class C shares usually have no front-end load and only a small CDSC that ends after about a year, though they carry a higher ongoing 12b-1 fee, so they tend to suit shorter holding periods. A Class A front-end load on a small purchase is costly over just three years, and Class B shares' CDSC would still be high after three years. Share classes are designed with different cost patterns, so total costs differ by holding period.",
    ref: "Mutual fund share classes"
  },
  {
    id: "VEH-197",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "share-classes-breakpoints",
    difficulty: 2,
    stem: "Which statement about Class B mutual fund shares is TRUE?",
    choices: [
      "They offer breakpoints on large purchases",
      "They charge a contingent deferred sales charge that declines over time and typically convert to Class A shares after several years",
      "They charge a front-end sales charge but no 12b-1 fee",
      "They have the lowest ongoing expenses of the share classes"
    ],
    answer: 1,
    explanation: "Class B shares have no front-end load but charge a CDSC on redemption that declines each year, and they carry higher 12b-1 fees until they convert to Class A. Breakpoints and front-end loads are features of Class A shares. Because of their higher 12b-1 fees, B shares cost more each year than A shares before conversion.",
    ref: "Mutual fund share classes — Class B"
  },
  {
    id: "VEH-198",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "fund-expenses-12b1",
    difficulty: 2,
    stem: "A mutual fund may describe itself as 'no-load' only if it has no front-end or deferred sales charge and its 12b-1 and service fees do not exceed what annual percentage of average net assets?",
    choices: [
      "0.75%",
      "1.00%",
      "0.10%",
      "0.25%"
    ],
    answer: 3,
    explanation: "Under FINRA's investment company rules, a fund with no front-end or deferred sales charge may call itself no-load only if its combined 12b-1 (asset-based sales charge) and service fees do not exceed 0.25% per year. A fund charging a larger 12b-1 fee may not be marketed as no-load even with no sales charge at purchase or redemption.",
    ref: "FINRA investment company rules — no-load definition"
  },
  {
    id: "VEH-199",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "fund-expenses-12b1",
    difficulty: 1,
    stem: "How is a mutual fund's 12b-1 fee charged to shareholders?",
    choices: [
      "As a one-time charge when shares are purchased",
      "As an annual percentage of average net assets, deducted from fund assets",
      "Only when shares are redeemed",
      "As a separate bill sent to each shareholder every quarter by the fund's distributor"
    ],
    answer: 1,
    explanation: "A 12b-1 fee is an ongoing, asset-based fee taken from fund assets and included in the expense ratio, so shareholders pay it indirectly every year they own the fund. One-time charges at purchase or redemption are front-end loads and CDSCs, which are separate from 12b-1 fees.",
    ref: "Mutual fund 12b-1 fees"
  },
  {
    id: "VEH-200",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "prospectus-sai",
    difficulty: 1,
    stem: "Which mutual fund document contains more detailed information than the prospectus, such as information about the fund's directors and officers, and must be provided free of charge on request?",
    choices: [
      "Annual shareholder report",
      "Statement of Additional Information (SAI)",
      "Summary prospectus",
      "Account confirmation"
    ],
    answer: 1,
    explanation: "The SAI supplements the prospectus with details such as the fund's history, its directors and officers, and more detail on policies and fees; it is not required to be delivered automatically but must be sent free on request. The summary prospectus is a shorter version of key prospectus information, and annual reports focus on holdings and performance.",
    ref: "Mutual fund disclosure documents — SAI"
  },
  {
    id: "VEH-201",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "prospectus-sai",
    difficulty: 2,
    stem: "A mutual fund prospectus fee table includes an example that shows:",
    choices: [
      "The expenses an investor would pay on a hypothetical $10,000 investment over 1, 3, 5, and 10 years, assuming a 5% annual return",
      "The return the fund expects to earn next year",
      "The fund's guaranteed total return after fees",
      "The fees charged by competing funds with similar objectives"
    ],
    answer: 0,
    explanation: "The standardized fee example lets investors compare costs across funds by showing what a hypothetical $10,000 investment would pay in expenses over 1, 3, 5, and 10 years at an assumed 5% annual return. It is an illustration of costs, not a forecast or guarantee of returns, and it does not describe other funds.",
    ref: "Mutual fund prospectus — fee table"
  },
  {
    id: "VEH-202",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "prospectus-sai",
    difficulty: 2,
    stem: "An adviser wants to compare two mutual funds' investment objectives, principal risks, and fees before recommending one. Which is the best primary source?",
    choices: [
      "Each fund's advertising and sales literature",
      "Each fund's prospectus",
      "Each fund's SAI, because the prospectus does not disclose fees",
      "The client's most recent account statements"
    ],
    answer: 1,
    explanation: "The prospectus is the fund's primary disclosure document and must describe its investment objectives, principal strategies and risks, and fees and expenses (in a standardized fee table). Sales literature is not a substitute, and the SAI supplements the prospectus rather than replacing its fee disclosure.",
    ref: "Mutual fund prospectus"
  },
  {
    id: "VEH-203",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "etf-etn",
    difficulty: 1,
    stem: "For an index ETF, 'tracking error' refers to:",
    choices: [
      "The difference between the ETF's bid and ask prices",
      "The difference between the ETF's return and its benchmark index's return",
      "The difference between the ETF's market price and its net asset value (NAV) at the close",
      "The commissions an investor pays to trade the ETF"
    ],
    answer: 1,
    explanation: "Tracking error measures how closely an index fund's performance follows its benchmark; expenses, cash holdings, and sampling cause gaps. The difference between market price and NAV is the ETF's premium or discount, and the bid-ask difference is the spread, both separate concepts.",
    ref: "ETFs — tracking error"
  },
  {
    id: "VEH-204",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "etf-etn",
    difficulty: 2,
    stem: "Which of the following can an investor do with ETF shares but NOT with traditional open-end mutual fund shares?",
    choices: [
      "Reinvest distributions in additional shares",
      "Buy into a diversified portfolio of securities with a single purchase",
      "Sell them short and place limit orders during the trading day",
      "Hold them in an individual retirement account"
    ],
    answer: 2,
    explanation: "ETF shares trade on exchanges throughout the day, so investors can use limit and stop orders and can sell them short like stock. Mutual fund shares are bought from and redeemed with the fund at the next computed NAV, so intraday orders and short sales are not possible. Both products offer diversification, distribution reinvestment, and IRA eligibility.",
    ref: "ETFs vs mutual funds"
  },
  {
    id: "VEH-205",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "etf-creation-redemption",
    difficulty: 2,
    stem: "In the ETF creation process, an authorized participant typically:",
    choices: [
      "Delivers a basket of the underlying securities to the ETF in exchange for a large block of new ETF shares (a creation unit)",
      "Buys individual ETF shares from retail investors at NAV at the end of each day",
      "Guarantees that the ETF's return will match its index",
      "Sets the ETF's market price each trading day"
    ],
    answer: 0,
    explanation: "Authorized participants, typically large broker-dealers, create ETF shares in large blocks called creation units, usually by delivering the underlying securities in kind, and redeem them the same way. Retail investors buy and sell individual ETF shares in the secondary market. No one guarantees index returns, and market prices are set by trading.",
    ref: "ETFs — creation and redemption"
  },
  {
    id: "VEH-206",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "etf-creation-redemption",
    difficulty: 3,
    stem: "An ETF's market price rises noticeably above the value of its underlying holdings. The creation/redemption process tends to narrow this premium because authorized participants can:",
    choices: [
      "Redeem ETF shares for the underlying securities and then sell those securities in the market",
      "Buy the underlying securities, exchange them for new ETF shares, and sell those shares",
      "Require the ETF sponsor to halt trading until the premium disappears",
      "Report the premium to the SEC, which adjusts the price"
    ],
    answer: 1,
    explanation: "When the ETF trades at a premium, authorized participants profit by creating new shares with cheaper underlying securities and selling the ETF shares, which adds supply and pushes the price back toward NAV. Redeeming ETF shares is the arbitrage used when the ETF trades at a discount. No regulator or sponsor sets the price.",
    ref: "ETFs — arbitrage and pricing"
  },
  {
    id: "VEH-207",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "etf-creation-redemption",
    difficulty: 2,
    stem: "One reason ETFs are often more tax-efficient than comparable mutual funds is that:",
    choices: [
      "ETF distributions are exempt from federal income tax",
      "Redemptions by authorized participants are usually met in kind, so the fund does not have to sell securities and realize gains to raise cash",
      "ETFs are not permitted to distribute capital gains",
      "ETF investors pay no tax when they sell their ETF shares at a gain"
    ],
    answer: 1,
    explanation: "When authorized participants redeem, the ETF typically hands over securities rather than cash, so it can avoid selling appreciated holdings and passing capital gains to all shareholders. ETF distributions are still taxable, ETFs can distribute capital gains, and investors owe tax on gains when they sell their own shares.",
    ref: "ETFs — in-kind redemptions and tax efficiency"
  },
  {
    id: "VEH-208",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "leveraged-inverse-etfs",
    difficulty: 3,
    stem: "A 2x leveraged ETF that resets daily tracks an index. On day 1 the index rises 10%, and on day 2 it falls 10%. Ignoring fees, the ETF's total return over the two days is about:",
    choices: [
      "0%",
      "-1%",
      "-4%",
      "-2%"
    ],
    answer: 2,
    explanation: "Index: 100 x 1.10 = 110, then 110 x 0.90 = 99, a 1% loss. ETF: 100 x 1.20 = 120, then 120 x 0.80 = 96, a 4% loss. Because the 2x multiple applies to each day's return and then compounds, the multi-day result is not simply 2 times the index's -1%.",
    ref: "Leveraged ETFs — daily reset and compounding"
  },
  {
    id: "VEH-209",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "leveraged-inverse-etfs",
    difficulty: 2,
    stem: "Leveraged and inverse ETFs are generally unsuitable for retail investors who plan to buy and hold them because:",
    choices: [
      "They seek their stated multiple of the index return for a single day, and compounding can make longer-term returns differ greatly from that multiple",
      "They cannot be bought or sold on an exchange",
      "They are not registered with the SEC",
      "They guarantee a return of principal, which limits their upside"
    ],
    answer: 0,
    explanation: "These ETFs reset daily, so over weeks or months, especially in volatile markets, their returns can differ greatly from the stated multiple of the index's return, even in the wrong direction. Regulators have warned that they are generally designed for short-term trading. They are exchange-traded, registered products with no principal guarantee.",
    ref: "Leveraged and inverse ETFs — holding-period risk"
  },
  {
    id: "VEH-210",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "leveraged-inverse-etfs",
    difficulty: 3,
    stem: "A client bought an inverse (-1x) ETF that resets daily and held it for a year. The index swung up and down sharply but ended the year exactly where it started. Ignoring fees, the ETF's return for the year was most likely:",
    choices: [
      "Zero, because the index was unchanged",
      "Negative, because daily compounding in a volatile market erodes value",
      "Positive, because inverse funds gain from volatility in either direction",
      "Exactly equal to the index's largest daily decline"
    ],
    answer: 1,
    explanation: "With daily resets, volatility drags on returns. For example, if the index rises 10% and then falls back to its start (about -9.09%), a -1x fund falls 10% and then gains 9.09%: 0.90 x 1.0909 = about 0.98, a 2% loss while the index is flat. An unchanged index therefore does not mean an unchanged inverse ETF.",
    ref: "Inverse ETFs — daily reset and volatility"
  },
  {
    id: "VEH-211",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-rights-obligations",
    difficulty: 1,
    stem: "Which option participant has the obligation to buy the underlying stock at the strike price if assigned?",
    choices: [
      "The buyer of a call",
      "The writer (seller) of a call",
      "The writer (seller) of a put",
      "The buyer of a put"
    ],
    answer: 2,
    explanation: "Buyers of options have rights; writers have obligations. A put buyer has the right to sell, so the put writer is obligated to buy the stock at the strike price if assigned. A call writer is obligated to sell, not buy.",
    ref: "Options — rights and obligations"
  },
  {
    id: "VEH-212",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-rights-obligations",
    difficulty: 2,
    stem: "Which of the following option positions are bullish on the underlying stock?\nI. Long call\nII. Short call\nIII. Long put\nIV. Short put",
    choices: [
      "I and III only",
      "I and IV only",
      "II and III only",
      "II and IV only"
    ],
    answer: 1,
    explanation: "A call buyer profits if the stock rises, and a put writer keeps the premium if the stock stays above the strike, so both are bullish. A call writer and a put buyer both benefit from a falling stock, so they are bearish.",
    ref: "Options — bullish vs bearish positions"
  },
  {
    id: "VEH-213",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-rights-obligations",
    difficulty: 1,
    stem: "The buyer of a call option:",
    choices: [
      "Receives a premium and must buy the underlying if assigned",
      "Is obligated to sell the underlying at the strike price",
      "Pays a premium for the right, but not the obligation, to buy the underlying at the strike price",
      "Pays a premium for the right, but not the obligation, to sell the underlying at the strike price"
    ],
    answer: 2,
    explanation: "Option buyers pay the premium and receive a right they may choose not to use; a call is the right to buy. Receiving a premium and taking on an obligation describes a writer. The right to sell at the strike is a put.",
    ref: "Options — call buyer"
  },
  {
    id: "VEH-214",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-moneyness-value",
    difficulty: 1,
    stem: "A call option is in the money when:",
    choices: [
      "The market price of the underlying stock is below the strike price",
      "The option's premium is higher than the strike price",
      "The market price of the underlying stock equals the strike price",
      "The market price of the underlying stock is above the strike price"
    ],
    answer: 3,
    explanation: "A call lets the holder buy at the strike price, so it has intrinsic value when the stock trades above the strike. A put is in the money when the stock is below the strike. When market price equals strike, the option is at the money.",
    ref: "Options — in the money"
  },
  {
    id: "VEH-215",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-moneyness-value",
    difficulty: 2,
    stem: "XYZ stock trades at $54. An XYZ 50 call is quoted at a premium of 6. What are the call's intrinsic value and time value per share?",
    choices: [
      "$4 intrinsic value and $2 time value",
      "$6 intrinsic value and $0 time value",
      "$0 intrinsic value and $6 time value",
      "$2 intrinsic value and $4 time value"
    ],
    answer: 0,
    explanation: "A call's intrinsic value is the amount it is in the money: $54 - $50 = $4. Time value is the rest of the premium: $6 - $4 = $2. Treating the full premium as intrinsic value ignores the value of the time left before expiration.",
    ref: "Options — intrinsic and time value"
  },
  {
    id: "VEH-216",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-moneyness-value",
    difficulty: 3,
    stem: "ABC stock trades at $42. An ABC 45 put is quoted at a premium of 4. What is the put's time value per share?",
    choices: [
      "$3",
      "$4",
      "$7",
      "$1"
    ],
    answer: 3,
    explanation: "A put is in the money when the stock is below the strike: intrinsic value = $45 - $42 = $3. Time value = premium - intrinsic value = $4 - $3 = $1. Using the call formula (stock minus strike) would wrongly give zero intrinsic value.",
    ref: "Options — intrinsic and time value (puts)"
  },
  {
    id: "VEH-217",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-moneyness-value",
    difficulty: 1,
    stem: "Which statement about an out-of-the-money option is TRUE?",
    choices: [
      "Its entire premium consists of time value",
      "It has positive intrinsic value",
      "It cannot be sold or closed out before expiration",
      "Its premium must be zero"
    ],
    answer: 0,
    explanation: "An out-of-the-money option has no intrinsic value, so whatever premium it has reflects only time value, the chance it moves into the money before expiration. It can still trade and usually has a positive premium until expiration nears, when time value decays toward zero.",
    ref: "Options — time value"
  },
  {
    id: "VEH-218",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-risk-reward",
    difficulty: 3,
    stem: "An investor writes 1 uncovered ABC 40 put at a premium of 3. What is the investor's maximum potential loss?",
    choices: [
      "$3,700",
      "$300",
      "$4,300",
      "Unlimited"
    ],
    answer: 0,
    explanation: "The worst case for a put writer is the stock falling to zero: the writer must buy 100 shares at $40 ($4,000) that are worthless, offset by the $300 premium received, for a $3,700 loss ((40 - 3) x 100). Loss is unlimited for an uncovered call writer, not a put writer, because a stock cannot fall below zero.",
    ref: "Options — short put risk"
  },
  {
    id: "VEH-219",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-risk-reward",
    difficulty: 2,
    stem: "An investor buys 1 XYZ 60 call at a premium of 4. What is the investor's breakeven price for the stock at expiration?",
    choices: [
      "$56",
      "$60",
      "$64",
      "$66"
    ],
    answer: 2,
    explanation: "A call buyer breaks even when the stock rises above the strike by the premium paid: $60 + $4 = $64. Subtracting the premium ($56) is the breakeven formula for a put buyer.",
    ref: "Options — call breakeven"
  },
  {
    id: "VEH-220",
    domain: "VEH",
    topic: "Derivatives",
    concept: "leaps-index-options",
    difficulty: 2,
    stem: "Compared with standard listed equity options, LEAPS:",
    choices: [
      "Are always settled in cash rather than shares",
      "Cannot be written by individual investors",
      "Have no time value because of their long life",
      "Have much longer times to expiration, beyond one year, and so generally carry higher premiums for the same strike"
    ],
    answer: 3,
    explanation: "LEAPS (long-term equity anticipation securities) are listed options with expirations extending beyond one year, often up to about three years. More time until expiration means more time value, so their premiums are generally higher than shorter-term options with the same strike. Equity LEAPS can be settled by delivering shares and can be bought or written like other listed options.",
    ref: "Options — LEAPS"
  },
  {
    id: "VEH-221",
    domain: "VEH",
    topic: "Derivatives",
    concept: "leaps-index-options",
    difficulty: 2,
    stem: "A portfolio manager holds a broadly diversified stock portfolio and wants to hedge against a general decline in the stock market. Which strategy is most appropriate?",
    choices: [
      "Buy calls on a broad market index",
      "Buy puts on a broad market index",
      "Write puts on a broad market index",
      "Buy puts on one stock held in the portfolio"
    ],
    answer: 1,
    explanation: "A broad decline is systematic (market) risk, which diversification cannot remove. Index puts gain value as the market falls, offsetting portfolio losses. Index calls and short puts profit from rising markets, and a put on one stock protects only that holding.",
    ref: "Index options — hedging market risk"
  },
  {
    id: "VEH-222",
    domain: "VEH",
    topic: "Derivatives",
    concept: "leaps-index-options",
    difficulty: 3,
    stem: "An investor owns 1 index call option with a strike of 1,500 and a $100 multiplier. The index closes at 1,530 and the investor exercises. The investor receives:",
    choices: [
      "100 shares of each stock in the index",
      "$153,000 in cash",
      "$3,000 in cash",
      "$3,000 worth of shares in an index fund"
    ],
    answer: 2,
    explanation: "Index options are settled in cash, not by delivering securities. The holder receives the intrinsic value times the multiplier: (1,530 - 1,500) x $100 = $3,000. The investor's profit would be this amount minus the premium originally paid.",
    ref: "Index options — cash settlement"
  },
  {
    id: "VEH-223",
    domain: "VEH",
    topic: "Derivatives",
    concept: "forwards-vs-futures",
    difficulty: 1,
    stem: "A key risk of forward contracts that is largely reduced in exchange-traded futures contracts is:",
    choices: [
      "Price risk on the underlying commodity",
      "Interest rate risk",
      "Inflation risk",
      "Counterparty (default) risk"
    ],
    answer: 3,
    explanation: "Forwards are private agreements, so each party depends on the other to perform. Futures trade on exchanges, and a clearinghouse stands between buyer and seller and requires margin with daily marking to market, which greatly reduces default risk. Both contracts still expose the parties to changes in the underlying's price.",
    ref: "Forwards vs futures — counterparty risk"
  },
  {
    id: "VEH-224",
    domain: "VEH",
    topic: "Derivatives",
    concept: "forwards-vs-futures",
    difficulty: 2,
    stem: "A cereal manufacturer is concerned that the price of wheat it must buy over the next six months will rise. Which action would hedge this risk?",
    choices: [
      "Buy wheat futures contracts",
      "Sell wheat futures contracts",
      "Buy put options on wheat futures",
      "Sell its wheat inventory now"
    ],
    answer: 0,
    explanation: "A business that will buy a commodity later is hurt by rising prices, so it uses a long hedge: buying futures locks in a purchase price, and gains on the futures offset higher cash prices. Selling futures or buying puts protects against falling prices, which is the risk faced by producers such as farmers.",
    ref: "Futures — long hedge"
  },
  {
    id: "VEH-225",
    domain: "VEH",
    topic: "Derivatives",
    concept: "forwards-vs-futures",
    difficulty: 2,
    stem: "Which statement about margin in futures trading is TRUE?",
    choices: [
      "It is a good-faith deposit, and accounts are marked to market daily, which can trigger margin calls",
      "It is a loan from the broker to pay part of the purchase price, with interest charged on the debit balance",
      "It is required only of the party selling the contract",
      "Gains and losses are settled only when the contract expires"
    ],
    answer: 0,
    explanation: "Futures margin is a performance bond, not a down payment on borrowed money, and both buyers and sellers post it. Each day the clearinghouse marks positions to market, crediting gains and debiting losses, and an account that falls below maintenance margin gets a margin call. Settling only at expiration describes a forward contract.",
    ref: "Futures — margin and marking to market"
  },
  {
    id: "VEH-226",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "variable-annuity-units",
    difficulty: 1,
    stem: "During the accumulation phase of a variable annuity, the contract owner's purchase payments buy:",
    choices: [
      "Accumulation units of the separate account",
      "Annuity units of the separate account",
      "Shares of the insurance company's common stock",
      "Fixed-rate certificates backed by the insurer's general account"
    ],
    answer: 0,
    explanation: "While the owner is paying in, each payment buys accumulation units, whose value rises and falls with the separate account's subaccounts. Annuity units come into play only at annuitization. The owner does not buy the insurer's stock, and fixed general-account crediting describes a fixed annuity.",
    ref: "Variable annuities — accumulation units"
  },
  {
    id: "VEH-227",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "variable-annuity-units",
    difficulty: 2,
    stem: "Which statement about the accumulation phase of a variable annuity is TRUE?",
    choices: [
      "The number of accumulation units owned is fixed when the contract is issued",
      "Each accumulation unit's value is guaranteed by the insurance company",
      "The number of accumulation units owned increases with each purchase payment, and each unit's value fluctuates with the separate account",
      "Accumulation units are converted into a variable number of annuity units each month"
    ],
    answer: 2,
    explanation: "Each new payment buys more accumulation units at the current unit value, and that value changes with the performance of the subaccounts, so the owner bears investment risk. The number of units is not fixed until annuitization, when accumulation units are converted into a fixed number of annuity units.",
    ref: "Variable annuities — accumulation phase"
  },
  {
    id: "VEH-228",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "variable-annuity-units",
    difficulty: 3,
    stem: "A variable annuity has been annuitized with an assumed interest rate (AIR) of 4%. The separate account's annualized returns in the next three months are 6%, 4%, and 2%. Compared with each previous payment, the payments in months 1, 2, and 3 will:",
    choices: [
      "Increase in all three months, because every return is positive",
      "Increase, stay the same, and decrease",
      "Increase, decrease, and decrease",
      "Stay the same, stay the same, and decrease"
    ],
    answer: 1,
    explanation: "Each payment is compared with the AIR: actual return above the AIR raises the payment, equal to the AIR leaves it unchanged, and below the AIR lowers it. So 6% raises it, 4% keeps it level, and 2% lowers it, even though 2% is a positive return. Positive returns alone do not guarantee rising payments.",
    ref: "Variable annuities — assumed interest rate (AIR)"
  },
  {
    id: "VEH-229",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "variable-annuity-units",
    difficulty: 2,
    stem: "Which statement about the separate account of a variable annuity is TRUE?",
    choices: [
      "It holds the variable annuity's investments apart from the insurer's general account, and the contract owner bears the investment risk",
      "It is part of the insurer's general account, so returns are guaranteed",
      "Its returns are guaranteed by the insurance company to at least match the AIR",
      "Its assets are insured by the FDIC"
    ],
    answer: 0,
    explanation: "Variable annuity premiums go into a separate account invested in subaccounts chosen by the owner, kept apart from the insurer's general account. Because returns depend on those investments, the owner bears the investment risk, which is why variable annuities are securities. Guaranteed returns from the general account describe fixed annuities, and the FDIC does not insure annuities.",
    ref: "Variable annuities — separate account"
  },
  {
    id: "VEH-230",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "annuity-payout-options",
    difficulty: 1,
    stem: "For the same annuitant and account value, which annuity payout option generally provides the HIGHEST periodic payment?",
    choices: [
      "Life with 20-year period certain",
      "Joint and last survivor",
      "Unit refund life",
      "Life only (straight life)"
    ],
    answer: 3,
    explanation: "Life only pays for the annuitant's lifetime with nothing to beneficiaries afterward, so the insurer can make the largest payments. Every added guarantee (a period certain, a refund, or a second life) means the insurer may pay longer, so the periodic payment is lower.",
    ref: "Annuity payout options — life only"
  },
  {
    id: "VEH-231",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "annuity-payout-options",
    difficulty: 2,
    stem: "An annuitant chose a life income with a 10-year period certain and dies after receiving payments for 4 years. What happens next?",
    choices: [
      "The beneficiary receives the original account value in a lump sum",
      "Payments stop, because the annuitant has died",
      "The beneficiary receives payments for the rest of the beneficiary's life",
      "The beneficiary receives the payments for the remaining 6 years"
    ],
    answer: 3,
    explanation: "Life with period certain pays for the annuitant's life but guarantees payments for at least the stated period. If the annuitant dies early, the beneficiary receives the payments for the rest of the period, here 10 - 4 = 6 years. If the annuitant had outlived the 10 years, payments would simply continue for life and stop at death.",
    ref: "Annuity payout options — life with period certain"
  },
  {
    id: "VEH-232",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "annuity-payout-options",
    difficulty: 1,
    stem: "A married couple wants annuity income that will continue as long as either spouse is alive. Which payout option fits?",
    choices: [
      "Life only on the older spouse",
      "Life with 10-year period certain",
      "Unit refund life on one spouse",
      "Joint and last survivor"
    ],
    answer: 3,
    explanation: "A joint and last survivor option keeps paying until the second spouse dies. The other options are based on a single life, so payments could stop (or end after a guaranteed period) while the surviving spouse still needs income.",
    ref: "Annuity payout options — joint and survivor"
  },
  {
    id: "VEH-233",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "annuity-payout-options",
    difficulty: 3,
    stem: "An annuitant chose a unit refund life option on a variable annuity. She dies after receiving payments worth less than the value of her account at annuitization. What happens?",
    choices: [
      "Payments stop, and nothing is paid to her beneficiary",
      "Her beneficiary receives the same payments for the beneficiary's lifetime",
      "The insurer refunds all premiums she paid, plus interest",
      "Her beneficiary receives the value of the remaining annuity units"
    ],
    answer: 3,
    explanation: "A unit refund option guarantees that the value at annuitization will be paid out in full: if the annuitant dies before receiving it, the beneficiary gets the value of the remaining annuity units. Losing the unpaid balance describes life only, and lifetime payments to a beneficiary describe a joint and survivor option.",
    ref: "Annuity payout options — unit refund"
  },
  {
    id: "VEH-234",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "annuity-types",
    difficulty: 3,
    stem: "A fixed indexed annuity credits interest using an 80% participation rate and a 6% cap. Over the crediting period, the index rises 10%. Ignoring other contract features, what rate is credited?",
    choices: [
      "6%",
      "10%",
      "8%",
      "4.8%"
    ],
    answer: 0,
    explanation: "Participation first: 80% x 10% = 8%. The cap then limits the credit to 6%. If the index had risen only 5%, the credit would be 80% x 5% = 4%, below the cap. Indexed annuities trade away some upside in exchange for protection against index losses.",
    ref: "Fixed indexed annuities — participation rate and cap"
  },
  {
    id: "VEH-235",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "annuity-types",
    difficulty: 1,
    stem: "When earnings are withdrawn from a nonqualified deferred variable annuity, they are taxed as:",
    choices: [
      "Long-term capital gains",
      "Ordinary income",
      "Qualified dividends",
      "Tax-free return of capital"
    ],
    answer: 1,
    explanation: "Annuities grow tax-deferred, but earnings are taxed as ordinary income when withdrawn, even if the subaccounts held stocks that would have produced capital gains. Only the owner's after-tax premiums (cost basis) come back tax-free; earnings do not.",
    ref: "Annuities — taxation of earnings"
  },
  {
    id: "VEH-236",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "life-insurance-types",
    difficulty: 1,
    stem: "Which type of life insurance has fixed level premiums, a guaranteed cash value, and a guaranteed death benefit for the insured's whole life?",
    choices: [
      "Term life",
      "Variable universal life",
      "Universal life",
      "Whole life"
    ],
    answer: 3,
    explanation: "Whole life is permanent insurance with fixed premiums, guaranteed cash value growth from the insurer's general account, and a guaranteed death benefit. Term has no cash value and expires. Universal and variable universal life offer flexible premiums, and variable products shift investment risk to the policyowner.",
    ref: "Life insurance — whole life"
  },
  {
    id: "VEH-237",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "life-insurance-types",
    difficulty: 2,
    stem: "A client wants permanent life insurance with flexible premium payments and wants to choose how the cash value is invested among stock and bond subaccounts, accepting the investment risk. Which policy best fits?",
    choices: [
      "Whole life",
      "Universal life",
      "Variable universal life",
      "Level term life"
    ],
    answer: 2,
    explanation: "Variable universal life combines universal life's flexible premiums with variable life's separate-account subaccounts, so the policyowner directs investments and bears the risk; it is a security. Universal life has flexible premiums, but the insurer credits interest. Whole life has fixed premiums, and term has no cash value.",
    ref: "Life insurance — variable universal life"
  },
  {
    id: "VEH-238",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "life-insurance-types",
    difficulty: 2,
    stem: "A whole life policyowner borrows against the policy's cash value and dies with the loan still outstanding. What is the result?",
    choices: [
      "The beneficiary must repay the loan in full before receiving any of the death benefit",
      "The death benefit is reduced by the outstanding loan balance plus accrued interest",
      "The loan is forgiven, and the full death benefit is paid",
      "The policy is void because the loan was not repaid"
    ],
    answer: 1,
    explanation: "Policy loans are secured by the cash value and do not have to be repaid during the insured's life. If the insured dies with a loan outstanding, the insurer subtracts the unpaid loan and interest from the death benefit and pays the rest to the beneficiary.",
    ref: "Life insurance — policy loans"
  },
  {
    id: "VEH-239",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "dpp-passive-losses",
    difficulty: 1,
    stem: "Under the passive activity rules, losses passed through from a limited partnership interest can generally be used to offset:",
    choices: [
      "Wages and salary",
      "Interest and dividend income",
      "Any type of income without limit",
      "Income from other passive activities"
    ],
    answer: 3,
    explanation: "Passive losses, such as those from a limited partnership in which the investor does not materially participate, may offset only passive income. They cannot offset active income (wages) or portfolio income (interest, dividends, and capital gains). Unused passive losses are carried forward.",
    ref: "Passive activity loss rules"
  },
  {
    id: "VEH-240",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "dpp-passive-losses",
    difficulty: 3,
    stem: "This year a client has a $10,000 passive loss from limited partnership A, $6,000 of passive income from limited partnership B, and a $90,000 salary. How is the loss treated?",
    choices: [
      "All $10,000 offsets her salary",
      "None of the loss may be used this year",
      "$6,000 offsets the passive income from B, and the remaining $4,000 is carried forward",
      "$6,000 offsets the passive income from B, and the remaining $4,000 is permanently lost"
    ],
    answer: 2,
    explanation: "Passive losses can offset passive income, so $6,000 of the loss offsets LP B's income. The remaining $4,000 cannot offset her salary; it is suspended and carried forward to offset future passive income or until she disposes of the activity. Suspended passive losses are not simply lost.",
    ref: "Passive activity loss rules — carryforward"
  },
  {
    id: "VEH-241",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "dpp-passive-losses",
    difficulty: 3,
    stem: "An investor has suspended (unused) passive losses from a limited partnership. These losses generally become fully deductible against other income when she:",
    choices: [
      "Reaches age 59½",
      "Receives a cash distribution from the partnership during the year",
      "Reinvests in another limited partnership",
      "Disposes of her entire interest in a fully taxable transaction"
    ],
    answer: 3,
    explanation: "When a taxpayer disposes of her entire interest in a passive activity in a fully taxable transaction, suspended losses from that activity are released and may be deducted against other income. Age, cash distributions, or buying another partnership do not free them up.",
    ref: "Passive activity loss rules — disposition"
  },
  {
    id: "VEH-242",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "dpp-gp-lp-roles",
    difficulty: 1,
    stem: "In a limited partnership, which party manages the business and has unlimited liability for partnership debts?",
    choices: [
      "The limited partners",
      "The sponsor's broker-dealer",
      "The partnership's auditor",
      "The general partner"
    ],
    answer: 3,
    explanation: "The general partner runs the partnership, makes management decisions, owes a fiduciary duty to the limited partners, and has unlimited liability. Limited partners are passive investors whose liability is generally limited to their investment.",
    ref: "Limited partnerships — general partner"
  },
  {
    id: "VEH-243",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "dpp-gp-lp-roles",
    difficulty: 2,
    stem: "Which action by a limited partner could jeopardize her limited liability status?",
    choices: [
      "Making day-to-day management decisions for the partnership",
      "Inspecting the partnership's books and records",
      "Voting on a proposal to sell substantially all of the partnership's property",
      "Suing the general partner for breach of fiduciary duty"
    ],
    answer: 0,
    explanation: "Limited partners keep limited liability by staying passive. Taking part in managing the business can cause a limited partner to be treated like a general partner, with greater liability. Inspecting records, voting on major matters such as a sale of assets, and suing the general partner are normal limited partner rights.",
    ref: "Limited partnerships — limited partner role"
  },
  {
    id: "VEH-244",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "dpp-gp-lp-roles",
    difficulty: 3,
    stem: "Which of the following are generally rights of limited partners?\nI. Inspecting the partnership's books and records\nII. Voting on a change in the partnership's investment objectives\nIII. Managing the partnership's properties day to day\nIV. Suing the general partner for breach of fiduciary duty",
    choices: [
      "I and III only",
      "II and III only",
      "I, II, and IV",
      "I, II, III, and IV"
    ],
    answer: 2,
    explanation: "Limited partners may inspect the books, vote on major changes such as investment objectives or selling assets, and sue the general partner if it breaches its fiduciary duty. Managing the partnership is the general partner's role; a limited partner who does so risks losing limited liability.",
    ref: "Limited partnerships — limited partner rights"
  },
  {
    id: "VEH-245",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "hedge-fund-features",
    difficulty: 3,
    stem: "A hedge fund charges a performance fee subject to a high-water mark. An investor's account rises from $1,000,000 to $1,200,000 in year 1, falls to $1,000,000 in year 2, and rises to $1,100,000 in year 3. Ignoring the effect of fees on account value, on what amount is a performance fee charged in year 3?",
    choices: [
      "The $100,000 gain in year 3",
      "$200,000, the total of the year 1 and year 3 gains",
      "None, because the account is still below its prior peak of $1,200,000",
      "$1,100,000, the full account value"
    ],
    answer: 2,
    explanation: "A high-water mark means the manager earns a performance fee only on gains that take the account above its previous highest value. After the drop to $1,000,000, the account must climb past $1,200,000 before new performance fees apply, so the year 3 recovery to $1,100,000 generates none. This prevents investors from paying twice for the same gains.",
    ref: "Hedge funds — high-water mark"
  },
  {
    id: "VEH-246",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "hedge-fund-features",
    difficulty: 3,
    stem: "A client invests $1,000,000 in a hedge fund that charges a 2% management fee on beginning assets plus a performance fee of 20% of the gross gain. The fund gains 15% for the year. What are the total fees for the year?",
    choices: [
      "$20,000",
      "$30,000",
      "$50,000",
      "$23,000"
    ],
    answer: 2,
    explanation: "Management fee = 2% x $1,000,000 = $20,000. Gross gain = 15% x $1,000,000 = $150,000, so the performance fee = 20% x $150,000 = $30,000. Total = $20,000 + $30,000 = $50,000, which shows how the common 'two and twenty' structure can take a large share of returns.",
    ref: "Hedge funds — management and performance fees"
  },
  {
    id: "VEH-247",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "hedge-fund-features",
    difficulty: 2,
    stem: "Which best describes the liquidity terms typical of hedge funds?",
    choices: [
      "Daily redemption at net asset value, like an open-end mutual fund",
      "Intraday trading on an exchange, like an ETF",
      "Redemption within seven days of any request, guaranteed by the fund's sponsor",
      "Initial lock-up periods and limited redemption windows, such as quarterly with advance notice, and the fund may restrict withdrawals"
    ],
    answer: 3,
    explanation: "Hedge funds often require a lock-up period before any redemption, then allow withdrawals only periodically with advance notice, and may impose gates or suspend redemptions. These limits let managers hold less liquid positions. Daily redemption, exchange trading, and the seven-day payment requirement describe registered funds and ETFs.",
    ref: "Hedge funds — liquidity"
  },
  {
    id: "VEH-248",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "hedge-fund-features",
    difficulty: 2,
    stem: "Hedge funds are typically sold only to accredited or otherwise qualified investors primarily because:",
    choices: [
      "Their returns are guaranteed by the SEC, which limits the number of investors",
      "Federal law prohibits them from investing in publicly traded stocks",
      "They are offered privately under exemptions from registration, so investors get less regulatory disclosure and must be able to bear the risks",
      "They must register as open-end investment companies"
    ],
    answer: 2,
    explanation: "Hedge funds usually rely on private offering exemptions, which limit sales mainly to accredited or similarly sophisticated investors presumed able to evaluate complex strategies, little transparency, and illiquidity. Nothing about them is guaranteed, they commonly trade public securities, and they are generally structured to avoid registering as investment companies.",
    ref: "Hedge funds — private offerings and accredited investors"
  },
  {
    id: "VEH-249",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "real-estate-commodities",
    difficulty: 1,
    stem: "Which statement about investing in raw (undeveloped) land is TRUE?",
    choices: [
      "It typically produces steady rental income",
      "It generally produces no current income, so returns depend on appreciation",
      "It is highly liquid compared with publicly traded REITs and real estate funds",
      "It provides large depreciation deductions"
    ],
    answer: 1,
    explanation: "Raw land usually generates no income and may cost money to hold (such as property taxes), so it is a speculative investment for appreciation. It is illiquid, and land cannot be depreciated for tax purposes, unlike buildings.",
    ref: "Real estate — raw land"
  },
  {
    id: "VEH-250",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "private-equity",
    difficulty: 1,
    stem: "Which is a common way for a private equity or venture capital fund to realize gains on a portfolio company?",
    choices: [
      "Redeeming its shares with the company daily at net asset value, like a mutual fund",
      "Collecting fixed coupon payments until maturity",
      "Taking the company public through an IPO or selling it to another buyer",
      "Converting its stake into money market fund shares"
    ],
    answer: 2,
    explanation: "Private equity and venture capital funds typically exit by an initial public offering or a sale of the company, often years after investing. There is no daily redemption, and equity stakes do not pay fixed coupons. Because exits take time, investors face long holding periods and limited liquidity.",
    ref: "Private equity and venture capital — exit strategies"
  }
]);
