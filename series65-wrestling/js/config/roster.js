/* ROSTER — every character name, catchphrase, colour and costume lives here.
 *
 * These are ORIGINAL fictional wrestlers. Each one fills an archetype role from the design brief
 * (money-mad mentor, flamboyant champion, technical master, and so on). Names, costumes and
 * lines are original; none uses a real performer's name, likeness, catchphrase or trademark.
 *
 * For private use you can re-skin any of them without touching game code: copy
 * roster.local.example.js to roster.local.js (git-ignored) and override the fields you want.
 *
 * Sprite fields (see js/ui/sprites.js):
 *   skin, hair, hairStyle: slick|long|bald|mullet|flattop|wild|ponytail|short
 *   facial: none|mustache|goatee|horseshoe|beard
 *   top: suit|robe|singlet|vest|bare|tassels|trench|tank
 *   topColor, trim, pants: trunks|tights|slacks, pantsColor, boots
 *   acc: any of shades, hat, bandana, facepaint, belt, gloves, bowtie, crown, cane
 *   build: [widthScale, heightScale]
 */
window.S65 = window.S65 || {};

S65.ROSTER = {
  mentor: {
    name: 'Maxwell Montague',
    nick: 'The Million Dollar Mentor',
    role: 'Head Coach · Money & Financial Fundamentals',
    specialty: ['ECON'],
    archetype: 'Money-obsessed villain-turned-mentor with a tailored suit and a jewel-encrusted money belt',
    personality: 'Smug, rich and theatrical. He thinks everyone has a price, but knowledge is the one thing he can\'t buy for you.',
    entrance: 'cash', celebration: 'cashrain',
    sprite: { skin: '#e9b48a', hair: '#2a1a10', hairStyle: 'slick', facial: 'none', top: 'suit', topColor: '#0b6b3a', trim: '#f5c542',
      pants: 'slacks', pantsColor: '#0b3b24', boots: '#111', acc: ['belt', 'bowtie'], build: [1, 1] },
    lines: {
      intro: ['Money can buy a lot of things... but a passing score? That you EARN.', 'Welcome to my training facility. Today\'s lesson costs nothing. Failing costs everything.', 'Money talks. Today it\'s going to teach.'],
      correct: ['Ka-CHING! That\'s a Million Dollar answer!', 'Now THAT is what I call a return on investment.', 'Put it on my tab. You\'ve earned it.'],
      incorrect: ['Heh heh heh... that answer just cost you. Read the explanation.', 'Even I can\'t buy that one back. Learn it.', 'A costly mistake. Costly mistakes make the best lessons.'],
      streak: ['You\'re on a roll! The bank is OPEN!', 'Keep stacking those bills!'],
      victory: ['Your market value just went UP, my friend!', 'Heh heh heh HAH! Another victory for the Million Dollar program!'],
    },
  },
  valet: {
    name: 'Vance Valentine',
    nick: 'The Loyal Valet',
    role: 'Mentor\'s Assistant · Hints & Reminders',
    specialty: [],
    archetype: 'Long-suffering bodyguard and assistant to the money mentor',
    personality: 'Quiet, loyal, secretly the smartest guy in the room. Carries the briefcase and the flashcards.',
    entrance: 'walk', celebration: 'clap',
    sprite: { skin: '#7a4a2a', hair: '#111', hairStyle: 'short', facial: 'goatee', top: 'vest', topColor: '#222', trim: '#f5c542',
      pants: 'slacks', pantsColor: '#222', boots: '#111', acc: ['shades'], build: [1.05, 1] },
    lines: {
      intro: ['The boss asked me to hand you this study card.', 'Briefcase is packed. Let\'s get to work.'],
      correct: ['Nice. I\'ll log that.', 'Boss will be pleased.'],
      incorrect: ['I\'ll put that one in the rematch file for you.', 'Don\'t worry — I\'ve got the notes.'],
      streak: ['Keep it rolling, champ.'],
      victory: ['Told the boss you had it in you.'],
    },
  },
  flair: {
    name: 'Sterling Silverfox',
    nick: 'The Sixteen-Karat Stylin\' Champ',
    role: 'Investment Vehicles · Championship Celebrations',
    specialty: ['VEH'],
    archetype: 'Flamboyant, robe-wearing, many-time world champion who struts and shouts',
    personality: 'Sequined, private-jet-booking, bond-ladder-building showman. Loves a victory lap more than anyone alive.',
    entrance: 'strut', celebration: 'strut',
    sprite: { skin: '#f1c6a3', hair: '#f4f1e6', hairStyle: 'long', facial: 'none', top: 'robe', topColor: '#7a2fb5', trim: '#ffd84a',
      pants: 'trunks', pantsColor: '#1b1b5a', boots: '#eee', acc: ['crown'], build: [1, 1] },
    lines: {
      intro: ['You want the gold? Then you better know the PRODUCTS, darlin\'!', 'Stocks, bonds, annuities — I\'ve owned \'em all! WHEEEW!'],
      correct: ['WHOOOO! Now THAT\'S a diversified answer!', 'That\'s a sixteen-karat answer!'],
      incorrect: ['Even champions get pinned. Get back up!', 'Woo... not quite, kid. Study that vehicle!'],
      streak: ['WHOOOO! Nobody can stop you!'],
      victory: ['WHOOOOOOO! A new champion is born!', 'Sequins, gold and a clean ledger — what a champion!'],
    },
  },
  hitman: {
    name: 'Ace Accurato',
    nick: 'The Precision Machine',
    role: 'Portfolio Management · Calculations · Technical Precision',
    specialty: ['REC'],
    archetype: 'Cool, calculating technical master with wraparound shades and a signature submission hold',
    personality: 'Methodical and exact. Shows his work. Believes every portfolio problem has one correct answer.',
    entrance: 'shades', celebration: 'point',
    sprite: { skin: '#f0c19c', hair: '#3a2416', hairStyle: 'long', facial: 'none', top: 'singlet', topColor: '#0f8b8d', trim: '#111',
      pants: 'tights', pantsColor: '#0f8b8d', boots: '#111', acc: ['shades', 'gloves'], build: [0.95, 1.02] },
    lines: {
      intro: ['Precision beats power. Show your work.', 'The numbers never lie. Let\'s run them.'],
      correct: ['Exactly right. Textbook execution.', 'Calculated to the decimal.'],
      incorrect: ['Sloppy. Re-run the math.', 'Close isn\'t correct. Check the formula.'],
      streak: ['Flawless technique. Keep it locked in.'],
      victory: ['Precision wins titles. You just proved it.'],
    },
  },
  macho: {
    name: 'Marcus Mach-5',
    nick: 'The Market Maniac',
    role: 'Economics · Rapid-Fire Questions · Streak Challenges',
    specialty: ['ECON'],
    archetype: 'Hyper-intense, raspy-voiced showman in a cowboy hat, fringe jacket and sunglasses',
    personality: 'Everything is the biggest, the loudest, the most intense. Talks about interest rates like they\'re a title fight.',
    entrance: 'pose', celebration: 'flex',
    sprite: { skin: '#e2a77d', hair: '#3b2a1a', hairStyle: 'short', facial: 'beard', top: 'tassels', topColor: '#ff3fa4', trim: '#ffe600',
      pants: 'tights', pantsColor: '#ff3fa4', boots: '#ffe600', acc: ['hat', 'shades'], build: [1.05, 1] },
    lines: {
      intro: ['Rapid fire, rapid FIRE! Are you READY, YEAH?', 'The economy is a ROLLER COASTER and we are riding it, YEAH!'],
      correct: ['OHHH, that\'s a BULL MARKET answer!', 'Right on the MONEY, YEAH!'],
      incorrect: ['Ohhh no, the market CRASHED on that one!', 'Shake it off! Next question, YEAH!'],
      streak: ['The STREAK is ALIVE! Ohhhh YEAH!', 'Nobody is hotter than YOU right now!'],
      victory: ['Hottest streak in the whole ECONOMY, OHHH YEAH!'],
    },
  },
  rattler: {
    name: '"Steel Rule" Rusty Ruckus',
    nick: 'The Regulator',
    role: 'Securities Regulation · Difficult Challenges',
    specialty: ['LAW'],
    archetype: 'Beer-swilling, rule-breaking, foul-tempered anti-hero who turned into the toughest rule-enforcer alive',
    personality: 'Blunt, bald and has zero patience for unethical practices. Respects anybody who knows the rules cold.',
    entrance: 'glass', celebration: 'toast',
    sprite: { skin: '#f2c3a0', hair: '#000', hairStyle: 'bald', facial: 'goatee', top: 'vest', topColor: '#1a1a1a', trim: '#c9c9c9',
      pants: 'trunks', pantsColor: '#111', boots: '#111', acc: ['kneepads'], build: [1.08, 1] },
    lines: {
      intro: ['Here\'s the deal: you learn the law, or you get stunned by the Administrator.', 'Rules ain\'t optional, partner.'],
      correct: ['Now THAT\'S how you follow the rules!', 'Raise a glass. Correct.'],
      incorrect: ['WHAT? Wrong! Read the rule again!', 'That right there gets your license revoked.'],
      streak: ['You\'re steamrollin\' these questions, partner!'],
      victory: ['Rules learned. Match won. Now get outta my ring!'],
    },
  },
  hulk: {
    name: 'Thunder Brody',
    nick: 'The Hustle Hero',
    role: 'Training Motivation · Milestones',
    specialty: [],
    archetype: 'Larger-than-life, bandana-wearing, shirt-ripping hero who preaches training and believing in yourself',
    personality: 'Pure positivity. Train, study, believe — and never miss a day.',
    entrance: 'rip', celebration: 'cupear',
    sprite: { skin: '#e8a76f', hair: '#f3e1a0', hairStyle: 'mullet', facial: 'horseshoe', top: 'tank', topColor: '#1e5bd8', trim: '#ffffff',
      pants: 'tights', pantsColor: '#1e5bd8', boots: '#fff', acc: ['bandana'], build: [1.15, 1.05] },
    lines: {
      intro: ['Hit the books, hit the gym, and never skip a day, dude!', 'This exam is big, dude — but YOU are bigger!'],
      correct: ['That\'s the power of preparation, dude!', 'Feel that? That\'s your brain getting STRONGER, dude!'],
      incorrect: ['Shake it off, dude! Power up and try again!', 'Every champ gets knocked down. Get back up!'],
      streak: ['The crowd is going WILD for you, dude!'],
      victory: ['Milestone UNLOCKED, dude! Believe in yourself!'],
    },
  },
  warrior: {
    name: 'Voltage',
    nick: 'The Lightning Warlord',
    role: 'High-Intensity Timed Challenges',
    specialty: [],
    archetype: 'Face-painted, tassel-wearing force of nature who sprints to the ring and shakes the ropes',
    personality: 'Pure intensity. Speaks in cosmic riddles. Believes a clock is just another opponent.',
    entrance: 'sprint', celebration: 'ropeshake',
    sprite: { skin: '#e7b38a', hair: '#7a4c1e', hairStyle: 'wild', facial: 'none', top: 'bare', topColor: '#ff6a00', trim: '#00e0ff',
      pants: 'trunks', pantsColor: '#ff6a00', boots: '#00e0ff', acc: ['facepaint', 'tassels'], build: [1.12, 1.02] },
    lines: {
      intro: ['The CLOCK has come to destroy you — but you will DESTROY the clock!', 'Feel the VOLTAGE of knowledge!'],
      correct: ['POWER SURGE!', 'The lightning STRIKES!'],
      incorrect: ['The storm faltered! RECHARGE!', 'Faster, but SMARTER, warrior!'],
      streak: ['UNSTOPPABLE ENERGY!'],
      victory: ['The universe bows to your speed and your wisdom!'],
    },
  },
  perfect: {
    name: 'Felix Flawless',
    nick: 'Mr. Flawless',
    role: 'Perfect-Score Challenges',
    specialty: [],
    archetype: 'Arrogant, singlet-wearing perfectionist who does everything — and every vignette — flawlessly',
    personality: 'Never satisfied with 99%. Demands perfection, and quietly admires anyone who delivers it.',
    entrance: 'gum', celebration: 'flip',
    sprite: { skin: '#f3c9a5', hair: '#f0d27a', hairStyle: 'ponytail', facial: 'none', top: 'singlet', topColor: '#e8e8f0', trim: '#c40d2e',
      pants: 'tights', pantsColor: '#c40d2e', boots: '#e8e8f0', acc: [], build: [1, 1] },
    lines: {
      intro: ['Flawless — or not at all.', 'One mistake and you\'re done. Perfection is the only option.'],
      correct: ['Perfect.', 'As expected. Flawless.'],
      incorrect: ['Imperfect. Unacceptable. Study and return.', 'Ninety-nine percent is still a loss.'],
      streak: ['Approaching perfection...'],
      victory: ['You... are absolutely FLAWLESS.'],
    },
  },
  deadman: {
    name: 'The Grim Auditor',
    nick: 'Keeper of the Final Exam',
    role: 'Final Boss · Full Examination Simulator',
    specialty: ['ECON', 'VEH', 'REC', 'LAW'],
    archetype: 'Towering, supernatural, slow-walking final boss in a long coat and wide-brimmed hat',
    personality: 'Speaks rarely. Has never been defeated by an unprepared candidate. Respects only full-domain mastery.',
    entrance: 'darkness', celebration: 'rise',
    sprite: { skin: '#cbb8a6', hair: '#141414', hairStyle: 'long', facial: 'none', top: 'trench', topColor: '#141414', trim: '#6b3fb8',
      pants: 'slacks', pantsColor: '#0d0d0d', boots: '#000', acc: ['hat', 'gloves'], build: [1.12, 1.15] },
    lines: {
      intro: ['One hundred and eighty minutes. One hundred and forty questions. Your... audit... begins.', 'The bell tolls for the unprepared.'],
      correct: ['...'],
      incorrect: ['...'],
      streak: ['...'],
      victory: ['You have... defeated... the Auditor.'],
    },
  },
  giant: {
    name: 'Colossus Kowalski',
    nick: 'The Human Mountain',
    role: 'Advanced Endurance Challenges',
    specialty: [],
    archetype: 'Gentle giant of legendary size and strength who outlasts everyone',
    personality: 'Kind, patient, unbelievably strong. Knows that the last 30 questions are where exams are won.',
    entrance: 'stomp', celebration: 'lift',
    sprite: { skin: '#e0a882', hair: '#2b1d14', hairStyle: 'wild', facial: 'beard', top: 'singlet', topColor: '#2a2a2a', trim: '#7a5a3a',
      pants: 'tights', pantsColor: '#2a2a2a', boots: '#111', acc: [], build: [1.35, 1.25] },
    lines: {
      intro: ['Endurance, my friend. The long road makes the strong mind.', 'Many questions. One step at a time.'],
      correct: ['Strong answer.', 'Good. Keep walking.'],
      incorrect: ['Ahh. Even a mountain stumbles. Learn it.', 'Breathe. Read. Next one.'],
      streak: ['You are a mountain of knowledge!'],
      victory: ['You outlasted the mountain. Very impressive.'],
    },
  },
};

/* Generic opponents for the 30-wrestler Battle Royal (Royal Rumble-style mode). */
S65.JOBBERS = [
  'Bear Market Barry', 'The Inflation Kid', 'Margin Call Mike', 'Penny Stock Pete', 'Churnin\' Charlie', 'Front-Runner Fred',
  'Selling-Away Sal', 'The Wash Sale Wrangler', 'Ponzi Pauly', 'Hedge Clause Hank', 'Commingler Carl', 'The Unsuitable One',
  'Guaranteed-Return Gary', 'Captain Junk Bond', 'Liquidity Trap Larry', 'Duration Dan', 'Tax Lien Tony', 'Short-Squeeze Sammy',
  'The Masked Misrepresenter', 'Unregistered Ursula', 'Pump & Dump Duo', 'Mutual Fund Marauder', 'Rogue Agent Rex', 'Big Bad Beta',
  'Stagflation Stan', 'The Yield Chaser', 'Breakpoint Bandit', 'Soft Dollar Sid', 'Insider Ivan', 'Recession Rick',
];

/* Who hosts which mode, and who coaches which domain. */
S65.HOSTS = { career: 'mentor', rumble: 'macho', cage: 'rattler', million: 'mentor', mania: 'deadman', hardcore: 'warrior',
  tag: 'hitman', perfect: 'perfect', rematch: 'hulk', endurance: 'giant', daily: 'hulk', notes: 'valet' };
S65.DOMAIN_COACH = { ECON: 'mentor', VEH: 'flair', REC: 'hitman', LAW: 'rattler' };

/* Branding strings — rename here if this ever ships beyond private study. */
S65.BRAND = {
  title: 'Million Dollar Mat',
  subtitle: 'Series 65 Championship Wrestling',
  currency: 'Million Dollar Bills',
  currencyShort: 'MDB',
};
