/* Series 65 question bank — Domain VEH: Investment Vehicle Characteristics */
window.S65_QUESTIONS = (window.S65_QUESTIONS || []).concat([
  {
    id: "VEH-001",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-price-yield-inverse",
    difficulty: 1,
    stem: "When market interest rates rise, the prices of existing fixed-rate bonds generally:",
    choices: [
      "Rise",
      "Fall",
      "Stay the same, because the coupon is fixed",
      "Rise only if the bond is callable"
    ],
    answer: 1,
    explanation: "Bond prices and market yields move inversely. When rates rise, an existing bond's fixed coupon is less attractive than new issues, so its price falls until its yield matches the market. A fixed coupon is exactly why the price must adjust.",
    ref: "bond price/yield relationship"
  },
  {
    id: "VEH-002",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-price-yield-inverse",
    difficulty: 2,
    stem: "A client owns a 4% coupon corporate bond. Comparable newly issued bonds now pay 6%. What is most likely true of the client's bond?",
    choices: [
      "It will trade at a premium because it was issued first and has seniority",
      "Its coupon will reset to 6% at the next payment date",
      "Its price is unaffected until it nears maturity",
      "It will trade at a discount so its yield to a new buyer approximates 6%"
    ],
    answer: 3,
    explanation: "A buyer will not accept 4% when 6% is available, so the bond's price falls below par until its yield is competitive. A fixed-rate coupon does not reset, and the price adjusts throughout the bond's life, not only near maturity.",
    ref: "bond price/yield relationship"
  },
  {
    id: "VEH-003",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-yield-relationships",
    difficulty: 2,
    stem: "An investor buys a callable bond at a premium. Assuming the bond is callable at par, which of the following yields will be the LOWEST?",
    choices: [
      "Yield to call",
      "Yield to maturity",
      "Current yield",
      "Nominal yield"
    ],
    answer: 0,
    explanation: "For a premium bond the order is nominal > current yield > YTM > YTC. The premium is lost when the bond is redeemed at par, and an early call forces that loss over a shorter period, so yield to call is lowest. The nominal (coupon) yield is the highest for a premium bond.",
    ref: "bond yield relationships"
  },
  {
    id: "VEH-004",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-yield-relationships",
    difficulty: 1,
    stem: "A $1,000 par bond with a 5% coupon is trading at $800. What is its current yield?",
    choices: [
      "5.00%",
      "8.00%",
      "6.25%",
      "4.00%"
    ],
    answer: 2,
    explanation: "Current yield = annual interest / current market price = $50 / $800 = 6.25%. 5% is the nominal (coupon) yield, which is based on par and ignores the discount price.",
    ref: "current yield calculation"
  },
  {
    id: "VEH-005",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-yield-relationships",
    difficulty: 3,
    stem: "A corporate bond has a 6% coupon and a current yield of 5.5%. Which of the following is true?",
    choices: [
      "The bond trades at a discount, and its yield to maturity is above 6%",
      "The bond trades at par, so all of its yields are equal",
      "The bond trades at a premium, and its yield to maturity is below 5.5%",
      "The bond trades at a premium, and its yield to maturity is above 6%"
    ],
    answer: 2,
    explanation: "A current yield below the coupon means the price is above par: $60 / 0.055 is about $1,091. For a premium bond, nominal > current yield > YTM, so YTM is below 5.5%. A YTM above the coupon would require a discount price.",
    ref: "bond yield relationships"
  },
  {
    id: "VEH-006",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "convertible-parity",
    difficulty: 2,
    stem: "A $1,000 par convertible bond is convertible into common stock at $40 per share. The common stock is trading at $44. What is the bond's parity price?",
    choices: [
      "$1,100",
      "$1,000",
      "$1,040",
      "$1,250"
    ],
    answer: 0,
    explanation: "Conversion ratio = $1,000 / $40 = 25 shares. Parity price of the bond = 25 x $44 = $1,100. $1,000 is par value, which ignores the stock's price above the conversion price.",
    ref: "convertible bond parity"
  },
  {
    id: "VEH-007",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "convertible-parity",
    difficulty: 3,
    stem: "A $1,000 par convertible bond with a conversion price of $50 is trading at 110. At what price must the common stock trade to be at parity with the bond?",
    choices: [
      "$50.00",
      "$45.45",
      "$60.50",
      "$55.00"
    ],
    answer: 3,
    explanation: "Conversion ratio = $1,000 / $50 = 20 shares. The bond trades at 110% of par, or $1,100, so parity stock price = $1,100 / 20 = $55.00. $50 is the conversion price, which would be parity only if the bond traded at par.",
    ref: "convertible bond parity"
  },
  {
    id: "VEH-008",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "treasury-tips-strips",
    difficulty: 1,
    stem: "With Treasury Inflation-Protected Securities (TIPS), which feature is adjusted for changes in the Consumer Price Index?",
    choices: [
      "The coupon rate",
      "The principal value",
      "The maturity date",
      "How often interest is paid"
    ],
    answer: 1,
    explanation: "TIPS principal is adjusted by the CPI. The fixed coupon rate is applied to the adjusted principal, so interest payments rise with inflation even though the rate itself does not change. TIPS pay interest semiannually.",
    ref: "U.S. Treasury securities — TIPS"
  },
  {
    id: "VEH-009",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "treasury-tips-strips",
    difficulty: 2,
    stem: "A client must pay a known lump sum in 15 years and wants to eliminate reinvestment risk while keeping credit risk minimal. Which investment is most suitable?",
    choices: [
      "Treasury STRIPS maturing in 15 years",
      "30-year Treasury bonds",
      "A rolling series of 13-week Treasury bills",
      "GNMA pass-through certificates"
    ],
    answer: 0,
    explanation: "STRIPS are zero-coupon Treasury obligations. They pay no interest to reinvest and mature at face value on a known date, which removes reinvestment risk. Coupon Treasuries and rolled T-bills require reinvesting at unknown future rates, and GNMAs return principal unpredictably.",
    ref: "zero-coupon Treasury STRIPS"
  },
  {
    id: "VEH-010",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "muni-go-vs-revenue",
    difficulty: 1,
    stem: "General obligation (GO) municipal bonds are backed by:",
    choices: [
      "Revenues generated by the specific facility or project being financed",
      "Lease payments from a private corporation",
      "The full faith, credit, and taxing power of the issuing municipality",
      "The full faith and credit of the U.S. government"
    ],
    answer: 2,
    explanation: "GO bonds are backed by the issuer's taxing power, mainly property (ad valorem) taxes for local issuers. Bonds repaid from a facility's revenues, or from lease payments by a private corporation, are revenue bonds. Municipal bonds are not backed by the federal government.",
    ref: "municipal securities — GO vs revenue"
  },
  {
    id: "VEH-011",
    domain: "VEH",
    topic: "Municipal Bonds",
    concept: "muni-go-vs-revenue",
    difficulty: 2,
    stem: "A state authority issues bonds to build a toll bridge. The bonds will be repaid solely from tolls collected on the bridge. These bonds are best described as:",
    choices: [
      "General obligation bonds",
      "Revenue bonds",
      "Tax anticipation notes",
      "Treasury bonds"
    ],
    answer: 1,
    explanation: "Revenue bonds are repaid from the income of the project they finance, such as tolls, user fees, or rents, rather than from general taxes. GO bonds rely on taxing power, and tax anticipation notes are short-term borrowings repaid from expected tax receipts.",
    ref: "municipal securities — GO vs revenue"
  },
  {
    id: "VEH-012",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "duration-rate-sensitivity",
    difficulty: 2,
    stem: "Assuming the same credit quality, which of the following bonds has the greatest duration and therefore the greatest price sensitivity to interest rate changes?",
    choices: [
      "5-year zero-coupon bond",
      "10-year bond with an 8% coupon",
      "20-year bond with an 8% coupon",
      "20-year zero-coupon bond"
    ],
    answer: 3,
    explanation: "Duration increases with longer maturity and lower coupon. A zero-coupon bond's duration equals its maturity, so the 20-year zero has a duration of 20. The 20-year 8% bond's coupons shorten its duration to well under 20.",
    ref: "duration"
  },
  {
    id: "VEH-013",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "duration-rate-sensitivity",
    difficulty: 3,
    stem: "A bond fund has an average duration of 7 years. If interest rates rise by 1 percentage point, the fund's value would be expected to:",
    choices: [
      "Rise about 7%",
      "Fall about 1%",
      "Fall about 0.7%",
      "Fall about 7%"
    ],
    answer: 3,
    explanation: "Duration estimates the percentage price change for a 1-point change in rates: about 7 x 1% = 7%. The direction is opposite to the rate change, so a rate increase means a price decline of roughly 7%.",
    ref: "duration"
  },
  {
    id: "VEH-014",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-ratings",
    difficulty: 1,
    stem: "Under Standard & Poor's rating scale, what is the lowest rating considered investment grade?",
    choices: [
      "A",
      "BBB",
      "BB",
      "B"
    ],
    answer: 1,
    explanation: "Investment grade under S&P runs from AAA through BBB (Moody's: Aaa through Baa). BB and lower are speculative, or high-yield, grades. A is investment grade but is not the lowest such rating.",
    ref: "credit ratings — investment grade"
  },
  {
    id: "VEH-015",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "bond-ratings",
    difficulty: 2,
    stem: "A client asks why a bond rated Ba1 by Moody's yields more than an otherwise similar bond rated Baa3. The best explanation is:",
    choices: [
      "Ba1 is below investment grade, so investors demand more yield for the credit risk",
      "Ba1 is the higher rating, but the bond has a longer maturity",
      "Baa3 bonds are insured against default",
      "Both are investment grade; the Ba1 bond is simply less liquid in the secondary market"
    ],
    answer: 0,
    explanation: "Baa3 is Moody's lowest investment-grade rating, and Ba1 is the highest speculative-grade rating, one notch lower. The lower rating means higher default risk, which investors require more yield to bear. Ratings do not imply insurance.",
    ref: "credit ratings — investment grade"
  },
  {
    id: "VEH-016",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "call-put-features",
    difficulty: 2,
    stem: "A client owns a callable corporate bond. If interest rates decline significantly, the client's greatest concern is:",
    choices: [
      "Purchasing power risk",
      "Default risk",
      "Reinvestment risk, because the bond may be called and the proceeds reinvested at lower rates",
      "Liquidity risk"
    ],
    answer: 2,
    explanation: "Issuers tend to call bonds when rates fall so they can refinance more cheaply. The investor gets principal back just when only lower yields are available. Falling rates do not by themselves raise default or liquidity risk.",
    ref: "call features"
  },
  {
    id: "VEH-017",
    domain: "VEH",
    topic: "Fixed Income",
    concept: "call-put-features",
    difficulty: 3,
    stem: "Compared with an otherwise identical bond without the feature, a bond with a put option exercisable by the holder will typically:",
    choices: [
      "Offer a higher yield, because the put feature benefits the issuer",
      "Offer a lower yield, because the put feature benefits the bondholder",
      "Offer the same yield, because put features are rarely exercised",
      "Fall more in price when interest rates rise"
    ],
    answer: 1,
    explanation: "A put lets the holder sell the bond back to the issuer, usually at par, which protects the holder when rates rise. Investors pay for that protection by accepting a lower yield. For the same reason, a puttable bond's price falls less, not more, when rates rise.",
    ref: "put features"
  },
  {
    id: "VEH-018",
    domain: "VEH",
    topic: "Cash Equivalents",
    concept: "money-market-instruments",
    difficulty: 1,
    stem: "Which of the following is NOT a money market instrument?",
    choices: [
      "A newly issued 10-year Treasury note",
      "Treasury bills",
      "Commercial paper",
      "Banker's acceptances"
    ],
    answer: 0,
    explanation: "Money market instruments are short-term debt, generally maturing in one year or less: T-bills, commercial paper, banker's acceptances, and short-term CDs. A newly issued 10-year note is an intermediate-term capital market security.",
    ref: "money market instruments"
  },
  {
    id: "VEH-019",
    domain: "VEH",
    topic: "Cash Equivalents",
    concept: "money-market-instruments",
    difficulty: 2,
    stem: "Commercial paper is generally exempt from registration under the Securities Act of 1933 if its maturity does not exceed:",
    choices: [
      "90 days",
      "180 days",
      "270 days",
      "1 year"
    ],
    answer: 2,
    explanation: "Section 3(a)(3) of the Securities Act of 1933 exempts short-term commercial notes with maturities of no more than 270 days. That is why commercial paper is typically issued with maturities of 270 days or less.",
    ref: "Securities Act of 1933, Section 3(a)(3)"
  },
  {
    id: "VEH-020",
    domain: "VEH",
    topic: "Agency & Mortgage-Backed",
    concept: "mortgage-backed-securities",
    difficulty: 1,
    stem: "Which of the following issues or guarantees securities backed by the full faith and credit of the U.S. government?",
    choices: [
      "Fannie Mae (FNMA)",
      "Freddie Mac (FHLMC)",
      "Federal Home Loan Banks",
      "Ginnie Mae (GNMA)"
    ],
    answer: 3,
    explanation: "GNMA is a government agency within HUD, and its guarantee carries the full faith and credit of the U.S. government. FNMA, FHLMC, and the Federal Home Loan Banks are government-sponsored enterprises whose securities lack that explicit backing.",
    ref: "agency securities"
  },
  {
    id: "VEH-021",
    domain: "VEH",
    topic: "Agency & Mortgage-Backed",
    concept: "mortgage-backed-securities",
    difficulty: 2,
    stem: "When interest rates fall sharply, investors in mortgage-backed pass-through securities are primarily exposed to:",
    choices: [
      "Prepayment risk",
      "Extension risk",
      "Credit risk",
      "Currency risk"
    ],
    answer: 0,
    explanation: "Falling rates lead homeowners to refinance, so principal comes back faster than expected and must be reinvested at lower rates. Extension risk is the opposite case: rising rates slow prepayments and lengthen the security's expected life.",
    ref: "mortgage-backed securities — prepayment risk"
  },
  {
    id: "VEH-022",
    domain: "VEH",
    topic: "Agency & Mortgage-Backed",
    concept: "mortgage-backed-securities",
    difficulty: 3,
    stem: "Which statement about a planned amortization class (PAC) tranche of a collateralized mortgage obligation (CMO) is TRUE?",
    choices: [
      "PAC tranches are backed by the full faith and credit of the U.S. government",
      "PAC tranches eliminate prepayment and extension risk under all possible interest rate scenarios",
      "PAC tranches typically offer higher yields than companion (support) tranches with similar average lives",
      "PAC cash flows are more predictable because companion tranches absorb most prepayment variability"
    ],
    answer: 3,
    explanation: "A PAC follows a set principal schedule within a range of prepayment speeds. Companion tranches take most of the prepayment and extension risk, so PACs are more predictable and yield less than companions. PACs reduce prepayment risk but do not eliminate it, and CMOs are not direct U.S. government obligations.",
    ref: "CMO tranches"
  },
  {
    id: "VEH-023",
    domain: "VEH",
    topic: "Equities",
    concept: "preferred-stock-features",
    difficulty: 3,
    stem: "The market price of which type of preferred stock would generally be LEAST sensitive to changes in interest rates?",
    choices: [
      "Cumulative preferred",
      "Adjustable-rate preferred",
      "Callable preferred",
      "Participating preferred"
    ],
    answer: 1,
    explanation: "An adjustable-rate preferred resets its dividend periodically to a benchmark rate, so its price tends to stay near par as rates change. Cumulative, callable, and participating preferred all pay fixed stated dividends, so their prices move inversely with rates much as fixed income does.",
    ref: "preferred stock features"
  },
  {
    id: "VEH-024",
    domain: "VEH",
    topic: "Equities",
    concept: "preferred-stock-features",
    difficulty: 2,
    stem: "Which of the following statements about preferred stock are TRUE?\nI. Preferred stockholders have priority over common stockholders in a liquidation.\nII. Preferred stockholders generally have the same voting rights as common stockholders.\nIII. Preferred dividends are a legal obligation of the issuer, like bond interest.\nIV. Participating preferred may receive dividends above the stated rate.",
    choices: [
      "I and II",
      "II and III",
      "I and IV",
      "III and IV"
    ],
    answer: 2,
    explanation: "Preferred ranks ahead of common in liquidation (I), and participating preferred can share in earnings beyond its stated dividend (IV). Preferred holders usually have no voting rights (II is false). Preferred dividends must be declared by the board and, unlike bond interest, are not a legal obligation (III is false).",
    ref: "preferred stock features"
  },
  {
    id: "VEH-025",
    domain: "VEH",
    topic: "Equities",
    concept: "rights-warrants",
    difficulty: 1,
    stem: "Which of the following best describes a warrant?",
    choices: [
      "A short-term privilege allowing existing shareholders to buy new shares below the market price, usually within weeks",
      "An obligation to buy shares at a fixed price on a future date",
      "A long-term option to buy the issuer's stock, typically above market at issuance, often attached to a bond offering",
      "A certificate representing shares of a foreign company traded in the U.S."
    ],
    answer: 2,
    explanation: "Warrants are long-term and usually carry an exercise price above the stock's market price when issued. They are often attached to debt or preferred as a 'sweetener.' The short-term privilege to buy below market is a right, and a certificate for foreign shares is an ADR.",
    ref: "rights and warrants"
  },
  {
    id: "VEH-026",
    domain: "VEH",
    topic: "Equities",
    concept: "rights-warrants",
    difficulty: 2,
    stem: "A corporation plans to issue additional common shares and gives existing shareholders subscription rights. From the shareholders' perspective, the primary purpose of the rights is to:",
    choices: [
      "Guarantee a higher future dividend",
      "Let them maintain their proportionate ownership by buying new shares below market",
      "Allow them to convert their common shares into bonds",
      "Give them a long-term option to buy additional shares above the current market price"
    ],
    answer: 1,
    explanation: "Preemptive rights let current owners buy enough new shares to avoid dilution of their ownership percentage, usually at a subscription price below market and for a short period. A long-term option priced above market describes a warrant.",
    ref: "rights and warrants"
  },
  {
    id: "VEH-027",
    domain: "VEH",
    topic: "Equities",
    concept: "adr-basics",
    difficulty: 1,
    stem: "An investor buys American Depositary Receipts (ADRs) that trade in U.S. dollars on a U.S. exchange. Which risk does the investor still face?",
    choices: [
      "Interest rate risk only",
      "Call risk",
      "No additional risk beyond that of a U.S. company's stock",
      "Currency exchange risk"
    ],
    answer: 3,
    explanation: "ADRs are quoted and pay dividends in dollars, but the underlying shares are valued in a foreign currency and the company earns in that currency. Exchange rate changes therefore affect the ADR's value and dividends. ADR holders also face foreign political and economic risk.",
    ref: "American Depositary Receipts"
  },
  {
    id: "VEH-028",
    domain: "VEH",
    topic: "Equities",
    concept: "reit-basics",
    difficulty: 1,
    stem: "To avoid corporate-level taxation on distributed income, a real estate investment trust (REIT) must distribute at least what percentage of its taxable income to shareholders?",
    choices: [
      "90%",
      "75%",
      "50%",
      "100%"
    ],
    answer: 0,
    explanation: "A REIT must distribute at least 90% of its taxable income to qualify for conduit (pass-through) treatment on the income it distributes. The 75% figure is the separate requirement that most of a REIT's assets and income be real-estate related.",
    ref: "Internal Revenue Code — REIT requirements"
  },
  {
    id: "VEH-029",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "investment-company-types",
    difficulty: 1,
    stem: "Which of the following describes a closed-end fund?",
    choices: [
      "It continuously issues new shares and redeems shares at NAV",
      "It must always sell shares with a front-end sales charge",
      "It holds a fixed, unmanaged portfolio of securities and terminates on a stated future date",
      "After its IPO, its shares trade in the secondary market at prices above or below NAV"
    ],
    answer: 3,
    explanation: "A closed-end fund issues a fixed number of shares in an IPO, and the shares then trade on an exchange at supply-and-demand prices, which can be a premium or a discount to NAV. Continuous issuance and redemption at NAV describe an open-end fund, and a fixed, unmanaged portfolio describes a UIT.",
    ref: "Investment Company Act of 1940"
  },
  {
    id: "VEH-030",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "investment-company-types",
    difficulty: 2,
    stem: "Which type of investment company holds a fixed portfolio that is not actively managed, issues redeemable units, and terminates on a stated date?",
    choices: [
      "Unit investment trust",
      "Closed-end fund",
      "Open-end fund",
      "Face-amount certificate company"
    ],
    answer: 0,
    explanation: "A UIT buys a set portfolio, has no investment adviser actively trading it, issues redeemable units, and dissolves at a set termination date. Open-end and closed-end funds are managed investment companies, and face-amount certificate companies issue debt-like certificates.",
    ref: "Investment Company Act of 1940"
  },
  {
    id: "VEH-031",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "investment-company-types",
    difficulty: 2,
    stem: "An investor places an order at 11:00 a.m. to redeem shares of an open-end mutual fund. At what price will the redemption be executed (before any redemption fee or CDSC)?",
    choices: [
      "The prior day's closing NAV",
      "The NAV at the time the order is entered",
      "The NAV next computed after the order is received",
      "The fund's public offering price"
    ],
    answer: 2,
    explanation: "Mutual funds use forward pricing: purchases and redemptions are executed at the next NAV calculated after the order is received, typically at the market close. Using a prior price is not permitted, and the POP applies to purchases, not redemptions.",
    ref: "forward pricing — Investment Company Act rules"
  },
  {
    id: "VEH-032",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "nav-pop-sales-charge",
    difficulty: 2,
    stem: "A mutual fund has a net asset value of $19.00 and a public offering price of $20.00. What is the sales charge as a percentage?",
    choices: [
      "5.26%",
      "5.00%",
      "4.75%",
      "1.00%"
    ],
    answer: 1,
    explanation: "Sales charge % = (POP - NAV) / POP = ($20.00 - $19.00) / $20.00 = 5.00%. Sales charges are expressed as a percentage of the offering price. Dividing by NAV ($1 / $19 = 5.26%) is the common mistake.",
    ref: "mutual fund sales charge calculation"
  },
  {
    id: "VEH-033",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "nav-pop-sales-charge",
    difficulty: 3,
    stem: "A mutual fund has a NAV of $9.40 and a maximum sales charge of 6%. What is its public offering price?",
    choices: [
      "$9.96",
      "$10.00",
      "$9.98",
      "$10.34"
    ],
    answer: 1,
    explanation: "Because the sales charge is a percentage of POP, POP = NAV / (1 - sales charge %) = $9.40 / 0.94 = $10.00. Check: $10.00 - $9.40 = $0.60, which is 6% of $10.00. Multiplying NAV by 1.06 ($9.96) wrongly treats the charge as a percentage of NAV.",
    ref: "mutual fund sales charge calculation"
  },
  {
    id: "VEH-034",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "share-classes-breakpoints",
    difficulty: 2,
    stem: "A client will invest $250,000 in a fund family and expects to hold the shares for 15 years or more. Which share class is generally the most cost-effective?",
    choices: [
      "Class C",
      "Class B",
      "All classes cost roughly the same over that period",
      "Class A"
    ],
    answer: 3,
    explanation: "A large purchase qualifies Class A shares for breakpoint discounts on the front-end load, and A shares have lower ongoing 12b-1 fees. Over a long holding period that typically costs less than the higher annual expenses of C shares (or B shares).",
    ref: "mutual fund share classes — FINRA guidance"
  },
  {
    id: "VEH-035",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "share-classes-breakpoints",
    difficulty: 3,
    stem: "A client invests $40,000 in Class A shares today and plans to invest another $60,000 over the next year. The fund's next breakpoint is at $100,000. Which feature lets the client receive the reduced sales charge on today's purchase?",
    choices: [
      "Letter of intent",
      "Rights of accumulation",
      "Breakpoint sale",
      "Conversion (exchange) privilege"
    ],
    answer: 0,
    explanation: "A letter of intent lets an investor get the breakpoint pricing now in exchange for a nonbinding commitment to reach the breakpoint, generally within 13 months. Rights of accumulation give reduced charges on later purchases based on holdings already owned. A 'breakpoint sale' is the prohibited practice of selling just below a breakpoint.",
    ref: "mutual fund breakpoints"
  },
  {
    id: "VEH-036",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "etf-etn",
    difficulty: 2,
    stem: "Which of the following is a key difference between exchange-traded notes (ETNs) and exchange-traded funds (ETFs)?",
    choices: [
      "ETNs hold the index securities in a separate trust for investors",
      "ETNs are registered as open-end investment companies",
      "ETNs are unsecured debt of the issuer, exposing investors to its credit risk",
      "ETNs guarantee return of principal at maturity regardless of index performance"
    ],
    answer: 2,
    explanation: "An ETN is a senior unsecured note whose return tracks an index. It owns no portfolio for investors, and if the issuer fails, holders are unsecured creditors. ETFs are typically registered investment companies that hold the underlying securities. ETNs do not guarantee principal.",
    ref: "exchange-traded products"
  },
  {
    id: "VEH-037",
    domain: "VEH",
    topic: "Pooled Investments",
    concept: "etf-etn",
    difficulty: 1,
    stem: "An investor wants a diversified index investment that can be bought and sold throughout the trading day using limit orders. Which product best fits?",
    choices: [
      "Exchange-traded fund",
      "Open-end index mutual fund",
      "Unit investment trust",
      "Fixed annuity"
    ],
    answer: 0,
    explanation: "ETFs trade on exchanges at market prices throughout the day, so investors can use limit orders, and they can be bought on margin or sold short. Open-end mutual funds are priced only once a day at the next computed NAV.",
    ref: "exchange-traded products"
  },
  {
    id: "VEH-038",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-risk-reward",
    difficulty: 1,
    stem: "What is the maximum potential loss for an investor who buys a call option?",
    choices: [
      "Unlimited",
      "The strike price times 100",
      "The premium paid",
      "The strike price plus the premium"
    ],
    answer: 2,
    explanation: "An option buyer can lose no more than the premium paid, which is lost if the option expires worthless. Unlimited loss applies to the writer of an uncovered call, not the buyer.",
    ref: "options basics"
  },
  {
    id: "VEH-039",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-risk-reward",
    difficulty: 2,
    stem: "Which of the following option positions has unlimited maximum loss potential?",
    choices: [
      "Long call",
      "Long put",
      "Short put",
      "Short (uncovered) call"
    ],
    answer: 3,
    explanation: "A naked call writer must deliver stock at the strike price however high the market goes, so the loss has no limit. A short put's maximum loss is the strike price minus the premium, because the stock cannot fall below zero. Long options risk only the premium.",
    ref: "options basics"
  },
  {
    id: "VEH-040",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-strategies",
    difficulty: 2,
    stem: "A client owns 100 shares of a stock, expects its price to stay flat, wants extra income, and would be willing to sell the shares if the price rises. Which strategy fits these goals?",
    choices: [
      "Buy a put",
      "Sell (write) a call",
      "Buy a call",
      "Sell (write) a put"
    ],
    answer: 1,
    explanation: "Writing a covered call brings in premium income against shares already owned. The trade-off is that the shares may be called away if the price rises above the strike. Buying a put is a hedge that costs a premium rather than producing income.",
    ref: "covered call writing"
  },
  {
    id: "VEH-041",
    domain: "VEH",
    topic: "Derivatives",
    concept: "options-strategies",
    difficulty: 3,
    stem: "An investor buys 100 shares of stock at $60 and at the same time buys 1 put with a $55 strike price for a $2 premium. What is the investor's maximum potential loss?",
    choices: [
      "$200",
      "$500",
      "$700",
      "$5,800"
    ],
    answer: 2,
    explanation: "With a protective put, the maximum loss = (purchase price - strike) + premium = ($60 - $55) + $2 = $7 per share, or $700. Below $55 the put offsets any further decline in the stock. $500 ignores the premium, and $200 counts only the premium.",
    ref: "protective put"
  },
  {
    id: "VEH-042",
    domain: "VEH",
    topic: "Derivatives",
    concept: "forwards-vs-futures",
    difficulty: 2,
    stem: "Which of the following correctly distinguishes futures contracts from forward contracts?",
    choices: [
      "Futures are standardized, exchange-traded, and marked to market daily",
      "Forwards are standardized and traded on organized exchanges",
      "Futures carry more counterparty risk than forwards",
      "Forwards require daily mark-to-market settlement of gains and losses through a clearinghouse"
    ],
    answer: 0,
    explanation: "Futures have standardized terms, trade on exchanges, and settle daily through a clearinghouse, which greatly reduces counterparty risk. Forwards are privately negotiated, customized agreements, usually settled at the end, and carry more counterparty risk.",
    ref: "forwards vs futures"
  },
  {
    id: "VEH-043",
    domain: "VEH",
    topic: "Derivatives",
    concept: "forwards-vs-futures",
    difficulty: 2,
    stem: "A wheat farmer is concerned that wheat prices will fall before her crop is harvested and sold in several months. Which action would hedge this risk?",
    choices: [
      "Buy wheat futures contracts",
      "Sell wheat futures contracts",
      "Sell wheat put options",
      "Take no position and sell the wheat in the spot market at harvest"
    ],
    answer: 1,
    explanation: "A producer worried about falling prices uses a short hedge: selling futures locks in a sale price, and gains on the short futures offset a lower price for the crop. Buying futures protects a buyer against rising prices. Selling puts adds downside exposure, and waiting for the spot market leaves the risk unhedged.",
    ref: "hedging with futures"
  },
  {
    id: "VEH-044",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "annuity-types",
    difficulty: 2,
    stem: "A client wants an annuity that credits interest linked partly to a stock market index, protects principal from market losses, and accepts a cap on credited gains. Which product best matches?",
    choices: [
      "Variable annuity",
      "Immediate fixed annuity",
      "Variable universal life",
      "Fixed indexed annuity"
    ],
    answer: 3,
    explanation: "A fixed indexed annuity credits interest based on an index, subject to caps or participation rates, with a floor that protects against index losses. A variable annuity exposes the owner directly to subaccount losses, and an immediate fixed annuity pays a set income with no index link.",
    ref: "annuity types"
  },
  {
    id: "VEH-045",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "annuity-types",
    difficulty: 3,
    stem: "A variable annuity owner has annuitized the contract under a life income option. Which statement is TRUE?",
    choices: [
      "The number of annuity units changes each month while each unit's value stays fixed",
      "Payments are guaranteed to stay level for life",
      "The annuitant may withdraw the remaining account value at any time without restriction or surrender charge",
      "The number of annuity units is fixed; the payment varies with subaccount performance relative to the AIR"
    ],
    answer: 3,
    explanation: "At annuitization, accumulation units become a fixed number of annuity units. Each unit's value moves with the separate account, so payments rise when returns beat the assumed interest rate (AIR) and fall when they lag. Level guaranteed payments describe a fixed annuity, and life annuitization generally gives up access to a lump sum.",
    ref: "variable annuities — accumulation vs annuitization"
  },
  {
    id: "VEH-046",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "life-insurance-types",
    difficulty: 1,
    stem: "A young couple with two small children and a limited budget wants the largest possible death benefit for the next 20 years. Which policy is most suitable?",
    choices: [
      "Term life",
      "Whole life",
      "Universal life",
      "Variable universal life"
    ],
    answer: 0,
    explanation: "Term life is pure death protection for a set period and builds no cash value, so it gives the most coverage per premium dollar. Whole, universal, and variable universal life include cash value, which makes the premium much higher for the same death benefit.",
    ref: "life insurance types"
  },
  {
    id: "VEH-047",
    domain: "VEH",
    topic: "Insurance Products",
    concept: "life-insurance-types",
    difficulty: 2,
    stem: "Which type of permanent life insurance allows the policyowner to adjust premium payments and the death benefit, with cash value credited at an interest rate set by the insurer subject to a guaranteed minimum?",
    choices: [
      "Whole life",
      "Universal life",
      "Term life",
      "Variable life"
    ],
    answer: 1,
    explanation: "Universal life offers flexible premiums and an adjustable death benefit, and its cash value earns an insurer-declared rate with a guaranteed floor. Whole life has fixed premiums, and variable life invests cash value in separate account subaccounts rather than crediting an insurer-set rate.",
    ref: "life insurance types"
  },
  {
    id: "VEH-048",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "alternatives-dpp-hedge",
    difficulty: 1,
    stem: "Which of the following is a primary characteristic of a direct participation program (DPP) organized as a limited partnership?",
    choices: [
      "It is taxed at the entity level like a C corporation",
      "Limited partners have unlimited personal liability",
      "Income, gains, losses, and deductions flow through to the investors",
      "Interests are highly liquid and trade actively on major stock exchanges"
    ],
    answer: 2,
    explanation: "DPPs are pass-through entities: tax items flow directly to the partners and are not taxed at the entity level. Limited partners' liability is generally limited to their investment, and DPP interests are typically illiquid with no active secondary market.",
    ref: "direct participation programs"
  },
  {
    id: "VEH-049",
    domain: "VEH",
    topic: "Alternative Investments",
    concept: "alternatives-dpp-hedge",
    difficulty: 3,
    stem: "Which of the following are typical characteristics of hedge funds?\nI. They are generally offered privately to accredited investors rather than to the general public.\nII. They may use leverage and short selling.\nIII. They must redeem shares daily at NAV.\nIV. They often charge performance-based fees.",
    choices: [
      "I, II, and IV",
      "I and III only",
      "II and III only",
      "I, II, III, and IV"
    ],
    answer: 0,
    explanation: "Hedge funds are typically private funds sold to accredited (or more qualified) investors. They may use leverage, short sales, and derivatives, and they often charge a performance fee on top of a management fee. They are not required to redeem daily; lock-ups and limited redemption windows are common, so III is false.",
    ref: "private funds / hedge funds"
  },
  {
    id: "VEH-050",
    domain: "VEH",
    topic: "Education Savings",
    concept: "education-529-coverdell",
    difficulty: 2,
    stem: "Which of the following is a difference between 529 plans and Coverdell Education Savings Accounts?",
    choices: [
      "Coverdell ESA earnings are taxed annually as ordinary income, while 529 plan earnings grow tax-deferred",
      "Contributions to a Coverdell ESA are deductible on the federal income tax return",
      "Qualified withdrawals from a 529 plan are taxed as ordinary income",
      "529 plans have no contributor income limits; Coverdell ESA eligibility phases out at higher incomes"
    ],
    answer: 3,
    explanation: "Anyone can contribute to a 529 plan regardless of income, but the ability to contribute to a Coverdell ESA phases out at higher incomes. Both accounts grow tax-deferred, distributions for qualified education expenses are federally tax-free in both, and neither gets a federal deduction for contributions.",
    ref: "education savings plans"
  }
]);
