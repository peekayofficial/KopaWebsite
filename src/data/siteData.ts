export const BRAND = {
  name: 'Market Watch',
  domain: 'www.marketwatch.official.co.zw',
  websiteUrl: 'https://www.marketwatch.official.co.zw',
  logoSrc: '/market-watch-logo.jpg',
  derivLink: 'https://t.deriv.link?t=MRUZ7GAWS3HY',
  affiliateLink: 'https://track.gowt.me/visit/?bta=81373&brand=weltrade',
  tagline: 'Navigating the Market. From Chats to Cash.',
  motto: 'A No Trade is a good trade.',
  category: 'Trading Education, Signals & Partner Network',
  location: 'Harare, Zimbabwe',
  hours: 'Always Open · Global Market Sessions',
  phoneDisplay: '+263 71 168 0162',
  phoneLocal: '071 168 0162',
  whatsappUrl:
    'https://wa.me/263711680162?text=Hello%20Market%20Watch%2C%20I%20would%20like%20to%20get%20started%20with%20signals%20and%20onboarding.',
  whatsappTraderUrl:
    'https://wa.me/263711680162?text=Hello%20Market%20Watch%2C%20I%20want%20to%20join%20as%20a%20Trader%20and%20receive%20free%20daily%20signals.',
  whatsappAffiliateUrl:
    'https://wa.me/263711680162?text=Hello%20Market%20Watch%2C%20I%20want%20to%20partner%20as%20an%20Affiliate%20on%20the%20revenue%20share%20model.',
  email: 'official.market.watcher@gmail.com',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/official.market.watcher@gmail.com',
  socials: {
    facebook: {
      label: 'Facebook',
      handle: 'Market Watch',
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
    title: 'Click on the link below',
    detail: 'Use our official registration link at the bottom of this page to open the partner portal.',
  },
  {
    step: '02',
    title: 'Register your account',
    detail: 'Create your single unified trading account in minutes using your email address.',
  },
  {
    step: '03',
    title: 'Complete verification',
    detail: 'Upload your ID verification documents quickly so your account is fully unlocked.',
  },
  {
    step: '04',
    title: 'Trade all markets in one place',
    detail: 'Access Forex Pairs, Commodities, Derived Indices, Stocks, Stock Indices, and Crypto under one login.',
  },
];

export const AFFILIATE_STEPS = [
  {
    step: '01',
    title: 'Click on the link below',
    detail: 'Open the official registration portal using the link at the bottom of this page.',
  },
  {
    step: '02',
    title: 'Register & complete verification',
    detail: 'Sign up for your account and finish identity verification so commission payouts are enabled.',
  },
  {
    step: '03',
    title: 'Advertise your link',
    detail: 'Share your unique referral link across WhatsApp, Facebook, TikTok, Instagram, or your network.',
  },
  {
    step: '04',
    title: 'Earn recurring commissions',
    detail: 'Generate ongoing revenue share from active traders who register and trade through your link.',
  },
];

export const AFFILIATE_BENEFITS = [
  {
    title: 'No Trading Required',
    description:
      'You never have to analyze charts, manage stop losses, or place personal trades to earn as an affiliate.',
  },
  {
    title: 'Earn Commissions',
    description:
      'Receive competitive partner commissions generated from the trading activity of every trader you refer.',
  },
  {
    title: 'Recurring Income Potential',
    description:
      'Build compounding long-term income as your referred community continues to trade across global markets.',
  },
  {
    title: 'Build Your Own Network',
    description:
      'Grow a community around Market Watch signals and education while we help guide trader onboarding.',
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
      'Register once and trade Forex Pairs, Commodities, Derived Indices, Stocks, Stock Indices, and Crypto from a single unified platform.',
  },
  {
    code: '03',
    title: 'From Chats to Cash',
    description:
      'Clear mentorship, limit-order precision, and a transparent affiliate revenue share track turn market conversations into disciplined results.',
  },
];

export const PATHS = [
  {
    id: 'traders',
    badge: 'PATH 01 · FOR TRADERS',
    title: 'For Traders',
    subtitle:
      'Register and trade Forex Pairs, Commodities, Derived Indices, Stocks, and Crypto all in the same place—with free daily Market Watch signals.',
    accent: 'cyan' as const,
    features: [
      'Free daily signals & sniper-level precision entries',
      'Trade Forex, Gold, Derived Indices, Stocks & Crypto in one place',
      '1-on-1 mentorship & Buy Limit / Sell Limit order discipline',
      'Revenue share growth model & direct WhatsApp support',
    ],
    ctaLabel: 'For Traders — View Markets & Register',
    ctaHref: '?view=traders',
    openInNewWindow: true,
    secondaryLabel: 'WhatsApp Desk',
    secondaryHref: BRAND.whatsappTraderUrl,
  },
  {
    id: 'affiliates',
    badge: 'PATH 02 · FOR AFFILIATES',
    title: 'For Affiliates',
    subtitle:
      'Start earning as an affiliate without trading—register, verify, advertise your link, and earn recurring commissions.',
    accent: 'violet' as const,
    features: [
      'No trading required — earn without watching charts',
      'Earn commissions from active traders in your network',
      'Recurring income potential as your referrals trade',
      'Step-by-step onboarding & promotional support',
    ],
    ctaLabel: 'Start Earning as an Affiliate',
    ctaHref: '?view=affiliates',
    openInNewWindow: true,
    secondaryLabel: 'WhatsApp Partner Desk',
    secondaryHref: BRAND.whatsappAffiliateUrl,
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Choose Traders or Affiliates',
    detail:
      'Open either the Traders Markets guide or the Affiliate Partner window to review exact steps and requirements.',
  },
  {
    step: '02',
    title: 'Register & Complete Verification',
    detail:
      'Use our official registration link, create your account, and complete quick identity verification.',
  },
  {
    step: '03',
    title: 'Trade All Markets or Advertise & Earn',
    detail:
      'Trade Forex, Commodities, Derived Indices, Stocks & Crypto in one place—or advertise your partner link and earn commissions.',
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
      'The signals are structured and easy to follow. Exact Buy Limit entries, Stop Loss, and Take Profit levels remove all the guesswork.',
    author: 'Nomsa C.',
    role: 'Derived Indices Member',
    initials: 'NC',
  },
  {
    quote:
      'The affiliate model makes long-term sense. No trading required—I simply share my verified link and earn recurring commissions.',
    author: 'Daniel R.',
    role: 'Market Watch Affiliate Partner',
    initials: 'DR',
  },
];

export const FAQS = [
  {
    q: 'What can I trade after registering through Market Watch?',
    a: 'You can register once and trade Forex Pairs (EUR/USD, USD/JPY), Commodities (Gold, Silver), Derived Indices (Vol 100, USD Basket), Stocks (NVDA, AMZN), Stock Indices (Wall St 30, US 500), and Crypto (BTC, ETH) all in the same place.',
  },
  {
    q: 'How do I start trading with Market Watch?',
    a: 'Click "For Traders", follow the 4 onboarding steps, click the official registration link at the bottom of the page, register your account, complete verification, and begin trading.',
  },
  {
    q: 'How do I start earning as an Affiliate without trading?',
    a: 'Click "Start Earning as an Affiliate", register via our link, complete verification, advertise your personal referral link, and earn recurring commissions—no trading required.',
  },
  {
    q: 'Are daily signals really free?',
    a: 'Yes. Reach out on WhatsApp (+263 71 168 0162) or submit your email in the signup form below to get connected with Market Watch daily setups.',
  },
  {
    q: 'What does "A No Trade is a good trade" mean?',
    a: 'Capital preservation comes first. If price does not reach our pre-planned entry zone cleanly, we stay patient rather than forcing low-quality trades.',
  },
];
