/* Series 65 matching sets: Economic Factors (ECON) and Investment Vehicles (VEH) modules. */
window.S65_MATCH = (window.S65_MATCH || []).concat([
  // ---------------- econ-policy ----------------
  { id: "MS-econ-policy-1", module: "econ-policy", title: "Federal Reserve tools",
    pairs: [
      { a: "Open market operations", b: "Fed buying or selling government securities to change bank reserves" },
      { a: "Discount rate", b: "Rate a Federal Reserve Bank charges member banks that borrow from it directly" },
      { a: "Reserve requirement", b: "Share of deposits a bank must hold rather than lend out" },
      { a: "Federal funds rate", b: "Rate banks charge one another on overnight loans of reserves" },
      { a: "FOMC", b: "Twelve-member Fed body that meets about eight times a year to set policy" },
      { a: "Interest on reserve balances", b: "Rate the Fed pays banks on money they keep on deposit with it" }
    ] },
  { id: "MS-econ-policy-2", module: "econ-policy", title: "Fiscal policy concepts",
    pairs: [
      { a: "Fiscal policy", b: "Government use of taxing and spending to steer the economy" },
      { a: "Budget deficit", b: "Amount by which one year's federal spending exceeds revenue" },
      { a: "National debt", b: "Accumulated total of past federal borrowing still owed" },
      { a: "Expansionary fiscal policy", b: "Cutting taxes or raising government spending to stimulate demand" },
      { a: "Crowding out", b: "Heavy government borrowing pushes rates up and displaces private borrowers" },
      { a: "Automatic stabilizer", b: "Program, such as jobless benefits, that grows on its own in a downturn" }
    ] },
  { id: "MS-econ-policy-3", module: "econ-policy", title: "Monetary policy concepts",
    pairs: [
      { a: "Board of Governors", b: "Seven members appointed by the President to 14-year terms" },
      { a: "Quantitative easing", b: "Large-scale Fed purchases of longer-term securities to push long rates down" },
      { a: "Dual mandate", b: "Statutory goals of maximum employment and stable prices" },
      { a: "Velocity of money", b: "How many times each dollar is spent in a given period" },
      { a: "Moral suasion", b: "Fed using public statements to sway banks without formal action" },
      { a: "Tight money policy", b: "Fed raising rates to slow credit growth, usually to fight inflation" }
    ] },
  { id: "MS-econ-policy-4", module: "econ-policy", title: "Fed action: first effect",
    pairs: [
      { a: "Fed buys securities in the open market", b: "Bank reserves increase" },
      { a: "Fed sells securities in the open market", b: "Bank reserves decrease" },
      { a: "Fed lowers the reserve requirement", b: "Banks may lend out a larger share of each deposit" },
      { a: "Fed raises the discount rate", b: "Borrowing directly from the Fed becomes costlier for banks" },
      { a: "Fed raises its fed funds target", b: "Overnight interbank borrowing costs move up" },
      { a: "Fed cuts interest paid on reserves", b: "Banks earn less by parking cash at the Fed" }
    ] },

  // ---------------- econ-cycle ----------------
  { id: "MS-econ-cycle-1", module: "econ-cycle", title: "Business cycle phases",
    pairs: [
      { a: "Expansion", b: "Rising output, employment and corporate profits" },
      { a: "Peak", b: "Point where growth tops out before activity turns down" },
      { a: "Trough", b: "Low point of activity just before recovery begins" },
      { a: "Recession", b: "Two consecutive quarters of falling real GDP (as generally tested)" },
      { a: "Depression", b: "Severe, prolonged slump, often six or more quarters of decline" },
      { a: "Stagflation", b: "Slow growth combined with high inflation and high unemployment" }
    ] },
  { id: "MS-econ-cycle-2", module: "econ-cycle", title: "What each measure tracks",
    pairs: [
      { a: "Nominal GDP", b: "Total output of final goods and services valued at current prices" },
      { a: "Real GDP", b: "Output adjusted to remove the effect of price changes" },
      { a: "Consumer Price Index", b: "Prices of a fixed basket of goods and services bought by urban consumers" },
      { a: "Producer Price Index", b: "Selling prices received by domestic producers (wholesale level)" },
      { a: "GDP deflator", b: "Price index covering everything counted in the nation's output" },
      { a: "Unemployment rate", b: "Share of the labor force without a job and actively seeking one" }
    ] },
  { id: "MS-econ-cycle-3", module: "econ-cycle", title: "Indicator timing",
    pairs: [
      { a: "Building permits", b: "Leading: approvals come before construction begins" },
      { a: "Weekly initial jobless claims", b: "Leading: layoffs show up here before payroll data" },
      { a: "Industrial production", b: "Coincident: factory output moves with the economy" },
      { a: "Employees on nonfarm payrolls", b: "Coincident: the count of jobs moves in step with activity" },
      { a: "Average duration of unemployment", b: "Lagging: time out of work lengthens only after a slump is underway" },
      { a: "Commercial & industrial loans outstanding", b: "Lagging: business borrowing peaks after the cycle turns" }
    ] },
  { id: "MS-econ-cycle-4", module: "econ-cycle", title: "Inflation and unemployment",
    pairs: [
      { a: "Deflation", b: "Sustained fall in the general price level" },
      { a: "Disinflation", b: "Prices still rising, but at a slowing rate" },
      { a: "Cost-push inflation", b: "Prices rise because input costs such as wages or energy rise" },
      { a: "Demand-pull inflation", b: "Too much money chasing too few goods" },
      { a: "Frictional unemployment", b: "Workers briefly between jobs or just entering the workforce" },
      { a: "Structural unemployment", b: "Workers' skills or locations no longer fit the jobs available" }
    ] },

  // ---------------- econ-rates ----------------
  { id: "MS-econ-rates-1", module: "econ-rates", title: "Key interest rates",
    pairs: [
      { a: "Federal funds rate", b: "Rate banks charge each other on overnight loans of reserves" },
      { a: "Prime rate", b: "Rate banks charge their most creditworthy corporate customers" },
      { a: "Discount rate", b: "Rate on loans from a Federal Reserve Bank to a member bank" },
      { a: "Broker call loan rate", b: "Rate banks charge broker-dealers on loans backing margin accounts" },
      { a: "Real interest rate", b: "Stated rate minus the inflation rate" },
      { a: "Nominal interest rate", b: "Stated rate before any adjustment for inflation" }
    ] },
  { id: "MS-econ-rates-2", module: "econ-rates", title: "Yield curve shapes and theories",
    pairs: [
      { a: "Normal (positive) yield curve", b: "Long-term yields higher than short-term yields" },
      { a: "Inverted yield curve", b: "Short-term yields above long-term yields; often precedes recession" },
      { a: "Flat yield curve", b: "Short- and long-term yields roughly equal" },
      { a: "Liquidity preference theory", b: "Investors demand extra yield to tie up money for longer" },
      { a: "Expectations theory", b: "Long rates reflect the market's forecast of future short rates" },
      { a: "Market segmentation theory", b: "Separate supply and demand within each maturity range set its yield" }
    ] },
  { id: "MS-econ-rates-3", module: "econ-rates", title: "International economics terms",
    pairs: [
      { a: "Balance of payments", b: "Record of all transactions between a country and the rest of the world" },
      { a: "Current account", b: "Trade in goods and services, plus investment income and transfers" },
      { a: "Trade deficit", b: "Imports of goods and services exceed exports" },
      { a: "Exchange rate", b: "Price of one currency expressed in another" },
      { a: "Devaluation", b: "Government deliberately lowering its currency's value under a fixed peg" },
      { a: "Eurodollars", b: "U.S. dollar deposits held in banks outside the United States" }
    ] },
  { id: "MS-econ-rates-4", module: "econ-rates", title: "Currency moves: who gains",
    pairs: [
      { a: "U.S. exporters", b: "Weaker dollar makes their goods cheaper for foreign buyers" },
      { a: "U.S. importers", b: "Stronger dollar lowers the cost of the foreign goods they bring in" },
      { a: "U.S. tourists traveling overseas", b: "Stronger dollar stretches their spending on trips abroad" },
      { a: "Foreign tourists visiting the U.S.", b: "Weaker dollar makes U.S. hotels and meals cheaper for them" },
      { a: "U.S. holder of foreign stocks", b: "Weaker dollar boosts returns when gains convert back to dollars" },
      { a: "Higher U.S. rates (all else equal)", b: "Tend to strengthen the dollar by attracting foreign capital" }
    ] },

  // ---------------- econ-statements ----------------
  { id: "MS-econ-statements-1", module: "econ-statements", title: "Liquidity and leverage formulas",
    pairs: [
      { a: "Current ratio", b: "Current assets ÷ current liabilities" },
      { a: "Quick (acid-test) ratio", b: "(Current assets − inventory) ÷ current liabilities" },
      { a: "Working capital", b: "Current assets − current liabilities" },
      { a: "Debt-to-equity ratio", b: "Debt ÷ shareholders' equity" },
      { a: "Inventory turnover", b: "Cost of goods sold ÷ average inventory" },
      { a: "Interest coverage", b: "EBIT ÷ interest expense" }
    ] },
  { id: "MS-econ-statements-2", module: "econ-statements", title: "Per-share and return formulas",
    pairs: [
      { a: "Earnings per share", b: "(Net income − preferred dividends) ÷ common shares outstanding" },
      { a: "Price-to-earnings ratio", b: "Market price per share ÷ EPS" },
      { a: "Dividend payout ratio", b: "Dividends per share ÷ EPS" },
      { a: "Dividend yield", b: "Annual dividends per share ÷ market price per share" },
      { a: "Return on equity", b: "Net income ÷ shareholders' equity" },
      { a: "Book value per share", b: "(Total assets − total liabilities − preferred par) ÷ common shares" }
    ] },
  { id: "MS-econ-statements-3", module: "econ-statements", title: "Financial statements",
    pairs: [
      { a: "Balance sheet", b: "Assets, liabilities and equity at a single point in time" },
      { a: "Income statement", b: "Revenue, expenses and net income over a period" },
      { a: "Statement of cash flows", b: "Cash from operating, investing and financing activities" },
      { a: "Footnotes", b: "Explanations of accounting methods and contingencies behind the numbers" },
      { a: "Retained earnings", b: "Cumulative profits kept in the business rather than paid out" },
      { a: "Unqualified (clean) audit opinion", b: "Statements fairly present the company's position under GAAP" }
    ] },
  { id: "MS-econ-statements-4", module: "econ-statements", title: "Accounting terms",
    pairs: [
      { a: "Depreciation", b: "Spreading a tangible asset's cost over its useful life" },
      { a: "Amortization", b: "Spreading an intangible asset's cost over time" },
      { a: "Goodwill", b: "Price paid above the fair value of net assets in an acquisition" },
      { a: "Operating income", b: "Revenue minus cost of goods sold and operating expenses" },
      { a: "Treasury stock", b: "Shares the company issued and later bought back" },
      { a: "Accrual accounting", b: "Records revenue when earned and expenses when incurred, not when paid" }
    ] },

  // ---------------- econ-quant ----------------
  { id: "MS-econ-quant-1", module: "econ-quant", title: "Time value of money",
    pairs: [
      { a: "Future value", b: "What a sum today grows to at a given rate over a given time" },
      { a: "Present value", b: "Today's worth of a future sum, found by discounting" },
      { a: "Net present value", b: "Discounted value of expected inflows minus the initial cost" },
      { a: "Internal rate of return", b: "Discount rate at which NPV equals zero" },
      { a: "Rule of 72", b: "Quick estimate of how many years money takes to double" },
      { a: "Compounding", b: "Earning returns on prior returns as well as on principal" }
    ] },
  { id: "MS-econ-quant-2", module: "econ-quant", title: "Descriptive statistics",
    pairs: [
      { a: "Mean", b: "Sum of the values divided by the number of values" },
      { a: "Median", b: "Middle value when the data are ranked in order" },
      { a: "Mode", b: "Value that occurs most often" },
      { a: "Range", b: "Highest value minus lowest value" },
      { a: "Variance", b: "Average of the squared deviations from the mean" },
      { a: "Standard deviation", b: "Square root of the average squared deviation; the usual gauge of volatility" }
    ] },
  { id: "MS-econ-quant-3", module: "econ-quant", title: "Normal curve and correlation",
    pairs: [
      { a: "About 68% of outcomes (normal curve)", b: "Within 1 standard deviation of the mean" },
      { a: "About 95% of outcomes (normal curve)", b: "Within 2 standard deviations of the mean" },
      { a: "About 99.7% of outcomes (normal curve)", b: "Within 3 standard deviations of the mean" },
      { a: "Correlation of +1", b: "Assets move in perfect lockstep; no diversification benefit" },
      { a: "Correlation of −1", b: "Assets move exactly opposite; risk can be fully offset" },
      { a: "Correlation of 0", b: "No linear relationship between the two assets' returns" }
    ] },
  { id: "MS-econ-quant-4", module: "econ-quant", title: "Portfolio theory terms",
    pairs: [
      { a: "Beta", b: "Volatility of a security relative to the overall market" },
      { a: "Alpha", b: "Return above what the security's risk level would predict" },
      { a: "Sharpe ratio", b: "Return above the risk-free rate per unit of standard deviation" },
      { a: "Efficient frontier", b: "Set of portfolios with the highest expected return for each level of risk" },
      { a: "Modern portfolio theory", b: "Choosing assets by how they combine, using low correlation to cut risk" },
      { a: "Expected return", b: "Probability-weighted average of the possible outcomes" }
    ] },

  // ---------------- econ-risk ----------------
  { id: "MS-econ-risk-1", module: "econ-risk", title: "Investment risks I",
    pairs: [
      { a: "Market risk", b: "Most securities fall together in a broad decline" },
      { a: "Business risk", b: "Company's operations fail to produce expected earnings" },
      { a: "Interest rate risk", b: "Bond prices fall when market rates rise" },
      { a: "Purchasing power risk", b: "Returns fail to keep pace with inflation" },
      { a: "Reinvestment risk", b: "Cash flows must be put back to work at lower rates" },
      { a: "Liquidity risk", b: "Asset cannot be sold quickly near its fair value" }
    ] },
  { id: "MS-econ-risk-2", module: "econ-risk", title: "Investment risks II",
    pairs: [
      { a: "Political risk", b: "Instability or seizure of assets by a foreign government" },
      { a: "Currency (exchange-rate) risk", b: "Foreign returns shrink when converted into a stronger dollar" },
      { a: "Regulatory (legislative) risk", b: "A change in laws or rules reduces an investment's value" },
      { a: "Opportunity cost", b: "Return given up by choosing one investment over another" },
      { a: "Credit (default) risk", b: "Issuer fails to make interest or principal payments" },
      { a: "Call risk", b: "Issuer redeems a bond early, usually after rates have fallen" }
    ] },
  { id: "MS-econ-risk-3", module: "econ-risk", title: "Business entities",
    pairs: [
      { a: "Sole proprietorship", b: "One owner with unlimited personal liability" },
      { a: "General partnership", b: "Two or more owners who share management and unlimited liability" },
      { a: "Limited partnership", b: "At least one general partner plus passive investors with limited liability" },
      { a: "C corporation", b: "Profits taxed at the entity level, then again when paid as dividends" },
      { a: "S corporation", b: "Pass-through taxation, with no more than 100 shareholders" },
      { a: "Limited liability company", b: "Owners shielded from debts; may choose how the entity is taxed" }
    ] },
  { id: "MS-econ-risk-4", module: "econ-risk", title: "Managing risk",
    pairs: [
      { a: "Systematic risk", b: "Market-wide risk that diversification cannot remove" },
      { a: "Unsystematic risk", b: "Company- or industry-specific risk that diversification reduces" },
      { a: "Diversification", b: "Spreading money across assets that don't move together" },
      { a: "Hedging", b: "Taking an offsetting position to reduce exposure to a loss" },
      { a: "Risk-free rate (as generally tested)", b: "Return on short-term Treasury bills" },
      { a: "Risk premium", b: "Extra expected return demanded for bearing uncertainty" }
    ] },

  // ---------------- veh-cash ----------------
  { id: "MS-veh-cash-1", module: "veh-cash", title: "Money market instruments",
    pairs: [
      { a: "Treasury bill", b: "Short-term federal debt sold at a discount, maturing in a year or less" },
      { a: "Commercial paper", b: "Unsecured short-term corporate IOU" },
      { a: "Banker's acceptance", b: "Bank-guaranteed time draft used to finance foreign trade" },
      { a: "Negotiable (jumbo) CD", b: "Large bank time deposit that can be resold before maturity" },
      { a: "Repurchase agreement", b: "Sale of securities with an agreement to buy them back later" },
      { a: "Reverse repurchase agreement", b: "Purchase of securities with an agreement to resell them later" }
    ] },
  { id: "MS-veh-cash-2", module: "veh-cash", title: "Money market fund features",
    pairs: [
      { a: "Stable NAV", b: "Share price held at $1.00 using amortized-cost pricing" },
      { a: "Breaking the buck", b: "A fund's per-share value drops below $1.00" },
      { a: "Floating NAV", b: "Price moves with holdings; required of institutional prime funds" },
      { a: "Government money market fund", b: "At least 99.5% in cash, government securities and repos backed by them" },
      { a: "FDIC coverage", b: "Protects bank deposits, but not shares of a money market fund" },
      { a: "Tax-exempt money market fund", b: "Holds short-term municipal debt; income generally free of federal tax" }
    ] },
  { id: "MS-veh-cash-3", module: "veh-cash", title: "Cash rules and numbers",
    pairs: [
      { a: "Commercial paper max maturity (exempt)", b: "270 days" },
      { a: "Longest regularly issued T-bill", b: "52 weeks" },
      { a: "Money fund weighted average maturity cap", b: "60 days" },
      { a: "Max maturity of a money fund holding", b: "397 days" },
      { a: "Typical negotiable CD minimum", b: "$100,000" },
      { a: "Emergency fund rule of thumb", b: "3 to 6 months of living expenses" }
    ] },
  { id: "MS-veh-cash-4", module: "veh-cash", title: "Cash management terms",
    pairs: [
      { a: "Discount yield", b: "T-bill return based on the discount from face, on a 360-day year" },
      { a: "Liquidity", b: "Ability to turn an asset into cash quickly with little loss of value" },
      { a: "Marketability", b: "Ready buyers exist in an active secondary market" },
      { a: "Main long-run risk of holding cash", b: "Inflation eroding purchasing power" },
      { a: "Brokerage sweep", b: "Idle cash moved automatically into a bank deposit or money fund" },
      { a: "Nonnegotiable bank CD", b: "Insured time deposit with a penalty for early withdrawal" }
    ] },

  // ---------------- veh-bonds ----------------
  { id: "MS-veh-bonds-1", module: "veh-bonds", title: "Bond yield measures",
    pairs: [
      { a: "Nominal (coupon) yield", b: "Annual interest ÷ par value" },
      { a: "Current yield", b: "Annual interest ÷ current market price" },
      { a: "Yield to maturity", b: "Total return if held to the end, with coupons reinvested at that rate" },
      { a: "Yield to call", b: "Return assuming the bond is redeemed at the first call date" },
      { a: "Yield to worst", b: "Lowest of the yield to maturity and the yields to each call date" },
      { a: "Basis point", b: "One hundredth of one percent (0.01%)" }
    ] },
  { id: "MS-veh-bonds-2", module: "veh-bonds", title: "Bond prices and yields",
    pairs: [
      { a: "Bond trading at a discount", b: "Coupon < current yield < YTM < YTC" },
      { a: "Bond trading at a premium", b: "YTC < YTM < current yield < coupon" },
      { a: "Bond trading at par", b: "Coupon, current yield and YTM are all equal" },
      { a: "Market interest rates rise", b: "Prices of existing bonds decline" },
      { a: "Market interest rates fall", b: "Prices of existing bonds increase" },
      { a: "Treasury note quoted 101-16", b: "$1,015.00 per $1,000 of face value" }
    ] },
  { id: "MS-veh-bonds-3", module: "veh-bonds", title: "Corporate bond security",
    pairs: [
      { a: "Mortgage bond", b: "Secured by a lien on real property" },
      { a: "Equipment trust certificate", b: "Secured by rolling stock such as aircraft or railcars" },
      { a: "Collateral trust bond", b: "Secured by stocks and bonds of other issuers held by a trustee" },
      { a: "Debenture", b: "Unsecured; backed only by the issuer's general credit" },
      { a: "Subordinated debenture", b: "Unsecured and paid after other unsecured debt in liquidation" },
      { a: "Sinking fund", b: "Money set aside by the issuer to retire bonds over time" }
    ] },
  { id: "MS-veh-bonds-4", module: "veh-bonds", title: "Bond types and rate sensitivity",
    pairs: [
      { a: "Duration", b: "Weighted average time to receive cash flows; gauges price sensitivity" },
      { a: "Zero-coupon bond", b: "Sold at a deep discount with no periodic interest payments" },
      { a: "Convertible bond", b: "Can be exchanged for a set number of the issuer's common shares" },
      { a: "Conversion ratio", b: "Par value ÷ conversion price" },
      { a: "TIPS", b: "Treasury whose principal adjusts with the Consumer Price Index" },
      { a: "Callable bond", b: "Issuer may redeem it early, typically after rates have fallen" }
    ] },

  // ---------------- veh-munis ----------------
  { id: "MS-veh-munis-1", module: "veh-munis", title: "Municipal bond backing",
    pairs: [
      { a: "General obligation bond", b: "Backed by the issuer's full faith, credit and taxing power" },
      { a: "Revenue bond", b: "Repaid from income of the facility it financed, such as tolls" },
      { a: "Special tax bond", b: "Repaid from one specific tax, such as on fuel or tobacco" },
      { a: "Special assessment bond", b: "Repaid by charges on property owners who benefit from an improvement" },
      { a: "Industrial development revenue bond", b: "Repaid from lease payments of a private corporate user" },
      { a: "Double-barreled bond", b: "Facility revenues backed up by a government's taxing power" }
    ] },
  { id: "MS-veh-munis-2", module: "veh-munis", title: "Municipal taxation",
    pairs: [
      { a: "Tax-equivalent yield", b: "Muni yield ÷ (1 − investor's tax rate)" },
      { a: "After-tax yield of a taxable bond", b: "Taxable yield × (1 − investor's tax rate)" },
      { a: "In-state muni, resident investor", b: "Interest usually exempt from both federal and that state's income tax" },
      { a: "U.S. territory bonds (e.g., Puerto Rico)", b: "Interest exempt from federal and every state's income tax" },
      { a: "Profit on selling a muni", b: "Taxable as a capital gain" },
      { a: "Private activity bond interest", b: "May be subject to the alternative minimum tax" }
    ] },
  { id: "MS-veh-munis-3", module: "veh-munis", title: "Agency and mortgage-backed",
    pairs: [
      { a: "GNMA pass-through", b: "Carries the full faith and credit of the U.S. government" },
      { a: "Pass-through certificate", b: "Monthly interest and principal from a mortgage pool flow to investors" },
      { a: "Prepayment risk", b: "Falling rates spur refinancing, returning principal early" },
      { a: "Extension risk", b: "Rising rates slow prepayments, lengthening average life" },
      { a: "CMO", b: "Mortgage pool cash flows divided into tranches with different maturities" },
      { a: "PAC tranche", b: "Most predictable payment schedule; best shielded from prepayment shifts" }
    ] },
  { id: "MS-veh-munis-4", module: "veh-munis", title: "Muni notes and documents",
    pairs: [
      { a: "Bond anticipation note (BAN)", b: "Short-term borrowing repaid from a future long-term bond sale" },
      { a: "Tax anticipation note (TAN)", b: "Short-term borrowing repaid from upcoming tax collections" },
      { a: "Revenue anticipation note (RAN)", b: "Short-term borrowing repaid from expected non-tax receipts like state aid" },
      { a: "Moral obligation bond", b: "Backed by a legislature's nonbinding pledge to cover shortfalls" },
      { a: "Official statement", b: "Muni disclosure document comparable to a prospectus" },
      { a: "Legal opinion", b: "Bond counsel's confirmation the issue is valid and tax-exempt" }
    ] },

  // ---------------- veh-equity ----------------
  { id: "MS-veh-equity-1", module: "veh-equity", title: "Common stockholder rights",
    pairs: [
      { a: "Voting right", b: "Shareholders elect the board and approve major corporate changes" },
      { a: "Preemptive right", b: "Chance to buy new shares to keep a proportionate ownership stake" },
      { a: "Cumulative voting", b: "Votes may be concentrated on one director; helps minority holders" },
      { a: "Statutory voting", b: "One vote per share for each open seat; favors majority holders" },
      { a: "Limited liability", b: "Losses cannot exceed the amount invested" },
      { a: "Residual claim", b: "Paid last in liquidation, after creditors and preferred holders" }
    ] },
  { id: "MS-veh-equity-2", module: "veh-equity", title: "Preferred stock types",
    pairs: [
      { a: "Cumulative preferred", b: "Missed dividends accrue and must be paid before any common dividend" },
      { a: "Participating preferred", b: "May receive extra dividends beyond the stated rate" },
      { a: "Convertible preferred", b: "Can be exchanged for a set number of common shares" },
      { a: "Callable preferred", b: "Issuer may redeem at a set price; usually pays a higher dividend" },
      { a: "Adjustable-rate preferred", b: "Dividend reset periodically based on a benchmark rate" },
      { a: "Noncumulative (straight) preferred", b: "Skipped dividends are lost for good" }
    ] },
  { id: "MS-veh-equity-3", module: "veh-equity", title: "Rights, warrants and dates",
    pairs: [
      { a: "Subscription right", b: "Short-lived chance to buy new shares below the market price" },
      { a: "Warrant", b: "Long-term option to buy stock at a fixed price, often above market at issue" },
      { a: "ADR", b: "Certificate traded in the U.S. representing shares of a foreign company" },
      { a: "Stock split", b: "More shares at a lower price; total value unchanged" },
      { a: "Ex-dividend date", b: "First day a buyer is not entitled to the declared dividend" },
      { a: "Record date", b: "Date the issuer uses to decide who receives the dividend" }
    ] },
  { id: "MS-veh-equity-4", module: "veh-equity", title: "REIT rules and types",
    pairs: [
      { a: "REIT distribution requirement", b: "At least 90% of taxable income paid out to holders" },
      { a: "REIT income test", b: "At least 75% of gross income from rents, mortgage interest and the like" },
      { a: "REIT ownership minimum", b: "At least 100 shareholders" },
      { a: "Typical tax on REIT dividends", b: "Mostly ordinary income, not the qualified dividend rate" },
      { a: "Equity REIT", b: "Owns and operates income-producing properties" },
      { a: "Mortgage REIT", b: "Earns interest by making or buying real estate loans" }
    ] },

  // ---------------- veh-funds ----------------
  { id: "MS-veh-funds-1", module: "veh-funds", title: "Investment company types",
    pairs: [
      { a: "Open-end fund", b: "Continuously issues and redeems shares at NAV" },
      { a: "Closed-end fund", b: "Fixed share count after the IPO; trades on an exchange at market price" },
      { a: "Unit investment trust", b: "Fixed, unmanaged portfolio sold in redeemable units" },
      { a: "Face-amount certificate company", b: "Pays a fixed sum at maturity in return for installment payments" },
      { a: "Exchange-traded fund", b: "Trades all day; large creation units handled by authorized participants" },
      { a: "Management company", b: "1940 Act category that covers both open-end and closed-end funds" }
    ] },
  { id: "MS-veh-funds-2", module: "veh-funds", title: "Fund pricing and charges",
    pairs: [
      { a: "Net asset value per share", b: "(Fund assets − liabilities) ÷ shares outstanding" },
      { a: "Public offering price", b: "NAV plus any front-end sales charge" },
      { a: "Sales charge percentage", b: "(POP − NAV) ÷ POP" },
      { a: "Maximum front-end load (FINRA)", b: "8.5% of the offering price" },
      { a: "12b-1 fee", b: "Annual marketing and distribution charge paid from fund assets" },
      { a: "Forward pricing", b: "Orders fill at the next NAV calculated after receipt" }
    ] },
  { id: "MS-veh-funds-3", module: "veh-funds", title: "Share classes and breakpoints",
    pairs: [
      { a: "Class A shares", b: "Front-end load, lower ongoing expenses, breakpoints available" },
      { a: "Class B shares", b: "Back-end charge that declines yearly; often converts to A shares" },
      { a: "Class C shares", b: "Level load: ongoing 12b-1 fee with a small, short-lived CDSC" },
      { a: "Letter of intent", b: "Discount now for purchases promised within 13 months" },
      { a: "Rights of accumulation", b: "Discount based on total holdings, counting prior purchases" },
      { a: "Breakpoint sale", b: "Selling just below a discount level to earn a bigger commission" }
    ] },
  { id: "MS-veh-funds-4", module: "veh-funds", title: "Fund documents and costs",
    pairs: [
      { a: "Statutory prospectus", b: "Full disclosure of a fund's objectives, fees and risks" },
      { a: "Statement of Additional Information", b: "Supplemental detail on policies and board; free upon request" },
      { a: "529 plan", b: "State-sponsored education plan; qualified withdrawals federally tax-free" },
      { a: "Coverdell ESA", b: "Education account with a low annual limit and beneficiary age limits" },
      { a: "Expense ratio", b: "Annual operating expenses ÷ average net assets" },
      { a: "Turnover ratio", b: "How much of the portfolio is bought and sold in a year" }
    ] },

  // ---------------- veh-derivatives ----------------
  { id: "MS-veh-derivatives-1", module: "veh-derivatives", title: "Option rights and obligations",
    pairs: [
      { a: "Call buyer", b: "Right to buy the underlying at the strike price" },
      { a: "Put buyer", b: "Right to sell the underlying at the strike price" },
      { a: "Call writer", b: "Obligation to sell the underlying if assigned" },
      { a: "Put writer", b: "Obligation to buy the underlying if assigned" },
      { a: "Premium", b: "Amount the buyer pays the seller for the contract" },
      { a: "Strike (exercise) price", b: "Price at which the underlying changes hands if exercised" }
    ] },
  { id: "MS-veh-derivatives-2", module: "veh-derivatives", title: "Option breakevens and limits",
    pairs: [
      { a: "Long call breakeven", b: "Strike + premium" },
      { a: "Long put breakeven", b: "Strike − premium" },
      { a: "Long call maximum loss", b: "Premium paid" },
      { a: "Short call maximum gain", b: "Premium received" },
      { a: "Uncovered call writer's maximum loss", b: "Unlimited" },
      { a: "Long straddle breakevens", b: "Strike plus and minus the combined premiums" }
    ] },
  { id: "MS-veh-derivatives-3", module: "veh-derivatives", title: "Option value",
    pairs: [
      { a: "Call in the money", b: "Market price is above the strike" },
      { a: "Put in the money", b: "Market price is below the strike" },
      { a: "At the money", b: "Market price equals the strike" },
      { a: "Intrinsic value", b: "Amount by which an option is in the money" },
      { a: "Time value", b: "Premium minus intrinsic value" },
      { a: "Standard equity option contract", b: "Covers 100 shares of the underlying stock" }
    ] },
  { id: "MS-veh-derivatives-4", module: "veh-derivatives", title: "Contracts and basic strategies",
    pairs: [
      { a: "Forward contract", b: "Private, customized agreement with counterparty risk; not exchange-traded" },
      { a: "Futures contract", b: "Standardized exchange-traded agreement, marked to market daily" },
      { a: "Covered call", b: "Own the stock and sell a call to earn premium income" },
      { a: "Protective put", b: "Own the stock and buy a put to limit downside" },
      { a: "Long straddle", b: "Buy a call and a put, same strike and expiration; profits from a big move" },
      { a: "Interest rate swap", b: "Exchange of fixed-rate payments for floating-rate payments" }
    ] },

  // ---------------- veh-insurance ----------------
  { id: "MS-veh-insurance-1", module: "veh-insurance", title: "Annuity types",
    pairs: [
      { a: "Fixed annuity", b: "Insurer guarantees a stated rate and bears the investment risk" },
      { a: "Variable annuity", b: "Money in subaccounts; the owner bears the investment risk" },
      { a: "Indexed annuity", b: "Credited interest tied to a market benchmark, with a floor and a cap" },
      { a: "Immediate annuity", b: "Single premium; income begins within about a year" },
      { a: "Deferred annuity", b: "Accumulates for years before any payouts start" },
      { a: "Accumulation unit", b: "Measures the owner's share of subaccounts before payout begins" }
    ] },
  { id: "MS-veh-insurance-2", module: "veh-insurance", title: "Annuity payout options",
    pairs: [
      { a: "Life only (straight life)", b: "Highest monthly income; stops at death with nothing left over" },
      { a: "Life with period certain", b: "Lifetime income, guaranteed for at least a minimum number of years" },
      { a: "Joint and last survivor", b: "Payments continue until the second of two annuitants dies" },
      { a: "Unit refund option", b: "Beneficiary receives any undistributed value at the annuitant's death" },
      { a: "Annuity unit", b: "Number fixed at annuitization; its value sets each variable payment" },
      { a: "Assumed interest rate (AIR)", b: "Hurdle: payments rise if subaccounts beat it and fall if they lag" }
    ] },
  { id: "MS-veh-insurance-3", module: "veh-insurance", title: "Life insurance types",
    pairs: [
      { a: "Term life", b: "Pure protection for a set period; no cash value" },
      { a: "Whole life", b: "Level premium, guaranteed cash value, coverage for life" },
      { a: "Universal life", b: "Flexible premiums; cash value earns a rate declared by the insurer" },
      { a: "Variable life", b: "Fixed scheduled premium; cash value in subaccounts, minimum benefit guaranteed" },
      { a: "Variable universal life", b: "Flexible premiums with cash value held in investment subaccounts" },
      { a: "Policy loan", b: "Borrowing against cash value; any unpaid balance reduces the death benefit" }
    ] },
  { id: "MS-veh-insurance-4", module: "veh-insurance", title: "Annuity and insurance taxes",
    pairs: [
      { a: "Withdrawal from a nonqualified annuity", b: "LIFO: earnings come out first, taxed as ordinary income" },
      { a: "Annuity withdrawal before age 59½", b: "10% penalty on the taxable portion, plus ordinary income tax" },
      { a: "Section 1035 exchange", b: "Tax-free policy swap, e.g., life to annuity or annuity to annuity (not annuity to life)" },
      { a: "Life insurance death benefit", b: "Generally received income-tax-free by the beneficiary" },
      { a: "Inherited deferred annuity", b: "Gains taxed to the beneficiary as ordinary income; no step-up in basis" },
      { a: "Exclusion ratio", b: "Part of each annuitized payment is a tax-free return of cost basis" }
    ] },

  // ---------------- veh-alts ----------------
  { id: "MS-veh-alts-1", module: "veh-alts", title: "Limited partnership basics",
    pairs: [
      { a: "General partner", b: "Runs the business day to day and has unlimited liability" },
      { a: "Limited partner", b: "Passive investor whose liability is limited to the investment" },
      { a: "Passive losses", b: "Can offset only passive income, not wages or portfolio income" },
      { a: "Subscription agreement", b: "Investor signs it; the GP's acceptance admits the investor" },
      { a: "Certificate of limited partnership", b: "Filed with the state to legally form the entity" },
      { a: "Flow-through taxation", b: "Income and losses pass to the owners instead of being taxed at entity level" }
    ] },
  { id: "MS-veh-alts-2", module: "veh-alts", title: "Hedge funds and private equity",
    pairs: [
      { a: "Hedge fund", b: "Private pool using leverage, short sales and derivatives" },
      { a: "Lock-up period", b: "Initial span during which investors cannot redeem" },
      { a: "Typical hedge fund fee structure", b: "About 2% of assets plus 20% of profits (as generally tested)" },
      { a: "High-water mark", b: "Performance fee is earned only on gains above the prior peak value" },
      { a: "Venture capital", b: "Financing for young, early-stage companies" },
      { a: "Leveraged buyout", b: "Taking a company private using mostly borrowed money" }
    ] },
  { id: "MS-veh-alts-3", module: "veh-alts", title: "Real assets and other alternatives",
    pairs: [
      { a: "Raw land", b: "Undeveloped real estate with no income and no depreciation" },
      { a: "Commodities", b: "Raw goods like grain and oil, usually held through futures" },
      { a: "Gold", b: "Precious metal often held as an inflation and crisis hedge" },
      { a: "Collectibles", b: "Art, coins, stamps; long-term gains taxed at up to 28%" },
      { a: "Non-traded REIT", b: "Registered real estate program with no exchange listing; hard to sell" },
      { a: "Interval fund", b: "Unlisted fund that buys back shares only at scheduled periods" }
    ] },
  { id: "MS-veh-alts-4", module: "veh-alts", title: "Partnership program types",
    pairs: [
      { a: "Exploratory (wildcat) drilling", b: "Searches for oil in unproven areas; highest risk and reward" },
      { a: "Developmental drilling", b: "New wells in areas with proven reserves; moderate risk" },
      { a: "Oil and gas income program", b: "Buys producing wells for immediate cash flow" },
      { a: "Intangible drilling costs", b: "Labor, fuel and other non-salvageable costs; deductible early" },
      { a: "Depletion", b: "Tax deduction as natural resources are used up" },
      { a: "Equipment leasing program", b: "Rental income from machinery or vehicles, sheltered by depreciation" }
    ] }
]);
