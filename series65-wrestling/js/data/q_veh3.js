/* Series 65 question bank — Domain VEH (part 3): Cash Equivalents & Fixed Income */
window.S65_QUESTIONS = (window.S65_QUESTIONS || []).concat([
  {
    id: "VEH-081",
    domain: "VEH",
    topic: "Cash Equivalents",
    concept: "money-market-instruments",
    difficulty: 1,
    stem: "Which combination of characteristics best describes money market instruments as a group?",
    choices: [
      "Long maturities, high yields, and generally below-investment-grade credit quality",
      "Short maturities (one year or less), high liquidity, and high credit quality",
      "Ownership interests in the issuer with variable dividends",
      "Federal deposit insurance on every instrument regardless of issuer"
    ],
    answer: 1,
    explanation: "Money market instruments are short-term debt (generally maturing in one year or less) issued by borrowers of high credit quality, so they are very liquid and have little price risk. They are debt, not ownership, and most of them (Treasury bills, commercial paper, banker's acceptances) carry no FDIC insurance at all.",
    ref: "money market instruments"
  },
  {
    id: "VEH-082",
    domain: "VEH",
    topic: "Cash Equivalents",
    concept: "money-market-instruments",
    difficulty: 2,
    stem: "A client moves cash from a bank savings account into a money market mutual fund for a slightly higher yield. Which statement about the fund is TRUE?",
    choices: [
      "It is FDIC insured up to the standard limit because it invests in bank instruments",
      "It may invest heavily in long-term corporate bonds as long as they are rated investment grade",
      "Its share price fluctuates daily like a stock fund because it holds common stock",
      "It is not FDIC insured, and although it seeks to preserve the value of the investment, it is possible to lose money"
    ],
    answer: 3,
    explanation: "A money market fund is an investment company, not a bank deposit, so it carries no FDIC insurance and investors can lose money even though the fund seeks to preserve value. SEC rules confine these funds to short-term, high-quality money market instruments, so long-term bonds and stocks are not permitted holdings.",
    ref: "money market funds — SEC Rule 2a-7"
  },
  {
    id: "VEH-083",
    domain: "VEH",
    topic: "Cash Equivalents",
    concept: "money-market-instruments",
    difficulty: 1,
    stem: "Commercial paper is best described as:",
    choices: [
      "Short-term notes secured by a mortgage on the issuing corporation's real estate",
      "Bank-guaranteed time drafts used mainly to finance imports and exports",
      "Unsecured short-term promissory notes issued by corporations with strong credit, usually sold at a discount",
      "Short-term obligations of the U.S. Treasury sold at weekly auctions"
    ],
    answer: 2,
    explanation: "Commercial paper is unsecured, short-term corporate debt that highly rated companies issue, typically at a discount, to fund short-term needs such as payroll and inventory. A bank-guaranteed time draft used in trade is a banker's acceptance, and short-term Treasury obligations are Treasury bills.",
    ref: "money market instruments — commercial paper"
  },
  {
    id: "VEH-084",
    domain: "VEH",
    topic: "Cash Equivalents",
    concept: "cds-bankers-acceptances",
    difficulty: 2,
    stem: "A corporate treasurer wants to place $5 million in a bank CD for six months but may need the cash sooner, and does not want to pay a bank early-withdrawal penalty. Which instrument best fits?",
    choices: [
      "A nonnegotiable CD, because the bank must repurchase it at par on demand",
      "A negotiable (jumbo) CD, because it can be sold to another investor in the secondary market",
      "A banker's acceptance, because the accepting bank must redeem it at full face value on demand",
      "A savings bond, because it can be redeemed at any time without penalty"
    ],
    answer: 1,
    explanation: "Negotiable CDs are large-denomination time deposits that can be sold in the secondary market before maturity, so the holder gets liquidity without asking the bank for early redemption. A nonnegotiable CD can only be cashed early with the bank, usually with a penalty, and banker's acceptances pay at maturity, not on demand. Savings bonds are nonmarketable and are not suited to a $5 million corporate cash position.",
    ref: "money market instruments — negotiable CDs"
  },
  {
    id: "VEH-085",
    domain: "VEH",
    topic: "Cash Equivalents",
    concept: "cds-bankers-acceptances",
    difficulty: 1,
    stem: "Banker's acceptances are most closely associated with financing:",
    choices: [
      "Construction of municipal public works",
      "International trade, such as imports and exports",
      "Residential home mortgages",
      "The federal budget deficit"
    ],
    answer: 1,
    explanation: "A banker's acceptance is a time draft guaranteed ('accepted') by a bank, and it is used mainly to finance international trade: the exporter gets a bank's promise of payment instead of relying on an unknown foreign buyer. Municipal projects are financed with municipal bonds, mortgages with mortgage loans and MBS, and the federal deficit with Treasury securities.",
    ref: "money market instruments — banker's acceptances"
  },
  {
    id: "VEH-086",
    domain: "VEH",
    topic: "Cash Equivalents",
    concept: "cds-bankers-acceptances",
    difficulty: 2,
    stem: "All of the following statements about banker's acceptances are true EXCEPT:",
    choices: [
      "They are long-term instruments, typically maturing in 5 to 10 years",
      "They begin as time drafts that a bank guarantees by formally accepting them",
      "They trade at a discount from face value in the money market",
      "They are commonly used to finance international trade"
    ],
    answer: 0,
    explanation: "Banker's acceptances are money market instruments, so they are short-term (generally well under one year), not 5 to 10 years. The other statements are true: a BA is a time draft a bank has accepted, it trades at a discount and matures at face value, and it is a classic tool for financing imports and exports.",
    ref: "money market instruments — banker's acceptances"
  },
  {
    id: "VEH-087",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "treasury-tips-strips",
    difficulty: 2,
    stem: "A client buys $1,000 of TIPS with a 2% coupon. Over the next year, the CPI rises 3%. For simplicity, assume a single annual inflation adjustment followed by one annual interest payment. How much interest does the client receive for the year?",
    choices: [
      "$20.00",
      "$50.00",
      "$30.00",
      "$20.60"
    ],
    answer: 3,
    explanation: "The TIPS principal is adjusted for inflation: $1,000 x 1.03 = $1,030. The fixed 2% coupon is then applied to the adjusted principal: $1,030 x 0.02 = $20.60. $20.00 ignores the principal adjustment, and $50.00 wrongly adds the inflation rate to the coupon rate.",
    ref: "U.S. Treasury securities — TIPS"
  },
  {
    id: "VEH-088",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "treasury-tips-strips",
    difficulty: 3,
    stem: "A client holds TIPS during a period of deflation. Which statement is TRUE?",
    choices: [
      "The principal is never adjusted downward, only upward",
      "The coupon rate is reduced to reflect the deflation",
      "At maturity the investor receives the deflation-adjusted principal, even if it is below the original par value at issuance",
      "Principal adjusts downward, but at maturity the investor receives the greater of adjusted principal or original par"
    ],
    answer: 3,
    explanation: "TIPS principal moves with the CPI in both directions, so deflation reduces the adjusted principal and the interest paid on it. However, at maturity the Treasury pays the greater of the inflation-adjusted principal or the original par amount. The coupon rate itself stays fixed; only the principal it is applied to changes.",
    ref: "U.S. Treasury securities — TIPS"
  },
  {
    id: "VEH-089",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "treasury-tips-strips",
    difficulty: 3,
    stem: "A client holds TIPS in a taxable account. How are the annual upward adjustments to principal taxed?",
    choices: [
      "They are tax-deferred until maturity and then taxed as long-term capital gains",
      "They are exempt from federal income tax but subject to state and local income tax",
      "They are subject to federal income tax in the year they occur, even though the cash is not received until maturity, and are exempt from state and local income tax",
      "They are never taxed, because they only offset inflation"
    ],
    answer: 2,
    explanation: "Inflation adjustments to TIPS principal are treated as taxable federal interest income in the year they occur, creating 'phantom income' because the investor does not receive that cash until maturity. As with other Treasury interest, they are exempt from state and local income tax. For this reason TIPS are often held in tax-deferred accounts.",
    ref: "U.S. Treasury securities — TIPS taxation"
  },
  {
    id: "VEH-090",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "treasury-securities-basics",
    difficulty: 1,
    stem: "U.S. Treasury bills are:",
    choices: [
      "Issued at par and pay semiannual interest, with maturities ranging from 2 to 10 years",
      "Issued at a discount and mature at face value, with maturities of one year or less",
      "Issued with maturities longer than 10 years and pay semiannual interest",
      "Nonmarketable securities that can only be redeemed with the Treasury"
    ],
    answer: 1,
    explanation: "Treasury bills are short-term (one year or less) and pay no coupon; they are bought at a discount and the investor earns the difference when they mature at face value. Coupon-paying 2- to 10-year issues are Treasury notes, issues longer than 10 years are Treasury bonds, and nonmarketable Treasuries are savings bonds.",
    ref: "U.S. Treasury securities — bills, notes, bonds"
  },
  {
    id: "VEH-091",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "treasury-securities-basics",
    difficulty: 1,
    stem: "Interest earned on Treasury notes held in a taxable account is:",
    choices: [
      "Subject to federal income tax but exempt from state and local income tax",
      "Exempt from federal income tax but subject to state and local income tax",
      "Exempt from federal, state, and local income tax",
      "Subject to federal, state, and local income tax"
    ],
    answer: 0,
    explanation: "Interest on direct U.S. Treasury obligations (bills, notes, bonds) is taxable at the federal level but exempt from state and local income taxes. The reverse treatment (federally exempt, state taxable) describes an out-of-state municipal bond.",
    ref: "U.S. Treasury securities — taxation"
  },
  {
    id: "VEH-092",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "treasury-securities-basics",
    difficulty: 2,
    stem: "An investor buys a $10,000 face value 26-week Treasury bill for $9,800 and holds it to maturity. What is the investor's return as a percentage of the amount invested (not annualized)?",
    choices: [
      "2.00%",
      "1.96%",
      "2.20%",
      "2.04%"
    ],
    answer: 3,
    explanation: "The investor earns the $200 discount ($10,000 - $9,800). Measured against the $9,800 actually invested, the return is $200 / $9,800 = 2.04%. Dividing by the $10,000 face value gives 2.00%, which is the discount rate, not the return on money invested.",
    ref: "U.S. Treasury securities — T-bill discount"
  },
  {
    id: "VEH-093",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "savings-bonds-ee-i",
    difficulty: 1,
    stem: "Which statement about U.S. Series EE and Series I savings bonds is TRUE?",
    choices: [
      "They trade actively in the secondary market like Treasury notes",
      "Their interest is exempt from federal income tax in all cases",
      "They pay interest to the owner in cash every six months",
      "They are nonmarketable: they cannot be sold to another investor and are redeemed only with the Treasury"
    ],
    answer: 3,
    explanation: "Savings bonds are nonmarketable Treasury obligations: they are registered to the owner and can only be redeemed with the government, not sold to someone else. Interest accrues and is added to the bond's value rather than paid out in cash, and it is subject to federal income tax (though exempt from state and local tax).",
    ref: "U.S. savings bonds"
  },
  {
    id: "VEH-094",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "savings-bonds-ee-i",
    difficulty: 2,
    stem: "The earnings rate on a Series I savings bond is made up of:",
    choices: [
      "A rate tied to the prime rate that is reset weekly",
      "A fixed rate only, which is set at purchase and never changes for the life of the bond",
      "A fixed rate set at purchase plus an inflation rate reset every six months",
      "A rate tied to the performance of a broad stock index"
    ],
    answer: 2,
    explanation: "I bonds combine a fixed rate, set when the bond is bought and kept for its life, with an inflation rate based on the CPI that is reset every six months. This structure helps protect the saver's purchasing power. They have no link to the prime rate or to stock market performance.",
    ref: "U.S. savings bonds — Series I"
  },
  {
    id: "VEH-095",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "savings-bonds-ee-i",
    difficulty: 3,
    stem: "A client holds Series EE savings bonds and has never reported any of the interest. Which statement about the tax treatment is TRUE?",
    choices: [
      "The interest must be reported for state tax purposes each year but is exempt from federal tax",
      "The interest is taxed as a capital gain when the bond is redeemed",
      "The owner may defer federal income tax on the interest until the bond is redeemed or matures, and the interest is exempt from state and local income tax",
      "The interest is permanently tax-exempt at all levels"
    ],
    answer: 2,
    explanation: "Savings bond owners may elect to defer federal tax on the accrued interest until redemption or final maturity, which is why the client's approach is allowed. Like other Treasury obligations, the interest is exempt from state and local income tax. The interest is ordinary interest income, not a capital gain.",
    ref: "U.S. savings bonds — taxation"
  },
  {
    id: "VEH-096",
    domain: "VEH",
    topic: "Cash Equivalents",
    concept: "repurchase-agreements",
    difficulty: 1,
    stem: "In a repurchase agreement (repo), a dealer:",
    choices: [
      "Sells securities to an investor and agrees to buy them back later at a higher price",
      "Buys newly issued securities from a corporation and resells them to the investing public",
      "Lends securities to a short seller in exchange for a fee",
      "Guarantees payment on a time draft used in international trade"
    ],
    answer: 0,
    explanation: "A repo is a sale of securities, often Treasuries, combined with an agreement to repurchase them at a slightly higher price, typically within days. Economically it is a short-term loan to the dealer, collateralized by the securities, and the price difference is the interest. Buying and reselling new issues is underwriting, and a guaranteed time draft is a banker's acceptance.",
    ref: "money market instruments — repurchase agreements"
  },
  {
    id: "VEH-097",
    domain: "VEH",
    topic: "Cash Equivalents",
    concept: "repurchase-agreements",
    difficulty: 3,
    stem: "From the dealer's point of view, a reverse repurchase agreement is one in which the dealer:",
    choices: [
      "Buys securities and agrees to resell them later, in effect lending cash",
      "Sells securities and agrees to buy them back later, in effect borrowing cash",
      "Sells securities short and agrees to cover the position within one day",
      "Issues commercial paper backed by its inventory of Treasury securities"
    ],
    answer: 0,
    explanation: "A reverse repo is the mirror image of a repo: the dealer buys securities with an agreement to sell them back, so the dealer is the lender of cash and holds the securities as collateral. Selling securities with an agreement to buy them back is an ordinary repo, in which the dealer borrows cash.",
    ref: "money market instruments — reverse repurchase agreements"
  },
  {
    id: "VEH-098",
    domain: "VEH",
    topic: "Cash Equivalents",
    concept: "repurchase-agreements",
    difficulty: 2,
    stem: "A dealer sells $5,000,000 of Treasury bills to a money market fund and agrees to repurchase them the next day for $5,000,500. Which statement best describes this transaction?",
    choices: [
      "The dealer is lending cash overnight and earns $500 of interest from the fund",
      "The fund is borrowing cash overnight and pays the dealer $500 of interest",
      "The dealer pays $5,000,500 of interest because it must return the full amount",
      "The dealer is borrowing cash overnight and pays the fund $500 of interest"
    ],
    answer: 3,
    explanation: "In a repo, the seller of the securities (the dealer) receives cash now and repays it with interest when it buys the securities back. The difference between the repurchase price and the sale price, $5,000,500 - $5,000,000 = $500, is the interest the fund earns as lender. The Treasury bills serve as collateral for the overnight loan.",
    ref: "money market instruments — repurchase agreements"
  },
  {
    id: "VEH-099",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "muni-go-vs-revenue",
    difficulty: 1,
    stem: "Which type of municipal bond is most likely to require voter approval before it is issued?",
    choices: [
      "A revenue bond for a toll road",
      "An industrial development revenue bond",
      "A general obligation bond",
      "A revenue bond for a municipal water system"
    ],
    answer: 2,
    explanation: "General obligation bonds pledge the issuer's full faith, credit, and taxing power, so taxpayers are on the hook; they often require voter approval and are subject to statutory debt limits. Revenue bonds are repaid from a specific project's revenues (tolls, water fees, lease payments) and generally do not require voter approval.",
    ref: "municipal securities — GO vs revenue"
  },
  {
    id: "VEH-100",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "muni-go-vs-revenue",
    difficulty: 2,
    stem: "In the bond resolution for a city's water system revenue bonds, the issuer promises to set user charges high enough to cover operating and maintenance costs plus debt service. This promise is called a:",
    choices: [
      "Maintenance covenant",
      "Rate covenant",
      "Sinking fund provision",
      "Debt limit"
    ],
    answer: 1,
    explanation: "A rate covenant is the revenue bond issuer's promise to charge rates sufficient to cover expenses and debt service. A maintenance covenant is a promise to keep the facility in good repair, a sinking fund provision sets money aside to retire bonds, and a debt limit is a cap on GO borrowing.",
    ref: "municipal securities — revenue bond covenants"
  },
  {
    id: "VEH-101",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "muni-go-vs-revenue",
    difficulty: 1,
    stem: "General obligation bonds issued by a city or county are primarily repaid from:",
    choices: [
      "User fees charged by the financed facility",
      "Ad valorem (property) taxes",
      "Lease payments from a private corporation",
      "Tolls collected on a bridge"
    ],
    answer: 1,
    explanation: "Local government GO bonds are backed by the issuer's taxing power, and the main source of local tax revenue is the ad valorem property tax (states rely more on income and sales taxes). User fees, tolls, and corporate lease payments are the sources behind revenue bonds and industrial development bonds.",
    ref: "municipal securities — GO bonds"
  },
  {
    id: "VEH-102",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "muni-special-structures",
    difficulty: 2,
    stem: "A municipal bond is payable from the revenues of a city-owned hospital and, if those revenues fall short, from the city's general taxing power. This bond is best described as a:",
    choices: [
      "Moral obligation bond",
      "Double-barreled bond",
      "Special assessment bond",
      "Industrial development revenue bond"
    ],
    answer: 1,
    explanation: "A double-barreled bond has two sources of repayment: the revenues of a specific facility and the full faith, credit, and taxing power of the issuer, so it is generally analyzed as a GO bond. A moral obligation bond carries only a non-binding promise of legislative support, and a special assessment bond is paid from charges on the properties that benefit.",
    ref: "municipal securities — double-barreled bonds"
  },
  {
    id: "VEH-103",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "muni-special-structures",
    difficulty: 3,
    stem: "A state housing agency issues revenue bonds. If revenues are insufficient, the state legislature may vote to appropriate funds to cover the shortfall, but it is not legally required to do so. These are:",
    choices: [
      "Double-barreled bonds",
      "General obligation bonds of the state",
      "Pre-refunded bonds",
      "Moral obligation bonds"
    ],
    answer: 3,
    explanation: "Moral obligation bonds are revenue bonds backed by a non-binding pledge that the legislature may appropriate money if revenues fall short; the backing requires a legislative vote and is not a legal obligation. Double-barreled and GO bonds carry a legally binding pledge of taxing power, and pre-refunded bonds are backed by an escrow of securities.",
    ref: "municipal securities — moral obligation bonds"
  },
  {
    id: "VEH-104",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "muni-special-structures",
    difficulty: 2,
    stem: "A state issues bonds to build highways and pledges only the proceeds of its gasoline tax to repay them. These bonds are best classified as:",
    choices: [
      "General obligation bonds, because they are backed by a tax",
      "Double-barreled bonds",
      "Special tax bonds, a type of revenue bond",
      "Special assessment bonds"
    ],
    answer: 2,
    explanation: "Special tax bonds are repaid from a specific tax, such as a gasoline, tobacco, or hotel tax, rather than the issuer's general taxing power, so they are considered revenue bonds even though a tax is the source. Special assessment bonds are paid from charges levied only on the properties that benefit from the project, such as new sidewalks or sewers.",
    ref: "municipal securities — special tax bonds"
  },
  {
    id: "VEH-105",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "muni-tax-treatment",
    difficulty: 2,
    stem: "A resident of State A buys a general obligation bond issued by a city in State B. Assuming the bond is not a private activity bond, the interest is generally:",
    choices: [
      "Exempt from both federal income tax and State A income tax",
      "Subject to federal income tax but exempt from State A income tax",
      "Exempt from federal income tax but subject to State A income tax",
      "Subject to both federal income tax and State A income tax"
    ],
    answer: 2,
    explanation: "Municipal bond interest is generally exempt from federal income tax. The state exemption usually applies only when the investor lives in the issuing state, so a State A resident holding a State B bond generally pays State A income tax on the interest. Buying in-state bonds is how residents of high-tax states get both exemptions.",
    ref: "municipal securities — tax treatment"
  },
  {
    id: "VEH-106",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "muni-tax-treatment",
    difficulty: 2,
    stem: "A client living in a high-tax state wants municipal bond interest that is exempt from federal, state, and local income tax but cannot find suitable in-state issues. Which bonds would provide that treatment regardless of where the client lives?",
    choices: [
      "General obligation bonds of any other state, backed by its taxing power",
      "Bonds issued by U.S. territories such as Puerto Rico or Guam",
      "Revenue bonds of any other state's toll authority",
      "Taxable municipal bonds issued by an in-state city"
    ],
    answer: 1,
    explanation: "Interest on bonds issued by U.S. territories and possessions such as Puerto Rico, Guam, and the U.S. Virgin Islands is generally exempt from federal, state, and local income tax for U.S. residents, which is why these are called 'triple tax-free.' Bonds of another state are federally exempt but usually taxable by the client's home state, and taxable munis are, by definition, federally taxable.",
    ref: "municipal securities — triple tax-free"
  },
  {
    id: "VEH-107",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "muni-tax-treatment",
    difficulty: 3,
    stem: "Which of the following statements about municipal bonds are TRUE?\nI. A capital gain on the sale of a municipal bond is taxable.\nII. Interest on certain private activity bonds may be a tax preference item for the alternative minimum tax.\nIII. Tax-exempt interest is included when determining how much of a client's Social Security benefits is taxable.\nIV. Municipal bonds are generally well suited to a traditional IRA.",
    choices: [
      "I, II, and III only",
      "I and IV only",
      "II and III only",
      "I, II, III, and IV"
    ],
    answer: 0,
    explanation: "Only the interest on munis is tax-exempt; capital gains are taxable (I). Interest on certain private activity bonds is an AMT preference item (II), and tax-exempt interest counts in the formula that determines how much of Social Security benefits is taxed (III). Munis are poorly suited to IRAs (IV is false) because the account already shelters income and withdrawals are taxed as ordinary income, wasting the tax exemption.",
    ref: "municipal securities — tax treatment"
  },
  {
    id: "VEH-108",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "tax-equivalent-yield",
    difficulty: 2,
    stem: "A client in the 30% federal tax bracket is considering a municipal bond yielding 3%. What is its tax-equivalent yield?",
    choices: [
      "3.90%",
      "2.10%",
      "3.30%",
      "4.29%"
    ],
    answer: 3,
    explanation: "Tax-equivalent yield = municipal yield / (1 - tax rate) = 3% / 0.70 = 4.29%. A taxable bond would need to yield about 4.29% to leave this client with the same after-tax income. Multiplying by 1.30 (3.90%) is a common shortcut error, and 3% x 0.70 = 2.10% is the after-tax yield formula applied to the wrong bond.",
    ref: "tax-equivalent yield"
  },
  {
    id: "VEH-109",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "tax-equivalent-yield",
    difficulty: 3,
    stem: "A client in the 40% tax bracket is choosing between a municipal bond yielding 4.2% and a corporate bond of similar quality and maturity yielding 6.5%. Which bond provides more after-tax income, and why?",
    choices: [
      "The municipal bond, because its tax-equivalent yield is 7.00%",
      "The corporate bond, because its 6.5% yield is higher than 4.2%",
      "The corporate bond, because the municipal bond's tax-equivalent yield is only 5.88%",
      "Neither, because they provide the same after-tax income"
    ],
    answer: 0,
    explanation: "The muni's tax-equivalent yield is 4.2% / (1 - 0.40) = 4.2% / 0.60 = 7.00%, which beats the corporate's 6.5%. Checking the other way, the corporate's after-tax yield is 6.5% x 0.60 = 3.90%, below the muni's 4.2%. The 5.88% figure comes from incorrectly multiplying 4.2% by 1.40.",
    ref: "tax-equivalent yield"
  },
  {
    id: "VEH-110",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "tax-equivalent-yield",
    difficulty: 3,
    stem: "A corporate bond yields 6%. For a client in the 25% tax bracket, what yield would a municipal bond need to provide the same after-tax return?",
    choices: [
      "8.00%",
      "4.80%",
      "4.50%",
      "1.50%"
    ],
    answer: 2,
    explanation: "The corporate bond's after-tax yield is 6% x (1 - 0.25) = 6% x 0.75 = 4.50%, so a muni yielding 4.50% would leave the client with the same income. 8.00% (6% / 0.75) is the tax-equivalent-yield formula run in the wrong direction, and 1.50% is just the tax paid on the corporate yield.",
    ref: "tax-equivalent yield — after-tax yield"
  },
  {
    id: "VEH-111",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "tax-equivalent-yield",
    difficulty: 1,
    stem: "All else equal, municipal bonds become more attractive relative to taxable bonds for an investor who:",
    choices: [
      "Is in a lower marginal tax bracket",
      "Is in a higher marginal tax bracket",
      "Holds the bonds inside a traditional IRA",
      "Has no taxable income"
    ],
    answer: 1,
    explanation: "The value of tax-exempt interest grows with the investor's marginal tax rate, so the higher the bracket, the higher the tax-equivalent yield of a given muni. Investors in low brackets, with no taxable income, or holding bonds in a tax-deferred account get little or no benefit from the exemption and usually do better with higher-yielding taxable bonds.",
    ref: "tax-equivalent yield"
  },
  {
    id: "VEH-112",
    domain: "VEH",
    topic: "Agency & Mortgage-Backed",
    concept: "agency-securities",
    difficulty: 1,
    stem: "Which statement best describes mortgage-backed securities issued by Fannie Mae and Freddie Mac?",
    choices: [
      "They are issued by government-sponsored enterprises and are not direct obligations of the U.S. government",
      "They are direct obligations of the U.S. Treasury",
      "They carry the explicit full faith and credit backing of the U.S. government, the same as Ginnie Mae securities",
      "They are issued by state housing agencies and are exempt from federal tax"
    ],
    answer: 0,
    explanation: "Fannie Mae and Freddie Mac are government-sponsored enterprises (GSEs); their securities are guaranteed by the GSE itself and are not direct, explicit obligations of the U.S. government, although the market views their credit quality as very high. Ginnie Mae, a government agency, is the one whose guarantee carries the full faith and credit of the U.S. government.",
    ref: "agency securities — GSEs"
  },
  {
    id: "VEH-113",
    domain: "VEH",
    topic: "Agency & Mortgage-Backed",
    concept: "agency-securities",
    difficulty: 2,
    stem: "Interest received on Ginnie Mae (GNMA) pass-through certificates is:",
    choices: [
      "Subject to federal, state, and local income tax",
      "Exempt from state and local income tax but subject to federal income tax",
      "Exempt from federal income tax but subject to state income tax",
      "Exempt from federal, state, and local income tax"
    ],
    answer: 0,
    explanation: "Although GNMA securities carry the full faith and credit of the U.S. government, their interest does not get the state and local tax exemption that direct Treasury obligations receive; it is taxable at the federal, state, and local levels. Government backing and tax treatment are separate questions.",
    ref: "agency securities — GNMA taxation"
  },
  {
    id: "VEH-114",
    domain: "VEH",
    topic: "Agency & Mortgage-Backed",
    concept: "agency-securities",
    difficulty: 2,
    stem: "Compared with U.S. Treasury notes of the same maturity, debt securities of government-sponsored enterprises generally:",
    choices: [
      "Yield slightly less, because they are backed by the U.S. government and are more liquid",
      "Yield exactly the same, because both are considered government securities",
      "Yield much more, because they are rated below investment grade",
      "Yield slightly more, because they lack explicit full faith and credit backing"
    ],
    answer: 3,
    explanation: "GSE debt is not a direct obligation of the U.S. government, and it is somewhat less liquid than Treasuries, so investors demand a modestly higher yield. The spread is small because the market regards GSE credit as very high quality; these issues are not junk bonds.",
    ref: "agency securities — GSEs"
  },
  {
    id: "VEH-115",
    domain: "VEH",
    topic: "Agency & Mortgage-Backed",
    concept: "mortgage-backed-securities",
    difficulty: 1,
    stem: "An investor in a mortgage-backed pass-through certificate typically receives:",
    choices: [
      "Semiannual interest payments and all principal at maturity",
      "No payments until the certificate matures at face value",
      "Monthly payments that include both interest and a return of principal",
      "Quarterly dividends that vary with the issuer's profits"
    ],
    answer: 2,
    explanation: "Pass-throughs pass along the homeowners' monthly mortgage payments, net of fees, so investors receive monthly cash flows made up of interest and principal (including any prepayments). Because principal comes back throughout the life of the security, part of each payment is a return of capital, not income. Semiannual interest with principal at maturity describes a conventional bond.",
    ref: "mortgage-backed securities — pass-throughs"
  },
  {
    id: "VEH-116",
    domain: "VEH",
    topic: "Agency & Mortgage-Backed",
    concept: "mortgage-backed-securities",
    difficulty: 3,
    stem: "A CMO investor buys a Z-tranche (accrual tranche). Which statement best describes it?",
    choices: [
      "It is the first tranche to receive principal payments, so it has the shortest average life",
      "It is protected from both prepayment and extension risk by companion tranches",
      "It receives no cash payments until the earlier tranches are retired; meanwhile its interest accrues and is added to its principal",
      "It pays a floating rate that resets monthly to a short-term index"
    ],
    answer: 2,
    explanation: "A Z-tranche behaves much like a zero-coupon bond during the early years: it receives no cash, and the interest it earns accrues and increases its principal until the tranches ahead of it are paid off. Because its cash flows come last and are uncertain in timing, it is typically one of the most volatile tranches, not a protected one like a PAC.",
    ref: "collateralized mortgage obligations — Z-tranche"
  },
  {
    id: "VEH-117",
    domain: "VEH",
    topic: "Agency & Mortgage-Backed",
    concept: "mortgage-backed-securities",
    difficulty: 3,
    stem: "Mortgage rates fall sharply and homeowners refinance in large numbers. What is the expected effect on interest-only (IO) and principal-only (PO) strips backed by those mortgages?",
    choices: [
      "IO values tend to rise and PO values tend to fall",
      "PO values tend to rise and IO values tend to fall",
      "Both IO and PO values tend to rise",
      "Neither is affected, because the total cash flow from the pool is unchanged"
    ],
    answer: 1,
    explanation: "PO holders bought at a discount and receive principal at par; faster prepayments return that principal sooner, raising PO values. IO holders receive interest only on outstanding principal, so when mortgages are paid off early the interest stream shrinks and IO values fall. The opposite tends to happen when rates rise and prepayments slow.",
    ref: "collateralized mortgage obligations — IO/PO strips"
  },
  {
    id: "VEH-118",
    domain: "VEH",
    topic: "Agency & Mortgage-Backed",
    concept: "prepayment-vs-extension-risk",
    difficulty: 3,
    stem: "Compared with a planned amortization class (PAC) tranche, a targeted amortization class (TAC) tranche of a CMO:",
    choices: [
      "Offers some protection against prepayment risk but carries more extension risk",
      "Offers more protection than a PAC tranche against both prepayment and extension risk",
      "Carries no prepayment risk because it is backed by Treasury securities",
      "Offers protection against extension risk but not prepayment risk"
    ],
    answer: 0,
    explanation: "A PAC tranche is protected in both directions by companion tranches, giving it the most predictable cash flows. A TAC tranche is protected mainly against faster-than-expected prepayments (prepayment risk), but not against slower prepayments, so it has greater extension risk than a PAC. Investors receive a somewhat higher yield for accepting that.",
    ref: "collateralized mortgage obligations — PAC and TAC tranches"
  },
  {
    id: "VEH-119",
    domain: "VEH",
    topic: "Agency & Mortgage-Backed",
    concept: "prepayment-vs-extension-risk",
    difficulty: 2,
    stem: "The prepayment risk faced by holders of mortgage-backed securities is most similar to which risk faced by corporate bondholders?",
    choices: [
      "Default risk on a junk bond",
      "Currency risk on a foreign bond",
      "Liquidity risk on a thinly traded bond",
      "Call risk on a callable bond"
    ],
    answer: 3,
    explanation: "Both risks mean the investor's principal comes back early, typically when interest rates have fallen, forcing reinvestment at lower rates. Homeowners refinancing their mortgages is the MBS version of an issuer calling high-coupon bonds. Default, currency, and liquidity risks are unrelated to early return of principal.",
    ref: "mortgage-backed securities — prepayment risk"
  },
  {
    id: "VEH-120",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-yield-relationships",
    difficulty: 1,
    stem: "A $1,000 par bond with a 6% coupon is trading at $1,200. What is its current yield?",
    choices: [
      "6.00%",
      "7.20%",
      "5.00%",
      "4.50%"
    ],
    answer: 2,
    explanation: "Current yield = annual interest / current market price. Annual interest is 6% x $1,000 = $60, and $60 / $1,200 = 5.00%. The 6.00% figure is the nominal (coupon) yield, which is based on par value and does not change with the bond's price.",
    ref: "current yield calculation"
  },
  {
    id: "VEH-121",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-yield-relationships",
    difficulty: 2,
    stem: "A $1,000 par bond with a 5% coupon is trading at 95. Which of the following correctly ranks its yields from lowest to highest?",
    choices: [
      "Yield to maturity, current yield 5.26%, nominal yield 5.00%",
      "Current yield 4.75%, nominal yield 5.00%, yield to maturity",
      "Nominal yield 5.00%, current yield 5.26%, yield to maturity",
      "Nominal yield 5.00%, yield to maturity, current yield 5.26%"
    ],
    answer: 2,
    explanation: "The bond's price is 95% of par, or $950, so its current yield is $50 / $950 = 5.26%. For a discount bond, yield to maturity is higher still because it also counts the $50 gain as the bond rises to par at maturity. So the order is nominal < current yield < YTM; 4.75% wrongly multiplies the coupon by the price.",
    ref: "bond yield relationships"
  },
  {
    id: "VEH-122",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-yield-relationships",
    difficulty: 2,
    stem: "The yield to maturity quoted for a coupon bond assumes that the investor:",
    choices: [
      "Sells the bond on its first call date",
      "Holds the bond until maturity and reinvests each coupon at the yield to maturity",
      "Spends each coupon payment rather than reinvesting it",
      "Holds the bond until maturity and reinvests coupons at the coupon rate regardless of market rates"
    ],
    answer: 1,
    explanation: "YTM is the internal rate of return of the bond's cash flows, and achieving it requires holding to maturity and reinvesting every coupon at the YTM. If coupons are reinvested at lower rates, the realized return falls short, which is the essence of reinvestment risk. A yield that assumes the bond is redeemed on its call date is the yield to call.",
    ref: "yield to maturity — reinvestment assumption"
  },
  {
    id: "VEH-123",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-yield-relationships",
    difficulty: 3,
    stem: "An investor buys a bond at a discount. The bond is callable at par in three years and matures in fifteen years. Which yield is the HIGHEST?",
    choices: [
      "Yield to maturity",
      "Yield to call",
      "Current yield",
      "Nominal yield"
    ],
    answer: 1,
    explanation: "When a discount bond is called at par early, the investor collects the entire discount over a shorter period, so the yield to call exceeds the yield to maturity. For a discount bond the order is nominal < current < YTM < YTC; for a premium bond it is exactly reversed, with YTC the lowest.",
    ref: "bond yield relationships"
  },
  {
    id: "VEH-124",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-quotes-basis-points",
    difficulty: 1,
    stem: "A bond's yield rises from 4.25% to 4.60%. By how many basis points has the yield increased?",
    choices: [
      "3.5 basis points",
      "350 basis points",
      "0.35 basis points",
      "35 basis points"
    ],
    answer: 3,
    explanation: "One basis point equals 0.01% (one-hundredth of a percentage point). The yield rose 4.60% - 4.25% = 0.35 percentage points, which is 0.35 / 0.01 = 35 basis points. 350 basis points would be a 3.5 percentage point move.",
    ref: "basis points"
  },
  {
    id: "VEH-125",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-quotes-basis-points",
    difficulty: 1,
    stem: "A $1,000 par corporate bond is quoted at 98 1/2. What is the dollar price of one bond?",
    choices: [
      "$98.50",
      "$998.50",
      "$980.50",
      "$985.00"
    ],
    answer: 3,
    explanation: "Corporate bonds are quoted as a percentage of par, so each point equals $10 on a $1,000 bond. 98 1/2 means 98.5% of $1,000 = $985.00. A quote of 98 1/2 does not mean $98.50, which would be about a tenth of the bond's value.",
    ref: "bond price quotations — corporate"
  },
  {
    id: "VEH-126",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-quotes-basis-points",
    difficulty: 2,
    stem: "A $1,000 par Treasury note is quoted at 101-16. What is its dollar price?",
    choices: [
      "$1,011.60",
      "$1,016.00",
      "$1,015.00",
      "$1,001.60"
    ],
    answer: 2,
    explanation: "Treasury notes and bonds are quoted in points and 32nds of a point, so 101-16 means 101 and 16/32, or 101.5% of par. 101.5% x $1,000 = $1,015.00. Reading the quote as a decimal (101.16%, or $1,011.60) is the classic mistake.",
    ref: "bond price quotations — Treasury 32nds"
  },
  {
    id: "VEH-127",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-quotes-basis-points",
    difficulty: 2,
    stem: "An investor owns ten $1,000 par corporate bonds. Their quoted price rises from 97 1/4 to 98. What is the total increase in the market value of the position?",
    choices: [
      "$7.50",
      "$75.00",
      "$750.00",
      "$0.75"
    ],
    answer: 1,
    explanation: "The price rose 98 - 97.25 = 3/4 point. Each point is $10 on a $1,000 bond, so 3/4 point is $7.50 per bond, and ten bonds gain $7.50 x 10 = $75.00. $7.50 is the gain on a single bond.",
    ref: "bond price quotations — points"
  },
  {
    id: "VEH-128",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "convertible-parity",
    difficulty: 2,
    stem: "A $1,000 par convertible bond has a conversion price of $25 and is trading at $1,150. The common stock is trading at $27. What is the bond's conversion premium in dollars?",
    choices: [
      "$150",
      "$80",
      "$70",
      "$1,080"
    ],
    answer: 2,
    explanation: "The conversion ratio is $1,000 / $25 = 40 shares, so the conversion (parity) value is 40 x $27 = $1,080. The premium is what the market pays above that value: $1,150 - $1,080 = $70 (about 6.5% of conversion value). $150 compares the price to par rather than to conversion value, $80 is conversion value minus par, and $1,080 is the conversion value itself.",
    ref: "convertible bonds — conversion premium"
  },
  {
    id: "VEH-129",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "convertible-parity",
    difficulty: 3,
    stem: "The common stock underlying a convertible bond has risen far above the bond's conversion price. Which statement best describes how the convertible bond is now likely to trade?",
    choices: [
      "Near par, because a bond's price is set mainly by its coupon and prevailing interest rates",
      "Well below its conversion value, because holders expect the issuer to call the bond",
      "Mainly in response to changes in interest rates rather than the stock price",
      "At or slightly above its conversion value, rising and falling closely with the stock"
    ],
    answer: 3,
    explanation: "When the stock is well above the conversion price, the bond's value comes chiefly from the shares it can be converted into, so it trades at or near parity and moves almost in step with the stock. It cannot stay much below conversion value, because arbitrageurs would buy the bond and convert. Trading on coupon and interest rates, like a straight bond near its investment value, describes a convertible whose stock is far below the conversion price.",
    ref: "convertible bonds — price behavior"
  },
  {
    id: "VEH-130",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "convertible-parity",
    difficulty: 3,
    stem: "A client owns a $1,000 par convertible bond convertible into 20 shares. The issuer calls the bond at 102 while the stock trades at $60. What should the client most likely do?",
    choices: [
      "Convert the bond, because the 20 shares are worth $1,200 versus a $1,020 call price",
      "Accept the call, because $1,020 is more than par",
      "Accept the call, because conversion would trigger a taxable gain",
      "Hold the bond, because a called bond continues to pay interest"
    ],
    answer: 0,
    explanation: "Conversion value is 20 x $60 = $1,200, while the call price is 102% of par, or $1,020, so converting (or selling the bond or shares) is worth $180 more than surrendering to the call. Issuers often call convertibles in this situation precisely to force conversion. Interest stops on the call date, and converting a bond into the issuer's stock is generally not a taxable event.",
    ref: "convertible bonds — forced conversion"
  },
  {
    id: "VEH-131",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "duration-rate-sensitivity",
    difficulty: 2,
    stem: "A bond has a duration of 5 years. If market interest rates fall by 0.5 percentage point, the bond's price would be expected to:",
    choices: [
      "Fall about 2.5%",
      "Rise about 5%",
      "Rise about 2.5%",
      "Rise about 10%"
    ],
    answer: 2,
    explanation: "Duration estimates the percentage price change for a 1-percentage-point change in rates, in the opposite direction. Estimated change = -duration x change in rates = -5 x (-0.5%) = +2.5%. A 5% gain would require a full 1-point drop in rates.",
    ref: "duration"
  },
  {
    id: "VEH-132",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "duration-rate-sensitivity",
    difficulty: 3,
    stem: "A client has a $200,000 bond portfolio with an average duration of 8 years. If interest rates rise by 25 basis points, the portfolio's value would be expected to decline by approximately:",
    choices: [
      "$16,000",
      "$4,000",
      "$400",
      "$20,000"
    ],
    answer: 1,
    explanation: "25 basis points is 0.25 percentage point. Estimated price change = 8 x 0.25% = 2%, and 2% of $200,000 = $4,000. $16,000 would correspond to a full 1-percentage-point rise (8% decline), and $400 misplaces the decimal.",
    ref: "duration"
  },
  {
    id: "VEH-133",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "duration-rate-sensitivity",
    difficulty: 2,
    stem: "All else being equal, which of the following would INCREASE a bond's duration?",
    choices: [
      "A higher coupon rate",
      "A lower coupon rate",
      "A shorter time to maturity",
      "A higher market yield"
    ],
    answer: 1,
    explanation: "Duration measures the weighted average time to receive a bond's cash flows. A lower coupon puts relatively more of the value in the final principal payment, lengthening duration (a zero-coupon bond's duration equals its maturity). Higher coupons, shorter maturities, and higher yields all shorten duration.",
    ref: "duration — determinants"
  },
  {
    id: "VEH-134",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "convexity",
    difficulty: 2,
    stem: "For an option-free bond with positive convexity, which statement is TRUE when yields change by the same amount in either direction?",
    choices: [
      "The price increase when yields fall is greater than the price decrease when yields rise",
      "The price decrease when yields rise is greater than the price increase when yields fall",
      "The price increase and price decrease are exactly equal",
      "The bond's price does not change, because convexity offsets duration"
    ],
    answer: 0,
    explanation: "Convexity describes the curvature of the price-yield relationship. With positive convexity, the curve bows so that prices rise more for a given drop in yield than they fall for an equal rise in yield, which is favorable to the bondholder. Duration alone, a straight-line estimate, would predict equal moves.",
    ref: "convexity"
  },
  {
    id: "VEH-135",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "convexity",
    difficulty: 3,
    stem: "Why do callable bonds and mortgage-backed securities tend to show negative convexity when interest rates fall?",
    choices: [
      "Because their coupon payments rise as interest rates fall",
      "Because falling rates increase their default risk",
      "Because their durations lengthen sharply as rates fall",
      "Because the likelihood of calls or prepayments rises, limiting how much their prices can increase"
    ],
    answer: 3,
    explanation: "As rates fall, issuers become more likely to call bonds and homeowners more likely to refinance, so investors expect principal back early at a fixed price. That caps price appreciation (price compression), so the price-yield curve bends the 'wrong' way. Their durations actually shorten as rates fall, the reverse of an option-free bond's behavior.",
    ref: "convexity — negative convexity"
  },
  {
    id: "VEH-136",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "convexity",
    difficulty: 3,
    stem: "An analyst uses duration alone to estimate how the price of an option-free bond will respond to a large change in interest rates. Because of positive convexity, the duration estimate will:",
    choices: [
      "Overstate the price increase when yields fall and understate the price decrease when yields rise",
      "Be exactly correct regardless of the size of the rate change",
      "Understate the price increase when yields fall and overstate the price decrease when yields rise",
      "Understate the price change in both directions by the same amount"
    ],
    answer: 2,
    explanation: "Duration is a straight-line approximation, while the actual price-yield curve of an option-free bond is convex (bowed above the line). The actual price is therefore higher than the duration estimate in both directions: the gain is bigger than predicted when yields fall, and the loss is smaller than predicted when yields rise. The error grows with the size of the rate change.",
    ref: "convexity — duration estimate error"
  },
  {
    id: "VEH-137",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "call-put-features",
    difficulty: 1,
    stem: "The 'call protection' period of a callable bond is the period during which:",
    choices: [
      "The bondholder may sell the bond back to the issuer at par",
      "The issuer must call the bond if interest rates fall",
      "The bond is insured against default",
      "The issuer is not permitted to call the bond"
    ],
    answer: 3,
    explanation: "Call protection is the initial span of years after issuance during which the issuer cannot redeem the bonds, guaranteeing investors that interest stream for at least that long. The right of a holder to sell a bond back to the issuer is a put feature, and calls are always the issuer's option, never an obligation.",
    ref: "call features — call protection"
  },
  {
    id: "VEH-138",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "call-put-features",
    difficulty: 2,
    stem: "An investor owns ten $1,000 par bonds that the issuer calls at 103. Ignoring accrued interest, how much will the investor receive?",
    choices: [
      "$10,000",
      "$10,300",
      "$10,030",
      "$13,000"
    ],
    answer: 1,
    explanation: "A call price of 103 means 103% of par, or $1,030 per bond, which includes a $30 call premium. Ten bonds x $1,030 = $10,300. $10,030 adds only a $3 premium in total, a misreading of points.",
    ref: "call features — call premium"
  },
  {
    id: "VEH-139",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "call-put-features",
    difficulty: 2,
    stem: "A bondholder owns a bond with a put feature allowing redemption at par. Under which circumstance is the holder most likely to exercise the put?",
    choices: [
      "When interest rates have risen significantly, so the bond's market price is below par",
      "When interest rates have fallen significantly, so the bond's market price is above par",
      "When the issuer's credit rating has been upgraded",
      "When the bond is trading at a premium in the secondary market"
    ],
    answer: 0,
    explanation: "A put lets the holder sell the bond back at a set price, typically par. It is most valuable when rising rates have pushed the market price below par, because the holder can recover par and reinvest at the new, higher rates. When prices are above par, the holder would rather sell in the market or keep the bond.",
    ref: "put features"
  },
  {
    id: "VEH-140",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "sinking-fund",
    difficulty: 1,
    stem: "A sinking fund provision in a bond indenture requires the issuer to:",
    choices: [
      "Pledge specific real estate as collateral for the bonds",
      "Pay a premium above par if the bonds are called",
      "Allow bondholders to convert their bonds into common stock",
      "Set aside money periodically to retire part of the bond issue before maturity"
    ],
    answer: 3,
    explanation: "A sinking fund obligates the issuer to set aside money on a schedule to retire bonds before maturity, either by calling them or buying them in the market. Pledged real estate describes a mortgage bond, a payment above par on redemption is a call premium, and conversion into stock is a convertible feature.",
    ref: "sinking fund provisions"
  },
  {
    id: "VEH-141",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "sinking-fund",
    difficulty: 2,
    stem: "Which statement about a sinking fund is TRUE from a bondholder's point of view?",
    choices: [
      "It increases credit risk, because the issuer's cash is drained before maturity",
      "It eliminates interest-rate risk on the bonds",
      "It guarantees that every bond will be held until its stated maturity",
      "It reduces credit (default) risk, because debt is retired gradually instead of all at once at maturity"
    ],
    answer: 3,
    explanation: "Because the issuer retires the debt in stages, it does not face one large principal payment at maturity, which lowers default risk and generally supports the bond's credit quality. However, any particular bond may be retired early through a sinking fund call, so holders cannot count on keeping it to maturity. A sinking fund does nothing to remove interest-rate risk.",
    ref: "sinking fund provisions"
  },
  {
    id: "VEH-142",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "sinking-fund",
    difficulty: 3,
    stem: "An issuer must retire $10 million of its bonds this year to meet a sinking fund requirement. The bonds are trading at 92 and may be called for the sinking fund at par. The issuer will most likely:",
    choices: [
      "Call the bonds at par, because a sinking fund call must always be used",
      "Skip the payment, because sinking fund requirements apply only when bonds trade above par",
      "Buy the bonds in the open market, because that costs less than calling them at par",
      "Issue new bonds to pay a premium to the existing holders"
    ],
    answer: 2,
    explanation: "When the bonds trade below par, the issuer can satisfy the requirement more cheaply by purchasing them in the market at about 92 rather than calling them at 100. When bonds trade above par, calling them at the sinking fund price is cheaper. The sinking fund requirement applies regardless of where the bonds trade.",
    ref: "sinking fund provisions"
  },
  {
    id: "VEH-143",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "credit-spreads-default-risk",
    difficulty: 2,
    stem: "A 10-year corporate bond yields 6.10% and a 10-year Treasury note yields 4.35%. What is the corporate bond's credit spread?",
    choices: [
      "17.5 basis points",
      "175 basis points",
      "1,750 basis points",
      "10.45 basis points"
    ],
    answer: 1,
    explanation: "The credit spread is the yield difference between the corporate bond and a Treasury of the same maturity: 6.10% - 4.35% = 1.75 percentage points. Since one basis point is 0.01%, 1.75 percentage points equals 175 basis points. The spread is the extra yield investors demand for credit risk and lower liquidity.",
    ref: "credit spreads"
  },
  {
    id: "VEH-144",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "credit-spreads-default-risk",
    difficulty: 2,
    stem: "As the economy enters a recession, credit spreads between corporate bonds and Treasuries typically:",
    choices: [
      "Narrow, as investors become less concerned about default",
      "Widen, as investors demand more compensation for default risk",
      "Disappear, because Treasury yields rise to match corporate yields",
      "Stay constant, because spreads depend only on the bonds' maturity"
    ],
    answer: 1,
    explanation: "In recessions, expected defaults rise and investors move to safer assets (a 'flight to quality'), pushing Treasury prices up and lower-quality bond prices down. That widens the spread, especially for below-investment-grade bonds. Spreads typically narrow when the economy is expanding and default fears ease.",
    ref: "credit spreads — business cycle"
  },
  {
    id: "VEH-145",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "credit-spreads-default-risk",
    difficulty: 1,
    stem: "Which of the following bonds would most likely have the widest yield spread over a Treasury of the same maturity?",
    choices: [
      "A B-rated corporate bond",
      "An AAA-rated corporate bond",
      "An A-rated corporate bond",
      "A Treasury note"
    ],
    answer: 0,
    explanation: "Credit spreads grow as credit quality falls, because investors demand more yield for greater default risk. A B-rated bond is below investment grade, so its spread is far wider than that of AAA- or A-rated bonds. A Treasury note has no credit spread over itself.",
    ref: "credit spreads"
  },
  {
    id: "VEH-146",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-ratings",
    difficulty: 2,
    stem: "A client's corporate bond is downgraded by a rating agency from A to BB. What is the most likely immediate effect on the bond?",
    choices: [
      "Its coupon rate is reduced by the issuer to match the new rating",
      "Its market price rises, because lower-rated bonds pay higher yields to investors",
      "Nothing changes, because ratings affect only newly issued bonds",
      "Its market price falls and its yield rises, reflecting greater default risk"
    ],
    answer: 3,
    explanation: "A downgrade signals higher default risk, so investors demand a higher yield, and for a fixed coupon the only way to deliver that is a lower price. A drop from A to BB also moves the bond below investment grade, which may force some institutional holders to sell. The coupon is fixed by the indenture and does not change because of a rating action.",
    ref: "credit ratings"
  },
  {
    id: "VEH-147",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-ratings",
    difficulty: 1,
    stem: "Credit ratings assigned to bonds by rating agencies primarily evaluate:",
    choices: [
      "How much the bond's price will change when interest rates move",
      "Whether the bond's current market price represents a good value for investors",
      "The issuer's ability to make timely payments of interest and principal",
      "The bond's liquidity in the secondary market"
    ],
    answer: 2,
    explanation: "Bond ratings measure credit (default) risk: the likelihood that the issuer will pay interest and principal on time. They do not measure interest-rate risk, which depends on duration, and they are not buy or sell recommendations or measures of trading liquidity.",
    ref: "credit ratings"
  },
  {
    id: "VEH-148",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "zero-coupon-accretion",
    difficulty: 1,
    stem: "A zero-coupon bond:",
    choices: [
      "Pays interest monthly and returns principal in installments",
      "Is issued at a deep discount and pays no periodic interest, with the investor's return coming from the bond's growth to face value",
      "Pays a coupon that resets with short-term interest rates",
      "Has no maturity date and pays interest indefinitely"
    ],
    answer: 1,
    explanation: "Zero-coupon bonds pay no interest along the way; they are bought at a discount and mature at face value, and the difference is the investor's interest. Monthly principal-and-interest payments describe a mortgage pass-through, a resetting coupon is a floating-rate note, and a bond with no maturity is a perpetual bond.",
    ref: "zero-coupon bonds"
  },
  {
    id: "VEH-149",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "zero-coupon-accretion",
    difficulty: 2,
    stem: "A client wants to buy taxable corporate zero-coupon bonds for a long-term goal. In which type of account are they generally most appropriate, and why?",
    choices: [
      "A taxable account, because zero-coupon bonds are taxed only when they mature",
      "A tax-deferred account such as an IRA, because the annual accretion is otherwise taxed each year even though no cash is received",
      "A taxable account, because the accretion is treated as a tax-free return of capital",
      "A tax-deferred account, because zero-coupon bonds cannot legally be held in taxable accounts"
    ],
    answer: 1,
    explanation: "The annual accretion of a taxable zero-coupon bond is taxable interest each year, creating 'phantom income' because the holder receives no cash until maturity. Holding the bond in a tax-deferred account avoids paying tax on income not yet received. Taxable zeros can be held in taxable accounts; it is just less efficient. Municipal zeros are the exception, since their accretion is generally tax-exempt.",
    ref: "zero-coupon bonds — accretion taxation"
  },
  {
    id: "VEH-150",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "zero-coupon-accretion",
    difficulty: 2,
    stem: "A zero-coupon bond can be bought today for $500 and will mature at $1,000 in 12 years. Using the Rule of 72, its approximate annual yield is:",
    choices: [
      "6%",
      "8.33%",
      "12%",
      "4.17%"
    ],
    answer: 0,
    explanation: "The bond doubles in value from $500 to $1,000 over 12 years. Under the Rule of 72, the rate needed to double money in 12 years is about 72 / 12 = 6% per year, compounded. 8.33% (100% / 12) ignores compounding, and 12% would double money in about 6 years.",
    ref: "zero-coupon bonds — Rule of 72"
  },
  {
    id: "VEH-151",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "zero-coupon-accretion",
    difficulty: 3,
    stem: "All of the following statements about zero-coupon bonds are true EXCEPT:",
    choices: [
      "They have less price volatility than coupon bonds with the same maturity and credit quality",
      "They have no reinvestment risk if held to maturity",
      "Their duration equals their time to maturity",
      "They are purchased at a discount from face value"
    ],
    answer: 0,
    explanation: "Because all of a zero's value arrives in one payment at maturity, it has the longest duration for its maturity and therefore more price volatility than a coupon bond of the same maturity, not less. The other statements are true: there are no coupons to reinvest, duration equals maturity, and zeros are always bought at a discount.",
    ref: "zero-coupon bonds"
  },
  {
    id: "VEH-152",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "fixed-income-risks",
    difficulty: 1,
    stem: "A client owns a small issue of bonds from a little-known company. When she tries to sell, she finds few interested buyers and must accept a price well below recent trades. This illustrates:",
    choices: [
      "Reinvestment risk",
      "Purchasing power risk",
      "Liquidity (marketability) risk",
      "Call risk"
    ],
    answer: 2,
    explanation: "Liquidity risk is the risk of not being able to sell quickly without a significant price concession, and it is common for small, thinly traded bond issues. Reinvestment risk concerns the rate at which cash flows can be reinvested, purchasing power risk concerns inflation, and call risk concerns the issuer redeeming the bond early.",
    ref: "bond risks — liquidity risk"
  },
  {
    id: "VEH-153",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "fixed-income-risks",
    difficulty: 2,
    stem: "A retiree keeps her savings in 3-month Treasury bills, rolling the proceeds into new bills each time they mature, because she does not want her principal to fluctuate. To which risk is she MOST exposed?",
    choices: [
      "Interest-rate (price) risk",
      "Reinvestment risk",
      "Default risk",
      "Liquidity risk"
    ],
    answer: 1,
    explanation: "Short maturities minimize price risk, but they force the investor to reinvest frequently, so if rates fall her income drops at each rollover; that is reinvestment risk. Price and reinvestment risk pull in opposite directions: a long bond locks in a rate but fluctuates in price, while T-bills barely fluctuate but lock in nothing. Treasury bills carry essentially no default risk and are highly liquid.",
    ref: "bond risks — reinvestment risk vs. interest-rate risk"
  },
  {
    id: "VEH-154",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "fixed-income-risks",
    difficulty: 2,
    stem: "A client buys a 30-year Treasury bond and plans to hold it to maturity. Which risk does this strategy NOT eliminate?",
    choices: [
      "Credit (default) risk",
      "Purchasing power (inflation) risk",
      "The risk of receiving less than par at maturity because interest rates rose",
      "The risk of being unable to find a buyer at maturity"
    ],
    answer: 1,
    explanation: "Treasuries carry essentially no default risk, and holding to maturity means the investor receives par regardless of interest rate moves and never needs a buyer. What remains is inflation risk: decades of rising prices can greatly erode the real value of fixed coupon payments and the final principal.",
    ref: "bond risks — purchasing power risk"
  },
  {
    id: "VEH-155",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "fixed-income-risks",
    difficulty: 3,
    stem: "Which of the following statements about interest-rate risk are TRUE?\nI. All else equal, longer-maturity bonds have more interest-rate risk than shorter-maturity bonds.\nII. All else equal, lower-coupon bonds have more interest-rate risk than higher-coupon bonds.\nIII. Treasury bills have the greatest interest-rate risk of all Treasury securities.\nIV. Rising interest rates reduce the market value of existing fixed-rate bonds.",
    choices: [
      "I, II, and IV only",
      "I and III only",
      "II, III, and IV only",
      "III and IV only"
    ],
    answer: 0,
    explanation: "Interest-rate risk increases with maturity (I) and as coupon falls (II), because both lengthen duration, and rising rates push down the prices of existing fixed-rate bonds (IV). Statement III is false: Treasury bills are the shortest Treasuries and have the least interest-rate risk, which is why they are treated as cash equivalents.",
    ref: "bond risks — interest-rate risk"
  },
  {
    id: "VEH-156",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "international-bonds-currency-risk",
    difficulty: 2,
    stem: "A U.S. investor buys a bond denominated in a foreign currency. Over one year the bond returns 4% in its local currency, while the foreign currency falls 5% against the U.S. dollar. The investor's approximate return in U.S. dollars is:",
    choices: [
      "+4.0%",
      "+9.2%",
      "-5.0%",
      "-1.2%"
    ],
    answer: 3,
    explanation: "The local return and the currency move compound: 1.04 x 0.95 = 0.988, a return of about -1.2% in dollars. The 4% local gain was more than offset by the 5% currency loss. +9.2% would result if the foreign currency had risen against the dollar instead of falling.",
    ref: "foreign bonds — currency risk"
  },
  {
    id: "VEH-157",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "international-bonds-currency-risk",
    difficulty: 1,
    stem: "A bond issued in the United States by a foreign corporation, denominated in U.S. dollars and registered with the SEC, is called a:",
    choices: [
      "Eurodollar bond",
      "Sovereign bond",
      "Brady bond",
      "Yankee bond"
    ],
    answer: 3,
    explanation: "Yankee bonds are dollar-denominated bonds sold in the U.S. market by foreign issuers and registered with the SEC. Eurodollar bonds are also dollar-denominated but are issued outside the United States and are not SEC-registered. A sovereign bond is issued by a national government.",
    ref: "foreign bonds — Yankee bonds"
  },
  {
    id: "VEH-158",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "international-bonds-currency-risk",
    difficulty: 2,
    stem: "A U.S. investor owns bonds issued by a foreign government, denominated in that country's currency. Which statement is TRUE?",
    choices: [
      "The investor benefits if the U.S. dollar strengthens against the foreign currency",
      "The investor faces no credit risk, because all sovereign governments can print their own currency",
      "The investor faces no interest-rate risk, because foreign government bonds are not affected by rate changes",
      "The investor benefits if the foreign currency strengthens against the U.S. dollar, and also faces political (country) risk"
    ],
    answer: 3,
    explanation: "When the foreign currency strengthens, each interest and principal payment converts into more U.S. dollars, raising the investor's dollar return; a stronger dollar has the opposite effect. Sovereign bonds also carry political and country risk, including default or restructuring, and their prices still move inversely with interest rates.",
    ref: "foreign bonds — currency and political risk"
  },
  {
    id: "VEH-159",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "corporate-bond-security",
    difficulty: 1,
    stem: "A debenture is a corporate bond that is:",
    choices: [
      "Secured by a lien on the issuer's real estate",
      "Unsecured and backed only by the issuer's general credit",
      "Secured by stocks and bonds deposited with a trustee",
      "Secured by equipment such as railroad cars, trucks or aircraft"
    ],
    answer: 1,
    explanation: "A debenture has no specific collateral; holders rely on the issuer's general creditworthiness and rank as general (unsecured) creditors. Bonds secured by real estate are mortgage bonds, those secured by deposited securities are collateral trust bonds, and those secured by equipment are equipment trust certificates.",
    ref: "corporate bonds — debentures"
  },
  {
    id: "VEH-160",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "corporate-bond-security",
    difficulty: 2,
    stem: "An airline finances new aircraft by issuing debt secured by the planes themselves, with title held by a trustee until the debt is paid. These securities are:",
    choices: [
      "Equipment trust certificates",
      "Collateral trust bonds",
      "Mortgage bonds",
      "Subordinated debentures"
    ],
    answer: 0,
    explanation: "Equipment trust certificates are secured by movable equipment, typically aircraft, railroad cars, or trucks, with a trustee holding title until the debt is paid off. Collateral trust bonds are secured by securities deposited with a trustee, mortgage bonds by real property, and subordinated debentures have no collateral at all.",
    ref: "corporate bonds — equipment trust certificates"
  },
  {
    id: "VEH-161",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "corporate-bond-security",
    difficulty: 2,
    stem: "A holding company issues bonds secured by shares of its subsidiaries and other securities, which it deposits with a trustee. These bonds are:",
    choices: [
      "Collateral trust bonds",
      "Equipment trust certificates",
      "Mortgage bonds",
      "Income bonds"
    ],
    answer: 0,
    explanation: "Collateral trust bonds are backed by securities (stocks or bonds of other companies, often subsidiaries) pledged to and held by a trustee. Equipment trust certificates are backed by equipment and mortgage bonds by real estate. Income bonds pay interest only if earned and are typically issued in reorganizations.",
    ref: "corporate bonds — collateral trust bonds"
  },
  {
    id: "VEH-162",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "corporate-bond-security",
    difficulty: 3,
    stem: "A corporation has the following bonds outstanding, all with the same maturity. Which would most likely offer the HIGHEST yield?",
    choices: [
      "First mortgage bonds",
      "Senior debentures",
      "Equipment trust certificates",
      "Subordinated debentures"
    ],
    answer: 3,
    explanation: "Yield rises as an investor's claim becomes riskier. Subordinated debentures are unsecured and rank behind the issuer's other unsecured debt, so they carry the most default risk and must pay the highest yield. Mortgage bonds and equipment trust certificates are secured by collateral, and senior debentures rank ahead of subordinated debt.",
    ref: "corporate bonds — seniority and yield"
  },
  {
    id: "VEH-163",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "liquidation-priority",
    difficulty: 1,
    stem: "In a corporate liquidation, preferred stockholders are paid:",
    choices: [
      "Before debenture holders, because preferred stock pays a fixed dividend that must be honored first",
      "After all creditors, including subordinated debenture holders, but before common stockholders",
      "At the same time as secured bondholders",
      "After common stockholders, because preferred stockholders usually cannot vote"
    ],
    answer: 1,
    explanation: "Preferred stock is equity, so preferred holders are paid only after every class of creditor, from secured bondholders through subordinated debenture holders, has been satisfied. Their preference is over common stockholders, who are last. A fixed dividend does not make preferred stock debt, and lacking a vote does not lower its rank.",
    ref: "liquidation priority — preferred stock"
  },
  {
    id: "VEH-164",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "liquidation-priority",
    difficulty: 2,
    stem: "Which sequence correctly shows the order of claims in a corporate liquidation, from first paid to last paid?",
    choices: [
      "Debenture holders, secured creditors, preferred stockholders, subordinated debenture holders, common stockholders",
      "Secured creditors, unsecured creditors and debenture holders, subordinated debenture holders, preferred stockholders, common stockholders",
      "Preferred stockholders, secured creditors, debenture holders, common stockholders, subordinated debenture holders",
      "Secured creditors, preferred stockholders, debenture holders, subordinated debenture holders, common stockholders"
    ],
    answer: 1,
    explanation: "All creditors are paid before any stockholders: secured creditors first, then general unsecured creditors and debenture holders, then subordinated debt holders. Only after all debt is satisfied do preferred stockholders receive anything, and common stockholders are last. Preferred stock is equity, so it never ranks ahead of any debt.",
    ref: "liquidation priority"
  },
  {
    id: "VEH-165",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "liquidation-priority",
    difficulty: 3,
    stem: "Which statement about subordinated debenture holders in a corporate liquidation is TRUE?",
    choices: [
      "They are paid before secured bondholders because they accept more risk",
      "They are paid after preferred stockholders because they hold only unsecured claims",
      "They are paid after general unsecured creditors but before preferred stockholders",
      "They share equally with common stockholders"
    ],
    answer: 2,
    explanation: "Subordinated debentures are debt, but their indenture places them behind the issuer's senior and general unsecured debt. As creditors, they still rank ahead of all equity holders, including preferred stockholders. Accepting more risk earns them a higher yield, not a higher claim.",
    ref: "liquidation priority — subordinated debt"
  }
]);
