import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Crosshair, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND, SIGNAL_BLUEPRINTS } from '../data/siteData';

export const HeroSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState(SIGNAL_BLUEPRINTS[0].id);
  const [imgError, setImgError] = useState(false);
  const activeSignal =
    SIGNAL_BLUEPRINTS.find((item) => item.id === selectedId) ?? SIGNAL_BLUEPRINTS[0];

  return (
    <section className="relative overflow-hidden border-b border-slate-300/10 bg-[#05070E]">
      {/* Controlled atmospheric radial highlights */}
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-1/4 h-[460px] w-[460px] translate-x-1/3 rounded-full bg-violet-600/12 blur-[140px]"
        aria-hidden="true"
      />
      <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 md:py-22 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Editorial Positioning */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-cyan-200">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22D3EE]" />
            <span className="font-mono tracking-wide uppercase">
              {BRAND.name} · {BRAND.subtitle}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl leading-[1.06] font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.55rem]">
            Sharp Setups. Global Markets.{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-slate-100 to-violet-400 bg-clip-text text-transparent">
              Trade With Edge.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Join <strong className="font-semibold text-white">{BRAND.name}</strong> and trade{' '}
            <span className="text-cyan-300">
              Forex Pairs, Commodities, Derived Indices, Stocks &amp; Crypto
            </span>{' '}
            all in the same place—backed by beginner trading guides and disciplined market levels.
          </p>

          {/* Signature Quote Callout */}
          <div className="mt-6 flex items-center gap-3 border-l-2 border-amber-400/80 bg-white/[0.02] py-2.5 pr-4 pl-4">
            <ShieldCheck className="h-5 w-5 shrink-0 text-amber-400" />
            <p className="font-mono text-xs tracking-wide text-slate-200 sm:text-sm">
              &ldquo;{BRAND.motto}&rdquo;{' '}
              <span className="text-slate-400">— Capital preservation first.</span>
            </p>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="?view=traders"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-6 py-3.5 text-sm font-bold text-[#05070E] shadow-[0_0_32px_rgba(34,211,238,0.25)] transition-all hover:scale-[1.01] hover:brightness-110"
            >
              For Trading — Markets &amp; PDFs
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={BRAND.weltradeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-6 py-3.5 text-sm font-semibold text-cyan-200 transition-colors hover:border-cyan-400/60 hover:bg-cyan-400/20"
            >
              For Traders (Weltrade)
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300/20 bg-[#0B1020]/90 px-5 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:bg-[#11182E]"
            >
              <MessageCircle className="h-4 w-4 text-cyan-400" />
              WhatsApp
            </a>
          </div>

          {/* Crisp Metrics / Credibility Strip */}
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-300/10 pt-6 sm:gap-8">
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                Order Precision
              </dt>
              <dd className="mt-1 font-display text-lg font-bold text-slate-50 sm:text-xl">
                Limit Setups
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                Multi-Asset
              </dt>
              <dd className="mt-1 font-display text-lg font-bold text-cyan-300 sm:text-xl">
                All In One Place
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                Desk Hours
              </dt>
              <dd className="mt-1 font-display text-lg font-bold text-violet-300 sm:text-xl">
                Always Open
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Column: NextGen Watcher Logo Emblem + Interactive Trade Blueprint */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-slate-300/15 bg-[#0B1020]/90 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            {/* Artwork Header */}
            <div className="relative aspect-[5/4] w-full overflow-hidden border-b border-slate-300/10 bg-[#05070E]">
              {!imgError ? (
                <img
                  src={BRAND.logoSrc}
                  alt="NextGen Watcher official logo emblem"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1020] via-[#131B36] to-[#05070E] p-8 text-center">
                  <Crosshair className="h-12 w-12 text-cyan-400/80" />
                  <p className="mt-3 font-display text-lg font-semibold text-slate-200">
                    {BRAND.name}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-400">{BRAND.tagline}</p>
                </div>
              )}

              {/* Subtle gradient scrim into terminal panel */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1020] via-[#0B1020]/60 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300/20 bg-[#05070E]/92 px-2.5 py-1 font-mono text-[10px] tracking-wider text-slate-200 uppercase">
                  <Sparkles className="h-3 w-3 shrink-0 text-amber-400" />
                  {BRAND.name}
                </span>
                <span className="whitespace-nowrap rounded-md border border-cyan-400/35 bg-[#061824]/92 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-300">
                  SAMPLE SETUP FORMAT
                </span>
              </div>
            </div>

            {/* Interactive Signal Blueprint Switcher */}
            <div className="p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase sm:text-[11px]">
                  Inspect Setup
                </span>
                <div className="flex gap-1.5" role="tablist" aria-label="Sample setup instruments">
                  {SIGNAL_BLUEPRINTS.map((bp) => {
                    const active = bp.id === activeSignal.id;
                    return (
                      <button
                        key={bp.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedId(bp.id)}
                        className={`whitespace-nowrap rounded-md px-2 py-1 font-mono text-[10px] font-medium transition-colors sm:px-2.5 sm:text-[11px] ${
                          active
                            ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/50'
                            : 'bg-white/[0.04] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {bp.instrument}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-slate-300/10 bg-[#05070E]/75 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="whitespace-nowrap font-display text-base font-bold text-white">
                        {activeSignal.instrument}
                      </span>
                      <span className="whitespace-nowrap font-mono text-[11px] text-slate-400">
                        · {activeSignal.marketType}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 whitespace-nowrap rounded px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      activeSignal.orderType === 'BUY LIMIT'
                        ? 'bg-cyan-400/15 text-cyan-300'
                        : 'bg-violet-500/20 text-violet-300'
                    }`}
                  >
                    {activeSignal.orderType}
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-3 gap-2 border-y border-slate-300/10 py-3 font-mono text-xs">
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase">Entry Zone</span>
                    <span className="mt-0.5 block font-semibold text-slate-100">
                      {activeSignal.entry}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase">Stop Loss</span>
                    <span className="mt-0.5 block font-semibold text-rose-400">
                      {activeSignal.stopLoss}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase">Take Profit</span>
                    <span className="mt-0.5 block font-semibold text-emerald-400">
                      {activeSignal.takeProfit}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-start justify-between gap-3 text-xs">
                  <p className="leading-relaxed text-slate-300">{activeSignal.rationale}</p>
                  <span className="shrink-0 rounded border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
                    R:R {activeSignal.rr}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
