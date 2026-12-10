import React, { useState } from 'react';
import { TrendingUp, Quote } from 'lucide-react';
import {
  TESTIMONIALS,
  TRADE_RESULTS,
  type ResultCategory,
  type TradeResultCase,
} from '../data/siteData';

const CATEGORIES: ResultCategory[] = ['All', 'XAUUSD', 'Synthetic', 'BTCUSD'];

const SparklineChart: React.FC<{ points: number[]; positive?: boolean }> = ({
  points,
  positive = true,
}) => {
  const width = 220;
  const height = 54;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const coords = points.map((val, idx) => {
    const x = (idx / (points.length - 1)) * width;
    const y = height - ((val - min) / range) * (height - 10) - 5;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const linePath = `M ${coords.join(' L ')}`;
  const areaPath = `${linePath} L ${width},${height} L 0,${height} Z`;
  const stroke = positive ? '#22D3EE' : '#8B5CF6';
  const fillId = `grad-${points.join('-')}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-14 w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${fillId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const ResultCard: React.FC<{ item: TradeResultCase }> = ({ item }) => {
  const isBuy = item.direction === 'BUY LIMIT';
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-300/12 bg-[#0B1020] p-6 transition-colors hover:border-cyan-400/35">
      <div>
        <div className="flex min-h-[3.5rem] items-start justify-between gap-2.5">
          <div className="min-w-0">
            <span className="block truncate font-mono text-[11px] text-slate-400">
              {item.session}
            </span>
            <h3 className="mt-1 truncate font-display text-base font-bold text-white sm:text-lg">
              {item.instrument}
            </h3>
          </div>
          <span
            className={`shrink-0 whitespace-nowrap rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
              isBuy ? 'bg-cyan-400/15 text-cyan-300' : 'bg-violet-500/20 text-violet-300'
            }`}
          >
            {item.direction}
          </span>
        </div>

        <div className="mt-4 rounded-xl border border-slate-300/10 bg-[#05070E]/70 p-3.5">
          <SparklineChart points={item.sparkline} positive={isBuy} />
        </div>

        <p className="mt-4 text-xs leading-relaxed text-slate-300 sm:text-sm">{item.summary}</p>
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-300/10 pt-4 font-mono">
        <div>
          <dt className="text-[10px] text-slate-400 uppercase">Result</dt>
          <dd className="mt-0.5 text-sm font-bold text-emerald-400">{item.outcome}</dd>
        </div>
        <div>
          <dt className="text-[10px] text-slate-400 uppercase">Risk:Reward</dt>
          <dd className="mt-0.5 text-sm font-semibold text-amber-300">{item.rr}</dd>
        </div>
        <div>
          <dt className="text-[10px] text-slate-400 uppercase">Move</dt>
          <dd className="mt-0.5 text-sm font-semibold text-slate-200">{item.pipsOrPoints}</dd>
        </div>
      </dl>
    </article>
  );
};

export const ResultsAndProof: React.FC = () => {
  const [filter, setFilter] = useState<ResultCategory>('All');

  const visibleResults =
    filter === 'All' ? TRADE_RESULTS : TRADE_RESULTS.filter((r) => r.category === filter);

  return (
    <>
      {/* Trading Results Showcase */}
      <section id="results" className="border-b border-slate-300/10 bg-[#070B16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
                Execution Archive
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Recent Trading Results
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-300">
                Structured limit entries across Gold (XAUUSD), Synthetic Indices (Jump 100), and
                Bitcoin—tracked with clear risk-to-reward discipline.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter trading results by market"
            >
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                      active
                        ? 'bg-cyan-400 text-[#05070E] font-bold'
                        : 'border border-slate-300/15 bg-[#0B1020] text-slate-300 hover:border-cyan-400/40 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {visibleResults.map((item) => (
              <ResultCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
            <TrendingUp className="h-4 w-4 shrink-0 text-amber-400" />
            <span>
              Past trade results illustrate setup execution and do not guarantee future performance.
              Always size positions responsibly.
            </span>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-b border-slate-300/10 bg-[#05070E] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-widest text-violet-400 uppercase">
              Community Feedback
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What Our Traders &amp; Partners Say
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.author}
                className="flex flex-col justify-between rounded-2xl border border-slate-300/12 bg-[#0B1020]/75 p-7"
              >
                <div>
                  <Quote className="h-6 w-6 text-cyan-400/70" aria-hidden="true" />
                  <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 flex items-center gap-3 border-t border-slate-300/10 pt-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-400/35 bg-violet-500/15 font-mono text-xs font-bold text-violet-200">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-white">{t.author}</div>
                    <div className="font-mono text-[11px] text-slate-400">{t.role}</div>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
