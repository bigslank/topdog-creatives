/* Series 65 question bank — Domain REC (part 5): Taxation, Retirement Planning, Ownership & Estates */
window.S65_QUESTIONS = (window.S65_QUESTIONS || []).concat([
  {
    id: "REC-266",
    domain: "REC",
    topic: "Taxation",
    concept: "capital-gains-holding-period",
    difficulty: 1,
    stem: "To qualify for long-term capital gain treatment, an investor must hold a security for:",
    choices: ["More than six months", "More than one year", "More than two years", "More than five years"],
    answer: 1,
    explanation: "A capital asset must be held for more than one year for the gain or loss to be long-term. Assets held one year or less produce short-term results. Six months, two years and five years are not the federal holding-period test for securities.",
    ref: "IRC capital gain holding period"
  },
  {
    id: "REC-267",
    domain: "REC",
    topic: "Taxation",
    concept: "capital-gains-holding-period",
    difficulty: 2,
    stem: "A client bought a stock on March 10 of last year and sold it at a profit on March 10 of this year. How is the gain classified?",
    choices: [
      "Long-term, because the stock was held for one full year",
      "Long-term, because the sale occurred in a different tax year than the purchase",
      "Short-term, because the stock was not held for more than one year",
      "Short-term, because gains on stock sold within two years are always short-term"
    ],
    answer: 2,
    explanation: "The holding period begins the day after the trade date, so selling on the one-year anniversary means the stock was held exactly one year, not more than one year. The gain is short-term; selling one day later would have made it long-term. Crossing into a new tax year does not matter.",
    ref: "Holding period rules"
  },
  {
    id: "REC-268",
    domain: "REC",
    topic: "Taxation",
    concept: "capital-gains-holding-period",
    difficulty: 1,
    stem: "A net short-term capital gain realized by an individual investor is taxed at:",
    choices: [
      "A flat 15% rate for all investors",
      "The same preferential rates that apply to qualified dividends",
      "Zero, if the proceeds are reinvested within 60 days",
      "The investor's ordinary income tax rates"
    ],
    answer: 3,
    explanation: "Net short-term capital gains are taxed as ordinary income at the investor's regular marginal rates. The preferential rates apply only to net long-term capital gains and qualified dividends. There is no rule that reinvesting proceeds eliminates the tax on a securities gain.",
    ref: "Short-term vs. long-term capital gains"
  },
  {
    id: "REC-269",
    domain: "REC",
    topic: "Taxation",
    concept: "capital-loss-netting",
    difficulty: 1,
    stem: "An individual whose capital losses exceed capital gains for the year may:",
    choices: [
      "Deduct up to $3,000 of the net loss against ordinary income, carrying any remainder forward indefinitely",
      "Deduct the entire net loss against ordinary income in the current year",
      "Deduct up to $3,000 of the net loss against ordinary income this year, with any remaining loss permanently lost",
      "Use the loss only against capital gains realized in the same year"
    ],
    answer: 0,
    explanation: "An individual's net capital loss can offset up to $3,000 of ordinary income per year, and unused losses carry forward indefinitely to future years. The full loss cannot be deducted at once, and the excess is not forfeited.",
    ref: "Capital loss deduction and carryforward"
  },
  {
    id: "REC-270",
    domain: "REC",
    topic: "Taxation",
    concept: "capital-loss-netting",
    difficulty: 3,
    stem: "This year a client realized a $12,000 long-term gain, a $4,000 long-term loss, a $9,000 short-term loss and a $2,000 short-term gain. What is her net result?",
    choices: [
      "An $8,000 long-term gain and a $7,000 deduction against ordinary income",
      "A $1,000 net short-term capital gain",
      "A $1,000 net long-term capital gain",
      "A $3,000 deduction against ordinary income"
    ],
    answer: 2,
    explanation: "Net within each category first: long-term is $12,000 - $4,000 = +$8,000, and short-term is $2,000 - $9,000 = -$7,000. Then net the two: $8,000 - $7,000 = a $1,000 net long-term capital gain. The short-term loss must offset the long-term gain; it cannot be deducted against ordinary income while a net gain remains.",
    ref: "Capital gain and loss netting"
  },
  {
    id: "REC-271",
    domain: "REC",
    topic: "Taxation",
    concept: "capital-loss-netting",
    difficulty: 3,
    stem: "This year a client has a $10,000 net capital loss and no other capital transactions. Next year she realizes a $2,000 long-term capital gain and no losses. Assuming ample ordinary income, how much capital loss carries forward into the third year?",
    choices: ["$5,000", "$4,000", "$0", "$2,000"],
    answer: 3,
    explanation: "Year 1: she deducts $3,000 against ordinary income and carries forward $7,000. Year 2: the $7,000 carryover first offsets the $2,000 gain, leaving a $5,000 net loss; she deducts $3,000 and carries forward $2,000. Choosing $5,000 forgets the second $3,000 deduction.",
    ref: "Capital loss carryforward"
  },
  {
    id: "REC-272",
    domain: "REC",
    topic: "Taxation",
    concept: "capital-loss-netting",
    difficulty: 2,
    stem: "A client has $15,000 of realized short-term capital gains this year and no losses. She also holds a stock with a $15,000 unrealized loss. If she sells the losing stock before year-end, what is the effect?",
    choices: [
      "The loss offsets the gains, eliminating $15,000 of gains that would otherwise be taxed at ordinary income rates",
      "Only $3,000 of the loss can be used this year",
      "The loss can offset only long-term gains, so it must be carried forward",
      "The loss reduces her ordinary income by $15,000 this year, but the $15,000 of short-term gains remain fully taxable"
    ],
    answer: 0,
    explanation: "Capital losses offset capital gains dollar for dollar without limit; the $3,000 cap applies only to net losses deducted against ordinary income. Whether the loss is short- or long-term, it nets against the short-term gains after the category netting, so harvesting it wipes out gains that would have been taxed at ordinary rates.",
    ref: "Tax-loss harvesting; netting rules"
  },
  {
    id: "REC-273",
    domain: "REC",
    topic: "Taxation",
    concept: "cost-basis-methods",
    difficulty: 1,
    stem: "An investor bought shares of the same stock at several different times and prices. If she sells some of the shares without identifying which lots are being sold, the IRS generally assumes:",
    choices: [
      "The most recently purchased shares were sold first",
      "The highest-cost shares were sold first",
      "The first shares purchased were sold first",
      "The shares sold have the average cost of all shares owned"
    ],
    answer: 2,
    explanation: "When specific shares are not identified, the default method for stock is first-in, first-out (FIFO). In a rising market FIFO usually produces the largest gain because the oldest shares tend to have the lowest basis. Selecting high-cost lots requires specific identification.",
    ref: "Cost basis methods: FIFO default"
  },
  {
    id: "REC-274",
    domain: "REC",
    topic: "Taxation",
    concept: "cost-basis-methods",
    difficulty: 2,
    stem: "A client owns three 100-share lots of a stock bought at $30, $50 and $45, in that order, all held more than a year. She sells 100 shares at $55 and wants the smallest possible taxable gain. Which method and result should she use?",
    choices: [
      "First-in, first-out, producing a $2,500 gain",
      "Average cost, producing a $1,333 gain",
      "Specific identification of the $45 lot, producing a $1,000 gain",
      "Specific identification of the $50 lot, producing a $500 gain"
    ],
    answer: 3,
    explanation: "Specific identification lets the investor choose which lot is sold, so selecting the highest-cost ($50) lot gives ($55 - $50) x 100 = $500. FIFO sells the $30 lot for a $2,500 gain, and the $45 lot gives $1,000. Average cost is generally available for mutual fund and reinvestment-plan shares, not ordinary stock lots, and would not minimize the gain anyway.",
    ref: "Specific identification method"
  },
  {
    id: "REC-275",
    domain: "REC",
    topic: "Taxation",
    concept: "cost-basis-methods",
    difficulty: 2,
    stem: "The average cost method of determining cost basis is most commonly used for:",
    choices: [
      "Mutual fund shares, especially those accumulated through reinvested distributions",
      "Treasury bills held to maturity",
      "Shares received as a gift",
      "Inherited shares"
    ],
    answer: 0,
    explanation: "Average cost is a basis method designed for mutual fund shares (and dividend reinvestment plan shares), where many small purchases from reinvested distributions make lot tracking burdensome. Gifted shares use the donor's carryover basis rules, and inherited shares generally take the value at the date of death.",
    ref: "Cost basis methods: average cost"
  },
  {
    id: "REC-276",
    domain: "REC",
    topic: "Taxation",
    concept: "wash-sale-rule",
    difficulty: 2,
    stem: "On June 1 a client sells 200 shares of a stock for a $4,000 gain and buys the same stock back on June 10. What is the tax consequence?",
    choices: [
      "The gain is disallowed under the wash sale rule",
      "The $4,000 gain is taxable; the wash sale rule applies only to losses",
      "The gain is deferred and subtracted from the cost basis of the new shares",
      "The gain is automatically treated as long-term"
    ],
    answer: 1,
    explanation: "The wash sale rule disallows losses, not gains, when substantially identical securities are bought within 30 days before or after the sale. A gain is recognized and taxed whenever the stock is sold, regardless of a quick repurchase. Its character (short- or long-term) depends on how long the original shares were held.",
    ref: "Wash sale rule (losses only)"
  },
  {
    id: "REC-277",
    domain: "REC",
    topic: "Taxation",
    concept: "qualified-dividends",
    difficulty: 2,
    stem: "Which of the following distributions is LEAST likely to be taxed at qualified dividend rates?",
    choices: [
      "A dividend on domestic common stock held for two years",
      "Qualified dividend income passed through by a stock mutual fund",
      "Ordinary dividends paid by a real estate investment trust",
      "A dividend on domestic preferred stock held for three years"
    ],
    answer: 2,
    explanation: "Most REIT dividends are not qualified because the REIT generally pays no corporate tax on income it distributes; they are taxed as ordinary income. Dividends from domestic corporations that meet the holding-period test, including preferred stock and amounts a fund reports as qualified, receive the preferential rates.",
    ref: "Qualified dividends; REIT distributions"
  },
  {
    id: "REC-278",
    domain: "REC",
    topic: "Taxation",
    concept: "interest-income-taxation",
    difficulty: 1,
    stem: "Interest earned on U.S. Treasury notes and bonds is:",
    choices: [
      "Exempt from federal income tax but taxable by the states and their local governments",
      "Taxable by the federal government but exempt from state and local income tax",
      "Exempt from both federal and state income tax",
      "Taxable at both the federal and state levels"
    ],
    answer: 1,
    explanation: "Treasury interest is subject to federal income tax but exempt from state and local income taxes. It is the mirror image of municipal bond interest, which is generally exempt federally. This state exemption makes Treasuries relatively more attractive to residents of high-tax states.",
    ref: "Taxation of Treasury interest"
  },
  {
    id: "REC-279",
    domain: "REC",
    topic: "Taxation",
    concept: "interest-income-taxation",
    difficulty: 2,
    stem: "A resident of State A, which has a state income tax, buys a general obligation bond issued by a city in State B. The interest is generally:",
    choices: [
      "Exempt from federal income tax but subject to State A income tax",
      "Exempt from both federal and State A income tax",
      "Taxable for federal purposes but exempt from State A's income tax",
      "Taxable both federally and by State A"
    ],
    answer: 0,
    explanation: "Municipal bond interest is generally exempt from federal income tax. States typically exempt interest only on their own in-state issues, so a State A resident usually owes State A tax on an out-of-state municipal bond. Buying in-state bonds would make the interest 'double tax-exempt.'",
    ref: "Municipal bond interest; state taxation"
  },
  {
    id: "REC-280",
    domain: "REC",
    topic: "Taxation",
    concept: "interest-income-taxation",
    difficulty: 3,
    stem: "A client bought a $10,000 municipal bond at par in its original offering. After three years of collecting interest, she sells the bond for $11,000 because rates have fallen. What are the federal tax consequences?",
    choices: [
      "Both the interest and the $1,000 gain are federally tax-exempt",
      "The interest is taxable, but the $1,000 gain is exempt",
      "The interest is tax-exempt, and the $1,000 is taxed as ordinary income in the year of the sale",
      "The interest is federally tax-exempt, but the $1,000 is a taxable long-term capital gain"
    ],
    answer: 3,
    explanation: "The tax exemption applies only to a municipal bond's interest. A profit from selling the bond above its basis is a capital gain, here long-term because it was held more than a year. Many investors wrongly assume everything about a municipal bond is tax-free.",
    ref: "Municipal bonds: capital gains are taxable"
  },
  {
    id: "REC-281",
    domain: "REC",
    topic: "Taxation",
    concept: "tax-equivalent-yield",
    difficulty: 1,
    stem: "All else being equal, which investor would find a municipal bond's tax-equivalent yield to be HIGHEST?",
    choices: [
      "A tax-exempt charitable foundation",
      "An investor in the 12% federal bracket in a state with no income tax",
      "An investor in the highest federal bracket who lives in the issuing state, which taxes income",
      "An investor in a middle federal bracket who lives in a different state that also taxes income"
    ],
    answer: 2,
    explanation: "Tax-equivalent yield equals the municipal yield divided by (1 - tax rate), so the higher the tax rate avoided, the higher the TEY. An in-state resident in the top bracket avoids both federal and state tax. A tax-exempt foundation gains nothing from tax-free interest.",
    ref: "Tax-equivalent yield"
  },
  {
    id: "REC-282",
    domain: "REC",
    topic: "Taxation",
    concept: "tax-structures",
    difficulty: 1,
    stem: "A tax whose rate increases as the amount subject to tax increases is a:",
    choices: ["Regressive tax", "Flat tax", "Progressive tax", "Excise tax"],
    answer: 2,
    explanation: "A progressive tax applies higher rates to higher levels of income or wealth, as the federal income tax brackets do. A flat tax applies one rate to everyone. A regressive tax takes a larger percentage of income from lower-income people.",
    ref: "Progressive, flat and regressive taxes"
  },
  {
    id: "REC-283",
    domain: "REC",
    topic: "Taxation",
    concept: "tax-structures",
    difficulty: 2,
    stem: "Which of the following is generally considered a regressive tax?",
    choices: ["Federal income tax", "Sales tax", "Federal estate tax", "Federal gift tax"],
    answer: 1,
    explanation: "A sales tax charges everyone the same rate on purchases, so it takes a larger share of a lower-income person's income, who spends more of what he earns. That makes it regressive. Federal income, estate and gift taxes use graduated rates and are progressive.",
    ref: "Regressive taxes"
  },
  {
    id: "REC-284",
    domain: "REC",
    topic: "Taxation",
    concept: "tax-structures",
    difficulty: 2,
    stem: "Which of the following taxes are generally considered progressive?\nI. Federal income tax\nII. Federal estate tax\nIII. Gasoline tax\nIV. Sales tax",
    choices: ["I and III only", "II and IV only", "III and IV only", "I and II only"],
    answer: 3,
    explanation: "The federal income tax and the federal estate tax both apply higher rates to larger amounts, making them progressive. Gasoline (excise) and sales taxes are charged at the same rate regardless of income and are considered regressive.",
    ref: "Progressive vs. regressive taxes"
  },
  {
    id: "REC-285",
    domain: "REC",
    topic: "Taxation",
    concept: "marginal-vs-effective-rate",
    difficulty: 1,
    stem: "The tax rate that applies to the next dollar of a taxpayer's income is the:",
    choices: ["Marginal tax rate", "Effective tax rate", "Average tax rate", "Flat tax rate"],
    answer: 0,
    explanation: "The marginal rate is the rate on the last (or next) dollar earned, which is the bracket the taxpayer's top income falls in. The effective, or average, rate is total tax divided by total income and is lower than the marginal rate in a progressive system.",
    ref: "Marginal vs. effective tax rate"
  },
  {
    id: "REC-286",
    domain: "REC",
    topic: "Taxation",
    concept: "marginal-vs-effective-rate",
    difficulty: 3,
    stem: "Assume a simplified tax system: 10% on the first $20,000 of taxable income, 20% on the next $30,000, and 30% on income above $50,000. A client has $80,000 of taxable income. What are her marginal and effective tax rates?",
    choices: [
      "30% marginal; 21.25% effective",
      "21.25% marginal; 30% effective",
      "30% marginal; 30% effective",
      "20% marginal; 21.25% effective"
    ],
    answer: 0,
    explanation: "Tax = 10% x $20,000 ($2,000) + 20% x $30,000 ($6,000) + 30% x $30,000 ($9,000) = $17,000. Effective rate = $17,000 / $80,000 = 21.25%. Her top dollars fall in the 30% bracket, so her marginal rate is 30%; only the income above $50,000 is taxed at 30%.",
    ref: "Marginal and effective rates (calculation)"
  },
  {
    id: "REC-287",
    domain: "REC",
    topic: "Taxation",
    concept: "marginal-vs-effective-rate",
    difficulty: 2,
    stem: "When estimating the after-tax return of an additional taxable bond investment for a client, an adviser should generally use the client's:",
    choices: [
      "Effective tax rate, because it reflects total taxes paid",
      "Lowest bracket rate, because all taxpayers pay that rate",
      "State tax rate only, because federal taxes are the same for every taxpayer",
      "Marginal tax rate, because the added income will be taxed at that rate"
    ],
    answer: 3,
    explanation: "New income is stacked on top of existing income, so it is taxed at the client's marginal rate. Using the lower effective rate would overstate the after-tax return. This is also why the tax-equivalent yield formula uses the marginal rate.",
    ref: "Marginal rate in investment decisions"
  },
  {
    id: "REC-288",
    domain: "REC",
    topic: "Taxation",
    concept: "inherited-vs-gifted-basis",
    difficulty: 3,
    stem: "A father gives his daughter stock that cost him $30,000 and is worth $20,000 on the date of the gift. She later sells it for $15,000. What is her result?",
    choices: ["A $15,000 capital loss", "A $5,000 capital loss", "No gain or loss", "A $10,000 capital loss"],
    answer: 1,
    explanation: "When gifted property is worth less than the donor's basis at the time of the gift, the recipient's basis for figuring a loss is the lower fair market value at the gift date, $20,000. Selling at $15,000 produces a $5,000 loss. The donor's $10,000 of built-in loss cannot be transferred by gift, so gifting depreciated stock is usually a poor strategy; the donor should sell it and gift cash.",
    ref: "Gifted property basis (loss rule)"
  },
  {
    id: "REC-289",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "estate-gift-tax-concepts",
    difficulty: 1,
    stem: "A husband dies and leaves his entire estate to his wife, who is a U.S. citizen. How much federal estate tax is due at his death?",
    choices: [
      "None, because of the unlimited marital deduction",
      "Tax on any amount above the annual gift exclusion",
      "Tax on the full estate, payable by the wife",
      "Tax that is deferred until the wife remarries"
    ],
    answer: 0,
    explanation: "The unlimited marital deduction allows any amount to pass to a U.S. citizen spouse free of federal estate (and gift) tax. It defers rather than eliminates tax, because the assets may be taxed in the surviving spouse's estate. The annual gift exclusion is a separate concept.",
    ref: "Unlimited marital deduction"
  },
  {
    id: "REC-290",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "estate-gift-tax-concepts",
    difficulty: 2,
    stem: "When a taxable gift is made, who is generally responsible for paying any federal gift tax due?",
    choices: [
      "The recipient of the gift",
      "The recipient and the donor equally",
      "The donor",
      "The custodian of the account receiving the gift"
    ],
    answer: 2,
    explanation: "Federal gift tax is imposed on the donor, not the recipient. In practice, lifetime taxable gifts are usually first applied against the donor's unified credit, so tax may not actually be paid until that credit is used up. The recipient generally owes no income tax on receiving a gift.",
    ref: "Federal gift tax"
  },
  {
    id: "REC-291",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "estate-gift-tax-concepts",
    difficulty: 3,
    stem: "Which of the following are included in a decedent's gross estate?\nI. A life insurance policy on her own life that she owned\nII. Her half of a brokerage account owned with her husband as JTWROS\nIII. Assets she placed in an irrevocable trust 10 years ago, retaining no interest or control\nIV. Assets in her revocable living trust",
    choices: ["I and III only", "I, II and IV only", "II and III only", "I, II, III and IV"],
    answer: 1,
    explanation: "Life insurance the decedent owned on her own life, her share of jointly held property, and revocable trust assets she controlled are all included in her gross estate (the spousal share may then qualify for the marital deduction). Assets given to an irrevocable trust years earlier with no retained interest are generally outside the estate, which is the main estate-planning reason to use one.",
    ref: "Gross estate inclusions"
  },
  {
    id: "REC-292",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "estate-gift-tax-concepts",
    difficulty: 3,
    stem: "A married couple wants to make annual gifts to their grandchild. If they elect gift splitting, they may:",
    choices: [
      "Avoid filing any gift tax return",
      "Deduct the gifts on their income tax return",
      "Shift any resulting gift tax liability from themselves to the grandchild who receives the gifts",
      "Treat a gift by one spouse as made half by each, doubling the annual exclusion amount"
    ],
    answer: 3,
    explanation: "Gift splitting lets spouses treat a gift from either of them as made one-half by each, so together they can give twice the per-donee annual exclusion amount without using their lifetime credit. The election is made on a gift tax return, so filing is still required. Gifts to individuals are not income-tax deductible.",
    ref: "Gift splitting; annual exclusion"
  },
  {
    id: "REC-293",
    domain: "REC",
    topic: "Taxation",
    concept: "pass-through-vs-corporate-taxation",
    difficulty: 1,
    stem: "Double taxation of business earnings is a characteristic of which business structure?",
    choices: ["S corporation", "C corporation", "Limited partnership", "Sole proprietorship"],
    answer: 1,
    explanation: "A C corporation pays tax on its earnings, and shareholders pay tax again when those earnings are distributed as dividends. S corporations, partnerships and sole proprietorships are pass-through entities whose income is taxed only once, on the owners' returns.",
    ref: "C corporation taxation"
  },
  {
    id: "REC-294",
    domain: "REC",
    topic: "Taxation",
    concept: "pass-through-vs-corporate-taxation",
    difficulty: 2,
    stem: "A limited partner's share of a limited partnership's income and losses:",
    choices: [
      "Is taxed first at the partnership level and then taxed again to the partner when cash is distributed",
      "Is tax-free until the partnership is dissolved",
      "Flows through to the partner, who reports it on his own return whether or not cash is distributed",
      "Is taxed only when cash is actually distributed"
    ],
    answer: 2,
    explanation: "A partnership is a pass-through entity: it files an informational return and gives each partner a K-1 reporting his share of income, gains, losses and deductions. The partner owes tax on his share whether or not it is distributed. There is no entity-level income tax, so no double taxation.",
    ref: "Partnership flow-through taxation"
  },
  {
    id: "REC-295",
    domain: "REC",
    topic: "Taxation",
    concept: "pass-through-vs-corporate-taxation",
    difficulty: 3,
    stem: "Why do corporate investors often prefer preferred stock of other domestic corporations over corporate bonds with a similar pretax yield?",
    choices: [
      "The dividends-received deduction lets the corporation exclude part of the dividends from its taxable income",
      "Preferred dividends are tax-deductible to the issuing corporation",
      "Preferred stock has a higher claim than bonds in a liquidation",
      "Dividends received by corporations from other domestic corporations are entirely exempt from federal income tax"
    ],
    answer: 0,
    explanation: "A corporation that receives dividends from another domestic corporation can deduct a portion of them, so its after-tax yield on preferred stock is higher than on fully taxable bond interest. Only part of the dividend is excluded, not all of it. Dividends are not deductible to the issuer, and bonds rank ahead of preferred stock in liquidation.",
    ref: "Dividends-received deduction"
  },
  {
    id: "REC-296",
    domain: "REC",
    topic: "Taxation",
    concept: "annuity-taxation",
    difficulty: 2,
    stem: "A client wants to replace her nonqualified deferred annuity, which has a large deferred gain, with a lower-cost annuity from another insurer. To keep deferring tax on the gain, she should:",
    choices: [
      "Surrender the old contract and buy the new one within 60 days, as with a rollover",
      "Use a Section 1035 exchange directly between the insurance companies",
      "Roll the contract value into a Roth IRA",
      "Borrow against the old contract to fund the new one"
    ],
    answer: 1,
    explanation: "A Section 1035 exchange lets an annuity be exchanged for another annuity without recognizing the gain, and the old basis carries over. Surrendering the contract triggers ordinary income tax on the gain; there is no 60-day rollover for nonqualified annuities. The adviser should still weigh new surrender charges and whether the exchange benefits the client.",
    ref: "IRC Section 1035 exchange"
  },
  {
    id: "REC-297",
    domain: "REC",
    topic: "Taxation",
    concept: "annuity-taxation",
    difficulty: 2,
    stem: "A 55-year-old client takes a $20,000 withdrawal from a nonqualified deferred annuity whose value exceeds her cost basis by more than $20,000. Assuming no exception applies, the withdrawal is:",
    choices: [
      "A long-term capital gain",
      "A tax-free return of her contributions",
      "Ordinary income with no penalty, because penalties apply only to IRAs",
      "Ordinary income plus a 10% additional tax"
    ],
    answer: 3,
    explanation: "Withdrawals from a deferred annuity come out earnings first, so the full $20,000 is ordinary income. Because she is under 59 1/2, the taxable portion also incurs a 10% additional tax. Annuity gains are never capital gains.",
    ref: "Annuity withdrawals; early distribution penalty"
  },
  {
    id: "REC-298",
    domain: "REC",
    topic: "Taxation",
    concept: "life-insurance-taxation",
    difficulty: 1,
    stem: "The death benefit paid in a lump sum to the beneficiary of a life insurance policy is generally:",
    choices: [
      "Taxed as ordinary income to the beneficiary",
      "Taxed as a capital gain to the beneficiary",
      "Free of federal income tax to the beneficiary",
      "Taxable to the extent it exceeds the premiums paid"
    ],
    answer: 2,
    explanation: "Life insurance death proceeds are generally received income-tax free by the beneficiary. Note that income tax and estate tax are separate: if the insured owned the policy, the proceeds may still be included in the insured's gross estate.",
    ref: "Life insurance death benefit taxation"
  },
  {
    id: "REC-299",
    domain: "REC",
    topic: "Taxation",
    concept: "life-insurance-taxation",
    difficulty: 2,
    stem: "A client takes a loan against the cash value of his whole life policy, which is not a modified endowment contract. The loan proceeds are:",
    choices: [
      "Not taxable as long as the policy remains in force",
      "Taxable as ordinary income to the extent of the cash value growth",
      "Subject to a 10% penalty if he is under 59 1/2",
      "Taxable as a capital gain"
    ],
    answer: 0,
    explanation: "Policy loans from a non-MEC life policy are treated as debt, not income, so they are not taxable while the policy stays in force. If the policy lapses or is surrendered with a loan outstanding, any gain can become taxable. Loans from a MEC, by contrast, are taxed earnings first and may incur a penalty.",
    ref: "Life insurance policy loans"
  },
  {
    id: "REC-300",
    domain: "REC",
    topic: "Taxation",
    concept: "life-insurance-taxation",
    difficulty: 3,
    stem: "If a life insurance policy is classified as a modified endowment contract (MEC) because it was overfunded, then:",
    choices: [
      "The death benefit becomes taxable income to the beneficiary",
      "Withdrawals and loans are taxed earnings first and may be subject to a 10% penalty before age 59 1/2",
      "The cash value no longer grows tax-deferred",
      "The premiums become tax-deductible"
    ],
    answer: 1,
    explanation: "A MEC loses the favorable treatment of lifetime withdrawals and loans: they are taxed earnings first (LIFO), like a deferred annuity, with a 10% penalty generally applying before 59 1/2. The cash value still grows tax-deferred and the death benefit generally remains income-tax free. Premiums are never deductible for personal life insurance.",
    ref: "Modified endowment contracts"
  },
  {
    id: "REC-301",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "roth-vs-traditional-ira",
    difficulty: 1,
    stem: "Which requirement applies to contributions to BOTH traditional and Roth IRAs?",
    choices: [
      "The contributor must have dividend or interest income at least equal to the amount contributed",
      "The contributor must participate in an employer-sponsored plan",
      "The contributor's adjusted gross income must be below a set limit",
      "The contributor must have earned income, or a spouse with earned income when filing jointly"
    ],
    answer: 3,
    explanation: "Any IRA contribution requires earned (compensation) income, though a nonworking spouse can contribute based on the working spouse's income. Investment income does not count. Income limits restrict direct Roth contributions, but anyone with earned income can make a traditional IRA contribution (deductibility may be limited).",
    ref: "IRA eligibility: earned income"
  },
  {
    id: "REC-302",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "roth-vs-traditional-ira",
    difficulty: 2,
    stem: "A client participates in her employer's 401(k) and earns too much to contribute directly to a Roth IRA. Regarding IRAs, she may:",
    choices: [
      "Not contribute to any IRA",
      "Make fully deductible traditional IRA contributions regardless of her income",
      "Make nondeductible contributions to a traditional IRA",
      "Make direct Roth IRA contributions once she reaches age 59 1/2"
    ],
    answer: 2,
    explanation: "Anyone with earned income may contribute to a traditional IRA. Because she is covered by a workplace plan and has high income, the deduction is phased out, so her contribution would be nondeductible, but earnings still grow tax-deferred. Age does not remove the Roth income limits.",
    ref: "Traditional IRA deductibility rules"
  },
  {
    id: "REC-303",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "roth-conversion",
    difficulty: 1,
    stem: "A 45-year-old client converts her traditional IRA, funded entirely with deductible contributions, to a Roth IRA. The converted amount is:",
    choices: [
      "Tax-free, because Roth IRAs are funded with after-tax dollars",
      "Taxed as a long-term capital gain",
      "Taxed as ordinary income and subject to the 10% early withdrawal penalty because she is under age 59 1/2",
      "Taxed as ordinary income in the year of conversion, but not subject to the 10% penalty"
    ],
    answer: 3,
    explanation: "A Roth conversion is a taxable event: the pre-tax amount converted is added to ordinary income in the conversion year. The conversion itself is not subject to the 10% early distribution penalty, although withdrawing converted amounts within five years before 59 1/2 can be.",
    ref: "Roth IRA conversion"
  },
  {
    id: "REC-304",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "roth-conversion",
    difficulty: 2,
    stem: "A Roth IRA conversion is generally MOST attractive for a client who:",
    choices: [
      "Expects to be in a higher tax bracket in retirement and can pay the conversion tax with non-IRA funds",
      "Expects to be in a much lower tax bracket in retirement and must use IRA money to pay the conversion tax",
      "Plans to spend the entire account within the next year",
      "Is in the top bracket today and expects to be in the lowest bracket after retiring"
    ],
    answer: 0,
    explanation: "Converting means paying tax now at today's rate to get tax-free withdrawals later, which pays off when future rates will be higher. Paying the tax from outside funds keeps the full amount growing tax-free. Someone expecting a lower future bracket, or who needs the money soon, usually benefits less.",
    ref: "Roth conversion planning"
  },
  {
    id: "REC-305",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "roth-conversion",
    difficulty: 3,
    stem: "Which statement about Roth IRA conversions is TRUE under current law?",
    choices: [
      "Only clients whose income is below the Roth contribution limits may convert",
      "There is no income limit on who may convert a traditional IRA to a Roth IRA",
      "A conversion can be undone by recharacterizing it back to a traditional IRA",
      "Converted amounts are subject to required minimum distributions for the original owner"
    ],
    answer: 1,
    explanation: "Anyone may convert a traditional IRA to a Roth regardless of income; the income limits apply only to direct Roth contributions. Recharacterizing (undoing) a conversion is no longer permitted, so the decision is final. Roth IRAs have no lifetime RMDs for the original owner.",
    ref: "Roth conversions: eligibility and recharacterization"
  },
  {
    id: "REC-306",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "early-withdrawal-exceptions",
    difficulty: 1,
    stem: "Which of the following traditional IRA distributions to a 50-year-old owner would be subject to the 10% early withdrawal penalty?",
    choices: [
      "A distribution due to the owner's total and permanent disability",
      "A series of substantially equal periodic payments based on life expectancy",
      "A distribution used to pay off credit card debt",
      "A distribution used for qualified higher education expenses"
    ],
    answer: 2,
    explanation: "Paying off personal debt is not a recognized exception, so the withdrawal is taxed as ordinary income plus the 10% additional tax. Disability, substantially equal periodic payments and qualified higher education expenses are all exceptions to the penalty for IRAs, although the distributions are still taxable.",
    ref: "Early distribution penalty exceptions"
  },
  {
    id: "REC-307",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "early-withdrawal-exceptions",
    difficulty: 3,
    stem: "A 56-year-old client left her employer this year and needs $40,000 now. Her former employer's 401(k) permits partial withdrawals. Which approach avoids the 10% additional tax?",
    choices: [
      "Roll the entire 401(k) into an IRA, then withdraw $40,000 from the IRA",
      "Withdraw the $40,000 directly from the former employer's 401(k) plan",
      "Withdraw $40,000 from a traditional IRA she has held for years",
      "Convert the 401(k) to a Roth IRA and withdraw $40,000 of the converted amount"
    ],
    answer: 1,
    explanation: "Distributions from an employer plan after separating from service in or after the year the employee turns 55 are exempt from the 10% penalty. That exception applies only to the employer plan, not to IRAs, so rolling over first would forfeit it. Converted Roth amounts withdrawn within five years before 59 1/2 are also penalized.",
    ref: "Age-55 separation from service exception"
  },
  {
    id: "REC-308",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "early-withdrawal-exceptions",
    difficulty: 2,
    stem: "Which of the following is an exception to the 10% early distribution penalty for IRAs but NOT for 401(k) plans?",
    choices: [
      "Death of the account owner",
      "Total and permanent disability",
      "Substantially equal periodic payments",
      "Qualified higher education expenses"
    ],
    answer: 3,
    explanation: "The higher education exception (like the first-time homebuyer exception) applies to IRA distributions only. Death, disability and substantially equal periodic payments are exceptions for both IRAs and qualified plans. A client planning to use retirement money for tuition should know where the money sits.",
    ref: "IRA-only penalty exceptions"
  },
  {
    id: "REC-309",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "rollover-vs-transfer",
    difficulty: 2,
    stem: "A client changing jobs wants to move her 401(k) balance to an IRA without any income tax being withheld. She should request:",
    choices: [
      "A distribution check payable to her, to be deposited in an IRA within 60 days",
      "A direct rollover from the plan to the IRA custodian",
      "A hardship withdrawal",
      "A series of substantially equal periodic payments"
    ],
    answer: 1,
    explanation: "In a direct rollover the plan sends the money straight to the IRA custodian, so no 20% mandatory withholding applies. If the check is payable to her, the plan must withhold 20%, and she must replace that amount from other funds within 60 days to avoid tax on it.",
    ref: "Direct rollover vs. 20% withholding"
  },
  {
    id: "REC-310",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "rollover-vs-transfer",
    difficulty: 3,
    stem: "In March a client completed a 60-day indirect rollover from IRA A to IRA B. In August he took a check from IRA C, intending to deposit it in IRA D within 60 days. What is the result?",
    choices: [
      "The August distribution cannot be rolled over and is taxable, because the one-rollover-per-12-months limit applies to all of his IRAs combined",
      "The August rollover is allowed because it involves different IRAs",
      "The August rollover is allowed if completed within 30 days",
      "The March rollover is retroactively disqualified"
    ],
    answer: 0,
    explanation: "An individual may make only one indirect (60-day) IRA-to-IRA rollover in any 12-month period, counting all of his IRAs together. The August amount is a taxable distribution (plus penalty if he is under 59 1/2). He should have used a direct trustee-to-trustee transfer, which is not limited.",
    ref: "One-rollover-per-year rule"
  },
  {
    id: "REC-311",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "qualified-vs-nonqualified-plans",
    difficulty: 1,
    stem: "Which characteristic distinguishes a qualified retirement plan from a nonqualified plan?",
    choices: [
      "Qualified plans may be offered only to executives",
      "Nonqualified plans must cover all full-time employees",
      "Qualified plans may not favor highly compensated employees, and employer contributions are deductible when made",
      "Contributions to qualified plans are made with after-tax dollars and are never deductible by the employer or the employee"
    ],
    answer: 2,
    explanation: "Qualified plans meet IRS and ERISA requirements, including nondiscrimination and coverage rules; in return, employer contributions are deductible when made and growth is tax-deferred. Nonqualified plans may be offered selectively, such as to executives only, but the employer's deduction is generally delayed until the employee is taxed.",
    ref: "Qualified vs. nonqualified plans"
  },
  {
    id: "REC-312",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "qualified-vs-nonqualified-plans",
    difficulty: 2,
    stem: "A corporation wants to provide additional retirement benefits only to its five top executives, without offering them to other employees. Which arrangement is most appropriate?",
    choices: [
      "A 401(k) plan",
      "A defined benefit pension plan",
      "A SIMPLE IRA",
      "A nonqualified deferred compensation plan"
    ],
    answer: 3,
    explanation: "Because nonqualified plans are not subject to the nondiscrimination rules, they can be limited to a select group of executives. A 401(k), defined benefit plan or SIMPLE IRA must cover eligible employees broadly and cannot favor only top officers.",
    ref: "Nonqualified plans: selective coverage"
  },
  {
    id: "REC-313",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "qualified-vs-nonqualified-plans",
    difficulty: 2,
    stem: "Which of the following are features of qualified employer retirement plans?\nI. Contributions and earnings grow tax-deferred\nII. Plans of private employers are subject to ERISA's participation, vesting and fiduciary standards\nIII. The plan must meet IRS requirements such as coverage and vesting rules\nIV. The employer may limit participation to officers only",
    choices: ["I and II only", "I, II and III only", "II and IV only", "I, III and IV only"],
    answer: 1,
    explanation: "Qualified plans receive tax deferral in exchange for meeting IRS coverage, vesting and nondiscrimination rules, and private-sector plans are governed by ERISA. Limiting participation to officers would violate the nondiscrimination requirements; that is a feature of nonqualified plans.",
    ref: "Qualified plan requirements"
  },
  {
    id: "REC-314",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "defined-benefit-vs-contribution",
    difficulty: 1,
    stem: "In a traditional defined benefit pension plan, who bears the investment risk?",
    choices: [
      "Each participating employee",
      "The participants' beneficiaries",
      "The mutual funds offered in the plan",
      "The employer sponsoring the plan"
    ],
    answer: 3,
    explanation: "A defined benefit plan promises a specified retirement benefit, so if investments underperform the employer must contribute more to fund the promise. In a defined contribution plan, by contrast, the employee bears the investment risk because the benefit depends on the account's value.",
    ref: "Defined benefit plans"
  },
  {
    id: "REC-315",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "defined-benefit-vs-contribution",
    difficulty: 2,
    stem: "Which of the following is a characteristic of a defined contribution plan such as a 401(k) or profit-sharing plan?",
    choices: [
      "The retirement benefit depends on contributions made and the investment performance of the participant's individual account",
      "An actuary determines the annual contribution needed to fund the promised benefit, which depends on salary and years of service",
      "The employer guarantees a specified monthly benefit at retirement",
      "Benefits are insured by the Pension Benefit Guaranty Corporation"
    ],
    answer: 0,
    explanation: "Defined contribution plans specify the contribution, not the result, so each participant's benefit is whatever the individual account grows to. Actuarial funding calculations, guaranteed benefits and PBGC insurance are features of defined benefit plans.",
    ref: "Defined contribution plans"
  },
  {
    id: "REC-316",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "defined-benefit-vs-contribution",
    difficulty: 2,
    stem: "A defined benefit plan generally provides the greatest relative advantage to which employees?",
    choices: [
      "Young employees with many years until retirement",
      "Employees who want to direct their own investments",
      "Older, highly paid employees close to retirement",
      "Employees who expect to change jobs frequently"
    ],
    answer: 2,
    explanation: "Because the benefit must be funded over fewer remaining years, the plan contributes much more for older participants, which is why defined benefit plans appeal to older business owners seeking large deductions. Younger or mobile employees often fare better with portable defined contribution accounts they can direct themselves.",
    ref: "Defined benefit plan design"
  },
  {
    id: "REC-317",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "employer-plan-types",
    difficulty: 1,
    stem: "Which pairing of retirement plan and eligible participant is correct?",
    choices: [
      "Keogh (HR-10) plan: a W-2 employee of a large public corporation",
      "403(b) plan: an employee of a for-profit software company",
      "SIMPLE IRA: an employee of an employer with 5,000 workers",
      "457 plan: an employee of a city government"
    ],
    answer: 3,
    explanation: "457 plans are offered mainly by state and local governments. Keogh plans are for self-employed individuals and unincorporated businesses, 403(b) plans are for public schools and 501(c)(3) organizations, and SIMPLE IRAs are limited to employers with 100 or fewer employees.",
    ref: "457, 403(b), Keogh and SIMPLE eligibility"
  },
  {
    id: "REC-318",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "employer-plan-types",
    difficulty: 2,
    stem: "Which statement about SIMPLE IRA plans is correct?",
    choices: [
      "They may be adopted by employers of any size",
      "They are available to employers with 100 or fewer eligible employees, and the employer must make either matching or nonelective contributions",
      "They are funded solely by employer contributions",
      "Withdrawals in the first two years of participation are subject only to the standard 10% penalty"
    ],
    answer: 1,
    explanation: "SIMPLE IRAs are designed for small employers (100 or fewer employees) and combine employee salary deferrals with a required employer match or nonelective contribution. Early withdrawals during the first two years of participation face a 25% additional tax rather than 10%. A plan funded only by the employer describes a SEP.",
    ref: "SIMPLE IRA rules"
  },
  {
    id: "REC-319",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "employer-plan-types",
    difficulty: 3,
    stem: "A public school teacher wants to invest her 403(b) contributions in individual common stocks. Her adviser should explain that:",
    choices: [
      "403(b) assets are generally limited to annuities and mutual funds, so individual stocks are not permitted",
      "Individual stocks are permitted as long as each position is held for more than one year inside the 403(b) account",
      "403(b) assets may be invested only in fixed annuities",
      "Individual stocks are allowed if her school district approves them"
    ],
    answer: 0,
    explanation: "403(b) plans (tax-sheltered annuities) may invest in annuity contracts and in mutual funds held in custodial accounts; individual stocks are not permitted. Variable annuities are allowed, so fixed annuities are not the only choice. Employer approval cannot change this rule.",
    ref: "403(b) investment options"
  },
  {
    id: "REC-320",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "erisa-fiduciary",
    difficulty: 1,
    stem: "ERISA generally does NOT apply to:",
    choices: [
      "A 401(k) plan of a private corporation",
      "A defined benefit plan of a private manufacturer",
      "The retirement plans of state and local governments",
      "A profit-sharing plan of a private law firm"
    ],
    answer: 2,
    explanation: "ERISA governs private-sector employee benefit plans. Government plans (federal, state and local) and church plans are generally exempt. Plans of private corporations, manufacturers and law firms are covered by ERISA's reporting, vesting and fiduciary rules.",
    ref: "ERISA coverage"
  },
  {
    id: "REC-321",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "erisa-fiduciary",
    difficulty: 2,
    stem: "Under ERISA, a fiduciary of a private-sector retirement plan must:",
    choices: [
      "Guarantee participants a minimum annual rate of return",
      "Act solely in the interest of participants and beneficiaries, act prudently, and diversify plan investments to minimize the risk of large losses",
      "Invest at least half of plan assets in the employer's stock",
      "Maximize returns regardless of risk"
    ],
    answer: 1,
    explanation: "ERISA fiduciaries must act for the exclusive benefit of participants, with the care of a prudent person familiar with such matters, diversify investments unless clearly imprudent, and follow plan documents. ERISA requires prudence, not a guaranteed return, and it does not require investing in employer stock.",
    ref: "ERISA fiduciary duties"
  },
  {
    id: "REC-322",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "erisa-fiduciary",
    difficulty: 3,
    stem: "A registered investment adviser is given discretionary authority to manage the assets of a private company's pension plan. Under ERISA, the adviser is:",
    choices: [
      "A fiduciary held to the prudent expert standard",
      "Not a fiduciary, because the plan sponsor keeps all responsibility",
      "A fiduciary only if registered with the SEC rather than a state",
      "Exempt from fiduciary duties if the plan complies with Section 404(c)"
    ],
    answer: 0,
    explanation: "Anyone who exercises discretionary control over plan assets is an ERISA fiduciary and must act with the skill of a prudent person familiar with such matters, often called the prudent expert standard. Section 404(c) relief concerns participants' own investment choices in participant-directed plans, not a discretionary manager's decisions.",
    ref: "ERISA investment manager fiduciary status"
  },
  {
    id: "REC-323",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "nonqualified-deferred-comp",
    difficulty: 1,
    stem: "Compensation an executive defers under a properly structured nonqualified deferred compensation plan is generally taxed to the executive:",
    choices: [
      "In the year it is earned and deferred",
      "When the executive actually receives it",
      "Never, if held until retirement",
      "At long-term capital gain rates"
    ],
    answer: 1,
    explanation: "A properly structured plan defers income tax until the executive receives the payments, which are then ordinary income. Deferred compensation is wages, never capital gain, and it is not permanently tax-free.",
    ref: "Nonqualified deferred compensation taxation"
  },
  {
    id: "REC-324",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "nonqualified-deferred-comp",
    difficulty: 2,
    stem: "The primary risk to an executive participating in an unfunded nonqualified deferred compensation plan is that:",
    choices: [
      "Distributions are subject to mandatory 20% withholding and cannot be rolled over into an IRA or another plan",
      "The PBGC may reduce the benefit",
      "The deferred amounts are exposed to the employer's general creditors if the employer becomes insolvent",
      "The plan must be offered to all employees, diluting the benefit"
    ],
    answer: 2,
    explanation: "An unfunded plan is only the employer's promise to pay; the deferred amounts are not protected in a qualified trust, so the executive is an unsecured creditor if the company fails. Even a rabbi trust remains available to the employer's creditors. Nonqualified plans are not PBGC-insured and may be limited to select executives.",
    ref: "Nonqualified plans: creditor risk"
  },
  {
    id: "REC-325",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "nonqualified-deferred-comp",
    difficulty: 3,
    stem: "For the employer, how does the tax treatment of a nonqualified deferred compensation plan differ from that of a qualified plan?",
    choices: [
      "The employer may deduct the deferred compensation only when it is paid and becomes taxable to the executive",
      "The employer deducts the deferred amounts in the year they are deferred",
      "The employer can never deduct nonqualified plan payments",
      "The employer deducts the amounts immediately when deferred, and the executive is taxed on them immediately as well"
    ],
    answer: 0,
    explanation: "With a nonqualified plan, the employer's deduction is matched to the employee's income inclusion, so it is delayed until payment. With a qualified plan, employer contributions are deductible when made even though employees are taxed later. The payments are deductible compensation, just later.",
    ref: "Employer deduction timing"
  },
  {
    id: "REC-326",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "required-minimum-distributions",
    difficulty: 2,
    stem: "A client recently died and left her traditional IRA to her 35-year-old nephew, who is not disabled or chronically ill. Under the SECURE Act rules, the nephew generally must:",
    choices: [
      "Roll the account into his own IRA and defer all withdrawals until he reaches the RMD age himself",
      "Withdraw the entire account balance by the end of the 10th year following the year of her death",
      "Take distributions stretched over his own life expectancy",
      "Withdraw the entire account balance within 60 days of her death"
    ],
    answer: 1,
    explanation: "For deaths after 2019, most non-spouse designated beneficiaries must empty an inherited IRA by the end of the 10th year after the year of death; the lifetime stretch is now limited to eligible designated beneficiaries such as a surviving spouse, a minor child of the owner, a disabled or chronically ill person, or someone not more than 10 years younger than the owner. Only a spouse beneficiary may treat the inherited IRA as his or her own. The 60-day period applies to rollovers, not inherited IRAs.",
    ref: "SECURE Act 10-year rule for inherited IRAs"
  },
  {
    id: "REC-327",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "required-minimum-distributions",
    difficulty: 2,
    stem: "A client subject to required minimum distributions had a traditional IRA balance of $400,000 on December 31 of last year. His applicable life expectancy factor for this year is 25.0. What is his RMD for this year?",
    choices: ["$10,000", "$16,000", "$25,000", "$40,000"],
    answer: 1,
    explanation: "The RMD equals the prior year-end account balance divided by the IRS life expectancy factor: $400,000 / 25.0 = $16,000. He may withdraw more, but not less, without penalty. The current-year balance is not used.",
    ref: "RMD calculation"
  },
  {
    id: "REC-328",
    domain: "REC",
    topic: "Retirement Plans",
    concept: "required-minimum-distributions",
    difficulty: 3,
    stem: "A client who is past the age at which RMDs generally begin still works full time for a company in which she owns no stock. She participates in its 401(k) and also has a traditional IRA. Which statement about her RMDs is correct?",
    choices: [
      "She may delay RMDs from both accounts until she retires",
      "She must take RMDs from both accounts each year",
      "Neither account requires RMDs while she has earned income",
      "If the plan permits, she may delay RMDs from her current employer's 401(k) until she retires, but must take RMDs from her traditional IRA"
    ],
    answer: 3,
    explanation: "The still-working exception lets a non-5%-owner employee postpone RMDs from her current employer's plan until retirement, if the plan allows it. The exception never applies to IRAs, so her traditional IRA RMDs must continue. Having earned income alone does not suspend RMDs.",
    ref: "RMD still-working exception"
  },
  {
    id: "REC-329",
    domain: "REC",
    topic: "Education Planning",
    concept: "education-savings-accounts",
    difficulty: 1,
    stem: "Earnings in a 529 college savings plan that are withdrawn to pay qualified higher education expenses are:",
    choices: [
      "Taxed as ordinary income to the beneficiary",
      "Taxed as capital gains to the account owner",
      "Free of federal income tax",
      "Tax-deferred until the beneficiary graduates"
    ],
    answer: 2,
    explanation: "529 plan earnings grow tax-deferred and come out federally tax-free when used for qualified education expenses. Earnings withdrawn for nonqualified purposes are taxable as ordinary income and generally subject to a 10% penalty. Contributions are made with after-tax dollars and are not federally deductible.",
    ref: "529 plan taxation"
  },
  {
    id: "REC-330",
    domain: "REC",
    topic: "Education Planning",
    concept: "education-savings-accounts",
    difficulty: 2,
    stem: "High-income grandparents want to put a large sum aside for their grandson's college, keep control of the account, and be able to change the beneficiary to another grandchild if needed. Which vehicle best fits?",
    choices: ["A Coverdell education savings account", "A 529 plan", "An UTMA account", "A Roth IRA in the grandson's name"],
    answer: 1,
    explanation: "A 529 plan has no income limits for contributors, high contribution limits, lets the owner keep control, and allows the beneficiary to be changed to another family member. Coverdell ESAs have low annual limits and income limits on contributors. UTMA gifts are irrevocable and belong to the child, and a Roth IRA requires the child to have earned income.",
    ref: "529 plan features"
  },
  {
    id: "REC-331",
    domain: "REC",
    topic: "Education Planning",
    concept: "education-savings-accounts",
    difficulty: 2,
    stem: "Which of the following is a feature of a Coverdell education savings account but NOT of a 529 plan?",
    choices: [
      "Earnings are tax-free when withdrawn and used for qualified higher education expenses",
      "The beneficiary may be changed to another family member",
      "Assets can pay for qualified expenses at accredited colleges",
      "The ability to contribute phases out for contributors with higher incomes"
    ],
    answer: 3,
    explanation: "Coverdell contributions are restricted for high-income contributors and are capped at a low annual amount per beneficiary; 529 plans have neither restriction. Both offer tax-free qualified withdrawals, allow beneficiary changes within the family, and can pay college costs.",
    ref: "Coverdell ESA vs. 529 plan"
  },
  {
    id: "REC-332",
    domain: "REC",
    topic: "Education Planning",
    concept: "education-savings-accounts",
    difficulty: 3,
    stem: "Parents are deciding between an UTMA account and a parent-owned 529 plan to save for their daughter's college. Which is a significant disadvantage of the UTMA account?",
    choices: [
      "The assets irrevocably belong to the child, who gains control at the age set by state law, and they are generally treated as the student's asset for financial aid",
      "UTMA accounts cannot hold mutual funds or stocks",
      "UTMA earnings are tax-free only if used for education",
      "The parents can take the money back if the child does not attend college"
    ],
    answer: 0,
    explanation: "UTMA gifts are irrevocable: the child owns the assets, takes control at the age of termination and may spend them on anything. Student-owned assets also generally count more heavily in financial aid formulas than a parent-owned 529. UTMA accounts can hold securities, and their earnings are taxable, not tax-free.",
    ref: "UTMA vs. 529 planning"
  },
  {
    id: "REC-333",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "account-ownership-types",
    difficulty: 1,
    stem: "In a joint brokerage account owned by two individuals, which of the following is generally true?",
    choices: [
      "Either owner may enter orders, but checks drawn from the account are made payable to all owners",
      "Only the first-named owner may enter orders",
      "Each owner may withdraw funds payable to himself alone without the other owner's consent or signature",
      "Every order must be signed by all owners before it is entered"
    ],
    answer: 0,
    explanation: "In a joint account any owner may trade, but distributions of cash or securities are made in the names of all owners so one cannot strip the account alone. Requiring all signatures on each order would make the account unworkable and is not the practice.",
    ref: "Joint account procedures"
  },
  {
    id: "REC-334",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "account-ownership-types",
    difficulty: 3,
    stem: "Which statement correctly contrasts joint tenants with right of survivorship (JTWROS) and tenants in common (TIC)?",
    choices: [
      "Both forms pass a deceased owner's share automatically to the surviving owner",
      "TIC ownership is available only to married couples",
      "JTWROS owners have equal undivided interests with survivorship, while TIC owners may hold unequal shares and a deceased tenant's share passes to his estate",
      "JTWROS avoids federal estate tax on the deceased owner's share"
    ],
    answer: 2,
    explanation: "JTWROS owners share equal undivided interests, and a deceased owner's interest passes automatically to the survivors outside probate. TIC owners can hold unequal percentages, and each share passes through the deceased owner's estate. Avoiding probate is not the same as avoiding estate tax; the decedent's share is still included in the gross estate.",
    ref: "JTWROS vs. tenants in common"
  },
  {
    id: "REC-335",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "community-property-and-tod",
    difficulty: 2,
    stem: "In a community property state, assets acquired by either spouse during the marriage, other than by gift or inheritance, are generally:",
    choices: [
      "Owned by the spouse who earned the money to buy them",
      "Owned equally by both spouses",
      "Owned by the spouse whose name appears on the title",
      "Owned two-thirds by the higher-earning spouse"
    ],
    answer: 1,
    explanation: "Community property law treats property acquired during marriage as owned one-half by each spouse, regardless of who earned it or whose name is on the account. Property received by gift or inheritance generally remains the separate property of the receiving spouse.",
    ref: "Community property"
  },
  {
    id: "REC-336",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "utma-ugma",
    difficulty: 2,
    stem: "Income earned in an UTMA custodial account is reported under the Social Security number of the:",
    choices: [
      "Custodian",
      "Parent who made the gift",
      "Custodian and the minor jointly",
      "Minor"
    ],
    answer: 3,
    explanation: "Because the minor is the legal owner of UTMA/UGMA assets, the account uses the minor's taxpayer ID and the income is the minor's, although the kiddie tax may tax some unearned income at the parents' rate. The custodian merely manages the account and does not report the income as his own.",
    ref: "UTMA/UGMA tax reporting"
  },
  {
    id: "REC-337",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "trusts-revocable-irrevocable",
    difficulty: 2,
    stem: "During the grantor's lifetime, the income earned on assets in her revocable living trust is taxed to:",
    choices: [
      "The trust, at trust tax rates",
      "The grantor",
      "The trust's remainder beneficiaries",
      "No one until the grantor's death"
    ],
    answer: 1,
    explanation: "A revocable trust is a grantor trust: because the grantor can revoke it and keeps control, its income is reported on her own return. For the same reason, the assets remain in her taxable estate. A revocable trust's main benefits are probate avoidance and management during incapacity, not tax savings.",
    ref: "Grantor trust taxation"
  },
  {
    id: "REC-338",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "trusts-revocable-irrevocable",
    difficulty: 3,
    stem: "The trustee of a trust account wants to begin writing uncovered call options in the account. Before accepting the orders, the firm should:",
    choices: [
      "Review the trust agreement to confirm the trustee has authority and that the strategy is permitted",
      "Obtain written consent from every beneficiary",
      "Accept the orders, because the trustee holds legal title to the assets",
      "Obtain an order from a probate court"
    ],
    answer: 0,
    explanation: "A trustee's powers come from the trust document, so the firm must verify that it authorizes options or margin activity before accepting such orders. Legal title alone does not grant authority to use any strategy, and the trustee is also bound by prudent investor standards. Beneficiary consent or a court order is not the normal requirement.",
    ref: "Trust accounts: trust agreement"
  },
  {
    id: "REC-339",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "fiduciary-accounts",
    difficulty: 1,
    stem: "An adviser learns that a client with an individual account has died. The firm should generally:",
    choices: [
      "Continue executing the client's standing orders",
      "Transfer the assets to the client's spouse",
      "Cancel open orders and freeze the account until it receives proper documents such as a certified death certificate and letters testamentary",
      "Liquidate the account and hold the cash for the heirs"
    ],
    answer: 2,
    explanation: "On notice of death the client's authority ends, so open orders are canceled and the account is frozen until the executor's authority is documented, typically by a death certificate and letters testamentary. Assets in an individual account pass through the estate, not automatically to a spouse, and the firm may not liquidate on its own.",
    ref: "Death of an account owner"
  },
  {
    id: "REC-340",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "fiduciary-accounts",
    difficulty: 2,
    stem: "A client died without a will. Who is generally authorized to give instructions for the brokerage account of her estate?",
    choices: [
      "An executor chosen by family vote",
      "An administrator appointed by the probate court",
      "The client's investment adviser",
      "Her oldest child, automatically"
    ],
    answer: 1,
    explanation: "When there is no will, the court appoints an administrator (the counterpart of an executor named in a will), and the firm relies on the court's letters of administration. Family members and the adviser have no authority unless appointed. State intestacy laws then determine who inherits.",
    ref: "Estate accounts; intestacy"
  },
  {
    id: "REC-341",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "fiduciary-accounts",
    difficulty: 3,
    stem: "A court-appointed guardian manages the brokerage account of an elderly ward who has been declared incompetent. Which approach is most appropriate?",
    choices: [
      "Using margin to accelerate growth because the ward has substantial assets",
      "Investing prudently for the ward's benefit within the authority granted by the court",
      "Investing part of the account in the guardian's own business to diversify",
      "Commingling the ward's assets with the guardian's own brokerage account to reduce overall fees"
    ],
    answer: 1,
    explanation: "A guardian is a fiduciary whose authority comes from the court and who must manage the ward's assets prudently and solely for the ward. Speculation such as margin, self-dealing with the guardian's business, and commingling assets all violate fiduciary duties.",
    ref: "Fiduciary accounts; prudent investor rule"
  },
  {
    id: "REC-342",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "power-of-attorney",
    difficulty: 1,
    stem: "Which type of power of attorney remains effective if the principal becomes mentally incapacitated?",
    choices: [
      "Durable power of attorney",
      "Limited power of attorney",
      "General nondurable power of attorney",
      "Trading authorization"
    ],
    answer: 0,
    explanation: "A durable power of attorney is written to survive the principal's incapacity, which is exactly when a client most needs someone to act. Nondurable powers, including ordinary limited trading authorizations, end when the principal becomes incapacitated. All powers of attorney end at death.",
    ref: "Durable power of attorney"
  },
  {
    id: "REC-343",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "power-of-attorney",
    difficulty: 2,
    stem: "A client gave her son a durable power of attorney over her brokerage account. The son's authority under the power ends:",
    choices: [
      "When the client becomes incapacitated",
      "One year after the document is signed",
      "When the account value falls below its original amount",
      "At the client's death"
    ],
    answer: 3,
    explanation: "Every power of attorney, durable or not, terminates at the principal's death. After that, the executor or administrator of the estate takes over. Surviving incapacity is what makes a power durable, and there is no automatic one-year expiration.",
    ref: "Termination of powers of attorney"
  },
  {
    id: "REC-344",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "power-of-attorney",
    difficulty: 2,
    stem: "A client grants her adviser a limited power of attorney (trading authorization) over her account. The adviser may:",
    choices: [
      "Withdraw cash and securities from the account",
      "Change the account's beneficiary designation",
      "Close the account and transfer the assets to another firm in his own name",
      "Buy and sell securities in the account but not withdraw assets"
    ],
    answer: 3,
    explanation: "A limited power of attorney allows the agent to enter trades only. A full (general) power of attorney would also allow withdrawals. An adviser with discretionary trading authority still has no power to move assets out of the client's name.",
    ref: "Limited vs. full power of attorney"
  },
  {
    id: "REC-345",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "business-entity-accounts",
    difficulty: 1,
    stem: "When opening a brokerage account for a corporation, the firm should obtain:",
    choices: [
      "The personal tax returns of all shareholders",
      "Approval from the state securities Administrator",
      "A corporate resolution identifying the officers authorized to act for the account",
      "A custodial agreement naming a minor beneficiary"
    ],
    answer: 2,
    explanation: "A corporation acts through people, so the firm needs a corporate resolution showing which officers may open the account and enter orders. Shareholders' tax returns and Administrator approval are not required, and custodial agreements are for minors' accounts.",
    ref: "Corporate accounts: corporate resolution"
  },
  {
    id: "REC-346",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "business-entity-accounts",
    difficulty: 2,
    stem: "A corporate client wants to buy securities on margin. In addition to the corporate resolution, the firm should obtain:",
    choices: [
      "The corporate charter or bylaws showing that margin transactions are permitted",
      "A partnership agreement",
      "Written approval from the state Administrator",
      "A letter from the corporation's outside auditor"
    ],
    answer: 0,
    explanation: "A corporation may buy on margin only if its charter or bylaws allow it, so the firm reviews those documents along with the resolution naming authorized traders. A partnership agreement applies to partnerships. Regulators do not approve individual margin accounts.",
    ref: "Corporate margin accounts"
  },
  {
    id: "REC-347",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "business-entity-accounts",
    difficulty: 2,
    stem: "When opening an account for a general partnership, the firm should obtain:",
    choices: [
      "A corporate resolution signed by the board of directors",
      "A partnership agreement identifying which partners are authorized to enter orders",
      "A court order approving the account",
      "Each partner's will"
    ],
    answer: 1,
    explanation: "The partnership agreement (or a partnership account agreement) documents which partners may act for the partnership. A corporate resolution is the equivalent document for corporations. No court order is needed, and partners' wills are irrelevant to account authority.",
    ref: "Partnership accounts"
  },
  {
    id: "REC-348",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "probate-and-wills",
    difficulty: 1,
    stem: "Which of the following assets would MOST likely pass through probate at the owner's death?",
    choices: [
      "An IRA with a named beneficiary",
      "Stock held as JTWROS with a sibling",
      "An individual brokerage account with no transfer-on-death registration",
      "Assets held in a funded revocable living trust"
    ],
    answer: 2,
    explanation: "Assets titled solely in the decedent's name with no beneficiary or TOD designation pass under the will (or intestacy) through probate. Beneficiary designations, survivorship titling and trust ownership all transfer assets outside probate.",
    ref: "Probate vs. nonprobate assets"
  },
  {
    id: "REC-349",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "probate-and-wills",
    difficulty: 2,
    stem: "A client's will leaves her IRA to her son, but the IRA's valid beneficiary designation names her daughter. At the client's death, the IRA passes to:",
    choices: [
      "Her son, because a properly executed will overrides any beneficiary designation on the account",
      "Her son and daughter equally",
      "Her daughter, because the beneficiary designation controls and the IRA passes outside the will",
      "Her estate, for the probate court to decide"
    ],
    answer: 2,
    explanation: "Retirement accounts and life insurance pass by contract to the named beneficiary, outside the will and probate. A will cannot override a valid beneficiary designation, which is why advisers should review designations after major life events.",
    ref: "Beneficiary designations vs. wills"
  },
  {
    id: "REC-350",
    domain: "REC",
    topic: "Ownership & Estate",
    concept: "probate-and-wills",
    difficulty: 3,
    stem: "Which statement about a testamentary trust is correct?",
    choices: [
      "It avoids probate because the assets are held in a trust",
      "It can be revoked by the trustee after the grantor's death",
      "It is created and funded during the grantor's lifetime, so the assets that fund it avoid probate at death",
      "It is created under the grantor's will and takes effect at death, so its assets pass through probate"
    ],
    answer: 3,
    explanation: "A testamentary trust is established by the terms of a will and comes into existence only after death, so its funding assets go through probate first. A living (inter vivos) trust is created during life and, if funded, avoids probate.",
    ref: "Testamentary vs. living trusts"
  },
]);
