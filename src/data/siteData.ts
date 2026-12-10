export const BRAND = {
  name: 'The Watcher',
  tagline: 'Navigating the Market. From Chats to Cash.',
  motto: 'A No Trade is a good trade.',
  category: 'Trading Education & Signals',
  location: 'Harare, Zimbabwe',
  hours: 'Always Open · Global Market Sessions',
  phoneDisplay: '+263 71 168 0162',
  phoneLocal: '071 168 0162',
  whatsappUrl:
    'https://wa.me/263711680162?text=Hello%20The%20Watcher%2C%20I%20would%20like%20to%20get%20started%20with%20signals%20and%20onboarding.',
  whatsappTraderUrl:
    'https://wa.me/263711680162?text=Hello%20The%20Watcher%2C%20I%20want%20to%20join%20as%20a%20Trader%20and%20receive%20free%20daily%20signals.',
  whatsappAffiliateUrl:
    'https://wa.me/263711680162?text=Hello%20The%20Watcher%2C%20I%20want%20to%20partner%20as%20an%20Affiliate%20on%20the%20revenue%20share%20model.',
  email: 'official.market.watcher@gmail.com',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/official.market.watcher@gmail.com',
  socials: {
    facebook: {
      label: 'Facebook',
      handle: 'The Watcher',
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
  { symbol: 'XAUUSD', market: 'Gold Spot', focus: 'Liquidity Sweeps & Buy Limits', accent: 'gold' },
  { symbol: 'JUMP 100', market: 'Synthetic Index', focus: 'Precision Volatility Execution', accent: 'cyan' },
  { symbol: 'BTCUSD', market: 'Bitcoin', focus: 'Macro Structure & Swing Levels', accent: 'gold' },
  { symbol: 'EURUSD', market: 'Forex Major', focus: 'London / NY Session Setups', accent: 'cyan' },
  { symbol: 'V75', market: 'Synthetic Index', focus: 'Strict Risk-Reward Entries', accent: 'violet' },
  { symbol: 'GBPUSD', market: 'Forex Major', focus: 'Institutional Order Blocks', accent: 'violet' },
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
    id: 'jump-100',
    instrument: 'JUMP 100',
    marketType: 'Synthetic Index',
    orderType: 'BUY LIMIT',
    entry: '84,210.00',
    stopLoss: '83,890.00',
    takeProfit: '85,170.00',
    rr: '1 : 3.0',
    rationale: 'Discount demand zone after liquidity sweep — wait for level, never chase.',
  },
  {
    id: 'xau-usd',
    instrument: 'XAUUSD',
    marketType: 'Gold Spot',
    orderType: 'SELL LIMIT',
    entry: '2,918.50',
    stopLoss: '2,926.00',
    takeProfit: '2,894.00',
    rr: '1 : 3.2',
    rationale: 'NY session supply rejection with defined invalidation and partial scale-out.',
  },
  {
    id: 'btc-usd',
    instrument: 'BTCUSD',
    marketType: 'Bitcoin',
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
      'Overtrading destroys accounts faster than bad analysis. We teach traders to wait for high-probability zones and sit comfortably on their hands when structure is unclear.',
  },
  {
    code: '02',
    title: 'Limit-Order Sniper Entries',
    description:
      'Instead of chasing impulsive candles, every setup emphasizes structured Buy Limit and Sell Limit levels with pre-defined Stop Loss and Take Profit targets.',
  },
  {
    code: '03',
    title: 'From Chats to Cash',
    description:
      'Clear communication turns market noise into repeatable execution. Move from group discussions and daily chart breakdowns to disciplined account growth.',
  },
];

export const PATHS = [
  {
    id: 'traders',
    badge: 'PATH 01 · ACTIVE EXECUTION',
    title: 'For Traders',
    subtitle:
      'Built for Forex, Bitcoin, and Synthetic Index traders seeking structured setups, real discipline, and guided execution.',
    accent: 'cyan' as const,
    features: [
      'Free daily signals across Forex, Gold (XAUUSD), Bitcoin & Jump 100',
      'Sniper-level Buy Limit & Sell Limit entry zones with clear SL / TP',
      '1-on-1 mentorship & chart breakdown guidance from The Watcher',
      'Risk management & anti-overtrading discipline built into every call',
      'Direct WhatsApp onboarding & community market commentary',
    ],
    ctaLabel: 'Start Trading via WhatsApp',
    ctaHref: BRAND.whatsappTraderUrl,
    secondaryLabel: 'Claim Free Signals Form',
    secondaryHref: '#get-signals',
  },
  {
    id: 'affiliates',
    badge: 'PATH 02 · PARTNER REVENUE',
    title: 'For Affiliates',
    subtitle:
      'Turn your network into recurring revenue without staring at charts all day—backed by The Watcher’s trading ecosystem.',
    accent: 'violet' as const,
    features: [
      'Earn recurring revenue share commissions from referred traders',
      'Build & scale your own community network with proven onboarding',
      'No personal chart-watching or active trading required to earn',
      'Access plug-and-play content, funnel guidance & WhatsApp support',
      'Transparent partner path built for long-term recurring income',
    ],
    ctaLabel: 'Join as an Affiliate Partner',
    ctaHref: BRAND.whatsappAffiliateUrl,
    secondaryLabel: 'Request Partner Brief',
    secondaryHref: '#get-signals',
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Connect & Choose Your Path',
    detail:
      'Reach out directly on WhatsApp (+263 71 168 0162) or submit your details below to pick the Trader track, the Affiliate track, or both.',
  },
  {
    step: '02',
    title: 'Complete Guided Onboarding',
    detail:
      'Receive step-by-step setup instructions, order-type essentials (Buy Limit / Sell Limit), and risk sizing rules before placing a single trade.',
  },
  {
    step: '03',
    title: 'Execute With Precision or Earn',
    detail:
      'Follow structured market setups with defined invalidation levels—or onboard traders into the ecosystem and build recurring partner commissions.',
  },
];

export type ResultCategory = 'All' | 'XAUUSD' | 'Synthetic' | 'BTCUSD';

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
    instrument: 'Jump 100 Index',
    category: 'Synthetic',
    direction: 'SELL LIMIT',
    session: 'Intraday Structure · 2026',
    outcome: '+$508.70',
    rr: '1 : 2.8',
    pipsOrPoints: 'Clean Reject',
    summary:
      'High-volatility Jump 100 expansion tagged the upper imbalance zone cleanly with zero drawdown beyond invalidation.',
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
      'My confidence in trading has improved massively. Learning when NOT to click buy—living by "A No Trade is a good trade"—saved my account.',
    author: 'Tafadzwa G.',
    role: 'Forex & Gold Trader · Harare',
    initials: 'TG',
  },
  {
    quote:
      'The signals are structured and easy to follow. Having exact Buy Limit entries, Stop Loss, and Take Profit removes all the guesswork.',
    author: 'Karen M.',
    role: 'Synthetic Indices Member',
    initials: 'KM',
  },
  {
    quote:
      'The revenue share model makes long-term sense. I started following the community and now earn consistently by onboarding new traders.',
    author: 'Liberty M.',
    role: 'Trader & Affiliate Partner',
    initials: 'LM',
  },
];

export const FAQS = [
  {
    q: 'Are the daily trading signals really free?',
    a: 'Yes. Join via WhatsApp (+263 71 168 0162) or submit your email in the signup section below to receive onboarding steps for free daily setups and market commentary.',
  },
  {
    q: 'Which markets does The Watcher focus on?',
    a: 'We cover major Forex pairs (EURUSD, GBPUSD), Gold (XAUUSD), Bitcoin (BTCUSD), and Synthetic Indices such as Jump 100 and Volatility 75.',
  },
  {
    q: 'What does "A No Trade is a good trade" mean?',
    a: 'Capital preservation comes first. If the market does not reach our pre-planned Buy Limit or Sell Limit zone cleanly, we stay out rather than forcing low-quality entries.',
  },
  {
    q: 'How does the Affiliate Revenue Share path work?',
    a: 'Affiliates earn recurring commission from trading volume generated by traders they introduce to the ecosystem—no active chart trading required. Message our WhatsApp desk for full partner terms.',
  },
  {
    q: 'Can I join from outside Zimbabwe?',
    a: 'Yes. While The Watcher is headquartered in Harare, Zimbabwe, our signals, mentorship, and affiliate partnership are accessible globally across major market sessions.',
  },
];
