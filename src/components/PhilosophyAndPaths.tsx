import React from 'react';
import { ArrowUpRight, Check, Layers, Waypoints } from 'lucide-react';
import { BRAND, HOW_IT_WORKS, PHILOSOPHY_PILLARS, TRADER_PATH } from '../data/siteData';

export const PhilosophyAndPaths: React.FC = () => {
  return (
    <>
      {/* Brand Philosophy Section */}
      <section id="philosophy" className="border-b border-slate-300/10 bg-[#05070E] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
                The {BRAND.name} Code
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built on Patience, Not Impulse.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Most groups push constant noise. We treat attention as capital—waiting for the chart
              to come to our levels before risking a cent.
            </p>
          </div>

          {/* 3-Column Architectural Grid with 1px hairlines */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-slate-300/10 overflow-hidden rounded-2xl border border-slate-300/10 bg-[#0B1020]/60 md:grid-cols-3 md:divide-x md:divide-y-0">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div key={pillar.code} className="p-7 sm:p-8">
                <span className="font-mono text-xs font-semibold text-violet-400">
                  {pillar.code}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-slate-50">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Traders Offer Section */}
      <section id="paths" className="relative border-b border-slate-300/10 bg-[#070B16] py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              Unified Multi-Market Desk
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Trade All Global Markets in One Place.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Open the For Trading guide to explore every tradable asset class and beginner PDF
              resources, or register directly with Weltrade.
            </p>
          </div>

          <article className="mt-12 rounded-2xl border border-cyan-400/25 bg-gradient-to-b from-[#0E182B] to-[#080C18] p-8 sm:p-10">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                {TRADER_PATH.badge}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                <Layers className="h-5 w-5" />
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {TRADER_PATH.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {TRADER_PATH.subtitle}
                </p>

                <ul className="mt-6 space-y-3 border-t border-slate-300/10 pt-6">
                  {TRADER_PATH.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-slate-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 rounded-xl border border-slate-300/10 bg-[#05070E]/75 p-5 lg:col-span-5">
                <a
                  href={TRADER_PATH.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3.5 text-sm font-bold text-[#05070E] shadow-[0_0_24px_rgba(34,211,238,0.2)] transition-all hover:brightness-110"
                >
                  {TRADER_PATH.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={TRADER_PATH.weltradeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-5 py-3.5 text-sm font-semibold text-cyan-200 transition-colors hover:border-cyan-400/60 hover:bg-cyan-400/20"
                >
                  {TRADER_PATH.weltradeLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={TRADER_PATH.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-300/35 hover:text-white"
                >
                  {TRADER_PATH.whatsappLabel}
                </a>

                <div className="mt-1 border-t border-slate-300/10 pt-3">
                  <span className="block font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    Official Weltrade Trader Link
                  </span>
                  <a
                    href={BRAND.weltradeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 break-all font-mono text-[11px] text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
                  >
                    {BRAND.weltradeLink}
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* How It Works Flow */}
      <section id="how-it-works" className="border-b border-slate-300/10 bg-[#05070E] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
                Onboarding Flow
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                How Getting Started Works
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
              <Waypoints className="h-4 w-4 text-violet-400" />
              Direct Human Onboarding via Harare Desk
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-300/10 bg-[#0B1020]/70 p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 font-mono text-xs font-bold text-cyan-300">
                    {item.step}
                  </span>
                  <div className="ml-4 h-px flex-1 bg-gradient-to-r from-cyan-400/30 to-transparent" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
