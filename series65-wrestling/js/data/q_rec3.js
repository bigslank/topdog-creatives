/* Series 65 question bank — Domain REC (part 3): Client Profiles & Portfolio Management */
window.S65_QUESTIONS = (window.S65_QUESTIONS || []).concat([
  {
    id: "REC-086",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "kyc-client-information",
    difficulty: 1,
    stem: "An investment adviser representative is completing a new client's profile. Which of the following is an example of NONFINANCIAL information?",
    choices: [
      "The client's annual income",
      "The client's marginal federal and state tax bracket",
      "The number and ages of the client's dependents",
      "The client's total net worth"
    ],
    answer: 2,
    explanation: "Nonfinancial information covers personal facts and attitudes such as age, marital status, dependents, health, employment stability, investment experience, and values. Income, tax bracket, and net worth are all financial data drawn from the client's balance sheet, cash flow, and tax situation. Both kinds of information are needed to make a suitable recommendation.",
    ref: "Know your customer; client financial and nonfinancial information"
  },
  {
    id: "REC-087",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "kyc-client-information",
    difficulty: 2,
    stem: "A client owns a home worth $400,000, a retirement account worth $250,000, a brokerage account worth $100,000, and a car worth $30,000. She owes $220,000 on her mortgage and $10,000 on a car loan. What is her net worth?",
    choices: ["$780,000", "$550,000", "$300,000", "$1,010,000"],
    answer: 1,
    explanation: "Net worth equals total assets minus total liabilities. Assets are $400,000 + $250,000 + $100,000 + $30,000 = $780,000; liabilities are $220,000 + $10,000 = $230,000; so net worth is $780,000 - $230,000 = $550,000. $780,000 is total assets only, $300,000 wrongly leaves out the retirement account (it is still an asset), and $1,010,000 adds the debts instead of subtracting them.",
    ref: "Personal balance sheet; net worth"
  },
  {
    id: "REC-088",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "kyc-client-information",
    difficulty: 1,
    stem: "Which of the following events would most clearly require an investment adviser representative to update a client's profile and review the suitability of the client's portfolio?",
    choices: [
      "The stock market declined 3% during the past week",
      "The client recently went through a divorce",
      "The adviser's firm redesigned its client statements",
      "The client changed the bank from which she pays her advisory fee"
    ],
    answer: 1,
    explanation: "Know-your-customer is an ongoing duty: major life events such as marriage, divorce, the birth of a child, job loss, inheritance, or retirement can change a client's objectives, time horizon, liquidity needs, and risk capacity. A short-term market move, a new statement format, or a change in payment bank does not change who the client is or what the client needs.",
    ref: "Know your customer; periodic profile updates"
  },
  {
    id: "REC-089",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "kyc-client-information",
    difficulty: 1,
    stem: "A client's monthly take-home pay is $9,000. Her fixed expenses are $6,000 per month and her variable living expenses average $1,800 per month. How much does her cash flow statement show as available each month for saving and investing?",
    choices: ["$3,000", "$7,800", "$1,800", "$1,200"],
    answer: 3,
    explanation: "Monthly surplus equals take-home income minus all expenses: $9,000 - $6,000 - $1,800 = $1,200. $3,000 subtracts only the fixed expenses, and $7,800 is her total monthly spending, not her surplus. A cash flow statement shows how much the client can realistically commit to an investment program.",
    ref: "Personal cash flow statement"
  },
  {
    id: "REC-090",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "investment-objectives",
    difficulty: 1,
    stem: "A client says her primary investment objective is preservation of capital. Which investment best fits that objective?",
    choices: [
      "Short-term U.S. Treasury bills",
      "An emerging markets stock fund",
      "Long-term zero-coupon corporate bonds",
      "Shares of a newly public technology company"
    ],
    answer: 0,
    explanation: "Preservation of capital means the client's top priority is not losing principal, so short-term, high-quality instruments such as Treasury bills, insured bank CDs, and money market funds fit best. Emerging markets stocks and new issues can lose substantial value, and long-term zero-coupon bonds have significant interest rate risk because their prices are very sensitive to rate changes.",
    ref: "Investment objectives: preservation of capital"
  },
  {
    id: "REC-091",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "investment-objectives",
    difficulty: 2,
    stem: "A retired client's primary objective is current income. Which of the following investments would be LEAST suitable for that objective?",
    choices: [
      "Preferred stock of a large utility",
      "An investment-grade corporate bond fund",
      "A zero-coupon Treasury bond maturing in 20 years",
      "Common stock of a company with a long record of paying high dividends"
    ],
    answer: 2,
    explanation: "A zero-coupon bond pays no periodic interest; it is bought at a discount and pays face value at maturity, so it produces no current cash flow for a retiree who needs income. Preferred stock, investment-grade bond funds, and high-dividend common stocks all produce regular distributions that can be used for living expenses.",
    ref: "Investment objectives: income; zero-coupon bonds"
  },
  {
    id: "REC-092",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "investment-objectives",
    difficulty: 1,
    stem: "Which of the following activities is most consistent with a client whose stated investment objective is speculation?",
    choices: [
      "Buying short-term call options on a volatile stock",
      "Buying a balanced mutual fund",
      "Purchasing FDIC-insured bank certificates of deposit",
      "Buying investment-grade municipal bonds"
    ],
    answer: 0,
    explanation: "Speculation means seeking large gains in exchange for a high risk of loss, often over short periods; short-term options on volatile stocks fit because the entire premium can be lost. Balanced funds aim for moderate growth and income, CDs aim to preserve capital, and municipal bonds aim for tax-advantaged income.",
    ref: "Investment objectives: speculation"
  },
  {
    id: "REC-093",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "investment-objectives",
    difficulty: 1,
    stem: "A client tells his adviser that he may need to withdraw a substantial part of his account on short notice for possible medical expenses. Which investment would be LEAST appropriate for these funds?",
    choices: [
      "A government money market fund",
      "Short-term Treasury bills",
      "A hedge fund with a two-year lock-up",
      "A short-term, high-quality bond fund"
    ],
    answer: 2,
    explanation: "Liquidity is the ability to convert an investment to cash quickly without a significant loss of value. A hedge fund with a two-year lock-up does not allow redemptions until the lock-up ends, and even then may permit withdrawals only periodically with advance notice, making it a poor fit for money that may be needed on short notice. Money market funds, T-bills, and short-term high-quality bond funds are highly liquid.",
    ref: "Investment objectives: liquidity"
  },
  {
    id: "REC-094",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "investment-objectives",
    difficulty: 2,
    stem: "A 35-year-old client wants her investments to grow substantially in value over the next 25 years and does not need any current income from the account. Which investment is most consistent with her objective?",
    choices: [
      "A high-yield corporate bond fund",
      "A diversified fund of common stocks of companies with above-average earnings growth",
      "A fixed annuity paying a guaranteed rate",
      "A ladder of insured bank CDs"
    ],
    answer: 1,
    explanation: "A growth objective seeks capital appreciation over time, and common stocks, especially of companies with strong earnings growth, have historically offered the greatest long-term appreciation potential. High-yield bond funds are aimed at income, while fixed annuities and CDs emphasize safety and stable returns that may barely keep pace with inflation over 25 years.",
    ref: "Investment objectives: growth"
  },
  {
    id: "REC-095",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "time-horizon",
    difficulty: 1,
    stem: "A couple wants to invest $60,000 they plan to use to buy a business in about two years. Their adviser's most appropriate recommendation for this money is:",
    choices: [
      "A small-cap growth stock fund",
      "A long-term corporate bond fund",
      "An aggressive sector fund concentrated in emerging technology companies",
      "A portfolio of short-term, high-quality fixed-income securities"
    ],
    answer: 3,
    explanation: "With a short, fixed time horizon, the money cannot ride out a market downturn, so short-term, high-quality instruments are most appropriate. Stock funds can suffer large declines over a two-year period, and long-term bond funds can lose value if interest rates rise before the money is needed.",
    ref: "Time horizon; short-term goals"
  },
  {
    id: "REC-096",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "time-horizon",
    difficulty: 2,
    stem: "A grandmother opens an account to pay for her newborn grandson's college education, which will begin in about 18 years. She has ample other assets and is comfortable with market fluctuations. Which allocation is most appropriate to start?",
    choices: [
      "Primarily money market funds",
      "Primarily short-term Treasury notes and money market funds",
      "Primarily a fixed annuity",
      "Primarily a diversified portfolio of equities"
    ],
    answer: 3,
    explanation: "An 18-year time horizon gives the account time to recover from market declines, so an equity-heavy, diversified portfolio is appropriate to pursue growth; the allocation would typically become more conservative as college approaches. Money market funds, short-term Treasuries, and fixed annuities would sacrifice long-term growth and expose the goal to purchasing power risk.",
    ref: "Time horizon; long-term goals"
  },
  {
    id: "REC-097",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "time-horizon",
    difficulty: 2,
    stem: "Why does a longer investment time horizon generally allow a client to hold a larger allocation to stocks?",
    choices: [
      "Stocks are guaranteed to outperform bonds over any 10-year period",
      "There is more time to recover from interim market declines before the money is needed",
      "Stock prices become less volatile from day to day as the client ages and nears retirement",
      "Long-term investors are not subject to systematic risk"
    ],
    answer: 1,
    explanation: "A longer horizon increases a client's capacity to absorb short-term volatility because the funds will not have to be withdrawn during a downturn, giving the portfolio time to recover. Stocks are not guaranteed to beat bonds over any particular period, daily volatility does not depend on the investor's age, and systematic risk affects all investors regardless of horizon.",
    ref: "Time horizon and risk capacity"
  },
  {
    id: "REC-098",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "risk-tolerance-vs-capacity",
    difficulty: 2,
    stem: "A client has a $10 million portfolio, spends less than 2% of it each year, and has no debt. However, she becomes extremely anxious and calls her adviser daily whenever her account declines even slightly. This client is best described as having:",
    choices: [
      "High risk capacity and low risk tolerance",
      "Low risk capacity and high risk tolerance",
      "Low risk capacity and low risk tolerance",
      "High risk capacity and high risk tolerance"
    ],
    answer: 0,
    explanation: "Risk capacity is the client's financial ability to absorb losses (large assets relative to spending, no debt, stable situation), while risk tolerance is the client's psychological willingness to accept volatility. This client can afford losses but is not emotionally willing to bear them, so her capacity is high and her tolerance is low.",
    ref: "Risk tolerance (willingness) vs. risk capacity (ability)"
  },
  {
    id: "REC-099",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "risk-tolerance-vs-capacity",
    difficulty: 3,
    stem: "A 28-year-old client with modest savings insists on an aggressive stock portfolio, but the account holds the money he will need for a home down payment in 18 months. What is the adviser's most appropriate course of action?",
    choices: [
      "Follow the client's stated preference, because a client's willingness to take risk always overrides other factors",
      "Recommend the aggressive portfolio but require the client to sign a hold-harmless letter",
      "Explain the conflict and base the recommendation on the client's lower ability to bear risk for these funds",
      "Decline to make any recommendation until the client turns 30"
    ],
    answer: 2,
    explanation: "When willingness to take risk is high but ability (capacity) is low, the more conservative measure should generally govern, and the adviser should educate the client about why: money needed in 18 months cannot recover from a sharp decline. A client's stated preference does not make an unsuitable recommendation suitable, and a hold-harmless letter does not relieve the adviser of the duty to recommend suitably.",
    ref: "Risk tolerance vs. risk capacity; suitability"
  },
  {
    id: "REC-100",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "risk-tolerance-vs-capacity",
    difficulty: 2,
    stem: "Each of the following tends to INCREASE a client's capacity to bear investment risk EXCEPT:",
    choices: [
      "A large amount of liquid assets relative to the client's annual spending needs",
      "Stable, secure employment income",
      "A long time horizon before the funds are needed",
      "The need to withdraw a large share of the portfolio within two years"
    ],
    answer: 3,
    explanation: "A large near-term withdrawal need reduces risk capacity, because a market decline right before the withdrawal could permanently impair the client's goal. Ample liquid assets, secure income, and a long time horizon all increase the client's financial ability to absorb losses.",
    ref: "Risk capacity factors"
  },
  {
    id: "REC-101",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "risk-tolerance-vs-capacity",
    difficulty: 3,
    stem: "A new client's risk questionnaire describes him as 'aggressive,' but during the interview he mentions that he sold all of his stock holdings near the bottom of the last bear market. How should the adviser interpret this?",
    choices: [
      "The questionnaire result should be accepted without further discussion",
      "His true risk tolerance may be lower than the questionnaire shows, which should be explored",
      "His past selling demonstrates that he has a high capacity for risk",
      "Past behavior is irrelevant, because only the client's financial information determines suitability"
    ],
    answer: 1,
    explanation: "Risk tolerance is psychological, and how a client actually behaved in a downturn is strong evidence of his real willingness to bear losses. A questionnaire is only one input, so the adviser should discuss the inconsistency before building an aggressive portfolio that the client may abandon at the worst time. Selling at the bottom says nothing about financial capacity, and nonfinancial information is a required part of the client profile.",
    ref: "Risk tolerance assessment"
  },
  {
    id: "REC-102",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "life-cycle-investing",
    difficulty: 1,
    stem: "A 26-year-old client just started her career, has an emergency fund, and is beginning to save for retirement. Which emphasis is most typical for an investor in this accumulation phase of the life cycle?",
    choices: [
      "Capital preservation through money market funds",
      "Current income from bonds and preferred stock",
      "Long-term growth, primarily through equities",
      "Speculation using short-term options"
    ],
    answer: 2,
    explanation: "Young investors in the accumulation phase usually have the longest time horizon and decades of future earnings, which supports an emphasis on long-term growth through equities. Capital preservation and income become more important as retirement nears, and speculation is not a typical core strategy for retirement saving.",
    ref: "Life-cycle investing: accumulation phase"
  },
  {
    id: "REC-103",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "life-cycle-investing",
    difficulty: 2,
    stem: "A 60-year-old client plans to retire in about five years. His portfolio is currently 85% stocks. Which adjustment is most consistent with life-cycle investing principles?",
    choices: [
      "Gradually shifting toward more fixed income and income-producing investments while keeping some equities",
      "Moving 100% of the portfolio into stocks to catch up before retirement",
      "Selling all stocks immediately and holding only cash",
      "Making no changes, because age is not relevant to asset allocation"
    ],
    answer: 0,
    explanation: "As retirement approaches, the typical approach is to reduce risk gradually by increasing fixed income and income-producing holdings, while retaining some equities to combat inflation over a retirement that may last decades. Going all-stock increases the chance of a large loss right before withdrawals begin, while going all-cash exposes the client to purchasing power risk.",
    ref: "Life-cycle investing: pre-retirement"
  },
  {
    id: "REC-104",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "life-cycle-investing",
    difficulty: 1,
    stem: "A target-date retirement fund follows a 'glide path.' This means that over time the fund:",
    choices: [
      "Becomes more aggressive as the target date approaches",
      "Becomes more conservative as the target date approaches, generally reducing stocks and increasing bonds and cash",
      "Keeps a fixed 50% stock and 50% bond mix until the target date",
      "Guarantees the investor's principal on the target date"
    ],
    answer: 1,
    explanation: "A glide path is the planned shift in a target-date fund's asset allocation from growth-oriented to more conservative holdings as the target year approaches. The allocation is not fixed, does not get more aggressive, and the fund does not guarantee principal; target-date funds can lose value, including near and after the target date.",
    ref: "Target-date funds; glide path"
  },
  {
    id: "REC-105",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "life-cycle-investing",
    difficulty: 2,
    stem: "A healthy 70-year-old retired client with a family history of longevity asks why her adviser still recommends keeping a portion of her portfolio in stocks. The best explanation is that stocks help address:",
    choices: [
      "Liquidity risk and credit risk",
      "Reinvestment risk only",
      "Longevity risk and purchasing power (inflation) risk",
      "Legislative risk and currency risk"
    ],
    answer: 2,
    explanation: "A retiree may need her savings to last 20 or more years, and over that period inflation steadily erodes the value of fixed payments. Equities provide growth potential that helps a portfolio keep pace with inflation and reduces the risk of outliving her money. Stocks do not reduce liquidity or credit risk in any special way, and they are not a hedge against legislative or currency risk.",
    ref: "Life-cycle investing: retirement phase; longevity and inflation risk"
  },
  {
    id: "REC-106",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "client-profile-suitability",
    difficulty: 1,
    stem: "A 30-year-old engineer with a secure job, a fully funded emergency reserve, and no debt is investing for retirement 35 years away. He describes his risk tolerance as high. Which recommendation is most suitable?",
    choices: [
      "A diversified portfolio weighted heavily toward domestic and international stocks",
      "A portfolio of insured bank CDs",
      "A single-premium fixed annuity",
      "A money market fund until he is closer to retirement"
    ],
    answer: 0,
    explanation: "A long time horizon, high risk tolerance, and strong financial position all support a growth-oriented, diversified equity portfolio. CDs, fixed annuities, and money market funds are low-risk but would likely fail to keep pace with inflation and his growth goals over 35 years.",
    ref: "Suitability; client profile"
  },
  {
    id: "REC-107",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "client-profile-suitability",
    difficulty: 2,
    stem: "A retired couple in the highest federal income tax bracket wants stable, tax-efficient current income from a taxable account with low credit risk. Which investment is most suitable?",
    choices: [
      "A high-yield corporate bond fund",
      "An aggressive growth stock fund",
      "Long-term call options on a broad stock index",
      "Investment-grade municipal bonds"
    ],
    answer: 3,
    explanation: "Interest on most municipal bonds is exempt from federal income tax, which is most valuable to investors in high brackets, and investment-grade issues keep credit risk low. High-yield corporate bonds pay fully taxable interest and carry significant credit risk, while growth funds and options do not provide stable current income.",
    ref: "Suitability; municipal bonds for high-bracket investors"
  },
  {
    id: "REC-108",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "client-profile-suitability",
    difficulty: 2,
    stem: "A 58-year-old client has 70% of his net worth in the common stock of his employer, where he has worked for 30 years. What is the most appropriate recommendation?",
    choices: [
      "Buy more employer stock, since he knows the company well",
      "Develop a plan to reduce the concentrated position over time, considering the tax consequences",
      "Keep the position unchanged, because employer stock is always low risk",
      "Move the employer stock into a margin account to increase his purchasing power for other investments"
    ],
    answer: 1,
    explanation: "A concentrated position exposes the client to large unsystematic (company-specific) risk, and because his job also depends on the same company, a single bad outcome could hurt both his income and his savings. A planned, tax-aware diversification is the prudent recommendation. Familiarity does not reduce risk, and using margin would add leverage to an already concentrated bet.",
    ref: "Suitability; concentrated positions; diversification"
  },
  {
    id: "REC-109",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "client-profile-suitability",
    difficulty: 1,
    stem: "A 38-year-old single parent has $10,000 to invest, no emergency savings, and $12,000 of credit card debt at a 22% interest rate. She asks her adviser which stock fund to buy. The most appropriate advice is to first:",
    choices: [
      "Buy an aggressive growth fund to try to earn a return above the 22% interest rate",
      "Invest the full $10,000 in a sector fund",
      "Use the money to purchase a variable annuity",
      "Pay down the high-interest debt and build an emergency reserve"
    ],
    answer: 3,
    explanation: "Paying off 22% credit card debt is effectively a guaranteed 22% return, far more than any investment can be expected to earn reliably, and an emergency reserve keeps her from borrowing again when unexpected expenses arise. Investing in volatile stock or sector funds, or tying money up in an annuity, would be unsuitable given her current financial position.",
    ref: "Suitability; financial foundation before investing"
  },
  {
    id: "REC-110",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "client-profile-suitability",
    difficulty: 1,
    stem: "An 80-year-old widow with limited assets depends on her portfolio for monthly income and has low risk tolerance. Which recommendation would be LEAST suitable for her?",
    choices: [
      "A ladder of short- and intermediate-term Treasury notes",
      "An investment-grade short-term bond fund",
      "A leveraged aggressive growth fund",
      "Insured bank certificates of deposit"
    ],
    answer: 2,
    explanation: "A leveraged aggressive growth fund is highly volatile, pays little or no income, and could suffer losses she cannot afford to recover from. Treasury note ladders, short-term investment-grade bond funds, and insured CDs all offer safety of principal and predictable income consistent with her profile.",
    ref: "Suitability; elderly income-dependent client"
  },
  {
    id: "REC-111",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "client-profile-suitability",
    difficulty: 2,
    stem: "A 50-year-old client with a $3 million diversified portfolio, high income, and extensive investing experience wants to place about 5% of his assets in speculative small-company stocks. Which statement is most accurate?",
    choices: [
      "Speculative investments are never suitable for retail clients",
      "A modest speculative allocation can be suitable when it is consistent with his financial capacity, experience, and objectives",
      "He must invest the entire portfolio speculatively once he expresses interest",
      "Speculative securities are suitable only for clients under age 30"
    ],
    answer: 1,
    explanation: "Suitability is judged against the whole client profile. A wealthy, experienced investor can reasonably commit a small portion of a diversified portfolio to speculative securities, because a total loss of that slice would not jeopardize his financial goals. Speculation is not automatically unsuitable, it is not all-or-nothing, and there is no age cutoff.",
    ref: "Suitability; portfolio context"
  },
  {
    id: "REC-112",
    domain: "REC",
    topic: "Client Profile & Suitability",
    concept: "client-profile-suitability",
    difficulty: 2,
    stem: "A self-employed consultant's income varies widely from month to month, and some months she earns nothing. Compared with a salaried client who has similar average earnings, her adviser should most likely recommend that she:",
    choices: [
      "Keep a larger emergency reserve in liquid, low-risk investments",
      "Keep no emergency reserve, since her average annual income is high",
      "Invest her emergency reserve in a growth stock fund",
      "Use a margin loan as her primary emergency fund"
    ],
    answer: 0,
    explanation: "Irregular income increases the need for liquidity, so a larger cash reserve (often several more months of expenses than a salaried worker would keep) protects her from having to sell long-term investments at a bad time. Keeping no reserve, investing the reserve in stocks, or relying on margin borrowing would all expose her to forced selling or debt during a slow period.",
    ref: "Suitability; liquidity needs; emergency reserve"
  },
  {
    id: "REC-113",
    domain: "REC",
    topic: "Client Profile & Behavioral Finance",
    concept: "behavioral-finance-biases",
    difficulty: 1,
    stem: "After several profitable trades, a client begins trading daily, concentrates his account in a few stocks, and tells his adviser he 'always knows' which way the market will move. Which bias is he displaying?",
    choices: ["Overconfidence", "Anchoring", "Loss aversion", "Mental accounting"],
    answer: 0,
    explanation: "Overconfidence is an overestimate of one's own knowledge or skill, often after a few successes, and it typically leads to excessive trading and under-diversification. Anchoring is fixating on a reference point such as a past price, loss aversion is feeling losses more strongly than equal gains, and mental accounting is treating money differently depending on its source or label.",
    ref: "Behavioral finance: overconfidence"
  },
  {
    id: "REC-114",
    domain: "REC",
    topic: "Client Profile & Behavioral Finance",
    concept: "behavioral-finance-biases",
    difficulty: 2,
    stem: "A client is convinced that a particular company will succeed. He reads only articles that praise the company and dismisses negative analyst reports as 'biased.' This behavior best illustrates:",
    choices: ["Recency bias", "Confirmation bias", "Herd behavior", "Framing"],
    answer: 1,
    explanation: "Confirmation bias is the tendency to seek out and give more weight to information that supports an existing belief while ignoring contrary evidence. Recency bias overweights recent events, herd behavior follows what others are doing, and framing is reacting differently to the same facts depending on how they are presented.",
    ref: "Behavioral finance: confirmation bias"
  },
  {
    id: "REC-115",
    domain: "REC",
    topic: "Client Profile & Behavioral Finance",
    concept: "behavioral-finance-biases",
    difficulty: 1,
    stem: "A client calls her adviser wanting to buy shares in a popular sector because 'everyone at the office and all my neighbors are buying it.' She has not researched the sector herself. Which bias is most evident?",
    choices: ["Anchoring", "Overconfidence", "Herd behavior", "Loss aversion"],
    answer: 2,
    explanation: "Herd behavior (herding) is following the actions of the crowd rather than independent analysis, and it often contributes to buying near market peaks and selling near bottoms. Anchoring fixes on a reference price, overconfidence overrates one's own judgment, and loss aversion is reluctance to realize losses.",
    ref: "Behavioral finance: herd behavior"
  },
  {
    id: "REC-116",
    domain: "REC",
    topic: "Client Profile & Behavioral Finance",
    concept: "behavioral-finance-biases",
    difficulty: 2,
    stem: "A client keeps $40,000 in a savings account earning 1% that he calls his 'house fund,' while carrying a $15,000 car loan at 9% interest. He refuses to use any of the savings to pay down the loan. This is an example of:",
    choices: ["Mental accounting", "Confirmation bias", "Representativeness", "Herd behavior"],
    answer: 0,
    explanation: "Mental accounting is treating money as belonging to separate 'buckets' based on its label or source, even when moving it would improve the client's overall financial position. Here money is kept at 1% while debt costs 9%. Confirmation bias, representativeness, and herding involve how information is processed or how others are followed, not how money is categorized.",
    ref: "Behavioral finance: mental accounting"
  },
  {
    id: "REC-117",
    domain: "REC",
    topic: "Client Profile & Behavioral Finance",
    concept: "behavioral-finance-biases",
    difficulty: 3,
    stem: "When an adviser describes a strategy as having 'a 90% chance of meeting your goal,' a client approves it enthusiastically. When the same strategy is described as having 'a 10% chance of falling short,' the client rejects it. This inconsistency illustrates:",
    choices: ["Anchoring", "Herd behavior", "Overconfidence", "Framing"],
    answer: 3,
    explanation: "Framing bias occurs when a person's decision changes depending on how identical information is presented, such as in terms of gains versus losses. The two descriptions are mathematically equivalent. Anchoring relies on an initial reference number, herding follows others, and overconfidence overrates one's own abilities.",
    ref: "Behavioral finance: framing"
  },
  {
    id: "REC-118",
    domain: "REC",
    topic: "Client Profile & Behavioral Finance",
    concept: "behavioral-finance-biases",
    difficulty: 2,
    stem: "A client insists on investing almost entirely in companies headquartered in her home state and in her own country, saying she 'feels safer with names she recognizes.' Which bias is she exhibiting?",
    choices: ["Recency bias", "Familiarity (home) bias", "Loss aversion", "Framing"],
    answer: 1,
    explanation: "Familiarity bias, often called home bias, is the preference for investments one knows or recognizes, such as local companies, an employer's stock, or domestic markets, which leads to under-diversification. Recognizing a name does not make an investment less risky. Recency bias overweights recent events, loss aversion concerns avoiding realized losses, and framing concerns how information is presented.",
    ref: "Behavioral finance: familiarity / home bias"
  },
  {
    id: "REC-119",
    domain: "REC",
    topic: "Client Profile & Behavioral Finance",
    concept: "behavioral-finance-biases",
    difficulty: 3,
    stem: "A client wants to buy a company's stock because its products are excellent and it is widely admired, without considering that the stock already trades at a very high valuation. The belief that a 'good company' must be a 'good stock' reflects which bias?",
    choices: ["Representativeness", "Mental accounting", "Loss aversion", "Anchoring"],
    answer: 0,
    explanation: "Representativeness is judging something by how closely it matches a stereotype, here assuming a high-quality company automatically makes a good investment regardless of the price paid. A great company can be a poor investment if its price already reflects more than its prospects justify. Mental accounting, loss aversion, and anchoring describe different errors.",
    ref: "Behavioral finance: representativeness"
  },
  {
    id: "REC-120",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "efficient-market-hypothesis",
    difficulty: 1,
    stem: "According to the weak form of the efficient market hypothesis, which information is already fully reflected in current stock prices?",
    choices: [
      "Only material nonpublic information",
      "Historical prices and trading volume",
      "All public and private information",
      "Only management's earnings forecasts"
    ],
    answer: 1,
    explanation: "The weak form holds that current prices reflect all past market data, including historical prices and volume, so technical analysis cannot consistently produce excess returns. The semi-strong form adds all public information, and the strong form adds private (inside) information as well.",
    ref: "Efficient market hypothesis: weak form"
  },
  {
    id: "REC-121",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "efficient-market-hypothesis",
    difficulty: 2,
    stem: "A company releases surprisingly strong quarterly earnings at 8:00 a.m. If the market is semi-strong form efficient, an investor who buys the stock after reading the announcement at noon should expect to:",
    choices: [
      "Earn an excess return, because the morning news has not yet been fully reflected in the stock's price",
      "Earn an excess return only if she uses technical analysis",
      "Earn no consistent excess return, because the price adjusted almost immediately to the public news",
      "Lose money, because prices always fall after good news"
    ],
    answer: 2,
    explanation: "Under the semi-strong form, prices adjust rapidly to all newly released public information, so by the time an investor acts on the announcement, the price already reflects it and no consistent abnormal return remains. Technical analysis would not help either, since the semi-strong form also incorporates the weak form. The theory does not predict that prices fall after good news.",
    ref: "Efficient market hypothesis: semi-strong form"
  },
  {
    id: "REC-122",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "efficient-market-hypothesis",
    difficulty: 2,
    stem: "Which statement is consistent with the strong form of the efficient market hypothesis?",
    choices: [
      "Corporate insiders can consistently earn excess returns by trading on nonpublic information",
      "Fundamental analysis can produce excess returns but technical analysis cannot",
      "Prices reflect only historical trading data",
      "Even investors with inside information cannot consistently earn excess returns"
    ],
    answer: 3,
    explanation: "The strong form claims prices reflect all information, public and private, so no one, not even insiders, can consistently earn abnormal returns. The statement that fundamental analysis works but technical analysis does not describes the weak form, and prices reflecting only historical data is also the weak form.",
    ref: "Efficient market hypothesis: strong form"
  },
  {
    id: "REC-123",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "efficient-market-hypothesis",
    difficulty: 3,
    stem: "If research demonstrated that a market is semi-strong form efficient, which of the following would also necessarily be true?",
    choices: [
      "The market is also weak-form efficient",
      "The market is also strong-form efficient",
      "Insider trading would no longer be profitable",
      "Fundamental analysis would consistently produce excess returns"
    ],
    answer: 0,
    explanation: "The forms are nested: the semi-strong form includes all public information, and past prices and volume are part of public information, so a semi-strong efficient market must also be weak-form efficient. It does not follow that the market is strong-form efficient, so trading on inside information could still be profitable (though illegal). Under the semi-strong form, fundamental analysis of public data would not consistently work.",
    ref: "Efficient market hypothesis: relationship among forms"
  },
  {
    id: "REC-124",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "random-walk",
    difficulty: 1,
    stem: "The random walk theory holds that:",
    choices: [
      "Stock prices follow predictable cycles that technical analysts can identify on charts",
      "Future price changes are unpredictable and independent of past price changes",
      "Stocks that have risen recently will continue rising",
      "Prices always revert to their 200-day moving average"
    ],
    answer: 1,
    explanation: "Random walk theory says that successive price changes are independent, so past price movements cannot be used to predict future movements. Predictable cycles, momentum continuation, and reliable reversion to a moving average are all ideas that technical analysts rely on and that the random walk theory rejects.",
    ref: "Random walk theory"
  },
  {
    id: "REC-125",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "random-walk",
    difficulty: 2,
    stem: "An adviser who accepts the random walk theory would most likely recommend that clients:",
    choices: [
      "Trade frequently based on chart patterns",
      "Rely on moving average crossovers to time the market",
      "Use a buy-and-hold strategy with diversified, low-cost index funds",
      "Concentrate holdings in stocks that have recently hit new 52-week highs"
    ],
    answer: 2,
    explanation: "If price changes are random and unpredictable, attempts to time the market or profit from chart patterns should not succeed consistently, so a passive, buy-and-hold approach with diversified, low-cost funds is most consistent with the theory. Chart patterns, moving average signals, and chasing new highs are all forms of technical or momentum trading that the theory says cannot reliably add value.",
    ref: "Random walk theory; passive investing"
  },
  {
    id: "REC-126",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "random-walk",
    difficulty: 3,
    stem: "The random walk theory is most closely aligned with which form of the efficient market hypothesis, and which type of analysis does it most directly challenge?",
    choices: [
      "Strong form; fundamental analysis",
      "Semi-strong form; analysis of inside information",
      "Strong form; asset allocation",
      "Weak form; technical analysis"
    ],
    answer: 3,
    explanation: "Random walk theory says past prices cannot predict future prices, which is the core claim of the weak form of the EMH, and it most directly challenges technical analysis, which relies entirely on past price and volume patterns. The semi-strong form addresses fundamental analysis of public information, and the strong form addresses inside information; neither theory argues against asset allocation.",
    ref: "Random walk theory; weak-form EMH"
  },
  {
    id: "REC-127",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "modern-portfolio-theory",
    difficulty: 2,
    stem: "Modern portfolio theory assumes that investors are risk averse. This means that, given two portfolios with the same expected return, an investor will:",
    choices: [
      "Prefer the portfolio with the higher standard deviation",
      "Prefer the portfolio with the lower standard deviation",
      "Be indifferent between the two portfolios",
      "Prefer whichever portfolio holds more individual stocks"
    ],
    answer: 1,
    explanation: "Risk aversion means an investor demands additional expected return to accept additional risk, so with equal expected returns the rational choice is the portfolio with less risk (lower standard deviation). Indifference would describe a risk-neutral investor, and the number of holdings alone does not determine portfolio risk.",
    ref: "Modern portfolio theory; risk aversion"
  },
  {
    id: "REC-128",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "modern-portfolio-theory",
    difficulty: 1,
    stem: "A client owns 25 different stocks, all of them regional banks. She believes she is well diversified because she owns so many companies. Which statement is most accurate?",
    choices: [
      "Her portfolio has eliminated unsystematic risk because it holds more than 20 stocks",
      "Her portfolio has no remaining systematic risk",
      "Her portfolio still has substantial industry-specific risk",
      "Her portfolio has less risk than a 25-stock portfolio spread across many industries"
    ],
    answer: 2,
    explanation: "Diversification depends on low correlation among holdings, not just their number. Stocks in a single industry tend to move together in response to the same industry events (here, for example, interest rate changes, credit problems, or bank regulation), so the portfolio remains exposed to large unsystematic (industry-specific) risk. A portfolio of the same size spread across many industries would have lower risk. Systematic risk can never be diversified away, and no number of stocks automatically eliminates unsystematic risk.",
    ref: "Modern portfolio theory; diversifiable risk"
  },
  {
    id: "REC-129",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "modern-portfolio-theory",
    difficulty: 3,
    stem: "Under modern portfolio theory, how should an adviser evaluate whether to add a particular security to a client's existing portfolio?",
    choices: [
      "By considering its effect on the overall portfolio's risk and return, including its correlation with existing holdings",
      "By looking only at the security's own standard deviation and expected return in isolation, without regard to other holdings",
      "By choosing the security with the highest historical return regardless of risk",
      "By ensuring the security has the same volatility as every other holding"
    ],
    answer: 0,
    explanation: "A central insight of modern portfolio theory is that a security should be judged by how it changes the risk and return of the whole portfolio, which depends heavily on its correlation with the other holdings. A volatile asset can actually lower portfolio risk if it has low or negative correlation with the rest. Evaluating securities in isolation or by return alone ignores this.",
    ref: "Modern portfolio theory; portfolio-level analysis"
  },
  {
    id: "REC-130",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "modern-portfolio-theory",
    difficulty: 3,
    stem: "An adviser is comparing three portfolios. Portfolio X has an expected return of 9% and a standard deviation of 12%. Portfolio Y has an expected return of 7% and a standard deviation of 12%. Portfolio Z has an expected return of 11% and a standard deviation of 18%. Which portfolio cannot lie on the efficient frontier?",
    choices: ["Portfolio X", "Portfolio Z", "Portfolio Y", "It cannot be determined without knowing the portfolios' betas"],
    answer: 2,
    explanation: "A portfolio on the efficient frontier offers the highest expected return for its level of risk. Portfolio Y has the same 12% standard deviation as Portfolio X but a lower expected return, so it is dominated and inefficient. Portfolio Z has higher risk but also a higher return, so it may be efficient; the efficient frontier uses standard deviation, so betas are not needed.",
    ref: "Efficient frontier; dominated portfolios"
  },
  {
    id: "REC-131",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "correlation-diversification",
    difficulty: 1,
    stem: "An adviser wants to add an asset class that provides the greatest diversification benefit to a client's U.S. large-cap stock portfolio. Which correlation coefficient with the existing portfolio is most desirable?",
    choices: ["+0.95", "+0.20", "+0.70", "+0.90"],
    answer: 1,
    explanation: "Correlation ranges from -1.0 to +1.0, and the lower the correlation between assets, the greater the diversification benefit. Among these choices, +0.20 means the new asset moves least in step with the existing portfolio, so it does the most to reduce overall volatility. Correlations near +1.0 provide little risk reduction.",
    ref: "Correlation coefficient; diversification"
  },
  {
    id: "REC-132",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "correlation-diversification",
    difficulty: 2,
    stem: "A portfolio is invested 50% in Fund A, which has a standard deviation of 10%, and 50% in Fund B, which has a standard deviation of 20%. If the correlation between the funds is +1.0, what is the portfolio's standard deviation?",
    choices: ["5%", "10%", "30%", "15%"],
    answer: 3,
    explanation: "With perfect positive correlation (+1.0) there is no diversification benefit, so portfolio standard deviation is simply the weighted average: (0.5 x 10%) + (0.5 x 20%) = 5% + 10% = 15%. Any correlation below +1.0 would produce a standard deviation lower than 15%. 5% would result only with perfect negative correlation.",
    ref: "Portfolio standard deviation; perfect positive correlation"
  },
  {
    id: "REC-133",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "correlation-diversification",
    difficulty: 3,
    stem: "A portfolio is invested 50% in Asset C, which has a standard deviation of 10%, and 50% in Asset D, which has a standard deviation of 20%. If the correlation between the two assets is -1.0, what is the portfolio's standard deviation?",
    choices: ["5%", "0%", "15%", "10%"],
    answer: 0,
    explanation: "With perfect negative correlation, the two-asset portfolio standard deviation is the absolute difference of the weighted standard deviations: |(0.5 x 10%) - (0.5 x 20%)| = |5% - 10%| = 5%. Risk would fall to 0% only if the weights were chosen so the weighted standard deviations were equal (about two-thirds in C and one-third in D). 15% is the result with correlation of +1.0.",
    ref: "Portfolio standard deviation; perfect negative correlation"
  },
  {
    id: "REC-134",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "correlation-diversification",
    difficulty: 3,
    stem: "Two risky assets have a correlation coefficient of 0. If an investor holds both in a portfolio (with positive weights in each), which statement is TRUE?",
    choices: [
      "The portfolio will have no risk at all",
      "There is no diversification benefit, because the assets are unrelated",
      "The portfolio's standard deviation will be less than the weighted average of the two assets' standard deviations",
      "The portfolio's standard deviation will equal the sum of the two assets' standard deviations, since their risks simply add"
    ],
    answer: 2,
    explanation: "Any correlation below +1.0 provides some diversification benefit, so with a correlation of 0 the portfolio's standard deviation is lower than the weighted average of the individual standard deviations. Risk is not eliminated entirely; only a correlation of -1.0 with the right weights could do that. Zero correlation means no linear relationship, which helps diversification rather than preventing it.",
    ref: "Correlation coefficient; diversification"
  },
  {
    id: "REC-135",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "capm-beta",
    difficulty: 1,
    stem: "An adviser expects the stock market to decline over the next several months. Which portfolio would be expected to fall the LEAST if the market drops?",
    choices: [
      "A diversified portfolio with a beta of 1.8",
      "A diversified portfolio with a beta of 1.3",
      "A diversified portfolio with a beta of 1.0",
      "A diversified portfolio with a beta of 0.6"
    ],
    answer: 3,
    explanation: "Beta measures a portfolio's sensitivity to market movements, with the market itself at 1.0. A beta of 0.6 implies the portfolio tends to move about 60% as much as the market, so it would be expected to fall the least in a decline. Betas above 1.0 indicate greater volatility than the market.",
    ref: "Beta; systematic risk"
  },
  {
    id: "REC-136",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "capm-beta",
    difficulty: 3,
    stem: "The risk-free rate is 3% and the market risk premium is 6%. Using the capital asset pricing model, what is the expected return on a stock with a beta of 1.5?",
    choices: ["9.0%", "12.0%", "7.5%", "13.5%"],
    answer: 1,
    explanation: "CAPM: expected return = risk-free rate + beta x (market risk premium). Here that is 3% + 1.5 x 6% = 3% + 9% = 12%. Note that the market risk premium (6%) is already the market return minus the risk-free rate, so it is not reduced further; 7.5% wrongly subtracts the risk-free rate again, and 13.5% multiplies 9% by 1.5.",
    ref: "Capital asset pricing model"
  },
  {
    id: "REC-137",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "cml-sml",
    difficulty: 2,
    stem: "The security market line (SML) graphically represents the capital asset pricing model. On the SML, expected return is plotted against:",
    choices: [
      "Standard deviation",
      "Beta",
      "Price-to-earnings ratio",
      "Time to maturity"
    ],
    answer: 1,
    explanation: "The SML plots expected (required) return against beta, the measure of systematic risk, showing the return investors should require for each level of market risk. The capital market line (CML), by contrast, plots expected return against standard deviation (total risk) for efficient portfolios. P/E ratios and maturity are not part of either line.",
    ref: "Security market line"
  },
  {
    id: "REC-138",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "cml-sml",
    difficulty: 3,
    stem: "An analyst estimates that a stock's expected return plots above the security market line. According to CAPM, the stock is:",
    choices: [
      "Undervalued, because its expected return exceeds the return required for its level of systematic risk",
      "Overvalued, because its expected return exceeds the return required for its beta, so investors should sell it",
      "Correctly priced, because every security lies on the SML",
      "Riskless, because it is above the line"
    ],
    answer: 0,
    explanation: "The SML shows the return required for each level of beta. A stock plotting above the line offers more expected return than its systematic risk requires, so it is considered undervalued; investors buying it would push its price up until its expected return falls back to the line. A stock plotting below the line is overvalued. Plotting above the line says nothing about being riskless.",
    ref: "Security market line; undervalued securities"
  },
  {
    id: "REC-139",
    domain: "REC",
    topic: "Capital Market Theory",
    concept: "cml-sml",
    difficulty: 3,
    stem: "Which statement about the capital market line (CML) is TRUE?",
    choices: [
      "It plots expected return against beta for individual securities and for portfolios that are not efficiently diversified",
      "It shows only portfolios made up entirely of risky stocks with no risk-free asset",
      "It is the same as the security market line",
      "It represents combinations of the risk-free asset and the market portfolio, with risk measured by standard deviation"
    ],
    answer: 3,
    explanation: "The CML runs from the risk-free rate through the market portfolio and shows the efficient combinations of those two, measuring risk by standard deviation (total risk); its slope is the market portfolio's Sharpe ratio. Plotting expected return against beta for individual securities describes the security market line, which is a different line.",
    ref: "Capital market line"
  },
  {
    id: "REC-140",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "asset-allocation-styles",
    difficulty: 1,
    stem: "An adviser sets a client's long-term target mix of 50% stocks, 40% bonds, and 10% cash based on her objectives, risk tolerance, and time horizon, and periodically rebalances back to it. This is:",
    choices: [
      "Strategic asset allocation",
      "Tactical asset allocation",
      "Market timing",
      "Sector rotation"
    ],
    answer: 0,
    explanation: "Strategic asset allocation establishes a long-term policy mix tailored to the client's profile and maintains it through periodic rebalancing. Tactical allocation makes short-term deviations from that mix to exploit perceived opportunities, market timing tries to move in and out of the market based on forecasts, and sector rotation shifts among industries.",
    ref: "Strategic asset allocation"
  },
  {
    id: "REC-141",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "asset-allocation-styles",
    difficulty: 2,
    stem: "Research on portfolio performance has generally found that the largest share of the variability in a portfolio's returns over time is explained by:",
    choices: [
      "Individual security selection",
      "Market timing",
      "Asset allocation",
      "Trading commissions"
    ],
    answer: 2,
    explanation: "Widely cited studies of pension portfolios concluded that the asset allocation decision explains most of the variation in portfolio returns over time, far more than security selection or market timing. This is why setting an appropriate allocation is considered the most important portfolio decision. Commissions affect net returns but do not drive most of the variability.",
    ref: "Asset allocation as primary determinant of return variability"
  },
  {
    id: "REC-142",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "asset-allocation-styles",
    difficulty: 3,
    stem: "Which of the following would most appropriately lead an adviser to change a client's STRATEGIC asset allocation, rather than simply rebalancing?",
    choices: [
      "A stock market rally that has pushed equities above their target weight",
      "The adviser's forecast that bonds will outperform stocks over the next calendar quarter",
      "A sharp one-month decline in international stocks",
      "The client's retirement, which changes her need for income and her time horizon"
    ],
    answer: 3,
    explanation: "The strategic allocation reflects the client's objectives, risk tolerance, and constraints, so it should change when those change, such as at retirement. Drift caused by a market rally or decline calls for rebalancing back to the existing target, and a short-term forecast would be the basis for a tactical deviation, not a change in long-term policy.",
    ref: "Strategic allocation vs. rebalancing vs. tactical allocation"
  },
  {
    id: "REC-143",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "asset-allocation-styles",
    difficulty: 2,
    stem: "In setting a client's strategic asset allocation, an adviser would consider each of the following EXCEPT:",
    choices: [
      "The client's risk tolerance",
      "The client's time horizon",
      "The adviser's forecast for next quarter's stock market return",
      "The client's liquidity needs"
    ],
    answer: 2,
    explanation: "A strategic allocation is built on long-term factors from the client profile, such as risk tolerance, time horizon, liquidity needs, taxes, and long-term capital market expectations. A short-term forecast for the next quarter is the kind of input used in tactical allocation or market timing, not in setting the long-term policy mix.",
    ref: "Strategic asset allocation inputs"
  },
  {
    id: "REC-144",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "core-satellite",
    difficulty: 1,
    stem: "An adviser invests 70% of a client's equity allocation in broad, low-cost index funds and the remaining 30% in several actively managed funds that focus on specific sectors and small companies. This approach is known as:",
    choices: [
      "Core-satellite investing",
      "Dollar-cost averaging",
      "A constant-ratio plan",
      "Tactical asset allocation"
    ],
    answer: 0,
    explanation: "Core-satellite investing combines a passive 'core' (usually broad index funds) with smaller active 'satellite' positions intended to add excess return. Dollar-cost averaging invests fixed amounts at regular intervals, a constant-ratio plan maintains a fixed percentage mix, and tactical allocation temporarily shifts among asset classes.",
    ref: "Core-satellite portfolio construction"
  },
  {
    id: "REC-145",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "core-satellite",
    difficulty: 2,
    stem: "What is the primary rationale for a core-satellite portfolio structure?",
    choices: [
      "To eliminate market risk entirely by combining passive index funds with actively managed funds",
      "To control costs and tracking error while seeking excess return with part of the assets",
      "To guarantee that the portfolio outperforms its benchmark each year",
      "To avoid owning index funds while still diversifying broadly"
    ],
    answer: 1,
    explanation: "The low-cost passive core keeps expenses down and the portfolio close to its benchmark, while the smaller active satellites give managers a chance to add alpha without putting the whole portfolio at the mercy of active-management risk. No structure eliminates market risk or guarantees outperformance, and index funds are typically the core.",
    ref: "Core-satellite rationale"
  },
  {
    id: "REC-146",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "core-satellite",
    difficulty: 2,
    stem: "In a core-satellite equity portfolio, which holding is most likely to serve as the core?",
    choices: [
      "An actively managed biotechnology sector fund",
      "A concentrated fund of emerging market small companies",
      "A broad total-market stock index fund",
      "A fund that invests in recent initial public offerings"
    ],
    answer: 2,
    explanation: "The core is normally a broadly diversified, low-cost passive holding such as a total-market index fund, providing market exposure at minimal cost. Narrow sector funds, concentrated emerging market funds, and IPO funds are typical satellites, where an adviser seeks higher returns with more risk in a limited portion of the portfolio.",
    ref: "Core-satellite portfolio construction"
  },
  {
    id: "REC-147",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "rebalancing",
    difficulty: 3,
    stem: "A client's $500,000 portfolio was set at a 60% stock and 40% bond target. Since then, the stocks have grown to $400,000 while the bonds remain at $200,000. To rebalance to the target, the adviser should:",
    choices: [
      "Sell $40,000 of stocks and buy $40,000 of bonds",
      "Sell $100,000 of stocks and buy $100,000 of bonds",
      "Sell $60,000 of stocks and buy $60,000 of bonds",
      "Buy $40,000 of stocks and sell $40,000 of bonds"
    ],
    answer: 0,
    explanation: "The portfolio is now worth $400,000 + $200,000 = $600,000. The 60% stock target is 0.60 x $600,000 = $360,000 and the 40% bond target is $240,000. So the adviser sells $400,000 - $360,000 = $40,000 of stocks and buys $40,000 of bonds. $100,000 would restore the original dollar amounts rather than the target percentages.",
    ref: "Portfolio rebalancing calculation"
  },
  {
    id: "REC-148",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "rebalancing",
    difficulty: 2,
    stem: "An investment policy calls for rebalancing a client's portfolio whenever any asset class drifts more than 5 percentage points from its target weight, rather than on a fixed schedule. This method is called:",
    choices: [
      "Calendar rebalancing",
      "Tactical asset allocation",
      "Dollar-cost averaging",
      "Threshold (percentage-range) rebalancing"
    ],
    answer: 3,
    explanation: "Threshold or percentage-range rebalancing is triggered when an allocation moves outside a set tolerance band around its target. Calendar rebalancing occurs at fixed intervals such as quarterly or annually regardless of drift. Tactical allocation deliberately departs from the target based on forecasts, and dollar-cost averaging is a method of investing new money.",
    ref: "Rebalancing methods"
  },
  {
    id: "REC-149",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "rebalancing",
    difficulty: 2,
    stem: "What is a potential DRAWBACK of frequently rebalancing a portfolio held in a taxable brokerage account?",
    choices: [
      "It always causes the portfolio's risk to rise",
      "It may generate realized capital gains and additional transaction costs",
      "It requires the client to buy the asset classes that have performed best",
      "It is prohibited for advisers who manage discretionary accounts"
    ],
    answer: 1,
    explanation: "Rebalancing usually means selling assets that have appreciated, which in a taxable account can trigger capital gains taxes, and each trade may add transaction costs. Rebalancing is designed to keep risk in line with the target, not raise it; it involves selling recent winners, not buying them; and it is not prohibited in discretionary accounts.",
    ref: "Rebalancing costs and taxes"
  },
  {
    id: "REC-150",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "rebalancing",
    difficulty: 2,
    stem: "A client asks why her adviser rebalances her portfolio when stocks have been performing well. The best explanation is that rebalancing:",
    choices: [
      "Guarantees higher returns than a buy-and-hold approach over any long holding period",
      "Eliminates the portfolio's exposure to systematic risk",
      "Keeps the portfolio's risk in line with the client's target allocation",
      "Is required by the Uniform Securities Act at least quarterly"
    ],
    answer: 2,
    explanation: "Without rebalancing, the asset class that performs best grows to a larger share of the portfolio, so a portfolio usually drifts toward more stocks and more risk than the client agreed to. Rebalancing restores the intended risk profile. It does not guarantee higher returns, cannot eliminate systematic risk, and no rule of the Uniform Securities Act mandates a rebalancing schedule.",
    ref: "Purpose of rebalancing"
  },
  {
    id: "REC-151",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "active-vs-passive",
    difficulty: 1,
    stem: "Which characteristic is most typical of a passively managed index fund compared with an actively managed fund?",
    choices: [
      "Higher portfolio turnover",
      "Higher expense ratio",
      "A goal of matching, rather than beating, the return of a benchmark index",
      "Frequent market timing decisions by the portfolio manager"
    ],
    answer: 2,
    explanation: "A passive fund seeks to replicate the performance of its benchmark index, which generally results in low turnover and low expenses. Higher turnover, higher fees, and market timing decisions are characteristics of active management, where the manager tries to outperform the benchmark.",
    ref: "Active vs. passive management"
  },
  {
    id: "REC-152",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "active-vs-passive",
    difficulty: 2,
    stem: "A client in a high tax bracket holds equity funds in a taxable account and wants to minimize annual capital gains distributions. Compared with a high-turnover actively managed fund, a broad index fund is generally more tax-efficient because:",
    choices: [
      "Index funds are exempt from capital gains taxes",
      "Index funds pay all of their distributions as tax-exempt interest rather than capital gains",
      "Index funds never sell any securities",
      "Low portfolio turnover means fewer realized gains are passed through to shareholders"
    ],
    answer: 3,
    explanation: "Because an index fund trades only when the index changes or to meet flows, it realizes fewer capital gains than a high-turnover active fund, so it distributes fewer taxable gains to shareholders. Index funds are not tax-exempt, do not pay tax-exempt interest, and do sell securities at times, so some capital gains distributions can still occur.",
    ref: "Passive management; tax efficiency"
  },
  {
    id: "REC-153",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "active-vs-passive",
    difficulty: 1,
    stem: "A client tells her adviser she wants to pay as little as possible in fees and is satisfied with earning roughly the market's return rather than trying to beat it. Which approach best fits her wishes?",
    choices: [
      "Passive management using low-cost index funds",
      "An actively managed sector rotation strategy",
      "A market-timing newsletter strategy",
      "Frequent trading based on technical analysis"
    ],
    answer: 0,
    explanation: "Passive management seeks to match a market index at low cost, which is exactly what the client describes. Sector rotation, market timing, and technical trading are all active strategies that attempt to beat the market and typically involve higher costs and turnover.",
    ref: "Active vs. passive management"
  },
  {
    id: "REC-154",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "active-vs-passive",
    difficulty: 3,
    stem: "An index fund's return typically trails the return of the index it tracks by a small amount. What is the primary reason?",
    choices: [
      "The fund deliberately holds stocks that are not in the index",
      "The fund has operating expenses and trading costs, while the index itself has none",
      "Index funds are required by law to keep at least half of their assets in cash for redemptions",
      "The index is calculated using after-tax returns"
    ],
    answer: 1,
    explanation: "An index is a theoretical calculation with no costs, while a real fund must pay management fees, operating expenses, and transaction costs and may hold a little cash, causing a small shortfall known as tracking error. Index funds aim to hold the index constituents, are not required to hold half their assets in cash, and indexes are not calculated after taxes.",
    ref: "Index funds; tracking error"
  },
  {
    id: "REC-155",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "contrarian-momentum",
    difficulty: 1,
    stem: "A portfolio manager buys stocks of companies that are out of favor and heavily criticized, believing that investor pessimism has driven their prices too low. Which strategy is she using?",
    choices: ["Momentum investing", "Contrarian investing", "Indexing", "Sector rotation"],
    answer: 1,
    explanation: "Contrarian investors go against prevailing market sentiment, buying when others are pessimistic and selling when others are overly optimistic. Momentum investors do the opposite, buying securities whose prices have been rising; indexing simply replicates a benchmark, and sector rotation shifts among industries based on the business cycle.",
    ref: "Contrarian investing"
  },
  {
    id: "REC-156",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "contrarian-momentum",
    difficulty: 2,
    stem: "A manager buys stocks whose prices have risen strongly over the past several months, expecting the trend to continue, and sells them when the upward trend weakens. This style is best described as:",
    choices: ["Value investing", "Contrarian investing", "Momentum investing", "Buy-and-hold indexing"],
    answer: 2,
    explanation: "Momentum investing assumes that securities with strong recent price performance will keep outperforming for some time, so the manager buys strength and exits when the trend fades. Value and contrarian investors tend to buy out-of-favor stocks, and buy-and-hold indexing does not trade on trends at all.",
    ref: "Momentum investing"
  },
  {
    id: "REC-157",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "contrarian-momentum",
    difficulty: 3,
    stem: "Investor sentiment surveys show that an unusually high percentage of investors are bullish on the stock market. How would a contrarian most likely interpret this?",
    choices: [
      "As a signal to sell or reduce stock exposure, because most of the buying may already have occurred",
      "As confirmation to buy more stocks along with the crowd",
      "As irrelevant, because contrarians base decisions only on fundamentals and ignore investor sentiment",
      "As a signal to move entirely into speculative growth stocks"
    ],
    answer: 0,
    explanation: "Contrarians view extreme optimism as a warning sign: if nearly everyone is already bullish and invested, few buyers remain to push prices higher, so a decline may be more likely. Buying along with the crowd is the opposite of a contrarian approach, and sentiment is central to contrarian thinking rather than irrelevant.",
    ref: "Contrarian investing; investor sentiment"
  },
  {
    id: "REC-158",
    domain: "REC",
    topic: "Securities Analysis",
    concept: "technical-indicators",
    difficulty: 2,
    stem: "A technical analyst observes a 'head and shoulders top' pattern forming on a stock's price chart. This pattern is generally interpreted as:",
    choices: [
      "A bullish signal that a downtrend is ending",
      "A sign that the stock is fundamentally undervalued",
      "A signal that the stock's dividend will increase",
      "A bearish signal that an uptrend may be reversing"
    ],
    answer: 3,
    explanation: "A head and shoulders top, with three peaks of which the middle is highest, is a classic reversal pattern that technicians read as the end of an uptrend and the start of a decline. An inverted (bottom) head and shoulders is the bullish version. Chart patterns say nothing about intrinsic value or dividends, which are fundamental matters.",
    ref: "Technical analysis: chart patterns"
  },
  {
    id: "REC-159",
    domain: "REC",
    topic: "Securities Analysis",
    concept: "technical-indicators",
    difficulty: 3,
    stem: "Short interest in a stock has risen to a high level. Under the short interest theory used in technical analysis, this is interpreted as:",
    choices: [
      "Bearish, because short sellers are always correct",
      "Bullish, because short sellers must eventually buy to cover",
      "Irrelevant, because short sales are not reported",
      "A sign that the company will be delisted"
    ],
    answer: 1,
    explanation: "The short interest theory (a contrarian indicator) treats large short interest as a potentially bullish sign because every short position must eventually be closed by buying the stock, creating built-in future demand that can drive the price up (a short squeeze). Short sellers are not always right, short interest is regularly reported, and it is not a delisting signal.",
    ref: "Technical analysis: short interest"
  },
  {
    id: "REC-160",
    domain: "REC",
    topic: "Securities Analysis",
    concept: "technical-indicators",
    difficulty: 3,
    stem: "A broad market index has risen to a new high, but over the same period the number of declining stocks has consistently exceeded the number of advancing stocks. A technical analyst would most likely conclude that:",
    choices: [
      "Market breadth is weak, suggesting the rally may be narrow and losing strength",
      "Market breadth is strong, confirming a healthy rally",
      "The advance-decline data is irrelevant to market direction as long as the index keeps rising",
      "Interest rates are about to fall"
    ],
    answer: 0,
    explanation: "The advance-decline line measures market breadth, or how many stocks are participating in a move. When an index rises while more stocks decline than advance, the gains are concentrated in a few issues, and technicians see this divergence as a warning that the rally is weakening. A healthy rally is broad, with advances outnumbering declines.",
    ref: "Technical analysis: advance-decline line / market breadth"
  },
  {
    id: "REC-161",
    domain: "REC",
    topic: "Securities Analysis",
    concept: "fundamental-vs-technical-analysis",
    difficulty: 1,
    stem: "A fundamental analyst would be LEAST likely to rely on which of the following?",
    choices: [
      "The company's income statement and balance sheet",
      "Daily trading volume patterns on a price chart",
      "The quality and experience of the company's management",
      "The outlook for the company's industry"
    ],
    answer: 1,
    explanation: "Trading volume patterns on a chart are market data used by technical analysts. Fundamental analysts estimate a security's intrinsic value from financial statements, management quality, competitive position, and industry and economic conditions.",
    ref: "Fundamental vs. technical analysis"
  },
  {
    id: "REC-162",
    domain: "REC",
    topic: "Securities Analysis",
    concept: "fundamental-vs-technical-analysis",
    difficulty: 1,
    stem: "After analyzing a company's financial statements and growth prospects, an analyst estimates the stock's intrinsic value at $50 per share. The stock currently trades at $40. The analyst would most likely consider the stock:",
    choices: [
      "Overvalued and a candidate to sell",
      "Fairly valued, so no action is needed",
      "Undervalued and a candidate to buy",
      "Impossible to evaluate without a price chart"
    ],
    answer: 2,
    explanation: "Fundamental analysts compare market price to their estimate of intrinsic value: a market price below intrinsic value ($40 versus $50) suggests the stock is undervalued and may be a buy. A stock trading above its intrinsic value would be considered overvalued. Price charts are a technical tool and are not needed for this judgment.",
    ref: "Fundamental analysis; intrinsic value"
  },
  {
    id: "REC-163",
    domain: "REC",
    topic: "Securities Analysis",
    concept: "fundamental-vs-technical-analysis",
    difficulty: 2,
    stem: "In technical analysis, a 'support level' is best described as:",
    choices: [
      "A price ceiling where selling pressure tends to stop an advance",
      "The stock's intrinsic value as determined from its financial statements",
      "The minimum price at which a company may repurchase its shares",
      "A price floor where buying demand tends to stop a decline"
    ],
    answer: 3,
    explanation: "Support is a price level where enough buyers have historically stepped in to halt a decline, forming a floor. A ceiling where selling halts an advance is resistance. Intrinsic value is a fundamental concept, and support has nothing to do with share repurchase rules.",
    ref: "Technical analysis: support and resistance"
  },
  {
    id: "REC-164",
    domain: "REC",
    topic: "Securities Analysis",
    concept: "fundamental-vs-technical-analysis",
    difficulty: 2,
    stem: "A stock has traded between $30 and $36 for several months. It then rises to $39 on unusually heavy volume. A technical analyst would most likely interpret this as:",
    choices: [
      "A bullish breakout above resistance",
      "A bearish breakdown below support",
      "Evidence that the stock is fundamentally overvalued",
      "A meaningless move, because volume is not considered in technical analysis"
    ],
    answer: 0,
    explanation: "$36 was the top of the trading range (resistance). A move above resistance on heavy volume is read by technicians as a bullish breakout, with the strong volume confirming the move. A breakdown would be a move below the $30 support level, valuation is a fundamental question, and volume is a key technical indicator.",
    ref: "Technical analysis: breakouts; resistance"
  },
  {
    id: "REC-165",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "sector-rotation",
    difficulty: 1,
    stem: "Which industry is generally considered defensive, meaning its earnings are least sensitive to the business cycle?",
    choices: [
      "Automobile manufacturing",
      "Home construction",
      "Food and household products",
      "Airlines"
    ],
    answer: 2,
    explanation: "Defensive industries sell necessities that people keep buying in good times and bad, such as food, household products, utilities, and health care. Autos, home construction, and airlines are cyclical, because demand for their products and services rises and falls with the economy.",
    ref: "Defensive vs. cyclical industries"
  },
  {
    id: "REC-166",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "sector-rotation",
    difficulty: 2,
    stem: "A sector rotation strategy is based on which assumption?",
    choices: [
      "All sectors tend to perform about the same in every phase of the business cycle",
      "Different sectors tend to lead at different stages of the business cycle",
      "Markets are strong-form efficient, so sector weights do not matter",
      "A portfolio should always be equally weighted across all sectors"
    ],
    answer: 1,
    explanation: "Sector rotation is an active strategy that overweights sectors expected to do well in the coming phase of the business cycle (for example, cyclicals in early recovery and defensives heading into recession). It depends on the manager's ability to forecast the cycle. Equal weighting or a belief in strong-form efficiency would argue against rotating at all.",
    ref: "Sector rotation"
  },
  {
    id: "REC-167",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "growth-vs-value",
    difficulty: 2,
    stem: "Which statement about growth stocks is most accurate?",
    choices: [
      "They typically pay high dividends and trade at low P/E ratios",
      "They trade at high P/E ratios because investors expect rapid earnings growth",
      "They are chosen mainly because they trade below their book value",
      "They are generally the most suitable holding for income-oriented retirees"
    ],
    answer: 1,
    explanation: "Growth stocks usually reinvest earnings rather than paying large dividends, and they trade at high P/E ratios because investors are paying for expected rapid growth; if that growth disappoints, prices can fall sharply, making them relatively volatile. High dividends, low P/E ratios, and prices below book value describe value stocks, which better suit income needs.",
    ref: "Growth vs. value"
  },
  {
    id: "REC-168",
    domain: "REC",
    topic: "Equity Strategies",
    concept: "top-down-vs-bottom-up",
    difficulty: 2,
    stem: "An analyst using a bottom-up approach would be LEAST concerned with which of the following?",
    choices: [
      "A specific company's competitive advantages",
      "A specific company's balance sheet strength",
      "A specific company's management quality",
      "A forecast of next year's national GDP growth"
    ],
    answer: 3,
    explanation: "Bottom-up analysts focus on individual companies' fundamentals and pay relatively little attention to macroeconomic forecasts, which are the starting point of top-down analysis. Competitive position, balance sheet strength, and management quality are central to bottom-up stock selection.",
    ref: "Top-down vs. bottom-up analysis"
  },
  {
    id: "REC-169",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "benchmarks",
    difficulty: 2,
    stem: "A manager who invests only in emerging-market stocks advertises that she beat a U.S. large-cap stock index by 6% last year, a year in which emerging-market stocks broadly outperformed U.S. stocks. What is the best assessment of this claim?",
    choices: [
      "The 6% excess return demonstrates the manager's skill",
      "Any widely published stock index is an acceptable benchmark for a stock portfolio, regardless of the manager's investment style",
      "The comparison is valid as long as the same index is used every year",
      "The comparison is misleading, because the excess return may reflect emerging markets outperforming rather than manager skill"
    ],
    answer: 3,
    explanation: "A benchmark must match the portfolio's asset class and risk; measured against a mismatched index, the 'excess return' largely captures the difference between the two markets, not the manager's selection skill. The proper test is an emerging-market stock index. Using the wrong index consistently does not fix the mismatch, and an apparent 6% outperformance is not genuine alpha.",
    ref: "Benchmark selection; misleading performance comparisons"
  },
  {
    id: "REC-170",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "benchmarks",
    difficulty: 2,
    stem: "Each of the following is a characteristic of an appropriate performance benchmark EXCEPT that it is:",
    choices: [
      "Specified in advance of the evaluation period",
      "Consistent with the manager's investment style",
      "Measurable, with returns that can be calculated regularly and compared with the portfolio's results",
      "Selected after the period ends so that it reflects what actually happened in the markets"
    ],
    answer: 3,
    explanation: "A valid benchmark is chosen before the evaluation period, matches the manager's style and asset class, and is measurable and investable. Choosing a benchmark after the fact invites cherry-picking a comparison that makes performance look better, which defeats the purpose of objective evaluation.",
    ref: "Characteristics of a valid benchmark"
  },
  {
    id: "REC-171",
    domain: "REC",
    topic: "Performance Measurement",
    concept: "benchmarks",
    difficulty: 3,
    stem: "A large-cap value manager trailed a large-cap growth index by 8% in a year when growth stocks led the market, but beat a large-cap value index by 1%. How should the adviser evaluate the manager's performance?",
    choices: [
      "The manager outperformed the appropriate benchmark, which is the large-cap value index",
      "The manager underperformed, because the growth index is the correct comparison",
      "The manager's performance cannot be evaluated without a bond index",
      "The manager should be replaced with a growth manager because growth did better this year"
    ],
    answer: 0,
    explanation: "Performance should be measured against a benchmark that matches the manager's style, so the large-cap value index is the right comparison, and the manager beat it by 1%. Comparing a value manager to a growth index mostly measures which style was in favor, not manager skill, and switching managers based on one year's style leadership is a form of performance chasing.",
    ref: "Benchmark selection; style consistency"
  },
  {
    id: "REC-172",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "investment-policy-statement",
    difficulty: 1,
    stem: "What is the primary purpose of an investment policy statement (IPS)?",
    choices: [
      "To set out the client's objectives, constraints, and guidelines for the portfolio",
      "To register the adviser with the state Administrator before it may accept any clients",
      "To guarantee the client a minimum annual rate of return",
      "To disclose the adviser's disciplinary history to the client"
    ],
    answer: 0,
    explanation: "An IPS documents the client's return and risk objectives, constraints, asset allocation, and guidelines such as rebalancing and benchmarks, giving the adviser a road map and a standard for evaluating results. It is not a registration document, cannot guarantee returns, and is not the vehicle for disciplinary disclosure (that is done through the adviser's disclosure brochure and registration filings).",
    ref: "Investment policy statement"
  },
  {
    id: "REC-173",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "investment-policy-statement",
    difficulty: 3,
    stem: "An investment policy statement typically separates a client's objectives (return and risk) from the client's constraints. Which of the following is a CONSTRAINT?",
    choices: [
      "A required average annual return of 6%",
      "The client's willingness to accept a temporary 15% decline in portfolio value",
      "A goal of long-term capital growth",
      "The client's need to withdraw $50,000 for a home purchase in 18 months"
    ],
    answer: 3,
    explanation: "Constraints are limits on how the portfolio can be managed, commonly time horizon, taxes, liquidity needs, legal and regulatory factors, and unique circumstances; a $50,000 withdrawal in 18 months is a liquidity need. A required return and a growth goal are return objectives, and willingness to accept a 15% decline is part of the risk objective.",
    ref: "Investment policy statement: objectives and constraints"
  },
  {
    id: "REC-174",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "investment-policy-statement",
    difficulty: 2,
    stem: "Which of the following would NOT typically be included in a client's investment policy statement?",
    choices: [
      "The target asset allocation and allowable ranges",
      "The benchmarks used to evaluate performance",
      "The rebalancing policy",
      "A list of the specific individual stocks the manager must buy each month"
    ],
    answer: 3,
    explanation: "An IPS sets policy, including the target allocation and ranges, benchmarks, rebalancing rules, and responsibilities, rather than dictating individual trades. Requiring specific stock purchases each month would be an operational trading instruction, and it would leave the manager no ability to adapt security selection to changing conditions.",
    ref: "Investment policy statement contents"
  },
  {
    id: "REC-175",
    domain: "REC",
    topic: "Portfolio Management",
    concept: "investment-policy-statement",
    difficulty: 1,
    stem: "How often should a client's investment policy statement be reviewed?",
    choices: [
      "Only when the client first opens the account",
      "Only when the stock market falls by more than 20%",
      "Periodically, and whenever the client's circumstances or objectives change materially",
      "Never, because an IPS is a permanent contract that cannot be amended once both parties sign it"
    ],
    answer: 2,
    explanation: "An IPS is a living document that should be reviewed on a regular schedule (often annually) and whenever the client experiences significant changes, such as retirement, a change in health, marriage or divorce, or a large inheritance. Reviewing it only at account opening or only after a market drop would leave the portfolio out of step with the client's actual needs.",
    ref: "Investment policy statement review"
  }
]);
