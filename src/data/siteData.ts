export const BRAND = {
  name: 'NextGen Watcher',
  subtitle: 'Global Trading Desk',
  logoSrc: '/nextgen-watcher-logo.jpg',
  heroArtworkSrc: '/watcher-hero.jpg',
  weltradeLink: 'https://track.gowt.me/visit/?bta=81373&brand=weltrade',
  tagline: 'Navigating the Market. Precision First.',
  motto: 'A No Trade is a good trade.',
  category: 'Trading Education & Market Analysis',
  location: 'Harare, Zimbabwe',
  hours: 'Always Open · Global Market Sessions',
  phoneDisplay: '+263 71 168 0162',
  phoneLocal: '071 168 0162',
  whatsappUrl:
    'https://wa.me/263711680162?text=Hello%20NextGen%20Watcher%2C%20I%20would%20like%20to%20get%20started%20with%20trading%20and%20onboarding.',
  whatsappTraderUrl:
    'https://wa.me/263711680162?text=Hello%20NextGen%20Watcher%2C%20I%20want%20to%20get%20started%20with%20trading%20onboarding%20and%20beginner%20materials.',
  whatsappMaterialsUrl:
    'https://wa.me/263711680162?text=Hello%20NextGen%20Watcher%2C%20please%20send%20me%20the%20beginner%20trading%20PDF%20materials.',
  email: 'official.market.watcher@gmail.com',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/official.market.watcher@gmail.com',
  socials: {
    facebook: {
      label: 'Facebook',
      handle: 'NextGen Watcher',
      url: 'https://www.facebook.com/profile.php?id=61593646529534',
    },
    instagram: {
      label: 'Instagram',
      handle: '@watcher.the.market',
      url: 'https://www.instagram.com/watcher.the.market/',
    },
    tiktok: {
      label: 'TikTok',
      handle: '@themarket.watcher',
      url: 'https://www.tiktok.com/@themarket.watcher',
    },
  },
};

export interface TickerItem {
  symbol: string;
  market: string;
  focus: string;
  accent: 'cyan' | 'violet' | 'gold';
}

export const TICKER_ITEMS: TickerItem[] = [
  { symbol: 'EUR/USD', market: 'Forex Pairs', focus: 'Major & Minor Currency Pairs', accent: 'cyan' },
  { symbol: 'GOLD', market: 'Commodities', focus: 'Gold, Silver & Global Metals', accent: 'gold' },
  { symbol: 'VOL 100', market: 'Derived Indices', focus: '24/7 Volatility & USD Basket', accent: 'cyan' },
  { symbol: 'NVDA · AMZN', market: 'Stocks', focus: 'Leading Global Equities', accent: 'violet' },
  { symbol: 'WALL ST 30', market: 'Stock Indices', focus: 'Wall St 30 & US 500 Indices', accent: 'violet' },
  { symbol: 'BTC · ETH', market: 'Crypto', focus: '24/7 Digital Asset Markets', accent: 'gold' },
];

export interface MarketShowcaseItem {
  id: string;
  heading: string;
  instruments: string;
  description: string;
  image: string;
  accent: 'cyan' | 'violet' | 'gold';
}

export const TRADABLE_MARKETS: MarketShowcaseItem[] = [
  {
    id: 'forex-pairs',
    heading: 'Forex Pairs',
    instruments: 'EUR/USD · USD/JPY · Major & Minor Pairs',
    description:
      'Trade liquid global currency pairs with tight spreads across London, New York, and Asian sessions—all inside the same trading account.',
    image: '/markets/forex-pairs.png',
    accent: 'cyan',
  },
  {
    id: 'commodities',
    heading: 'Commodities',
    instruments: 'GOLD (XAU/USD) · SILVER (XAG/USD)',
    description:
      'Access precious metals including Gold and Silver with precision entry setups and clear risk-to-reward levels.',
    image: '/markets/commodities.png',
    accent: 'gold',
  },
  {
    id: 'derived-indices',
    heading: 'Derived Indices',
    instruments: 'VOL 100 · JUMP 100 · USD BASKET',
    description:
      'Trade 24/7 synthetic volatility indices and currency baskets that move smoothly day and night—even on weekends.',
    image: '/markets/derived-indices.png',
    accent: 'cyan',
  },
  {
    id: 'stocks',
    heading: 'Stocks',
    instruments: 'NVDA · AMZN · Global Equities',
    description:
      'Participate in price action on top technology and global equities directly from your unified platform.',
    image: '/markets/stocks.png',
    accent: 'violet',
  },
  {
    id: 'stock-indices',
    heading: 'Stock Indices',
    instruments: 'WALL ST 30 · US 500',
    description:
      'Capture major index swings on Wall Street 30 and US 500 alongside your Forex and Commodities setups.',
    image: '/markets/stock-indices.png',
    accent: 'violet',
  },
  {
    id: 'crypto',
    heading: 'Crypto',
    instruments: 'BTC/USD · ETH/USD',
    description:
      'Trade Bitcoin and Ethereum price movements 24/7 with structured Limit orders and defined invalidation zones.',
    image: '/markets/crypto.png',
    accent: 'gold',
  },
];

export const TRADER_STEPS = [
  {
    step: '01',
    title: 'Click on the Weltrade link below',
    detail: 'Use our official Weltrade registration link at the bottom of this page to open your account.',
  },
  {
    step: '02',
    title: 'Register your account',
    detail: 'Create your single unified trading account in minutes using your email address.',
  },
  {
    step: '03',
    title: 'Complete verification',
    detail: 'Upload your ID verification documents quickly so your trading account is fully unlocked.',
  },
  {
    step: '04',
    title: 'Trade all markets in one place',
    detail: 'Access Forex Pairs, Commodities, Derived Indices, Stocks, Stock Indices, and Crypto under one login.',
  },
];

export interface BeginnerMaterial {
  id: string;
  title: string;
  level: string;
  meta: string;
  description: string;
  fileUrl: string;
  fileName: string;
}

export const BEGINNER_MATERIALS: BeginnerMaterial[] = [
  {
    id: 'guide-babypips-school',
    title: 'School of Pipsology — Beginner’s Guide to Forex Trading',
    level: 'Guide 01 · BabyPips Edition',
    meta: '233 Pages · 2.7 MB PDF',
    description:
      'Complete beginner-to-intermediate curriculum covering Forex basics, Japanese candlesticks, support & resistance, Fibonacci, moving averages, trading systems, and risk management.',
    fileUrl: '/materials/School-of-Pipsology-Beginners-Guide.pdf',
    fileName: 'School-of-Pipsology-Beginners-Guide.pdf',
  },
  {
    id: 'guide-candlestick-bible',
    title: 'The Candlestick Trading Bible',
    level: 'Guide 02 · Price Action',
    meta: '168 Pages · 2.7 MB PDF',
    description:
      'Price-action handbook on candlestick anatomy, market structure, top-down analysis, Pin Bar & Engulfing Bar setups, Inside Bar breakouts, and position sizing.',
    fileUrl: '/materials/The-Candlestick-Trading-Bible.pdf',
    fileName: 'The-Candlestick-Trading-Bible.pdf',
  },
];

export interface SignalBlueprint {
  id: string;
  instrument: string;
  marketType: string;
  orderType: 'BUY LIMIT' | 'SELL LIMIT';
  entry: string;
  stopLoss: string;
  takeProfit: string;
  rr: string;
  rationale: string;
}

export const SIGNAL_BLUEPRINTS: SignalBlueprint[] = [
  {
    id: 'vol-100',
    instrument: 'VOL 100',
    marketType: 'Derived Index',
    orderType: 'BUY LIMIT',
    entry: '1,842.50',
    stopLoss: '1,818.00',
    takeProfit: '1,916.00',
    rr: '1 : 3.0',
    rationale: 'Discount demand zone after liquidity sweep — wait for level, never chase.',
  },
  {
    id: 'xau-usd',
    instrument: 'GOLD',
    marketType: 'Commodity · XAU/USD',
    orderType: 'SELL LIMIT',
    entry: '2,918.50',
    stopLoss: '2,926.00',
    takeProfit: '2,894.00',
    rr: '1 : 3.2',
    rationale: 'NY session supply rejection with defined invalidation and partial scale-out.',
  },
  {
    id: 'btc-usd',
    instrument: 'BTC/USD',
    marketType: 'Crypto',
    orderType: 'BUY LIMIT',
    entry: '94,400',
    stopLoss: '93,150',
    takeProfit: '98,150',
    rr: '1 : 3.0',
    rationale: 'Higher-timeframe bullish order block aligned with macro trend bias.',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    code: '01',
    title: 'A No Trade Is a Good Trade',
    description:
      'Overtrading destroys accounts faster than bad analysis. We teach traders to wait for high-probability zones and stay patient when structure is unclear.',
  },
  {
    code: '02',
    title: 'All Markets in One Place',
    description:
      'Register once on Weltrade and trade Forex Pairs, Commodities, Derived Indices, Stocks, Stock Indices, and Crypto from a single unified platform.',
  },
  {
    code: '03',
    title: 'Structured Execution & Mentorship',
    description:
      'Clear chart breakdowns, beginner PDF training materials, and strict Stop Loss / Take Profit discipline help traders build lasting consistency.',
  },
];

export const TRADER_PATH = {
  id: 'traders',
  badge: 'UNIFIED TRADER ACCESS · WELTRADE',
  title: 'For Traders',
  subtitle:
    'Register on Weltrade and trade Forex Pairs, Commodities, Derived Indices, Stocks, and Crypto all in the same place—plus download beginner trading materials.',
  features: [
    'Structured setups & sniper-level Buy Limit / Sell Limit entries',
    'Trade Forex, Gold, Derived Indices, Stocks & Crypto in one place',
    'Downloadable beginner trading materials & 1-on-1 mentorship',
    'Strict risk management & anti-overtrading discipline',
  ],
  ctaLabel: 'For Trading — Markets & Beginner PDFs',
  ctaHref: '?view=traders',
  weltradeLabel: 'Register on Weltrade',
  weltradeHref: BRAND.weltradeLink,
  whatsappLabel: 'WhatsApp Desk',
  whatsappHref: BRAND.whatsappTraderUrl,
};

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Explore Markets & Beginner PDFs',
    detail:
      'Open the For Trading page to inspect all 6 market categories and download beginner training materials.',
  },
  {
    step: '02',
    title: 'Register & Complete Verification',
    detail:
      'Click our official Weltrade link, create your unified account, and complete quick identity verification.',
  },
  {
    step: '03',
    title: 'Trade All Markets With Precision',
    detail:
      'Execute Forex Pairs, Commodities, Derived Indices, Stocks, and Crypto from one desk with defined risk.',
  },
];

export type ResultCategory = 'All' | 'XAUUSD' | 'Derived' | 'BTCUSD';

export interface TradeResultCase {
  id: string;
  instrument: string;
  category: Exclude<ResultCategory, 'All'>;
  direction: 'BUY LIMIT' | 'SELL LIMIT';
  session: string;
  outcome: string;
  rr: string;
  pipsOrPoints: string;
  summary: string;
  sparkline: number[];
}

export const TRADE_RESULTS: TradeResultCase[] = [
  {
    id: 'res-1',
    instrument: 'XAUUSD (Gold)',
    category: 'XAUUSD',
    direction: 'BUY LIMIT',
    session: 'New York Open · Feb 2026',
    outcome: '+$2,606.39',
    rr: '1 : 3.4',
    pipsOrPoints: '+215 pips',
    summary:
      'Patience paid off waiting for London lows to sweep before triggering our resting Buy Limit above institutional demand.',
    sparkline: [24, 21, 18, 15, 22, 34, 48, 62, 78, 92],
  },
  {
    id: 'res-2',
    instrument: 'VOL 100 / Jump 100',
    category: 'Derived',
    direction: 'SELL LIMIT',
    session: '24/7 Derived Session',
    outcome: '+$508.70',
    rr: '1 : 2.8',
    pipsOrPoints: 'Clean Reject',
    summary:
      'Derived index expansion tagged the upper imbalance zone cleanly with zero drawdown beyond invalidation.',
    sparkline: [78, 82, 85, 76, 65, 54, 48, 36, 28, 22],
  },
  {
    id: 'res-3',
    instrument: 'XAUUSD (Gold)',
    category: 'XAUUSD',
    direction: 'BUY LIMIT',
    session: 'Swing Continuation · Feb 2026',
    outcome: '+$6,977.74',
    rr: '1 : 4.1',
    pipsOrPoints: '+390 pips',
    summary:
      'Multi-day swing position scaled cleanly across partial targets while keeping risk locked at break-even after TP1.',
    sparkline: [16, 19, 14, 25, 38, 44, 59, 71, 86, 98],
  },
  {
    id: 'res-4',
    instrument: 'BTCUSD (Bitcoin)',
    category: 'BTCUSD',
    direction: 'BUY LIMIT',
    session: 'Macro Liquidity Reclaim',
    outcome: '+$1,840.00',
    rr: '1 : 3.0',
    pipsOrPoints: '+3,750 pts',
    summary:
      'Captured higher-timeframe support reclaim during peak fear—executing the plan without emotional interference.',
    sparkline: [32, 28, 20, 26, 39, 51, 56, 68, 81, 90],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'My confidence in trading has improved massively. Having Forex, Gold, Derived Indices, and Crypto in one place makes execution effortless.',
    author: 'Tendai K.',
    role: 'Forex & Gold Trader · Harare',
    initials: 'TK',
  },
  {
    quote:
      'The setups are structured and easy to follow. Exact Buy Limit entries, Stop Loss, and Take Profit levels remove all the guesswork.',
    author: 'Nomsa C.',
    role: 'Derived Indices Trader',
    initials: 'NC',
  },
  {
    quote:
      'Starting with the beginner materials and clear risk rules helped me stop overtrading and wait for high-probability setups.',
    author: 'Daniel R.',
    role: 'NextGen Watcher Member',
    initials: 'DR',
  },
];

export const FAQS = [
  {
    q: 'What can I trade after registering through NextGen Watcher?',
    a: 'You can register once on Weltrade and trade Forex Pairs (EUR/USD, USD/JPY), Commodities (Gold, Silver), Derived Indices (Vol 100, USD Basket), Stocks (NVDA, AMZN), Stock Indices (Wall St 30, US 500), and Crypto (BTC, ETH) all in the same place.',
  },
  {
    q: 'How do I start trading with NextGen Watcher?',
    a: 'Click "For Trading", review the market categories and beginner materials, click the official Weltrade registration link at the bottom of the page, register your account, complete verification, and begin trading.',
  },
  {
    q: 'Where can I get beginner trading PDFs?',
    a: 'Open the "For Trading" page to access the Beginner Trading Materials library, or reach out directly on WhatsApp (+263 71 168 0162) for starter guides and onboarding help.',
  },
  {
    q: 'What does "A No Trade is a good trade" mean?',
    a: 'Capital preservation comes first. If price does not reach our pre-planned entry zone cleanly, we stay patient rather than forcing low-quality trades.',
  },
];
