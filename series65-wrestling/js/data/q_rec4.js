/* Series 65 question bank — Domain REC (part 4): Performance Measurement & Trading Strategies */
window.S65_QUESTIONS = (window.S65_QUESTIONS || []).concat([
  {
    id: "REC-176",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "holding-period-return",
    difficulty: 1,
    stem: "A client buys a stock at $25 per share, receives $1 per share in dividends, and sells the stock one year later at $28 per share. What is the holding period return?",
    choices: ["12.0%", "16.0%", "14.3%", "4.0%"],
    answer: 1,
    explanation: "Holding period return = (ending price - beginning price + income) / beginning price = ($28 - $25 + $1) / $25 = $4 / $25 = 16.0%. 12.0% ignores the dividend, and 14.3% wrongly divides by the ending price instead of the purchase price.",
    ref: "Holding period return formula"
  },
  {
    id: "REC-177",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "holding-period-return",
    difficulty: 2,
    stem: "A client buys mutual fund shares at a NAV of $20.00. During the year the fund distributes $1.50 per share, and at year-end the NAV is $18.00. What is the client's holding period return?",
    choices: ["-10.0%", "+7.5%", "-2.5%", "-2.8%"],
    answer: 2,
    explanation: "HPR = (change in value + distributions) / beginning value = (-$2.00 + $1.50) / $20.00 = -$0.50 / $20.00 = -2.5%. -10.0% ignores the distributions, +7.5% counts only the income, and -2.8% divides by the ending NAV instead of the beginning NAV.",
    ref: "Holding period return formula"
  },
  {
    id: "REC-178",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "holding-period-return",
    difficulty: 2,
    stem: "Investment A had a holding period return of 18% and Investment B had a holding period return of 12%. Before concluding that A performed better, an adviser should first determine:",
    choices: [
      "the length of time each investment was held, because holding period return is not annualized",
      "the current yield of each investment, because holding period return excludes income",
      "the beta of each investment, because holding period return is already risk-adjusted",
      "whether the investments are taxable, because holding period return is always an after-tax figure"
    ],
    answer: 0,
    explanation: "Holding period return measures the total return over whatever period the investment was held, so an 18% return over four years may be worse than 12% over one year. To compare investments held for different periods, annualize the returns. HPR includes income, is not risk-adjusted, and is normally stated before taxes.",
    ref: "Holding period return vs annualized return"
  },
  {
    id: "REC-179",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "annualized-return",
    difficulty: 2,
    stem: "A client's $20,000 investment grew to $26,620 over exactly three years, with no deposits or withdrawals. What was the compound annual (annualized) rate of return?",
    choices: ["11.0%", "33.1%", "9.0%", "10.0%"],
    answer: 3,
    explanation: "$26,620 / $20,000 = 1.331, and 1.10 x 1.10 x 1.10 = 1.331, so the compound annual return is 10.0%. 33.1% is the total (holding period) return for all three years, and 11.0% is that total simply divided by three, which overstates the annualized return because it ignores compounding.",
    ref: "Compound annual growth rate"
  },
  {
    id: "REC-180",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "annualized-return",
    difficulty: 3,
    stem: "A client invests $10,000. The investment gains 50% in the first year and loses 50% in the second year. Which statement correctly describes the average annual arithmetic return and the compound annual return?",
    choices: [
      "Arithmetic average 0%; compound annual return 0%",
      "Arithmetic average 0%; compound annual return -25%",
      "Arithmetic average 0%; compound annual return approximately -13.4%",
      "Arithmetic average -25%; compound annual return approximately -13.4%"
    ],
    answer: 2,
    explanation: "The arithmetic average is (50% + -50%) / 2 = 0%, but the money actually went from $10,000 to $15,000 to $7,500. The compound (geometric) return is the square root of 0.75 minus 1, about -13.4% per year. -25% is the total two-year return, not an annual rate; the gap shows why the compound return, not the arithmetic average, reflects the investor's real experience.",
    ref: "Arithmetic vs geometric (compound) average return"
  },
  {
    id: "REC-181",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "annualized-return",
    difficulty: 1,
    stem: "Using the Rule of 72, approximately how long will it take an investment earning a 6% compound annual return to double in value?",
    choices: ["8 years", "10 years", "16.7 years", "12 years"],
    answer: 3,
    explanation: "The Rule of 72 estimates doubling time by dividing 72 by the annual compound rate: 72 / 6 = 12 years. About 16.7 years is how long simple (non-compounded) interest at 6% would take (100 / 6), and 8 years would require about a 9% return.",
    ref: "Rule of 72"
  },
  {
    id: "REC-182",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "current-yield-vs-total-return",
    difficulty: 1,
    stem: "An investment's current yield is calculated as:",
    choices: [
      "annual income divided by the current market price",
      "annual income plus price change, divided by the purchase price",
      "annual income divided by the par or face value",
      "the price change divided by the purchase price"
    ],
    answer: 0,
    explanation: "Current yield = annual income (dividends or interest) / current market price. Income plus price change divided by the purchase price is total (holding period) return; income divided by par is a bond's nominal (coupon) yield; and price change alone is the capital gain or loss.",
    ref: "Current yield"
  },
  {
    id: "REC-183",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "current-yield-vs-total-return",
    difficulty: 2,
    stem: "A client bought a fund at $20 per share. Over the year it paid $1 per share in income, and its price fell to $18. She says, 'At least I earned 5% on my money.' Which statement is correct?",
    choices: [
      "Her total return was +5%, because income is the only part of return that has been realized",
      "Her total return was -5%, because the $2 price decline more than offset the $1 of income",
      "Her total return was -10%, because distributions are not counted as part of return",
      "Her total return was +15%, because income and price change are each counted as positive amounts"
    ],
    answer: 1,
    explanation: "Total return counts both income and price change: (-$2 + $1) / $20 = -5%. The 5% she cites is only the income relative to her cost; an investment can pay steady income while losing value overall. Ignoring the income gives -10%, and unrealized losses still count against total return.",
    ref: "Total return vs yield"
  },
  {
    id: "REC-184",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "current-yield-vs-total-return",
    difficulty: 2,
    stem: "A retiree wants to choose investments solely on the basis of the highest current yield. The adviser should explain that:",
    choices: [
      "current yield always exceeds total return, so it overstates performance",
      "current yield already includes unrealized capital gains as well as income, so it is the best measure of an investment's overall performance",
      "total return measures only income, so it cannot be compared with current yield",
      "current yield ignores changes in price, so an investment with a high current yield can still produce a low or negative total return"
    ],
    answer: 3,
    explanation: "Current yield measures only income relative to price; it says nothing about gains or losses in principal. A very high yield is often a sign of higher risk, and price declines can wipe out the income. Current yield does not always exceed total return (rising prices make total return higher), and total return includes both income and price change.",
    ref: "Current yield vs total return"
  },
  {
    id: "REC-185",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "current-yield-vs-total-return",
    difficulty: 3,
    stem: "A client buys a bond for $900 that pays $60 of annual interest. One year later, after receiving the $60, the client sells the bond for $950. What were the current yield at purchase and the one-year total return?",
    choices: [
      "Current yield 6.32%; total return 11.58%",
      "Current yield 6.00%; total return 11.00%",
      "Current yield 6.67%; total return 5.56%",
      "Current yield 6.67%; total return 12.22%"
    ],
    answer: 3,
    explanation: "Current yield at purchase = $60 / $900 = 6.67%. Total return = ($950 - $900 + $60) / $900 = $110 / $900 = 12.22%. 6.32% and 11.58% use the $950 sale price as the base, 6.00% is the coupon rate on par, and 5.56% counts only the price gain.",
    ref: "Current yield and total return calculations"
  },
  {
    id: "REC-186",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "real-vs-nominal-return",
    difficulty: 2,
    stem: "A conservative client's bond portfolio earned a nominal return of 3% in a year when inflation was 4%. Which statement best describes the result?",
    choices: [
      "The real return was approximately +7%, so purchasing power increased",
      "The real return was approximately -1%, so the client's purchasing power declined",
      "The real return was 3%, because inflation does not affect fixed-income returns",
      "The real return was approximately +1%, because inflation is subtracted from the nominal return only when it is lower"
    ],
    answer: 1,
    explanation: "Real return is approximately the nominal return minus inflation: 3% - 4% = -1%. Even though the account balance grew, it buys less than it did a year ago. This is purchasing power (inflation) risk, which is especially significant for fixed-income investors.",
    ref: "Real vs nominal return; purchasing power risk"
  },
  {
    id: "REC-187",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "after-tax-return",
    difficulty: 1,
    stem: "A client in the 32% marginal tax bracket owns a fully taxable CD paying 5%. What is the client's after-tax yield?",
    choices: ["3.40%", "5.00%", "1.60%", "7.35%"],
    answer: 0,
    explanation: "After-tax yield = taxable yield x (1 - tax rate) = 5% x 0.68 = 3.40%. 1.60% is the amount lost to taxes, and 7.35% (5% / 0.68) is the formula for a tax-equivalent yield, which converts a tax-free yield into a taxable equivalent.",
    ref: "After-tax return formula"
  },
  {
    id: "REC-188",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "after-tax-return",
    difficulty: 3,
    stem: "A client in the 30% tax bracket earns 6% on a fully taxable corporate bond. Inflation is 2.5%. What is her approximate after-tax real return?",
    choices: ["3.5%", "4.2%", "2.45%", "1.7%"],
    answer: 3,
    explanation: "First find the after-tax return: 6% x (1 - 0.30) = 4.2%. Then subtract inflation: 4.2% - 2.5% = 1.7%. 3.5% subtracts inflation but ignores taxes, 4.2% ignores inflation, and 2.45% wrongly applies the tax rate after subtracting inflation (3.5% x 0.70); taxes are owed on the full nominal interest.",
    ref: "After-tax real return"
  },
  {
    id: "REC-189",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "after-tax-return",
    difficulty: 2,
    stem: "A client buys a non-dividend-paying stock for $50 and sells it two years later for $70. Assuming a 15% long-term capital gains rate, what is the client's after-tax holding period return?",
    choices: ["40%", "34%", "28.9%", "17%"],
    answer: 1,
    explanation: "The pre-tax gain is $20 ($70 - $50), or 40%. Tax is 15% x $20 = $3, leaving an after-tax gain of $17, and $17 / $50 = 34% (equivalently 40% x 0.85). 17% confuses the dollar gain with the percentage return, and 28.9% applies the 15% reduction twice (40% x 0.85 x 0.85).",
    ref: "After-tax return on capital gains"
  },
  {
    id: "REC-190",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "expected-return",
    difficulty: 1,
    stem: "An analyst estimates a stock has a 30% probability of returning 20%, a 50% probability of returning 8%, and a 20% probability of returning -10%. What is the stock's expected return?",
    choices: ["6.0%", "12.0%", "4.0%", "8.0%"],
    answer: 3,
    explanation: "Expected return is the probability-weighted average: (0.30 x 20%) + (0.50 x 8%) + (0.20 x -10%) = 6% + 4% - 2% = 8.0%. 6.0% is the simple unweighted average of the three outcomes, and 12.0% mistakenly treats the -10% outcome as positive.",
    ref: "Expected return (probability-weighted)"
  },
  {
    id: "REC-191",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "expected-return",
    difficulty: 1,
    stem: "A portfolio is invested 60% in a stock fund with an expected return of 9% and 40% in a bond fund with an expected return of 4%. What is the portfolio's expected return?",
    choices: ["6.5%", "13.0%", "7.5%", "7.0%"],
    answer: 3,
    explanation: "A portfolio's expected return is the weighted average of its holdings' expected returns: (0.60 x 9%) + (0.40 x 4%) = 5.4% + 1.6% = 7.0%. 6.5% is the simple average that ignores the weights, and 13.0% adds the two returns together.",
    ref: "Portfolio expected return"
  },
  {
    id: "REC-192",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "expected-return",
    difficulty: 2,
    stem: "An adviser tells a client that a diversified stock fund has an expected return of 8%. Which statement about this figure is most accurate?",
    choices: [
      "The fund is projected to earn 8% every year with little variation, because the figure is based on its long-term history",
      "8% is a probability-weighted average of possible outcomes; actual returns in a given year may differ widely",
      "8% is the minimum return the fund is expected to earn",
      "8% is the fund's historical return after adjusting for beta"
    ],
    answer: 1,
    explanation: "Expected return is the mean of a range of possible outcomes weighted by their probabilities. It is neither a guarantee nor a floor; the dispersion of possible results around it is measured by standard deviation. Presenting an expected return as a projected or guaranteed result would be misleading.",
    ref: "Expected return concept"
  },
  {
    id: "REC-193",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "time-vs-dollar-weighted-return",
    difficulty: 3,
    stem: "A portfolio returned +20% in its first year and -10% in its second year. Regardless of the client's deposits and withdrawals, what is the cumulative two-year time-weighted return?",
    choices: ["10.0%", "8.0%", "5.0%", "-2.0%"],
    answer: 1,
    explanation: "Time-weighted return links the sub-period returns geometrically: (1.20 x 0.90) - 1 = 1.08 - 1 = 8.0% for the two years. Simply adding the returns (20% - 10% = 10%) or averaging them (5%) ignores compounding. Because each period's return is linked, the size and timing of the client's cash flows do not affect the result.",
    ref: "Time-weighted return (geometric linking)"
  },
  {
    id: "REC-194",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "time-vs-dollar-weighted-return",
    difficulty: 2,
    stem: "The dollar-weighted return of a portfolio is calculated as:",
    choices: [
      "the geometric linking of the returns for each sub-period between cash flows, so deposits and withdrawals have no effect",
      "the arithmetic average of the portfolio's annual returns",
      "the portfolio's excess return divided by its standard deviation",
      "the internal rate of return that equates the beginning value and all cash flows with the ending value"
    ],
    answer: 3,
    explanation: "Dollar-weighted return is the internal rate of return (IRR) of the portfolio's cash flows, so it is affected by the size and timing of deposits and withdrawals. Geometric linking of sub-period returns describes the time-weighted return, and excess return divided by standard deviation is the Sharpe ratio.",
    ref: "Dollar-weighted return (IRR)"
  },
  {
    id: "REC-195",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "time-vs-dollar-weighted-return",
    difficulty: 2,
    stem: "A client who made several deposits and withdrawals during the year asks, 'Forget the manager. How did MY money actually do, given when I added and took out cash?' Which return measure best answers her question?",
    choices: [
      "Dollar-weighted return",
      "Time-weighted return",
      "Current yield",
      "Beta-adjusted return"
    ],
    answer: 0,
    explanation: "The dollar-weighted return (IRR) reflects the investor's own experience, including the effect of her decisions about when and how much to invest. The time-weighted return strips out the effect of cash flows, which makes it the better measure of the manager's skill but not of her personal result.",
    ref: "Time-weighted vs dollar-weighted return"
  },
  {
    id: "REC-196",
    domain: "REC",
    topic: "Risk Measurement",
    concept: "standard-deviation",
    difficulty: 1,
    stem: "A fund has an average annual return of 9% and a standard deviation of 12%. Assuming a normal distribution, in about two-thirds (68%) of years the fund's return should fall between:",
    choices: ["-3% and 21%", "-15% and 33%", "3% and 15%", "9% and 21%"],
    answer: 0,
    explanation: "About 68% of outcomes fall within one standard deviation of the mean: 9% - 12% = -3% and 9% + 12% = 21%. The range -15% to 33% is two standard deviations (about 95% of outcomes). The other ranges do not center on the mean or use the wrong width.",
    ref: "Standard deviation and the normal distribution"
  },
  {
    id: "REC-197",
    domain: "REC",
    topic: "Risk Measurement",
    concept: "standard-deviation",
    difficulty: 2,
    stem: "A portfolio has an expected return of 7% and a standard deviation of 10%. Assuming returns are normally distributed, approximately 95% of annual returns would be expected to fall within which range?",
    choices: ["-3% to 17%", "-23% to 37%", "-13% to 27%", "-3% to 27%"],
    answer: 2,
    explanation: "About 95% of outcomes fall within two standard deviations of the mean: 7% - 20% = -13% and 7% + 20% = 27%. -3% to 17% is one standard deviation (about 68%), and -23% to 37% is three standard deviations (about 99.7%).",
    ref: "Standard deviation: 68/95/99.7 rule"
  },
  {
    id: "REC-198",
    domain: "REC",
    topic: "Risk Measurement",
    concept: "standard-deviation",
    difficulty: 1,
    stem: "Standard deviation, as used in evaluating investments, measures:",
    choices: [
      "only systematic risk: the variability of an investment's returns relative to the overall market",
      "total risk: the variability of an investment's returns around its average return",
      "the degree to which two securities move together",
      "the return earned per unit of beta"
    ],
    answer: 1,
    explanation: "Standard deviation measures volatility, the dispersion of returns around the mean, and captures total risk (both systematic and unsystematic). Beta measures only systematic risk relative to the market, correlation measures how two securities move together, and return per unit of beta is the Treynor ratio.",
    ref: "Standard deviation as a measure of total risk"
  },
  {
    id: "REC-199",
    domain: "REC",
    topic: "Risk Measurement",
    concept: "standard-deviation",
    difficulty: 3,
    stem: "Two stocks each have a standard deviation of 20%. A portfolio is invested 50% in each. Which statement about the portfolio's standard deviation is correct?",
    choices: [
      "It will be exactly 20% regardless of how the stocks' returns are correlated",
      "It will be 40%, because the risks of the two stocks are added together",
      "It will be less than 20% unless the stocks' returns are perfectly positively correlated",
      "It will be greater than 20% unless the stocks' returns are perfectly negatively correlated"
    ],
    answer: 2,
    explanation: "Unlike expected return, portfolio standard deviation is not simply a weighted average. Only when the correlation is +1 does the portfolio's standard deviation equal the weighted average (20%); any correlation below +1 produces a lower figure, which is the mathematical basis of diversification. Risks are never simply added, and diversification cannot make the portfolio riskier than its weighted average.",
    ref: "Modern portfolio theory: correlation and diversification"
  },
  {
    id: "REC-200",
    domain: "REC",
    topic: "Risk Measurement",
    concept: "portfolio-beta",
    difficulty: 2,
    stem: "A client has $40,000 in a stock with a beta of 1.5 and $60,000 in a stock with a beta of 0.5. What is the portfolio's beta?",
    choices: ["1.0", "0.9", "2.0", "1.1"],
    answer: 1,
    explanation: "Portfolio beta is the value-weighted average of the holdings' betas: (0.40 x 1.5) + (0.60 x 0.5) = 0.60 + 0.30 = 0.9. 1.0 is the unweighted average, 1.1 reverses the weights, and 2.0 adds the betas together.",
    ref: "Portfolio beta (weighted average)"
  },
  {
    id: "REC-201",
    domain: "REC",
    topic: "Risk Measurement",
    concept: "portfolio-beta",
    difficulty: 3,
    stem: "A portfolio is invested 50% in a stock with a beta of 1.4, 25% in a stock with a beta of 1.0, and 25% in a stock with a beta of 0.6. If the market falls 8%, the portfolio would be expected to change by approximately:",
    choices: ["-8.8%", "-8.0%", "-7.3%", "-11.2%"],
    answer: 0,
    explanation: "Portfolio beta = (0.50 x 1.4) + (0.25 x 1.0) + (0.25 x 0.6) = 0.70 + 0.25 + 0.15 = 1.1. Expected change = 1.1 x -8% = -8.8%. -11.2% applies only the highest beta, and -7.3% divides by beta instead of multiplying.",
    ref: "Portfolio beta and expected market sensitivity"
  },
  {
    id: "REC-202",
    domain: "REC",
    topic: "Risk Measurement",
    concept: "portfolio-beta",
    difficulty: 1,
    stem: "Which statement about beta is correct?",
    choices: [
      "A beta of 1.0 means the security has no risk",
      "Beta measures total risk, including company-specific risk, and is the same as standard deviation",
      "The market has a beta of 1.0, and Treasury bills have a beta of approximately zero",
      "A negative beta means the security is more volatile than the market"
    ],
    answer: 2,
    explanation: "By definition the market's beta is 1.0, and a risk-free asset such as a Treasury bill has a beta near zero because its returns do not move with the market. A beta of 1.0 means market-like systematic risk, not no risk. Beta measures only systematic risk, and a negative beta means the security tends to move opposite the market.",
    ref: "Beta"
  },
  {
    id: "REC-203",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "sharpe-ratio",
    difficulty: 1,
    stem: "The Sharpe ratio measures:",
    choices: [
      "excess return per unit of systematic risk (beta)",
      "the return earned above that predicted by the capital asset pricing model for the portfolio's beta",
      "excess return over a benchmark per unit of tracking error",
      "excess return over the risk-free rate per unit of total risk (standard deviation)"
    ],
    answer: 3,
    explanation: "Sharpe ratio = (portfolio return - risk-free rate) / standard deviation, so it measures reward per unit of total risk; higher is better. Return per unit of beta is the Treynor ratio, return above the CAPM prediction is Jensen's alpha, and excess return over a benchmark per unit of tracking error is the information ratio.",
    ref: "Sharpe ratio"
  },
  {
    id: "REC-204",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "sharpe-ratio",
    difficulty: 2,
    stem: "A portfolio returned 9% with a standard deviation of 14% and a beta of 0.9. The risk-free rate was 2%. What is the portfolio's Sharpe ratio?",
    choices: ["0.64", "0.50", "7.78", "0.78"],
    answer: 1,
    explanation: "Sharpe ratio = (9% - 2%) / 14% = 7 / 14 = 0.50. 0.64 forgets to subtract the risk-free rate, and 7.78 divides the excess return by beta (that is the Treynor ratio). Beta is not used in the Sharpe ratio.",
    ref: "Sharpe ratio calculation"
  },
  {
    id: "REC-205",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "sharpe-ratio",
    difficulty: 3,
    stem: "The risk-free rate is 3%. Fund A returned 11% with a standard deviation of 18%, Fund B returned 8% with a standard deviation of 10%, and Fund C returned 14% with a standard deviation of 25%. Which fund had the best risk-adjusted performance as measured by the Sharpe ratio?",
    choices: ["Fund A", "Fund C", "Fund B", "All three are approximately equal"],
    answer: 2,
    explanation: "Sharpe ratios: A = (11 - 3) / 18 = 0.44; B = (8 - 3) / 10 = 0.50; C = (14 - 3) / 25 = 0.44. Fund B delivered the most excess return per unit of total risk even though it had the lowest raw return. Choosing the fund with the highest return ignores how much risk was taken to earn it.",
    ref: "Sharpe ratio comparison"
  },
  {
    id: "REC-206",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "treynor-ratio",
    difficulty: 2,
    stem: "A well-diversified portfolio returned 12% with a beta of 1.25 and a standard deviation of 20%. The risk-free rate was 4%. What is the portfolio's Treynor ratio?",
    choices: ["9.6", "0.40", "8.0", "6.4"],
    answer: 3,
    explanation: "Treynor ratio = (portfolio return - risk-free rate) / beta = (12 - 4) / 1.25 = 6.4. 9.6 forgets to subtract the risk-free rate, 0.40 is the Sharpe ratio (8 / 20), and 8.0 is just the excess return. The Treynor ratio uses beta, not standard deviation.",
    ref: "Treynor ratio calculation"
  },
  {
    id: "REC-207",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "treynor-ratio",
    difficulty: 2,
    stem: "When is the Treynor ratio a more appropriate measure of risk-adjusted performance than the Sharpe ratio?",
    choices: [
      "When evaluating a well-diversified portfolio, or one that is only part of a larger diversified portfolio, so that unsystematic risk is not a major concern",
      "When evaluating a client's entire portfolio that is concentrated in a few stocks",
      "When the portfolio contains no stocks and therefore has no beta",
      "When the evaluator wants to include company-specific risk in the measurement"
    ],
    answer: 0,
    explanation: "The Treynor ratio divides excess return by beta, which captures only systematic risk. That is appropriate when unsystematic risk has been diversified away. For a concentrated or undiversified portfolio, the Sharpe ratio is better because standard deviation captures total risk, including company-specific risk.",
    ref: "Treynor vs Sharpe ratio"
  },
  {
    id: "REC-208",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "treynor-ratio",
    difficulty: 3,
    stem: "The risk-free rate is 2%. Manager X returned 10% with a beta of 0.8, and Manager Y returned 13% with a beta of 1.4. Based on the Treynor ratio, which manager performed better?",
    choices: [
      "Manager X: Treynor ratio of 12.5 versus about 9.3 for Manager Y",
      "Manager Y: its excess return of 11% exceeds Manager X's 8%",
      "Manager X: Treynor ratio of 10.0 versus about 7.9 for Manager Y",
      "The two managers performed equally on a risk-adjusted basis"
    ],
    answer: 2,
    explanation: "Treynor X = (10 - 2) / 0.8 = 10.0; Treynor Y = (13 - 2) / 1.4 = 7.86. Manager X earned more excess return per unit of systematic risk. The figures 12.5 and 9.3 come from forgetting to subtract the risk-free rate, and comparing raw excess returns ignores that Manager Y took much more market risk.",
    ref: "Treynor ratio comparison"
  },
  {
    id: "REC-209",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "jensens-alpha",
    difficulty: 2,
    stem: "A portfolio with a beta of 0.9 returned 12% last year. The market returned 11% and the risk-free rate was 3%. What was the portfolio's Jensen's alpha?",
    choices: ["+1.0%", "+9.0%", "-0.6%", "+1.8%"],
    answer: 3,
    explanation: "CAPM expected return = 3% + 0.9 x (11% - 3%) = 3% + 7.2% = 10.2%. Alpha = actual return - expected return = 12% - 10.2% = +1.8%. +1.0% simply compares the portfolio with the market and ignores beta, and +9.0% is the return above the risk-free rate.",
    ref: "Jensen's alpha calculation"
  },
  {
    id: "REC-210",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "jensens-alpha",
    difficulty: 3,
    stem: "A manager's portfolio, with a beta of 1.3, returned 11.5% in a year when the market returned 10% and the risk-free rate was 2%. Which statement best describes the manager's performance?",
    choices: [
      "Alpha of +1.5%: the manager outperformed because the portfolio beat the market",
      "Alpha of -0.9%: the manager underperformed given the amount of market risk taken",
      "Alpha of +9.5%: the manager earned a large premium over the risk-free rate",
      "Alpha of +0.9%: the manager slightly outperformed the market after adjusting for risk"
    ],
    answer: 1,
    explanation: "CAPM expected return = 2% + 1.3 x (10% - 2%) = 2% + 10.4% = 12.4%. Alpha = 11.5% - 12.4% = -0.9%. Although the portfolio beat the market, its high beta means it should have earned 12.4%, so on a risk-adjusted basis the manager underperformed.",
    ref: "Jensen's alpha; CAPM"
  },
  {
    id: "REC-211",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "jensens-alpha",
    difficulty: 1,
    stem: "A portfolio manager reports a positive Jensen's alpha. This indicates that the portfolio:",
    choices: [
      "earned more than the return predicted by the CAPM for its level of beta",
      "had less volatility than the overall market",
      "outperformed the risk-free rate",
      "had a beta greater than 1.0"
    ],
    answer: 0,
    explanation: "Jensen's alpha is the difference between a portfolio's actual return and the return the CAPM predicts given its beta. A positive alpha suggests value added by the manager. Beating the risk-free rate or the market does not by itself produce positive alpha, and alpha says nothing directly about whether beta is above or below 1.0.",
    ref: "Jensen's alpha"
  },
  {
    id: "REC-212",
    domain: "REC",
    topic: "Risk-Adjusted Returns",
    concept: "risk-adjusted-returns",
    difficulty: 3,
    stem: "A plan sponsor wants to measure how consistently an active manager beats her assigned benchmark, comparing the manager's return in excess of the benchmark to the variability of that excess return (tracking error). Which measure is designed for this purpose?",
    choices: [
      "Sharpe ratio",
      "Treynor ratio",
      "Information ratio",
      "Coefficient of determination"
    ],
    answer: 2,
    explanation: "The information ratio divides the portfolio's return above its benchmark (active return) by tracking error, the standard deviation of that active return. The Sharpe and Treynor ratios measure excess return over the risk-free rate, not over a benchmark, per unit of standard deviation or beta, respectively.",
    ref: "Information ratio"
  },
  {
    id: "REC-213",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "bond-portfolio-strategies",
    difficulty: 1,
    stem: "Parents will need a lump sum to pay for their daughter's college in 12 years. Their adviser purchases bonds that all mature at about the 12-year point. This strategy is known as a:",
    choices: [
      "bullet",
      "ladder",
      "barbell",
      "ride along the yield curve"
    ],
    answer: 0,
    explanation: "A bullet strategy concentrates maturities around a single target date, which suits a known future liability. A ladder spreads maturities evenly over time, and a barbell concentrates holdings at short and long maturities with little in between.",
    ref: "Bullet bond strategy"
  },
  {
    id: "REC-214",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "bond-portfolio-strategies",
    difficulty: 2,
    stem: "All of the following are characteristics of a laddered bond portfolio EXCEPT:",
    choices: [
      "bonds mature at regular intervals, providing periodic liquidity",
      "it requires accurately forecasting the direction of interest rates to succeed",
      "reinvesting maturing bonds at current rates reduces the impact of being wrong about interest rates",
      "it reduces the risk of having to reinvest the entire portfolio at a single, possibly low, interest rate"
    ],
    answer: 1,
    explanation: "A ladder is a passive strategy: by staggering maturities, it averages out interest rate and reinvestment risk precisely so the investor does not have to forecast rates. Regular maturities provide liquidity, and only a portion of the portfolio is reinvested at any one time.",
    ref: "Laddered bond portfolio"
  },
  {
    id: "REC-215",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "bond-portfolio-strategies",
    difficulty: 2,
    stem: "In a barbell bond strategy, the short-term and long-term portions of the portfolio are generally intended to provide, respectively:",
    choices: [
      "higher yields and greater liquidity",
      "credit protection and inflation protection",
      "tax-exempt income and capital gains",
      "liquidity and principal stability from the short end; higher yields from the long end"
    ],
    answer: 3,
    explanation: "In a barbell, short-term bonds provide liquidity and stability of principal, while long-term bonds typically provide higher yields (with greater price sensitivity). The strategy deliberately avoids intermediate maturities. The first choice reverses the roles, and the other pairings are unrelated to maturity structure.",
    ref: "Barbell bond strategy"
  },
  {
    id: "REC-216",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "immunization",
    difficulty: 2,
    stem: "Immunizing a bond portfolio against interest rate risk for a specific future obligation primarily involves:",
    choices: [
      "matching the portfolio's average maturity to the investment time horizon",
      "investing only in bonds with maturities of less than one year",
      "buying only the highest-yielding bonds available at the target maturity",
      "matching the portfolio's duration to the investment time horizon"
    ],
    answer: 3,
    explanation: "Immunization sets the portfolio's duration equal to the time horizon, so that price risk and reinvestment risk offset: if rates rise, prices fall but coupons are reinvested at higher rates, and vice versa. Matching average maturity is a common trap; for coupon bonds, duration (not maturity) is what must match. Holding only short-term bonds creates reinvestment risk.",
    ref: "Immunization"
  },
  {
    id: "REC-217",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "immunization",
    difficulty: 2,
    stem: "A client needs a specific sum in exactly seven years. Which single investment most completely immunizes her against interest rate and reinvestment risk, assuming the issuer does not default?",
    choices: [
      "A 7-year bond with a 6% coupon",
      "A 7-year zero-coupon bond",
      "A 10-year bond with a 4% coupon",
      "A series of 1-year Treasury bills rolled over each year"
    ],
    answer: 1,
    explanation: "A zero-coupon bond's duration equals its maturity, and because it pays no interest, there is nothing to reinvest; held to maturity, it delivers a known amount on the target date. A 7-year coupon bond has a duration under 7 years and coupon reinvestment risk, a 10-year bond must be sold at an unknown price, and rolling T-bills creates reinvestment risk.",
    ref: "Zero-coupon bonds and immunization"
  },
  {
    id: "REC-218",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "immunization",
    difficulty: 3,
    stem: "A pension manager immunized a coupon bond portfolio by matching its duration to a 10-year liability. Why must the portfolio be rebalanced periodically?",
    choices: [
      "Because the bonds' coupon rates reset annually",
      "Because immunization only works when the yield curve is inverted",
      "Because the portfolio's duration and the remaining horizon change at different rates as time passes and interest rates change",
      "Because regulations require immunized portfolios to be rebalanced quarterly"
    ],
    answer: 2,
    explanation: "Duration does not decline exactly one year for each year that passes, and it also changes when interest rates move. As a result, the portfolio's duration drifts away from the remaining time to the liability, and the manager must rebalance to keep them matched. Fixed-rate coupons do not reset, and immunization does not depend on an inverted curve.",
    ref: "Immunization; duration drift"
  },
  {
    id: "REC-219",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "duration-management",
    difficulty: 1,
    stem: "A bond portfolio manager expects interest rates to decline significantly over the next year. To maximize the portfolio's potential price appreciation, she should:",
    choices: [
      "shorten the portfolio's duration by buying short-term, high-coupon bonds",
      "lengthen the portfolio's duration by buying long-term, low-coupon bonds",
      "move the portfolio entirely into money market instruments",
      "buy floating-rate notes, whose coupons reset with market rates"
    ],
    answer: 1,
    explanation: "Bond prices move inversely to rates, and the higher the duration, the greater the price change. Long maturities and low coupons both increase duration, so they gain the most when rates fall. Short-term bonds, money market instruments, and floating-rate notes have little price sensitivity and would capture little of the rally.",
    ref: "Duration and interest rate expectations"
  },
  {
    id: "REC-220",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "duration-management",
    difficulty: 2,
    stem: "A client's bond portfolio has a duration of 9 years. The adviser now expects interest rates to rise sharply. Which action is most consistent with that forecast?",
    choices: [
      "Sell long-term bonds and buy short-term bonds to reduce the portfolio's duration",
      "Sell short-term bonds and buy zero-coupon bonds to increase duration",
      "Hold the portfolio unchanged, because duration only matters for bonds held to maturity",
      "Replace high-coupon bonds with low-coupon bonds of the same maturity"
    ],
    answer: 0,
    explanation: "Rising rates cause bond prices to fall, and longer-duration bonds fall the most. Shortening duration (moving to shorter maturities or higher coupons) reduces the expected price decline. Buying zeros or low-coupon bonds increases duration and would magnify the losses.",
    ref: "Duration management"
  },
  {
    id: "REC-221",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "duration-management",
    difficulty: 3,
    stem: "A bond portfolio has a modified duration of 6. If market interest rates rise by 0.50% (50 basis points), the portfolio's value would be expected to change by approximately:",
    choices: ["-0.5%", "-6.0%", "+3.0%", "-3.0%"],
    answer: 3,
    explanation: "Approximate percentage price change = -modified duration x change in yield = -6 x 0.50% = -3.0%. The sign is negative because bond prices fall when rates rise. -6.0% would be the estimate for a full 1% rise, and -0.5% ignores duration entirely.",
    ref: "Duration as a measure of price sensitivity"
  },
  {
    id: "REC-222",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "riding-yield-curve",
    difficulty: 1,
    stem: "An investor with a one-year horizon buys a two-year note instead of a one-year bill and plans to sell the note after one year. With an upward-sloping yield curve, she expects the note's yield to fall as its remaining maturity shortens, producing a price gain. This strategy is called:",
    choices: [
      "immunization",
      "a barbell",
      "riding the yield curve",
      "a bond swap"
    ],
    answer: 2,
    explanation: "Riding the yield curve means buying a bond with a maturity longer than the holding period and selling it before maturity, hoping to capture both the higher yield and a price gain as the bond 'rolls down' a normal, upward-sloping curve to a lower yield. Immunization matches duration to the horizon, and a barbell splits holdings between short and long maturities.",
    ref: "Riding the yield curve"
  },
  {
    id: "REC-223",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "riding-yield-curve",
    difficulty: 2,
    stem: "Riding the yield curve is most likely to be profitable when the yield curve is:",
    choices: [
      "inverted and expected to stay inverted",
      "flat and expected to stay flat",
      "normal (upward sloping) and expected to shift sharply upward over the holding period",
      "normal (upward sloping) and expected to remain relatively stable"
    ],
    answer: 3,
    explanation: "The strategy depends on a bond's yield falling as it moves toward shorter maturities, which happens on an upward-sloping curve. If the curve stays stable, the investor earns the higher longer-term yield plus a price gain. A flat or inverted curve offers no roll-down benefit, and a sharp upward shift in rates would cause price losses.",
    ref: "Riding the yield curve"
  },
  {
    id: "REC-224",
    domain: "REC",
    topic: "Fixed Income Strategies",
    concept: "riding-yield-curve",
    difficulty: 3,
    stem: "An investor with a one-year horizon is choosing between buying a one-year Treasury bill and holding it to maturity, or riding the yield curve with a three-year Treasury note sold after one year. Compared with the bill, the main additional risk of riding the curve is that:",
    choices: [
      "the Treasury may default on the note",
      "if interest rates rise, the note may have to be sold at a loss at the end of the year",
      "the note's interest is subject to state income tax while the bill's is not",
      "the note cannot be sold before maturity"
    ],
    answer: 1,
    explanation: "A bill held to its one-year maturity returns a known amount. A note that must be sold before maturity is exposed to market (interest rate) risk: if rates rise, its price falls, and the loss can exceed the extra yield. Both are Treasury obligations with the same tax treatment, and Treasury notes trade in a highly liquid secondary market.",
    ref: "Riding the yield curve; interest rate risk"
  },
  {
    id: "REC-225",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "formula-investing",
    difficulty: 2,
    stem: "A client invests $600 per month in a mutual fund for three months, buying at prices of $20, $30, and $15 per share. What are her average cost per share and the average price per share?",
    choices: [
      "Average cost $21.67; average price $20.00",
      "Average cost $20.00; average price $21.67",
      "Average cost $20.00; average price $20.00",
      "Average cost $21.67; average price $21.67"
    ],
    answer: 1,
    explanation: "Shares bought: $600 / $20 = 30, $600 / $30 = 20, and $600 / $15 = 40, for 90 shares. Average cost = $1,800 / 90 = $20.00. Average price = ($20 + $30 + $15) / 3 = $21.67. Dollar cost averaging buys more shares when prices are low, so the average cost is lower than the average price when prices fluctuate.",
    ref: "Dollar cost averaging"
  },
  {
    id: "REC-226",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "formula-investing",
    difficulty: 1,
    stem: "Which statement about dollar cost averaging is TRUE?",
    choices: [
      "It guarantees a profit if the plan is continued for at least five years",
      "It results in buying more shares when prices are low and fewer shares when prices are high",
      "It ensures the average cost per share will be higher than the average market price per share over time",
      "It protects the investor against loss in a steadily declining market"
    ],
    answer: 1,
    explanation: "Investing a fixed dollar amount at regular intervals automatically buys more shares at low prices and fewer at high prices, which tends to make the average cost lower, not higher, than the average price. Dollar cost averaging does not guarantee a profit or protect against loss in a declining market.",
    ref: "Dollar cost averaging"
  },
  {
    id: "REC-227",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "formula-investing",
    difficulty: 2,
    stem: "An adviser recommends that a client begin a dollar cost averaging program in a stock fund. Which factor is most important for the client to understand for the plan to work as intended?",
    choices: [
      "The plan works only if the client invests a larger amount each time the price rises",
      "The plan eliminates market risk, so the client can ignore the fund's volatility",
      "The client must have the financial ability and discipline to keep investing through periods of declining prices",
      "The plan should be stopped whenever prices fall, then restarted once prices have recovered to the original purchase level"
    ],
    answer: 2,
    explanation: "Dollar cost averaging's advantage comes from buying more shares when prices are low, so stopping during a downturn defeats its purpose. The client must be able and willing to keep investing the same amount through market declines. The method uses a fixed dollar amount, not a rising one, and it does not eliminate market risk.",
    ref: "Dollar cost averaging"
  },
  {
    id: "REC-228",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "buy-and-hold",
    difficulty: 1,
    stem: "Which of the following is a primary advantage of a buy-and-hold strategy compared with active trading?",
    choices: [
      "Lower transaction costs and deferral of capital gains taxes",
      "Guaranteed protection from market declines",
      "Higher portfolio turnover that captures short-term price swings",
      "Elimination of systematic risk"
    ],
    answer: 0,
    explanation: "Buy-and-hold is a passive strategy with low turnover, so it incurs fewer commissions and spreads, and gains are not taxed until the securities are sold. It does not protect against market declines or eliminate systematic risk, and high turnover is the opposite of buy-and-hold.",
    ref: "Buy-and-hold strategy"
  },
  {
    id: "REC-229",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "buy-and-hold",
    difficulty: 2,
    stem: "Ten years ago a client set up a 60% stock / 40% bond portfolio and has never traded it since. Stocks have far outperformed bonds over that period. The main concern with this pure buy-and-hold approach is that:",
    choices: [
      "the portfolio has generated excessive transaction costs",
      "the portfolio's allocation has likely drifted to a higher stock weighting, so its risk may now exceed the client's tolerance",
      "the bonds have automatically been converted into stocks",
      "buy-and-hold portfolios are not permitted to hold bonds"
    ],
    answer: 1,
    explanation: "Without rebalancing, the asset that grows faster takes up a larger share of the portfolio. After a decade of strong stock returns, the portfolio may be well above 60% stocks, exposing the client to more risk than she agreed to. Periodic rebalancing is the usual remedy; transaction costs are low in a buy-and-hold portfolio.",
    ref: "Buy-and-hold; portfolio drift and rebalancing"
  },
  {
    id: "REC-230",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "buy-and-hold",
    difficulty: 2,
    stem: "For a client investing in a taxable account, which is a tax advantage of a buy-and-hold strategy?",
    choices: [
      "Dividends received are tax-free while the shares are held",
      "Unrealized capital gains are not taxed until the securities are sold, allowing tax-deferred growth",
      "All gains are taxed at the lower short-term capital gains rate",
      "The client may deduct unrealized losses each year"
    ],
    answer: 1,
    explanation: "Appreciation is taxed only when realized, so holding securities for long periods defers the tax, and any eventual gain on shares held more than one year qualifies for long-term rates. Dividends are taxable when received regardless of the strategy, short-term gains are taxed at ordinary rates, and unrealized losses are not deductible.",
    ref: "Buy-and-hold tax efficiency"
  },
  {
    id: "REC-231",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "margin-and-short-selling",
    difficulty: 1,
    stem: "A client buys 400 shares of stock at $60 per share in a margin account, depositing the 50% required by Regulation T. What is the client's debit balance?",
    choices: ["$12,000", "$24,000", "$6,000", "$18,000"],
    answer: 0,
    explanation: "The purchase costs 400 x $60 = $24,000. Under Regulation T's 50% initial requirement, the client deposits $12,000 and borrows the remaining $12,000 from the broker-dealer; that loan is the debit balance. $24,000 is the full purchase price.",
    ref: "Regulation T initial margin; debit balance"
  },
  {
    id: "REC-232",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "margin-and-short-selling",
    difficulty: 2,
    stem: "All of the following statements about selling stock short are true EXCEPT:",
    choices: [
      "the short seller is responsible for paying any dividends on the borrowed shares to the lender",
      "short sales must be executed in a margin account",
      "the short seller's maximum loss is limited to the proceeds of the original sale",
      "the short seller profits if the stock price declines"
    ],
    answer: 2,
    explanation: "Because there is no limit to how high a stock's price can rise, a short seller's potential loss is theoretically unlimited. The other statements are true: short sales require a margin account, the short seller owes the lender any dividends paid while the position is open, and the position profits when the price falls.",
    ref: "Short selling risks"
  },
  {
    id: "REC-233",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "margin-and-short-selling",
    difficulty: 2,
    stem: "A client is short 300 shares of a stock when the company declares a $0.50 per share cash dividend. What is the effect on the client's account?",
    choices: [
      "The client receives $150, because the shares were sold in her account",
      "The client owes $150, which is paid to the lender of the borrowed shares",
      "There is no effect, because dividends are never paid on shares that have been borrowed",
      "The dividend is credited against the client's margin requirement"
    ],
    answer: 1,
    explanation: "The lender of the shares is entitled to the dividend, but the company pays it to whoever bought the shares the short seller sold. The short seller must therefore pay the lender 300 x $0.50 = $150. This is one of the costs of maintaining a short position, alongside potentially unlimited loss.",
    ref: "Short sales; payment in lieu of dividends"
  },
  {
    id: "REC-234",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "margin-calls",
    difficulty: 3,
    stem: "A client buys 1,000 shares at $40 in a margin account, depositing the 50% Regulation T requirement. Assuming a 25% minimum maintenance requirement, below approximately what share price would the client receive a maintenance call?",
    choices: ["$30.00", "$26.67", "$20.00", "$25.00"],
    answer: 1,
    explanation: "The debit balance is $20,000. A long account reaches 25% maintenance when market value = debit / (1 - 0.25) = $20,000 / 0.75 = $26,667, or about $26.67 per share; at that price equity is $6,667, exactly 25% of market value. $30.00 is simply 75% of the purchase price, and $20.00 is the debit per share, where equity would be zero.",
    ref: "Long margin maintenance call (25% minimum)"
  },
  {
    id: "REC-235",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "margin-calls",
    difficulty: 2,
    stem: "A client bought $50,000 of stock on margin with the 50% Regulation T deposit. The market value has fallen to $40,000. Assuming a 25% maintenance requirement, what is the client's equity, and will a maintenance call be issued?",
    choices: [
      "$15,000; a call will be issued because equity has fallen below 50% of the account's market value",
      "$25,000; no call, because equity is unchanged from the original deposit",
      "$20,000; a call will be issued because the account has lost 20% of its value",
      "$15,000; no call, because equity is 37.5% of market value, above the 25% minimum"
    ],
    answer: 3,
    explanation: "The debit balance stays at $25,000, so equity = $40,000 - $25,000 = $15,000, which is 37.5% of market value. That is below the 50% Regulation T level, which makes the account restricted, but Reg T is an initial requirement; no call is issued unless equity falls below the 25% maintenance level.",
    ref: "Margin equity; restricted account vs maintenance call"
  },
  {
    id: "REC-236",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "margin-calls",
    difficulty: 1,
    stem: "When the equity in a client's margin account falls below the maintenance requirement, the broker-dealer will generally:",
    choices: [
      "issue a maintenance call and may sell securities in the account if the call is not met",
      "be required to wait 30 days before liquidating any securities",
      "automatically convert the margin account into a cash account",
      "require the client to deposit enough cash to restore the account's equity to 100% of market value"
    ],
    answer: 0,
    explanation: "A maintenance call requires the client to deposit cash or securities. If the client does not meet it, the firm may liquidate positions, and the margin agreement typically allows it to do so without prior notice when necessary. There is no 30-day waiting period, and the call is to restore the maintenance level, not full payment.",
    ref: "Margin maintenance calls"
  },
  {
    id: "REC-237",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "hedging",
    difficulty: 2,
    stem: "A manager of a large, well-diversified portfolio of large-cap U.S. stocks fears a broad market decline over the next three months but does not want to sell the holdings. Which action is the most efficient hedge?",
    choices: [
      "Buy call options on a broad market index",
      "Write put options on a broad market index",
      "Buy put options on a broad market index",
      "Buy additional high-beta stocks"
    ],
    answer: 2,
    explanation: "Index puts gain value as the market falls, offsetting losses on a diversified portfolio whose risk is mostly systematic; one index position is more efficient than buying puts on every stock. Buying index calls and writing index puts are bullish positions, and high-beta stocks would increase market exposure.",
    ref: "Hedging with index options"
  },
  {
    id: "REC-238",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "hedging",
    difficulty: 2,
    stem: "A client is short 100 shares of a stock at $45. Which option position would best hedge against a sharp rise in the stock's price?",
    choices: [
      "Buy a put on the stock",
      "Buy a call on the stock",
      "Write a call on the stock",
      "Write a put on the stock"
    ],
    answer: 1,
    explanation: "A long call gives the right to buy the stock at the strike price, capping the cost of covering the short position no matter how high the stock rises. A long put adds bearish exposure rather than protection, and writing a put generates premium but no upside protection. Writing a call adds risk on a rise.",
    ref: "Hedging a short stock position"
  },
  {
    id: "REC-239",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "hedging",
    difficulty: 3,
    stem: "A client's portfolio consists of only three technology stocks. He buys put options on a broad stock market index to protect against losses. Which statement best describes the limitation of this hedge?",
    choices: [
      "Index puts protect against market (systematic) declines but not against company-specific problems at the three stocks",
      "Index puts protect against company-specific risk but not against market declines",
      "Index puts provide complete protection because all stocks move with the market",
      "Index puts can be used only to hedge bond portfolios"
    ],
    answer: 0,
    explanation: "Index options respond to movements in the overall market, so they hedge systematic risk. A concentrated portfolio also carries significant unsystematic (company- and sector-specific) risk; if one of the stocks collapses while the market is flat, the index puts provide little or no offset. Puts on the individual stocks would address that risk.",
    ref: "Index options; systematic vs unsystematic risk"
  },
  {
    id: "REC-240",
    domain: "REC",
    topic: "Options Strategies",
    concept: "covered-call",
    difficulty: 2,
    stem: "A client buys 100 shares of stock at $48 and writes one 50 call on the stock for a premium of $3. Ignoring commissions, what are the client's maximum gain and breakeven price?",
    choices: [
      "Maximum gain $300; breakeven $51",
      "Maximum gain $200; breakeven $45",
      "Maximum gain unlimited; breakeven $51",
      "Maximum gain $500; breakeven $45"
    ],
    answer: 3,
    explanation: "If the stock rises above $50, the shares are called away at $50: gain = ($50 - $48 + $3) x 100 = $500. Breakeven = stock cost - premium = $48 - $3 = $45. Writing the call caps the upside, so the gain is not unlimited, and adding the premium to the cost gives the wrong breakeven.",
    ref: "Covered call: maximum gain and breakeven"
  },
  {
    id: "REC-241",
    domain: "REC",
    topic: "Options Strategies",
    concept: "covered-call",
    difficulty: 3,
    stem: "A client owns 100 shares bought at $30 and writes one 35 call for a premium of $2. At expiration the stock is at $40 and the call is exercised. Ignoring commissions, what is the client's total profit?",
    choices: ["$1,200", "$500", "$700", "$1,000"],
    answer: 2,
    explanation: "The shares are called away at the $35 strike, not the $40 market price. Profit = ($35 - $30) x 100 + $200 premium = $500 + $200 = $700. $1,200 and $1,000 wrongly assume the client keeps the gain up to $40, and $500 forgets the premium.",
    ref: "Covered call outcome at expiration"
  },
  {
    id: "REC-242",
    domain: "REC",
    topic: "Options Strategies",
    concept: "covered-call",
    difficulty: 1,
    stem: "What is the main disadvantage of writing covered calls on stock a client owns?",
    choices: [
      "The client gives up gains above the strike price in exchange for the premium",
      "The client faces unlimited losses if the stock rises",
      "The client must pay a premium to enter the position",
      "The client loses the right to receive dividends while the call is outstanding"
    ],
    answer: 0,
    explanation: "A covered call writer collects premium income but agrees to sell the stock at the strike, so any rise above the strike (plus premium) is forgone. The writer's downside protection is limited to the premium received. Losses on a rise are not unlimited because the writer owns the shares, the writer receives (not pays) the premium, and the owner keeps dividends until the stock is called.",
    ref: "Covered call writing"
  },
  {
    id: "REC-243",
    domain: "REC",
    topic: "Options Strategies",
    concept: "protective-put",
    difficulty: 2,
    stem: "A client buys 100 shares of stock at $60 and at the same time buys one 55 put for a premium of $2. Ignoring commissions, what are the client's maximum loss and breakeven price?",
    choices: [
      "Maximum loss $200; breakeven $58",
      "Maximum loss $500; breakeven $62",
      "Maximum loss $700; breakeven $62",
      "Maximum loss $700; breakeven $58"
    ],
    answer: 2,
    explanation: "The put lets the client sell at $55 no matter how far the stock falls, so the maximum loss is ($60 - $55) + $2 premium = $7 per share, or $700. The stock must rise enough to recover the premium, so breakeven = $60 + $2 = $62. A $500 loss ignores the premium, and $58 subtracts the premium instead of adding it.",
    ref: "Protective put: maximum loss and breakeven"
  },
  {
    id: "REC-244",
    domain: "REC",
    topic: "Options Strategies",
    concept: "protective-put",
    difficulty: 2,
    stem: "Which statement best describes a protective put (long stock plus long put)?",
    choices: [
      "It caps both gains and losses at the put's strike price",
      "It generates premium income but provides no downside protection",
      "It acts like insurance: losses below the strike are limited, while upside remains unlimited, less the premium paid",
      "It profits only if the stock price stays exactly at the strike price"
    ],
    answer: 2,
    explanation: "Buying a put on stock already owned works like an insurance policy: the premium is the cost, and the strike is the floor below which the client is protected. Upside is not capped, although gains are reduced by the premium. Generating premium income describes a covered call, and capping both sides describes a collar.",
    ref: "Protective put"
  },
  {
    id: "REC-245",
    domain: "REC",
    topic: "Options Strategies",
    concept: "protective-put",
    difficulty: 3,
    stem: "A client bought 100 shares at $80 and a 75 put for a premium of $4. At expiration the stock is at $60, and the client exercises the put. Ignoring commissions, what is the client's net loss?",
    choices: ["$900", "$2,000", "$1,600", "$500"],
    answer: 0,
    explanation: "Exercising the put sells the shares at $75, a loss of $5 per share on the stock ($80 - $75), plus the $4 premium paid: $9 x 100 = $900. Without the put, the loss would have been $2,000. $500 ignores the premium, and $1,600 subtracts the premium from the unhedged loss as if the premium had been received.",
    ref: "Protective put outcome at expiration"
  },
  {
    id: "REC-246",
    domain: "REC",
    topic: "Options Strategies",
    concept: "collar",
    difficulty: 1,
    stem: "A collar on a stock position consists of:",
    choices: [
      "owning the stock, buying a call, and writing a put",
      "owning the stock, buying an out-of-the-money put, and writing an out-of-the-money call",
      "buying a call and a put with the same strike price and expiration",
      "buying a call at one strike and writing a call at a higher strike"
    ],
    answer: 1,
    explanation: "A collar combines a long stock position with a protective put (setting a floor) and a written call (setting a ceiling); the call premium offsets some or all of the put's cost. Buying a call and put at the same strike is a long straddle, and buying one call while writing a higher-strike call is a bull call spread.",
    ref: "Collar"
  },
  {
    id: "REC-247",
    domain: "REC",
    topic: "Options Strategies",
    concept: "collar",
    difficulty: 3,
    stem: "A client owns 100 shares bought at $50. She buys a 45 put for $2 and writes a 55 call for $2. Ignoring commissions, what are her maximum gain and maximum loss on the combined position?",
    choices: [
      "Maximum gain $700; maximum loss $300",
      "Maximum gain unlimited; maximum loss $500",
      "Maximum gain $500; maximum loss $900",
      "Maximum gain $500; maximum loss $500"
    ],
    answer: 3,
    explanation: "The premiums offset (paid $2, received $2), so it is a zero-cost collar. Upside is capped at the $55 call strike: $55 - $50 = $5, or $500. Downside is floored at the $45 put strike: $50 - $45 = $5, or $500. The written call eliminates unlimited upside, and adding the $2 and $2 premiums separately produces the incorrect figures.",
    ref: "Collar: maximum gain and loss"
  },
  {
    id: "REC-248",
    domain: "REC",
    topic: "Options Strategies",
    concept: "collar",
    difficulty: 2,
    stem: "An executive holds a large, low-cost-basis position in her employer's stock. She wants downside protection over the next year but does not want to pay much in option premiums out of pocket, and she is willing to give up some upside. Which strategy best fits?",
    choices: [
      "A collar",
      "A long straddle",
      "Writing uncovered puts",
      "A protective put alone"
    ],
    answer: 0,
    explanation: "A collar buys a put for protection and finances it by writing a call, so the net premium can be small or zero; the trade-off is that upside above the call strike is given up. A protective put alone also protects but requires paying the full premium. A straddle is a volatility bet, and writing uncovered puts adds downside risk.",
    ref: "Collar for concentrated positions"
  },
  {
    id: "REC-249",
    domain: "REC",
    topic: "Options Strategies",
    concept: "straddle",
    difficulty: 1,
    stem: "A company is awaiting a court ruling that will cause its stock to either soar or collapse. A client expects a large price move but has no idea which direction. Which strategy best fits this outlook?",
    choices: [
      "Writing a straddle",
      "Writing a covered call",
      "Buying a straddle",
      "Buying a bull call spread"
    ],
    answer: 2,
    explanation: "A long straddle (buying a call and a put with the same strike and expiration) profits if the stock moves far enough in either direction to exceed the total premiums. Writing a straddle is the opposite bet, profiting if the stock stays near the strike. A covered call and a bull call spread are directional positions.",
    ref: "Long straddle"
  },
  {
    id: "REC-250",
    domain: "REC",
    topic: "Options Strategies",
    concept: "straddle",
    difficulty: 3,
    stem: "A client buys one 60 call for $4 and one 60 put for $3, both with the same expiration. Ignoring commissions, what are the breakeven prices and the maximum loss?",
    choices: [
      "Breakevens $57 and $64; maximum loss $700",
      "Breakevens $53 and $67; maximum loss unlimited",
      "Breakevens $56 and $63; maximum loss $700",
      "Breakevens $53 and $67; maximum loss $700"
    ],
    answer: 3,
    explanation: "The total premium is $4 + $3 = $7. The stock must move $7 from the strike in either direction to break even: $60 - $7 = $53 and $60 + $7 = $67. The maximum loss is the total premium, $700, if the stock is at $60 at expiration. Using each option's own premium alone gives the wrong breakevens, and a long straddle's loss is limited to premiums paid.",
    ref: "Long straddle: breakevens and maximum loss"
  },
  {
    id: "REC-251",
    domain: "REC",
    topic: "Options Strategies",
    concept: "straddle",
    difficulty: 2,
    stem: "A client writes (sells) a straddle on a stock. Which statement is correct?",
    choices: [
      "Her maximum loss is limited to the premiums received",
      "She profits most if the stock is at the strike price at expiration, and her potential loss is unlimited",
      "She profits most from a large move in either direction",
      "She has bought the right to buy or sell the stock at the strike price"
    ],
    answer: 1,
    explanation: "A short straddle collects two premiums and keeps all of them if the stock finishes exactly at the strike, so it is a bet on low volatility. Because the written call is uncovered, losses on a sharp rise are theoretically unlimited, and a sharp fall also produces large losses. Profiting from a big move describes the long straddle, and the writer has obligations, not rights.",
    ref: "Short straddle"
  },
  {
    id: "REC-252",
    domain: "REC",
    topic: "Options Strategies",
    concept: "option-spreads",
    difficulty: 2,
    stem: "A client buys a 40 call and writes a 45 call on the same stock with the same expiration. This position is a:",
    choices: [
      "bull call spread, a debit spread that profits from a moderate rise in the stock",
      "bear call spread, a credit spread that profits if the stock falls",
      "long straddle that profits from a large move in either direction",
      "collar that protects an existing stock position"
    ],
    answer: 0,
    explanation: "Buying the lower-strike call (more expensive) and selling the higher-strike call (cheaper) creates a net debit and profits as the stock rises toward $45, with both gain and loss limited. Writing the lower strike and buying the higher strike would be a bear call (credit) spread. A straddle uses a call and a put, and a collar requires owning the stock.",
    ref: "Bull call spread"
  },
  {
    id: "REC-253",
    domain: "REC",
    topic: "Options Strategies",
    concept: "option-spreads",
    difficulty: 3,
    stem: "A client buys one 40 call for $5 and writes one 45 call for $2, same stock and expiration. Ignoring commissions, what are the maximum gain, maximum loss, and breakeven price?",
    choices: [
      "Maximum gain $500; maximum loss $300; breakeven $43",
      "Maximum gain $300; maximum loss $200; breakeven $42",
      "Maximum gain $200; maximum loss $300; breakeven $43",
      "Maximum gain $200; maximum loss $700; breakeven $47"
    ],
    answer: 2,
    explanation: "Net debit = $5 - $2 = $3, which is the maximum loss ($300) if both calls expire worthless. Maximum gain = difference in strikes - net debit = $5 - $3 = $2, or $200, if the stock is at or above $45. Breakeven = lower strike + net debit = $40 + $3 = $43. $500 ignores the cost of the spread, and $700 adds the premiums instead of netting them.",
    ref: "Debit spread: maximum gain, loss, and breakeven"
  },
  {
    id: "REC-254",
    domain: "REC",
    topic: "Options Strategies",
    concept: "option-spreads",
    difficulty: 2,
    stem: "A client buys a 50 put for $1 and writes a 55 put for $4 on the same stock with the same expiration. This position is best described as a:",
    choices: [
      "debit spread that is bearish",
      "credit spread that is bullish",
      "credit spread that is bearish",
      "debit spread that is bullish"
    ],
    answer: 1,
    explanation: "The client receives $4 and pays $1, a net credit of $3, so it is a credit spread. Both puts expire worthless and the client keeps the credit if the stock stays above $55, so the position profits from a stable or rising price: a bull put spread. Buying the higher-strike put and writing the lower-strike put would be a bearish debit spread.",
    ref: "Credit vs debit spreads; bull put spread"
  },
  {
    id: "REC-255",
    domain: "REC",
    topic: "Trading & Orders",
    concept: "order-types",
    difficulty: 1,
    stem: "A stock is trading at $42. A client wants to buy it, but only if the price drops to $38 or lower. Which order should she enter?",
    choices: [
      "A buy stop order at $38",
      "A sell limit order at $38",
      "A buy limit order at $38",
      "A market order to buy"
    ],
    answer: 2,
    explanation: "A buy limit order executes only at the limit price or lower, so it is placed below the current market. A buy stop is placed above the market and is triggered by a rise in price. A market order would buy immediately at about $42, and a sell order is the wrong side of the trade.",
    ref: "Limit orders"
  },
  {
    id: "REC-256",
    domain: "REC",
    topic: "Trading & Orders",
    concept: "order-types",
    difficulty: 2,
    stem: "A stock trades at $47, and a technical analyst sees strong resistance at $50. She wants to buy only if the stock breaks out above $50. Which order is most appropriate?",
    choices: [
      "A buy stop order at $50",
      "A buy limit order at $50",
      "A sell stop order at $50",
      "A sell limit order at $50"
    ],
    answer: 0,
    explanation: "A buy stop is placed above the current market price and becomes a market order once the stock trades at or above the stop price, which suits buying on a breakout. A buy limit at $50 would execute immediately at $47, because the stock is already below the limit. Sell orders are the wrong side.",
    ref: "Buy stop orders"
  },
  {
    id: "REC-257",
    domain: "REC",
    topic: "Trading & Orders",
    concept: "order-types",
    difficulty: 2,
    stem: "A client enters a limit order to buy at $25 without specifying how long the order should remain in effect. The stock never trades at or below $25 that day. Unless otherwise specified, what happens to the order?",
    choices: [
      "It remains open until it is executed or the client cancels it",
      "It is treated as a day order and expires at the end of that trading session",
      "It is automatically converted to a market order at the close",
      "It remains open for exactly 30 days"
    ],
    answer: 1,
    explanation: "Orders are day orders unless the customer specifies otherwise; an unfilled day order expires at the end of the session. An order that stays open until executed or canceled is a good-till-canceled (GTC) order, which the client must request. Limit orders are never converted to market orders automatically.",
    ref: "Day vs good-till-canceled orders"
  },
  {
    id: "REC-258",
    domain: "REC",
    topic: "Trading & Orders",
    concept: "bid-ask-spread",
    difficulty: 1,
    stem: "A stock is quoted at $20.10 bid and $20.25 ask. A client enters a market order to sell 100 shares. She should expect to receive approximately:",
    choices: [
      "$20.25 per share",
      "$20.175 per share",
      "$20.10 per share",
      "$0.15 per share"
    ],
    answer: 2,
    explanation: "The bid is the highest price buyers are currently willing to pay, so a customer selling at the market receives about the bid ($20.10). A customer buying at the market pays the ask ($20.25). The $0.15 difference is the spread, and the midpoint is not the price at which a market order normally executes.",
    ref: "Bid and ask quotes"
  },
  {
    id: "REC-259",
    domain: "REC",
    topic: "Trading & Orders",
    concept: "bid-ask-spread",
    difficulty: 2,
    stem: "Which of the following would typically have the widest bid-ask spread as a percentage of its price?",
    choices: [
      "A heavily traded large-capitalization stock",
      "A newly issued 3-month Treasury bill",
      "A share of a large, actively traded exchange-traded fund",
      "A thinly traded stock of a small company"
    ],
    answer: 3,
    explanation: "Bid-ask spreads reflect liquidity: the fewer the buyers and sellers, the more compensation dealers require to make a market. Thinly traded small-company stocks have wide spreads, while heavily traded large-cap stocks, actively traded ETFs, and Treasury bills trade with very narrow spreads. A wide spread is a hidden cost to the investor.",
    ref: "Bid-ask spread and liquidity"
  },
  {
    id: "REC-260",
    domain: "REC",
    topic: "Trading & Orders",
    concept: "bid-ask-spread",
    difficulty: 2,
    stem: "A stock is quoted $15.40 bid, $15.60 ask. A client buys 500 shares at the market and, a moment later with no change in the quote, sells all 500 shares at the market. Ignoring commissions, what is the client's loss?",
    choices: ["$100", "$50", "$200", "$0"],
    answer: 0,
    explanation: "The client buys at the ask ($15.60) and sells at the bid ($15.40), losing the $0.20 spread on each share: $0.20 x 500 = $100. Even with no change in the quote, the round trip costs the full spread. $50 uses half the spread, and $0 ignores the spread entirely.",
    ref: "Bid-ask spread as a trading cost"
  },
  {
    id: "REC-261",
    domain: "REC",
    topic: "Trading & Orders",
    concept: "best-execution-soft-dollars",
    difficulty: 2,
    stem: "An investment adviser aggregates (blocks) a purchase order for 20 discretionary client accounts. The block is filled in several pieces at different prices during the day. What is the most appropriate way to allocate the shares?",
    choices: [
      "Give the lowest prices to the accounts paying the highest advisory fees",
      "Give the lowest prices to the adviser's own proprietary account first",
      "Give each participating account the average price, following a pre-established, fair allocation procedure",
      "Allocate the highest prices to the accounts least likely to review their statements"
    ],
    answer: 2,
    explanation: "Block trading can lower costs and improve execution, but the adviser's fiduciary duty requires that the fills be allocated fairly, typically by giving each account the average price under a written procedure set before the trade. Favoring higher-fee accounts or the adviser's own account over clients is a breach of fiduciary duty.",
    ref: "Aggregated (block) trades and fair allocation"
  },
  {
    id: "REC-262",
    domain: "REC",
    topic: "Trading & Orders",
    concept: "best-execution-soft-dollars",
    difficulty: 3,
    stem: "An adviser directs client trades to a broker-dealer whose commissions are higher than those of other firms because that broker provides the adviser with investment research. This practice is:",
    choices: [
      "always a violation of best execution, because the lowest available commission must be paid",
      "permissible only if the research is used exclusively for the accounts whose commissions paid for it",
      "permissible only if each client pays for the research directly by separate check",
      "permissible under the Section 28(e) safe harbor if the adviser determines in good faith that the commissions are reasonable relative to the value of the brokerage and research received, and the arrangement is disclosed"
    ],
    answer: 3,
    explanation: "Best execution does not mean the lowest commission; it means the best overall result, considering execution quality and services. Section 28(e) allows an adviser to pay higher commissions for research and brokerage services if it determines in good faith that the commissions are reasonable in relation to their value, and soft-dollar arrangements must be disclosed. Research need not be used only for the accounts that generated the commissions.",
    ref: "Soft dollars; Securities Exchange Act Section 28(e)"
  },
  {
    id: "REC-263",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "liquidity-planning",
    difficulty: 1,
    stem: "Before investing a new client's savings in a long-term growth portfolio, an adviser would typically recommend that the client first set aside an emergency reserve of:",
    choices: [
      "approximately three to six months of living expenses in liquid, low-risk assets such as a money market fund",
      "approximately three to six years of living expenses in long-term bonds",
      "one month of living expenses invested in growth stocks",
      "no reserve, because a margin account can be used for emergencies"
    ],
    answer: 0,
    explanation: "A common planning guideline is three to six months of living expenses held in safe, readily accessible assets such as savings or money market funds, so the client is not forced to sell long-term investments at a bad time. Long-term bonds and stocks can lose value when the cash is needed, and borrowing on margin adds risk rather than providing liquidity.",
    ref: "Emergency fund; liquidity needs"
  },
  {
    id: "REC-264",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "liquidity-planning",
    difficulty: 1,
    stem: "A client will need $80,000 for a home down payment in 18 months and cannot afford to lose any of it. She proposes buying a 20-year Treasury bond because 'Treasuries have no default risk.' What is the adviser's best response?",
    choices: [
      "The bond is suitable, because U.S. government securities carry no meaningful investment risk",
      "The bond would have to be sold long before maturity at an unknown price, exposing her to interest rate risk; T-bills or a money market fund better fit an 18-month need",
      "The bond is unsuitable only because its interest is subject to state income tax",
      "The bond is unsuitable because Treasury bonds cannot be sold before maturity"
    ],
    answer: 1,
    explanation: "Treasuries have virtually no credit (default) risk, but a long-term bond sold after 18 months is exposed to interest rate (market) risk: if rates rise, its price can fall substantially. Money needed within a short, known period belongs in liquid, stable-value investments such as T-bills or a money market fund. Treasury interest is exempt from state income tax, and Treasury bonds trade in a highly liquid secondary market.",
    ref: "Liquidity and time horizon"
  },
  {
    id: "REC-265",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "liquidity-planning",
    difficulty: 2,
    stem: "A client keeps her entire emergency reserve in shares of a large company listed on a national exchange, explaining, 'I can sell them on any trading day.' Which statement best evaluates her reasoning?",
    choices: [
      "Her reasoning is sound: because the shares can be sold quickly, they are an ideal emergency reserve",
      "The shares are readily marketable, but their price may be well below her cost when she needs the cash, so they lack the stable value an emergency reserve requires",
      "Exchange-listed shares are illiquid because trades take several weeks to settle",
      "The shares are suitable only if held in a margin account so that she can borrow against them"
    ],
    answer: 1,
    explanation: "Marketability is the ease of finding a buyer; liquidity, as used in planning, is the ability to convert an investment to cash quickly without a significant loss of value. Listed stocks are highly marketable, but their prices fluctuate, so an emergency could force a sale at a loss. Emergency reserves belong in stable-value assets such as money market funds or T-bills. Stock trades settle in one business day, and borrowing on margin adds risk rather than providing liquidity.",
    ref: "Liquidity vs. marketability"
  }
]);
