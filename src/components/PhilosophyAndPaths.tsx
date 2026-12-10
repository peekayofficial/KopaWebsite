import React from 'react';
import { ArrowUpRight, Check, Layers, Users, Waypoints } from 'lucide-react';
import { BRAND, HOW_IT_WORKS, PATHS, PHILOSOPHY_PILLARS } from '../data/siteData';

export const PhilosophyAndPaths: React.FC = () => {
  return (
    <>
      {/* Brand Philosophy Section */}
      <section id="philosophy" className="border-b border-slate-300/10 bg-[#05070E] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
                The Market Watch Code
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built on Patience, Not Impulse.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              Most signal groups push constant noise. We treat attention as capital—waiting for
              the chart to come to our levels before risking a cent.
            </p>
          </div>

          {/* 3-Column Architectural Grid with 1px hairlines */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-slate-300/10 border border-slate-300/10 bg-[#0B1020]/60 md:grid-cols-3 md:divide-x md:divide-y-0 rounded-2xl overflow-hidden">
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

      {/* Dual-Path Offer Section (Traders + Affiliates) */}
      <section id="paths" className="relative border-b border-slate-300/10 bg-[#070B16] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs tracking-widest text-violet-400 uppercase">
              Two Ways to Grow
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Trade With Precision — Or Earn as a Partner.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Whether you execute charts daily or build communities, Market Watch gives you a
              clear, structured track.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {PATHS.map((path) => {
              const isCyan = path.accent === 'cyan';
              return (
                <article
                  key={path.id}
                  className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-colors sm:p-10 ${
                    isCyan
                      ? 'border-cyan-400/25 bg-gradient-to-b from-[#0E182B] to-[#080C18]'
                      : 'border-violet-400/25 bg-gradient-to-b from-[#131229] to-[#080C18]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${
                          isCyan ? 'text-cyan-300' : 'text-violet-300'
                        }`}
                      >
                        {path.badge}
                      </span>
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          isCyan
                            ? 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                            : 'border-violet-400/30 bg-violet-400/10 text-violet-300'
                        }`}
                      >
                        {isCyan ? <Layers className="h-5 w-5" /> : <Users className="h-5 w-5" />}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                      {path.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {path.subtitle}
                    </p>

                    <ul className="mt-7 space-y-3.5 border-t border-slate-300/10 pt-6">
                      {path.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3 text-sm text-slate-200">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isCyan ? 'text-cyan-400' : 'text-violet-400'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 space-y-3 pt-2">
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <a
                        href={path.ctaHref}
                        target={path.openInNewWindow ? '_blank' : undefined}
                        rel={path.openInNewWindow ? 'noopener noreferrer' : undefined}
                        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-all hover:brightness-110 ${
                          isCyan
                            ? 'bg-cyan-400 text-[#05070E] shadow-[0_0_24px_rgba(34,211,238,0.2)]'
                            : 'bg-violet-500 text-white shadow-[0_0_24px_rgba(139,92,246,0.25)]'
                        }`}
                      >
                        {path.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <a
                        href={path.secondaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-xl border border-slate-300/15 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-300/35 hover:text-white"
                      >
                        {path.secondaryLabel}
                      </a>
                    </div>
                    {!isCyan && (
                      <div className="rounded-xl border border-violet-400/25 bg-[#05070E]/75 px-4 py-3 text-xs">
                        <span className="block font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                          Direct Affiliate Registration Link
                        </span>
                        <a
                          href={BRAND.affiliateLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1.5 break-all font-mono text-xs font-semibold text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200"
                        >
                          {BRAND.affiliateLink}
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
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
            <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-400">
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
                  <div className="h-px flex-1 bg-gradient-to-r from-cyan-400/30 to-transparent ml-4" />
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
