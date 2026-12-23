import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { BEGINNER_MATERIALS, BRAND, TRADABLE_MARKETS, TRADER_STEPS } from '../data/siteData';
import { Navbar } from './Navbar';
import { FooterAndConcierge } from './FooterAndConcierge';

export const TradersWindowPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#05070E] text-[#F1F5FF]">
      <Navbar isSubPage />

      <main>
        {/* Top Hero Banner */}
        <section className="relative overflow-hidden border-b border-slate-300/10 bg-[#05070E] py-14 sm:py-20">
          <div
            className="pointer-events-none absolute -top-32 left-1/3 h-[420px] w-[420px] rounded-full bg-cyan-500/12 blur-[120px]"
            aria-hidden="true"
          />
          <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="?"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300/15 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to {BRAND.name} Home
              </a>
              <a
                href="#beginner-materials"
                className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-400/60"
              >
                <Download className="h-3.5 w-3.5 text-cyan-400" />
                Beginner Trading Materials (PDFs)
              </a>
            </div>

            <div className="mt-7 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-cyan-200 uppercase">
                <Layers className="h-3.5 w-3.5 text-cyan-400" />
                For Traders · Weltrade Multi-Asset Access
              </div>

              <h1 className="mt-5 font-display text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl">
                Register and Trade{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-slate-100 to-violet-400 bg-clip-text text-transparent">
                  All These in the Same Place.
                </span>
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                With <strong className="text-white">{BRAND.name}</strong> and{' '}
                <strong className="text-cyan-300">Weltrade</strong>, one verified account unlocks{' '}
                <span className="text-cyan-300">
                  Forex Pairs, Commodities, Derived Indices, Stocks, Stock Indices, and Crypto
                </span>{' '}
                in a single trading terminal.
              </p>
            </div>

            {/* Steps before the link */}
            <div className="mt-10 rounded-2xl border border-cyan-400/25 bg-[#0B1020]/90 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
                    How to Get Started
                  </span>
                  <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    Click on the Weltrade link below, register, complete verification and trade
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-300">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  1 Account · All Markets
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {TRADER_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl border border-slate-300/10 bg-[#05070E]/80 p-5"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-cyan-400/15 font-mono text-xs font-bold text-cyan-300">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Markets Grid with Customer Pictures Underneath Each Heading */}
        <section className="border-b border-slate-300/10 bg-[#070B16] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-widest text-violet-400 uppercase">
                Available Instruments
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
                Everything You Can Trade in One Account
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                No juggling separate brokers or apps—register once on Weltrade and trade every
                market category below from one place.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {TRADABLE_MARKETS.map((market) => {
                const badgeStyle =
                  market.accent === 'cyan'
                    ? 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                    : market.accent === 'violet'
                      ? 'border-violet-400/30 bg-violet-400/10 text-violet-300'
                      : 'border-amber-400/30 bg-amber-400/10 text-amber-300';

                return (
                  <article
                    key={market.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-300/12 bg-[#0B1020] p-6 transition-colors hover:border-cyan-400/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-white">
                          {market.heading}
                        </h3>
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${badgeStyle}`}
                        >
                          Same Account
                        </span>
                      </div>

                      <p className="mt-1.5 font-mono text-xs text-cyan-300/90">
                        {market.instruments}
                      </p>

                      {/* Picture underneath the heading */}
                      <div className="mt-4 overflow-hidden rounded-xl border border-slate-300/15 bg-white p-3">
                        <img
                          src={market.image}
                          alt={`${market.heading} — ${market.instruments}`}
                          className="mx-auto aspect-square w-full max-w-[320px] object-contain"
                          loading="lazy"
                        />
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-300">
                        {market.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Beginner Trading Materials (PDF Downloads) */}
        <section
          id="beginner-materials"
          className="border-b border-slate-300/10 bg-[#05070E] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
                  Education Library
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
                  Beginner Trading Materials (PDF)
                </h2>
                <p className="mt-2 text-sm text-slate-300 sm:text-base">
                  Download starter trading guides prepared for new {BRAND.name} traders before
                  placing live orders.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-slate-400">
                <BookOpen className="h-4 w-4 text-cyan-400" />
                Free Beginner Resources
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {BEGINNER_MATERIALS.map((doc) => (
                <article
                  key={doc.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-300/12 bg-[#0B1020] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                        <FileText className="h-5 w-5" />
                      </span>
                      <span className="rounded-md border border-slate-300/15 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300 uppercase">
                        {doc.level}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white sm:text-xl">
                      {doc.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-cyan-300/90">{doc.meta}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{doc.description}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-300/10 pt-4">
                    <a
                      href={doc.fileUrl}
                      download={doc.fileName}
                      className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-xs font-bold text-[#05070E] transition-all hover:brightness-110"
                    >
                      <Download className="h-4 w-4" />
                      Download PDF
                    </a>
                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300/20 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      Read in Browser
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Registration CTA with Weltrade Link */}
        <section className="border-b border-slate-300/10 bg-[#070B16] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-b from-[#0E192E] to-[#080C18] p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-12">
              <span className="font-mono text-xs font-semibold tracking-widest text-cyan-300 uppercase">
                Ready to Start Trading on Weltrade?
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-4xl">
                Register and Trade All Markets in the Same Place
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Follow the steps: click on the Weltrade link below, register your account, complete
                verification, and start trading Forex Pairs, Commodities, Derived Indices, Stocks,
                and Crypto from one place.
              </p>

              <ul className="mx-auto mt-6 flex max-w-lg flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-200">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                  1. Click Link
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                  2. Register
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                  3. Complete Verification
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-cyan-400" />
                  4. Trade
                </li>
              </ul>

              <div className="mt-8 flex flex-col items-center gap-3">
                <a
                  href={BRAND.weltradeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-8 py-4 text-sm font-bold text-[#05070E] shadow-[0_0_32px_rgba(34,211,238,0.28)] transition-all hover:scale-[1.02] hover:brightness-110 sm:text-base"
                >
                  Register on Weltrade &amp; Trade Now
                  <ArrowUpRight className="h-5 w-5" />
                </a>
                <a
                  href={BRAND.weltradeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-mono text-xs text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
                >
                  {BRAND.weltradeLink}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterAndConcierge isSubPage />
    </div>
  );
};
