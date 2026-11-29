/* Series 65 question bank — Domain REC: Client Investment Recommendations and Strategies */
window.S65_QUESTIONS = (window.S65_QUESTIONS || []).concat([
  {
    id: "REC-001",
    domain: "REC",
    topic: "Taxation",
    concept: "tax-equivalent-yield",
    difficulty: 1,
    stem: "A municipal bond yields 3.5%. For an investor with a combined 30% marginal tax rate, what is the tax-equivalent yield?",
    choices: ["2.45%", "3.50%", "4.55%", "5.00%"],
    answer: 3,
    explanation: "Tax-equivalent yield = municipal yield / (1 - tax rate) = 3.5% / 0.70 = 5.00%. 4.55% incorrectly multiplies 3.5% by 1.30, and 2.45% is the after-tax yield a taxable 3.5% bond would produce.",
    ref: "Tax-equivalent yield formula"
  },
  {
    id: "REC-002",
    domain: "REC",
    topic: "Taxation",
    concept: "tax-equivalent-yield",
    difficulty: 2,
    stem: "A client in the 24% federal tax bracket is choosing between a corporate bond yielding 5.0% and a municipal bond of similar quality and maturity yielding 3.9%. Ignoring state taxes, which is the better choice on an after-tax basis?",
    choices: [
      "The corporate bond, because 5.0% is higher than 3.9%",
      "The municipal bond, because the corporate bond's after-tax yield is only 3.80%",
      "The corporate bond, because the municipal bond's tax-equivalent yield is only 4.84%",
      "Neither, because the two bonds produce identical after-tax yields"
    ],
    answer: 1,
    explanation: "The corporate bond's after-tax yield is 5.0% x (1 - 0.24) = 3.80%, which is less than the municipal's 3.9% (equivalently, the muni's TEY is 3.9% / 0.76 = 5.13%, above 5.0%). 4.84% wrongly multiplies 3.9% by 1.24, and comparing nominal yields ignores taxes.",
    ref: "Tax-equivalent yield / after-tax yield comparison"
  },
  {
    id: "REC-003",
    domain: "REC",
    topic: "Taxation",
    concept: "tax-equivalent-yield",
    difficulty: 3,
    stem: "A client in the 35% federal tax bracket asks her adviser to buy municipal bonds inside her traditional IRA to get the most tax benefit. The adviser should explain that this is generally unsuitable because:",
    choices: [
      "Municipal bonds are legally prohibited from being held in an IRA or any other tax-qualified retirement account",
      "Municipal bond interest automatically becomes subject to the AMT inside an IRA",
      "She gives up yield for a tax exemption she cannot use, and IRA withdrawals are taxed as ordinary income",
      "Municipal bonds carry too much credit and liquidity risk to be suitable for any retirement account"
    ],
    answer: 2,
    explanation: "Munis pay lower yields because their interest is tax-exempt; inside a tax-deferred account that advantage is wasted, and traditional IRA withdrawals are taxed as ordinary income regardless of the source. Munis are not prohibited in IRAs, and the AMT is not triggered by holding them there.",
    ref: "Suitability of tax-advantaged securities in tax-deferred accounts"
  },
  {
    id: "REC-004",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "real-vs-nominal-return",
    difficulty: 1,
    stem: "A client's portfolio earned a nominal return of 7% during a year when inflation, as measured by the CPI, was 3%. Approximately what was the client's real return?",
    choices: ["10%", "7%", "4%", "2.1%"],
    answer: 2,
    explanation: "Real return is approximately nominal return minus inflation: 7% - 3% = 4% (the precise figure is 1.07/1.03 - 1, about 3.9%). 7% is the nominal return, and 10% wrongly adds inflation.",
    ref: "Real vs. nominal return"
  },
  {
    id: "REC-005",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "real-vs-nominal-return",
    difficulty: 3,
    stem: "A retired client holds a 1-year CD yielding 4.0%. She is in the 22% federal tax bracket, and inflation is running at 4.5%. What is her approximate after-tax real rate of return?",
    choices: ["-0.50%", "+3.12%", "-1.38%", "+0.38%"],
    answer: 2,
    explanation: "After-tax yield = 4.0% x (1 - 0.22) = 3.12%; subtracting 4.5% inflation gives about -1.38%. -0.50% is the pre-tax real return, and 3.12% is the after-tax nominal return, which ignores inflation.",
    ref: "After-tax real return; inflation (purchasing power) risk"
  },
  {
    id: "REC-006",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "holding-period-return",
    difficulty: 1,
    stem: "A client buys a stock for $40 per share, receives $2 per share in dividends during the year, and sells the stock one year later for $46 per share. What is the holding period return?",
    choices: ["15.0%", "17.4%", "5.0%", "20.0%"],
    answer: 3,
    explanation: "HPR = (ending value - beginning value + income) / beginning value = ($46 - $40 + $2) / $40 = $8 / $40 = 20%. 15% counts only the price change, 5% counts only the dividend, and 17.4% wrongly divides by the ending price.",
    ref: "Holding period (total) return"
  },
  {
    id: "REC-007",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "holding-period-return",
    difficulty: 2,
    stem: "A client buys a bond for $950, receives $60 of interest over the year, and sells the bond at year-end for $920. What is the holding period return?",
    choices: ["3.16%", "6.32%", "3.26%", "-3.16%"],
    answer: 0,
    explanation: "HPR = ($920 - $950 + $60) / $950 = $30 / $950 = 3.16%. The $30 price loss is more than offset by the $60 of interest; 3.26% incorrectly divides by the $920 sale price, and 6.32% is the current yield on the purchase price.",
    ref: "Holding period (total) return"
  },
  {
    id: "REC-008",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "risk-adjusted-returns",
    difficulty: 2,
    stem: "A portfolio returned 12% last year with a standard deviation of 15% and a beta of 1.2. The risk-free rate was 3%. What is the portfolio's Sharpe ratio?",
    choices: ["0.80", "7.50", "0.60", "0.75"],
    answer: 2,
    explanation: "Sharpe ratio = (portfolio return - risk-free rate) / standard deviation = (12% - 3%) / 15% = 0.60. 7.50 is the Treynor ratio, which divides the 9% excess return by beta (1.2), and 0.80 forgets to subtract the risk-free rate.",
    ref: "Sharpe ratio"
  },
  {
    id: "REC-009",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "risk-adjusted-returns",
    difficulty: 2,
    stem: "Manager A earned 10% with a standard deviation of 8%. Manager B earned 14% with a standard deviation of 16%. The risk-free rate is 2%. Which manager delivered the better risk-adjusted performance as measured by the Sharpe ratio?",
    choices: [
      "Manager B, because it earned the higher absolute return",
      "Manager A, because its Sharpe ratio is 1.00 versus 0.75 for Manager B",
      "Manager A, because a lower standard deviation always means better performance",
      "The managers performed equally on a risk-adjusted basis"
    ],
    answer: 1,
    explanation: "Sharpe A = (10% - 2%) / 8% = 1.00; Sharpe B = (14% - 2%) / 16% = 0.75, so A earned more excess return per unit of total risk. Higher raw return alone ignores risk, and lower volatility alone is not a risk-adjusted measure.",
    ref: "Sharpe ratio comparison"
  },
  {
    id: "REC-010",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "risk-adjusted-returns",
    difficulty: 3,
    stem: "A portfolio with a beta of 1.2 returned 13% last year. The market returned 10% and the risk-free rate was 3%. Using the CAPM, what was the portfolio's alpha?",
    choices: ["+3.0%", "-1.6%", "+1.0%", "+1.6%"],
    answer: 3,
    explanation: "CAPM expected return = 3% + 1.2 x (10% - 3%) = 3% + 8.4% = 11.4%; alpha = actual 13% - expected 11.4% = +1.6%. +3.0% simply compares the portfolio to the market without adjusting for beta.",
    ref: "Jensen's alpha / CAPM"
  },
  {
    id: "REC-011",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "capm-beta",
    difficulty: 1,
    stem: "A stock has a beta of 1.5. If the overall market declines 10%, the stock would be expected to:",
    choices: ["Decline about 15%", "Decline about 10%", "Decline about 5%", "Rise about 15%"],
    answer: 0,
    explanation: "Beta measures volatility relative to the market; a beta of 1.5 implies the stock moves about 1.5 times the market, so a 10% market decline implies roughly a 15% decline. A beta of 1.0 would track the market, and a positive beta does not move opposite the market.",
    ref: "Beta / systematic risk"
  },
  {
    id: "REC-012",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "capm-beta",
    difficulty: 2,
    stem: "The risk-free rate is 2%, the expected market return is 9%, and a stock's beta is 0.8. Using the capital asset pricing model, what is the stock's required (expected) return?",
    choices: ["7.2%", "9.2%", "7.6%", "9.0%"],
    answer: 2,
    explanation: "CAPM: required return = Rf + beta x (Rm - Rf) = 2% + 0.8 x (9% - 2%) = 2% + 5.6% = 7.6%. 7.2% multiplies beta by the whole market return, and 9.2% adds the risk-free rate to that product.",
    ref: "Capital asset pricing model (CAPM)"
  },
  {
    id: "REC-013",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "time-vs-dollar-weighted-return",
    difficulty: 2,
    stem: "A wrap-account client makes several large deposits and withdrawals during the year at times of her own choosing. To evaluate how well the portfolio manager performed, which return measure is most appropriate?",
    choices: ["Dollar-weighted return", "Current yield", "Tax-equivalent yield", "Time-weighted return"],
    answer: 3,
    explanation: "Time-weighted return removes the effect of the size and timing of client cash flows, which the manager does not control, so it is the standard for evaluating managers. Dollar-weighted (IRR) return is influenced by those cash flows and reflects the client's own experience instead.",
    ref: "Time-weighted vs. dollar-weighted return"
  },
  {
    id: "REC-014",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "time-vs-dollar-weighted-return",
    difficulty: 3,
    stem: "On January 1 a client invests $10,000. The portfolio is flat through June. On July 1 she deposits an additional $90,000, just before a strong rally that lasts through year-end. Compared with the time-weighted return, the dollar-weighted return for the year will most likely be:",
    choices: [
      "Higher, because most of the money was invested during the strong period",
      "Lower, because the large July deposit diluted the portfolio's earlier gains",
      "Identical, because both measures ignore cash flows",
      "Lower, because dollar-weighted return excludes the effect of deposits"
    ],
    answer: 0,
    explanation: "Dollar-weighted return (IRR) gives more weight to periods when more money is invested; because 90% of the capital was present for the rally, it will exceed the time-weighted return, which weights each sub-period equally. Time-weighted return, not dollar-weighted, is the measure that neutralizes cash flows.",
    ref: "Time-weighted vs. dollar-weighted return"
  },
  {
    id: "REC-015",
    domain: "REC",
    topic: "Taxation",
    concept: "wash-sale-rule",
    difficulty: 2,
    stem: "On November 10, a client sells 500 shares of ABC Corp. at a loss. Which of the following actions would cause the loss to be disallowed under the wash sale rule?",
    choices: [
      "Buying 500 shares of ABC on December 15",
      "Buying shares of an ABC competitor in the same industry on November 12",
      "Buying ABC call options on November 25",
      "Buying a broad-market index fund on November 20"
    ],
    answer: 2,
    explanation: "A loss is disallowed if substantially identical securities, including options to buy them, are acquired within 30 days before or after the sale; November 25 is inside that window. December 15 is 35 days after the sale, and a competitor's stock or a broad index fund is not substantially identical.",
    ref: "IRC §1091 wash sale"
  },
  {
    id: "REC-016",
    domain: "REC",
    topic: "Taxation",
    concept: "wash-sale-rule",
    difficulty: 3,
    stem: "A client bought 100 shares at $50 and sold them at $40, realizing a $1,000 loss. Ten days later she repurchased 100 shares of the same stock at $42. What is the tax result?",
    choices: [
      "She deducts the $1,000 loss, and her basis in the new shares is $4,200",
      "The $1,000 loss is disallowed and added to the basis of the new shares, making the basis $5,200",
      "The $1,000 loss is disallowed and permanently lost, and her basis in the new shares is just $4,200",
      "She deducts $800 of the loss, and her basis in the new shares is $5,000"
    ],
    answer: 1,
    explanation: "Because she repurchased within 30 days, the wash sale rule disallows the loss, but it is not lost forever: it is added to the replacement shares' basis ($4,200 + $1,000 = $5,200), deferring the loss until those shares are sold.",
    ref: "IRC §1091 wash sale; basis adjustment"
  },
  {
    id: "REC-017",
    domain: "REC",
    topic: "Taxation",
    concept: "inherited-vs-gifted-basis",
    difficulty: 2,
    stem: "A client inherited stock from her father, who had purchased it years ago for $10,000. The stock was worth $50,000 on the date of his death. Four months later the client sells it for $55,000. What is her tax result?",
    choices: [
      "A $45,000 long-term capital gain",
      "A $5,000 short-term capital gain",
      "A $5,000 long-term capital gain",
      "No gain, because inherited property is tax-free"
    ],
    answer: 2,
    explanation: "Inherited property generally receives a stepped-up basis equal to fair market value at death ($50,000), so the gain is $55,000 - $50,000 = $5,000. Inherited property is automatically treated as held long-term regardless of how long the heir owns it.",
    ref: "IRC §1014 step-up in basis; §1223 holding period"
  },
  {
    id: "REC-018",
    domain: "REC",
    topic: "Taxation",
    concept: "inherited-vs-gifted-basis",
    difficulty: 2,
    stem: "A grandmother who had owned a stock for many years, with a cost basis of $8,000, gives it to her grandson when it is worth $20,000. Three months later he sells it for $25,000. What is the grandson's tax result?",
    choices: [
      "A $5,000 short-term capital gain",
      "A $17,000 long-term capital gain",
      "A $17,000 short-term capital gain",
      "A $25,000 long-term capital gain"
    ],
    answer: 1,
    explanation: "Appreciated gifted property carries over the donor's basis ($8,000), so the gain is $25,000 - $8,000 = $17,000. Because the donor's basis carries over, her holding period is added to his, making the gain long-term; the $20,000 value at the time of the gift is not his basis.",
    ref: "IRC §1015 carryover basis; §1223 tacked holding period"
  },
  {
    id: "REC-019",
    domain: "REC",
    topic: "Taxation",
    concept: "inherited-vs-gifted-basis",
    difficulty: 3,
    stem: "An 88-year-old client in poor health owns stock purchased decades ago for $20,000 that is now worth $400,000. She wants the stock to go to her son, who plans to sell it soon after receiving it. From an income tax standpoint, which approach is generally most advantageous for the son?",
    choices: [
      "Gift the stock to her son now so he can sell it immediately",
      "Sell the stock now and give him the after-tax cash",
      "Hold the stock and leave it to her son at her death",
      "Gift half the shares now and sell the other half"
    ],
    answer: 2,
    explanation: "If the son inherits the stock, his basis steps up to fair market value at her death, so selling soon after would produce little or no gain. A lifetime gift carries over her $20,000 basis, and selling now triggers tax on the roughly $380,000 gain.",
    ref: "IRC §1014 step-up vs. §1015 carryover basis"
  },
  {
    id: "REC-020",
    domain: "REC",
    topic: "Taxation",
    concept: "annuity-taxation",
    difficulty: 2,
    stem: "A 64-year-old client owns a nonqualified deferred variable annuity. She has invested $100,000, and the contract is now worth $160,000. She takes a $30,000 partial withdrawal without annuitizing. How is the withdrawal taxed?",
    choices: [
      "The full $30,000 is taxed as ordinary income",
      "The full $30,000 is taxed as a long-term capital gain",
      "$11,250 is taxable and $18,750 is a tax-free return of basis",
      "The full $30,000 is a tax-free return of basis"
    ],
    answer: 0,
    explanation: "Withdrawals from a nonqualified annuity before annuitization are taxed earnings-first (LIFO); because she has $60,000 of earnings, the entire $30,000 is ordinary income. Annuity earnings are never capital gains, and since she is over 59½ no 10% penalty applies.",
    ref: "IRC §72(e) annuity withdrawals (LIFO)"
  },
  {
    id: "REC-021",
    domain: "REC",
    topic: "Taxation",
    concept: "annuity-taxation",
    difficulty: 1,
    stem: "When the owner of a nonqualified annuity annuitizes the contract, each payment received is:",
    choices: [
      "Fully taxable as ordinary income",
      "Partly a tax-free return of cost basis and partly ordinary income, as determined by the exclusion ratio",
      "Taxed entirely at long-term capital gains rates",
      "Entirely tax-free until all of the cost basis has been recovered, and then taxed as long-term capital gains"
    ],
    answer: 1,
    explanation: "Annuitized payments from a nonqualified annuity are split by the exclusion ratio: the portion representing after-tax investment is a tax-free return of basis, and the rest is ordinary income. Annuity earnings are never taxed as capital gains.",
    ref: "IRC §72(b) exclusion ratio"
  },
  {
    id: "REC-022",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "roth-vs-traditional-ira",
    difficulty: 1,
    stem: "Which of the following statements about IRAs is TRUE?",
    choices: [
      "Contributions to a Roth IRA are tax-deductible",
      "Qualified Roth IRA distributions are taxed at capital gains rates",
      "Traditional IRA owners are never required to take distributions",
      "The original owner of a Roth IRA is not required to take minimum distributions during his or her lifetime"
    ],
    answer: 3,
    explanation: "Roth IRAs have no required minimum distributions during the original owner's lifetime, while traditional IRAs do. Roth contributions are made with after-tax dollars (not deductible), and qualified Roth distributions are completely tax-free, not taxed as capital gains.",
    ref: "IRC §408A; RMD rules"
  },
  {
    id: "REC-023",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "roth-vs-traditional-ira",
    difficulty: 1,
    stem: "A 52-year-old client withdraws $20,000 from her traditional IRA, which was funded entirely with deductible contributions, to pay for a vacation. How is the withdrawal treated?",
    choices: [
      "Taxed as ordinary income plus a 10% early withdrawal penalty",
      "Tax-free, because the money was her own contributions",
      "Taxed as a long-term capital gain plus a 10% early withdrawal penalty",
      "Taxed as ordinary income with no penalty"
    ],
    answer: 0,
    explanation: "Because the contributions were deducted, the entire distribution is ordinary income, and because she is under 59½ and a vacation is not a penalty exception, the 10% additional tax applies. IRA distributions are never taxed as capital gains.",
    ref: "IRC §72(t) 10% early distribution tax"
  },
  {
    id: "REC-024",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "roth-vs-traditional-ira",
    difficulty: 3,
    stem: "A 61-year-old client opened and funded his first Roth IRA three years ago. He contributed a total of $18,000, and the account is now worth $24,000. If he withdraws the entire $24,000 today, how is the distribution treated?",
    choices: [
      "The entire $24,000 is tax-free because he is over 59½",
      "The entire $24,000 is taxable as ordinary income",
      "The $6,000 of earnings is taxable and subject to the 10% penalty",
      "The $18,000 of contributions is tax-free; the $6,000 of earnings is taxable as ordinary income but not subject to the 10% penalty"
    ],
    answer: 3,
    explanation: "A qualified Roth distribution requires both the five-year holding period and a qualifying event such as age 59½; he fails the five-year test, so the earnings are taxable. Contributions come out first and are always tax-free, and because he is over 59½ the 10% penalty does not apply.",
    ref: "IRC §408A(d) qualified distributions; ordering rules"
  },
  {
    id: "REC-025",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "rollover-vs-transfer",
    difficulty: 2,
    stem: "A 50-year-old client leaves her employer and requests a check for her entire $100,000 401(k) balance. The plan withholds 20%, and she receives $80,000. To avoid tax and penalties on the entire distribution, what must she deposit into an IRA within 60 days?",
    choices: [
      "$80,000",
      "$100,000, making up the $20,000 withheld from other funds",
      "$80,000, but within 30 days",
      "$100,000, but she has 90 days to do so"
    ],
    answer: 1,
    explanation: "An indirect rollover from an employer plan is subject to mandatory 20% withholding, and to roll over the full distribution she must deposit $100,000 within 60 days, replacing the withheld amount from other money; the withholding is later recovered as a tax credit. Any amount not rolled over is taxable and, at her age, generally subject to the 10% penalty. A direct rollover would have avoided withholding.",
    ref: "IRC §402(c), §3405(c) 20% withholding; 60-day rule"
  },
  {
    id: "REC-026",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "rollover-vs-transfer",
    difficulty: 3,
    stem: "Which of the following statements about moving IRA assets is correct?",
    choices: [
      "A direct trustee-to-trustee transfer between IRAs is not subject to the one-rollover-per-12-months limit",
      "An indirect IRA-to-IRA rollover must be completed within 90 days",
      "Direct trustee-to-trustee transfers between IRAs are subject to 20% mandatory federal income tax withholding",
      "An individual may complete an unlimited number of 60-day IRA-to-IRA rollovers each year"
    ],
    answer: 0,
    explanation: "The once-per-12-months limit applies only to indirect (60-day) IRA-to-IRA rollovers; direct trustee-to-trustee transfers can be made any number of times. Indirect rollovers must be completed within 60 days, and the 20% mandatory withholding applies to eligible distributions from employer plans paid to the participant, not to IRA transfers.",
    ref: "IRC §408(d)(3); IRS one-rollover-per-year rule"
  },
  {
    id: "REC-027",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "erisa-404c",
    difficulty: 2,
    stem: "To obtain fiduciary relief under ERISA §404(c), a participant-directed 401(k) plan must, among other things:",
    choices: [
      "Offer at least three diversified investment alternatives with materially different risk and return characteristics",
      "Guarantee participants a minimum rate of return",
      "Prohibit participants from changing their investments more than once per year",
      "Invest all participant contributions in a single target-date fund"
    ],
    answer: 0,
    explanation: "The 404(c) safe harbor requires a broad range of investment alternatives (at least three diversified options with materially different risk/return characteristics), sufficient information for participants to make decisions, and the opportunity to change investments with appropriate frequency (at least quarterly). No return guarantee is required.",
    ref: "ERISA §404(c); 29 CFR 2550.404c-1"
  },
  {
    id: "REC-028",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "erisa-404c",
    difficulty: 3,
    stem: "A plan sponsor has structured its 401(k) plan to comply with ERISA §404(c). Which responsibility does the plan fiduciary STILL retain?",
    choices: [
      "Liability for investment losses resulting from each participant's own allocation choices",
      "Guaranteeing each participant's account balance",
      "Choosing each participant's asset allocation",
      "Prudently selecting and monitoring the investment options offered under the plan"
    ],
    answer: 3,
    explanation: "Section 404(c) relieves fiduciaries of liability for losses that result from participants' own investment choices, but the fiduciary remains responsible for prudently selecting and monitoring the menu of options. Fiduciaries do not guarantee balances or choose participants' allocations in a participant-directed plan.",
    ref: "ERISA §404(a) prudence; §404(c)"
  },
  {
    id: "REC-029",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "employer-plan-types",
    difficulty: 1,
    stem: "A 403(b) plan is available to employees of:",
    choices: [
      "Public schools and 501(c)(3) tax-exempt organizations",
      "Any for-profit corporation",
      "State and local governments only",
      "Sole proprietors with no employees"
    ],
    answer: 0,
    explanation: "403(b) (tax-sheltered annuity) plans are for employees of public educational institutions and 501(c)(3) nonprofit organizations. For-profit companies use 401(k) plans, state and local governments commonly use 457(b) plans, and sole proprietors typically use SEP IRAs or solo 401(k)s.",
    ref: "IRC §403(b)"
  },
  {
    id: "REC-030",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "employer-plan-types",
    difficulty: 2,
    stem: "A self-employed consultant with no employees wants a retirement plan that is funded solely by employer contributions based on a percentage of her self-employment income and that involves minimal administrative work. Which plan best fits?",
    choices: [
      "403(b) plan",
      "SEP IRA",
      "457(b) plan",
      "Defined benefit pension plan"
    ],
    answer: 1,
    explanation: "A SEP IRA is funded only by employer contributions as a percentage of compensation and is simple and inexpensive to establish and administer. A 403(b) is for public schools and nonprofits, a 457(b) is for governmental and certain tax-exempt employers, and a defined benefit plan requires actuarial work and more administration.",
    ref: "IRC §408(k) SEP"
  },
  {
    id: "REC-031",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "employer-plan-types",
    difficulty: 3,
    stem: "A 58-year-old physician who owns a small practice has high, stable income and wants to shelter the largest possible amount of income for retirement over the next seven years. Which type of plan is most likely to permit the largest deductible contributions on her behalf?",
    choices: [
      "SEP IRA",
      "SIMPLE IRA",
      "Roth IRA",
      "Defined benefit pension plan"
    ],
    answer: 3,
    explanation: "A defined benefit plan promises a specified benefit, and contributions are actuarially calculated to fund it; for an older, highly paid owner with a short time to retirement, required contributions can far exceed defined contribution limits. SEP and SIMPLE contributions are capped by defined contribution rules, and Roth IRA contributions are not deductible.",
    ref: "Defined benefit vs. defined contribution plans; IRC §415"
  },
  {
    id: "REC-032",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "account-ownership-types",
    difficulty: 1,
    stem: "A husband and wife own a brokerage account as joint tenants with right of survivorship (JTWROS). When the husband dies, his interest in the account:",
    choices: [
      "Passes automatically to his wife as the surviving tenant",
      "Passes through probate according to the terms of his will",
      "Passes to his estate and then to his children",
      "Must be sold and the proceeds distributed to his heirs"
    ],
    answer: 0,
    explanation: "With JTWROS, the deceased tenant's interest passes automatically to the surviving tenant(s) by operation of law, outside of probate and regardless of the will. Passing the interest to the decedent's estate describes tenancy in common.",
    ref: "Joint tenancy with right of survivorship"
  },
  {
    id: "REC-033",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "account-ownership-types",
    difficulty: 2,
    stem: "Two unrelated business partners want to open a joint brokerage account. One will contribute 70% of the funds and the other 30%, and each wants his share to pass to his own heirs at death. Which form of ownership is most appropriate?",
    choices: [
      "Joint tenants with right of survivorship",
      "Community property",
      "Tenancy by the entirety",
      "Tenants in common"
    ],
    answer: 3,
    explanation: "Tenants in common allows unequal ownership interests, and at death each tenant's share passes to his estate rather than to the other owner. JTWROS would pass the deceased partner's interest to the surviving partner, and community property and tenancy by the entirety are available only to married couples.",
    ref: "Tenancy in common"
  },
  {
    id: "REC-034",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "utma-ugma",
    difficulty: 1,
    stem: "Which of the following statements about an UTMA custodial account is correct?",
    choices: [
      "The donor may revoke the gift at any time before the minor reaches majority",
      "One account may name several minors as beneficial owners",
      "Gifts to the account are irrevocable and belong to the minor",
      "The account's income is always taxed at the custodian's tax rate"
    ],
    answer: 2,
    explanation: "Gifts to an UTMA/UGMA account are irrevocable and the assets are owned by the minor, whose Social Security number is on the account. Each account has one custodian and one minor, and income is reported under the minor's SSN (the kiddie tax may apply parent's rates to some unearned income, but not the custodian's rate as such).",
    ref: "Uniform Transfers to Minors Act"
  },
  {
    id: "REC-035",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "utma-ugma",
    difficulty: 2,
    stem: "The custodian of an UGMA account for her 10-year-old nephew may NOT:",
    choices: [
      "Purchase municipal bonds in the account",
      "Reinvest the account's dividends",
      "Purchase shares of a large-cap mutual fund",
      "Buy securities on margin in the account"
    ],
    answer: 3,
    explanation: "Custodial accounts must be cash accounts; margin is not permitted because the custodian must manage the assets prudently for the minor and a minor cannot be bound by a margin agreement. Buying mutual funds or bonds and reinvesting dividends are ordinary prudent actions.",
    ref: "UGMA/UTMA custodial account rules; prudent person standard"
  },
  {
    id: "REC-036",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "trusts-revocable-irrevocable",
    difficulty: 1,
    stem: "A client establishes a revocable living trust and retitles her investment accounts into it. Which is a primary benefit of this arrangement?",
    choices: [
      "The trust assets are removed from her taxable estate",
      "She can no longer change the trust's terms",
      "The trust's income is no longer taxable to her",
      "The trust assets avoid probate at her death"
    ],
    answer: 3,
    explanation: "Assets properly titled in a revocable living trust pass to beneficiaries without probate. Because the grantor keeps control and can amend or revoke the trust, the assets remain in her taxable estate and the income is still taxed to her.",
    ref: "Revocable living trusts"
  },
  {
    id: "REC-037",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "trusts-revocable-irrevocable",
    difficulty: 2,
    stem: "A wealthy client wants to move rapidly appreciating assets out of his taxable estate and is willing to give up control of them permanently. Which arrangement best accomplishes this goal?",
    choices: [
      "An irrevocable trust",
      "A revocable living trust",
      "A transfer-on-death registration",
      "Retitling the assets as JTWROS with his spouse"
    ],
    answer: 0,
    explanation: "Transferring assets to an irrevocable trust generally removes them, and their future appreciation, from the grantor's estate because he gives up ownership and control (the transfer may be a taxable gift). Revocable trusts and TOD registrations avoid probate but leave assets in the estate, and JTWROS with a spouse does not remove them from the couple's combined estates.",
    ref: "Irrevocable trusts; estate and gift tax concepts"
  },
  {
    id: "REC-038",
    domain: "REC",
    topic: "Client Profile & Behavioral Finance",
    concept: "behavioral-finance-biases",
    difficulty: 1,
    stem: "A client refuses to sell a stock that has dropped 40% because selling would 'make the loss real,' even though he agrees the company's prospects have deteriorated. This behavior best illustrates:",
    choices: ["Loss aversion", "Herd mentality", "Overconfidence", "Recency bias"],
    answer: 0,
    explanation: "Loss aversion is the tendency to feel losses more strongly than equivalent gains, leading investors to hold losers to avoid realizing a loss. Herd mentality is following the crowd, overconfidence is overrating one's own skill, and recency bias is overweighting recent events.",
    ref: "Behavioral finance: loss aversion"
  },
  {
    id: "REC-039",
    domain: "REC",
    topic: "Client Profile & Behavioral Finance",
    concept: "behavioral-finance-biases",
    difficulty: 2,
    stem: "A stock that traded at $120 earlier in the year now trades at $70. A client insists it is a bargain because 'it was $120 just a few months ago,' even though analysts have cut earnings estimates in half. Which bias is the client exhibiting?",
    choices: ["Mental accounting", "Anchoring", "Herd mentality", "Loss aversion"],
    answer: 1,
    explanation: "Anchoring is relying too heavily on an initial reference point (here, the $120 price) and failing to adjust for new information. Mental accounting involves treating money differently based on arbitrary categories, and herd mentality involves following what others are doing.",
    ref: "Behavioral finance: anchoring"
  },
  {
    id: "REC-040",
    domain: "REC",
    topic: "Client Profile & Behavioral Finance",
    concept: "behavioral-finance-biases",
    difficulty: 2,
    stem: "After three consecutive years of strong stock market returns, a conservative client asks to move her entire portfolio into equities, saying 'stocks just keep going up.' Which behavioral bias is most evident?",
    choices: ["Loss aversion", "Mental accounting", "Recency bias", "Anchoring"],
    answer: 2,
    explanation: "Recency bias is overweighting recent experience and extrapolating it into the future. Loss aversion would make her more cautious, not less, and mental accounting and anchoring concern categorizing money and fixating on a reference point.",
    ref: "Behavioral finance: recency bias"
  },
  {
    id: "REC-041",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "efficient-market-hypothesis",
    difficulty: 2,
    stem: "If markets are semi-strong form efficient, which of the following is TRUE?",
    choices: [
      "Technical analysis can produce consistent excess returns, but fundamental analysis cannot",
      "Neither technical nor fundamental analysis can consistently produce excess returns, although material nonpublic information might",
      "Not even material nonpublic (insider) information can produce excess returns",
      "Active managers will consistently outperform passive index funds"
    ],
    answer: 1,
    explanation: "Semi-strong form efficiency holds that prices reflect all publicly available information, including past prices, so neither technical nor fundamental analysis provides a consistent edge; only nonpublic information could. The claim that even insider information is useless describes the strong form.",
    ref: "Efficient market hypothesis"
  },
  {
    id: "REC-042",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "efficient-market-hypothesis",
    difficulty: 3,
    stem: "An adviser believes that studying past price and volume charts cannot produce excess returns, but that careful analysis of financial statements and industry conditions can. This view is consistent with which theory?",
    choices: [
      "Strong form of the efficient market hypothesis",
      "Semi-strong form of the efficient market hypothesis",
      "Weak form of the efficient market hypothesis",
      "The capital asset pricing model"
    ],
    answer: 2,
    explanation: "The weak form holds that current prices reflect all past price and volume data, making technical analysis useless, while leaving room for fundamental analysis to add value. The semi-strong and strong forms would also rule out gains from public fundamental information.",
    ref: "Efficient market hypothesis (weak form)"
  },
  {
    id: "REC-043",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "asset-allocation-styles",
    difficulty: 2,
    stem: "An adviser maintains a long-term policy mix of 60% stocks and 40% bonds for a client but temporarily shifts to 70% stocks because she expects equities to outperform over the next several months. This is an example of:",
    choices: [
      "Tactical asset allocation",
      "Strategic asset allocation",
      "Passive indexing",
      "A constant-ratio plan"
    ],
    answer: 0,
    explanation: "Tactical asset allocation makes short-term departures from the long-term (strategic) mix to exploit expected market conditions. Strategic allocation is the long-term policy mix itself, and a constant-ratio plan would rebalance back to fixed percentages rather than deviate from them.",
    ref: "Strategic vs. tactical asset allocation"
  },
  {
    id: "REC-044",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "asset-allocation-styles",
    difficulty: 1,
    stem: "A client's strategic allocation is 60% stocks and 40% bonds. After a strong stock market rally, the portfolio has drifted to 70% stocks and 30% bonds. Rebalancing to the target would require:",
    choices: [
      "Buying more stocks and selling bonds",
      "Moving the entire portfolio to cash",
      "Leaving the portfolio alone so the winners can keep running",
      "Selling stocks and buying bonds"
    ],
    answer: 3,
    explanation: "Rebalancing restores the target weights, which here means selling the overweighted asset class (stocks) and buying the underweighted one (bonds). This also keeps the portfolio's risk level consistent with the client's profile.",
    ref: "Rebalancing to strategic allocation"
  },
  {
    id: "REC-045",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "formula-investing",
    difficulty: 2,
    stem: "A client invests $300 per month in a no-load mutual fund for three months. The share prices on the purchase dates are $10, $15, and $20. Which statement is correct?",
    choices: [
      "The average cost per share equals the average price of $15.00",
      "The average cost per share is about $13.85, below the average price of $15.00",
      "The average cost per share is about $16.15, above the average price of $15.00",
      "The client purchased a total of 60 shares"
    ],
    answer: 1,
    explanation: "Dollar-cost averaging buys 30 + 20 + 15 = 65 shares for $900, an average cost of $900 / 65 = about $13.85, while the average price is ($10 + $15 + $20) / 3 = $15.00. Fixed-dollar purchases buy more shares when prices are low, so average cost is below average price when prices fluctuate.",
    ref: "Dollar-cost averaging"
  },
  {
    id: "REC-046",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "formula-investing",
    difficulty: 2,
    stem: "A client's plan is to keep exactly $50,000 invested in an equity fund at all times. When the equity holding rises above $50,000, the excess is sold and moved to a money market fund; when it falls below $50,000, money is moved from the money market fund to buy more equities. This is a:",
    choices: [
      "Constant-ratio plan",
      "Dollar-cost averaging plan",
      "Constant-dollar plan",
      "Tactical asset allocation"
    ],
    answer: 2,
    explanation: "A constant-dollar plan maintains a fixed dollar amount in the equity portion, selling on rises and buying on declines. A constant-ratio plan maintains a fixed percentage (such as 50/50) rather than a fixed dollar amount, and dollar-cost averaging invests a fixed amount at regular intervals.",
    ref: "Formula investing: constant-dollar plan"
  },
  {
    id: "REC-047",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "bond-portfolio-strategies",
    difficulty: 1,
    stem: "A client buys equal amounts of bonds maturing in each year from 1 through 10 years. As each bond matures, the proceeds are reinvested in a new 10-year bond. This strategy is known as:",
    choices: ["A barbell", "A bullet", "A ladder", "Immunization"],
    answer: 2,
    explanation: "A ladder staggers maturities evenly over time, which spreads out interest-rate and reinvestment risk and provides regular liquidity. A barbell concentrates in short and long maturities, and a bullet concentrates maturities around a single target date.",
    ref: "Bond laddering"
  },
  {
    id: "REC-048",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "bond-portfolio-strategies",
    difficulty: 2,
    stem: "A portfolio manager invests half of a bond portfolio in 1- and 2-year notes and the other half in 25- and 30-year bonds, with nothing in intermediate maturities. This strategy is a:",
    choices: ["Barbell", "Ladder", "Bullet", "Immunized portfolio"],
    answer: 0,
    explanation: "A barbell holds short-term and long-term bonds with little or nothing in between, combining the liquidity of short maturities with the higher yields of long maturities. A ladder spreads maturities evenly, and a bullet clusters them around one date.",
    ref: "Barbell strategy"
  },
  {
    id: "REC-049",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "bond-portfolio-strategies",
    difficulty: 3,
    stem: "A client must fund a $250,000 obligation due in exactly eight years and wants to minimize the risk that interest rate changes will leave her short of that amount. Which approach most directly achieves this goal?",
    choices: [
      "Buying long-term 30-year bonds for their higher yield",
      "Buying zero-coupon Treasuries maturing in eight years, or building a bond portfolio with a duration of eight years",
      "Building a barbell of 1-year and 30-year bonds",
      "Buying a high-coupon bond fund with an average maturity of eight years"
    ],
    answer: 1,
    explanation: "Immunization matches the portfolio's duration to the time horizon so that price risk and reinvestment risk offset; a zero-coupon bond maturing on the target date (duration equals maturity) eliminates reinvestment risk entirely. A high-coupon portfolio with an eight-year average maturity has a duration shorter than eight years and is not matched, and 30-year bonds or a barbell carry substantial price risk at the horizon.",
    ref: "Bond immunization / duration matching"
  },
  {
    id: "REC-050",
    domain: "REC",
    topic: "Trading & Orders",
    concept: "order-types",
    difficulty: 1,
    stem: "A client sold short 200 shares of XYZ at $50. To protect against a large loss if the stock price rises, the client should enter a:",
    choices: [
      "Sell stop order at $45",
      "Buy limit order at $45",
      "Buy stop order at $55",
      "Sell limit order at $55"
    ],
    answer: 2,
    explanation: "A short seller loses money as the price rises, so a buy stop placed above the market at $55 becomes a market order to buy (cover) if the stock trades at or above $55, limiting the loss. A buy limit below the market would be used to lock in a profit, and sell orders do not close a short position.",
    ref: "Stop orders; protecting short positions"
  },
  {
    id: "REC-051",
    domain: "REC",
    topic: "Trading & Orders",
    concept: "order-types",
    difficulty: 3,
    stem: "A client owns a stock trading at $55 and enters a sell stop-limit order with a stop price of $52 and a limit price of $51. Overnight, negative news causes the stock to open at $48, and it trades between $46 and $49 for the rest of the day. What happens to the order?",
    choices: [
      "It is executed at $48 as a market order",
      "It is executed at $52, the stop price",
      "It is executed at $51, the limit price",
      "It is triggered, but it is not executed because the stock never traded at $51 or higher after the trigger"
    ],
    answer: 3,
    explanation: "Trading at or below $52 triggers the order, but it becomes a limit order to sell at $51 or better (higher); since the stock never traded at $51 or above, it does not execute. A plain sell stop would have become a market order and filled near $48, which is the trade-off between the two order types.",
    ref: "Stop-limit orders"
  },
  {
    id: "REC-052",
    domain: "REC",
    topic: "Options Strategies",
    concept: "options-strategies",
    difficulty: 2,
    stem: "A client owns 1,000 shares of a stable blue-chip stock. She expects the price to stay roughly flat over the next several months and wants to generate additional income from the position. Which strategy best fits?",
    choices: [
      "Buy put options on the stock",
      "Buy call options on the stock",
      "Sell the stock short against the box",
      "Write (sell) covered calls on the stock"
    ],
    answer: 3,
    explanation: "Writing covered calls collects premium income on a stock the client already owns and is best suited to a neutral to slightly bullish outlook; the trade-off is that upside is capped at the strike price. Buying puts or calls costs premium rather than generating income.",
    ref: "Covered call writing"
  },
  {
    id: "REC-053",
    domain: "REC",
    topic: "Options Strategies",
    concept: "options-strategies",
    difficulty: 2,
    stem: "A client has a large unrealized gain in a stock. He fears a near-term decline but wants to keep the stock's upside potential and does not want to sell now. Which strategy is most appropriate?",
    choices: [
      "Buy put options on the stock",
      "Write covered calls on the stock",
      "Buy call options on the stock",
      "Write uncovered puts on the stock"
    ],
    answer: 0,
    explanation: "A protective (long) put sets a floor under the stock's value for the cost of the premium while preserving upside. Covered calls provide only limited downside protection (the premium) and cap the upside, and writing puts adds to downside exposure rather than hedging it.",
    ref: "Protective puts / hedging"
  },
  {
    id: "REC-054",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "client-profile-suitability",
    difficulty: 2,
    stem: "A 62-year-old widow has just received $600,000 in life insurance proceeds. She has no other significant savings, needs the money to supplement her Social Security income for the rest of her life, and says she 'couldn't sleep' if the account dropped sharply. Which recommendation is most suitable?",
    choices: [
      "An aggressive growth fund to maximize long-term appreciation",
      "A diversified portfolio emphasizing investment-grade bonds and dividend-paying blue-chip stocks",
      "Writing uncovered puts to generate high premium income",
      "Concentrating the proceeds in a single high-yield (junk) bond fund for maximum income"
    ],
    answer: 1,
    explanation: "Her profile calls for current income, preservation of capital, and low volatility, but with a long life expectancy she still needs some growth to offset inflation, which a diversified income-oriented portfolio provides. Aggressive growth, uncovered options, and concentration in junk bonds expose her to risks inconsistent with her low risk tolerance.",
    ref: "Suitability; client profile (KYC)"
  },
  {
    id: "REC-055",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "client-profile-suitability",
    difficulty: 1,
    stem: "A couple plans to use $80,000 for a home down payment in about 12 months. Which is the most suitable investment for these funds?",
    choices: [
      "A long-term growth stock fund",
      "A 20-year Treasury bond",
      "A money market fund or short-term Treasury bills",
      "A high-yield corporate bond fund"
    ],
    answer: 2,
    explanation: "A short time horizon and a known liquidity need call for preservation of principal and liquidity, which money market funds and T-bills provide. Stocks and high-yield bonds can lose value over a single year, and a 20-year Treasury has significant interest-rate (price) risk if sold before maturity.",
    ref: "Time horizon and liquidity needs"
  }
]);
