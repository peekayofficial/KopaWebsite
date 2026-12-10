import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import { AFFILIATE_BENEFITS, AFFILIATE_STEPS, BRAND } from '../data/siteData';
import { Navbar } from './Navbar';
import { FooterAndConcierge } from './FooterAndConcierge';

export const AffiliatesWindowPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#05070E] text-[#F1F5FF]">
      <Navbar isSubPage registerHref={BRAND.affiliateLink} />

      <main>
        {/* Top Banner */}
        <section className="relative overflow-hidden border-b border-slate-300/10 bg-[#05070E] py-14 sm:py-20">
          <div
            className="pointer-events-none absolute -top-32 right-1/3 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[130px]"
            aria-hidden="true"
          />
          <div className="bg-cyber-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <a
              href="?"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300/15 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-violet-400/40 hover:text-violet-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to {BRAND.name} Home
            </a>

            <div className="mt-7 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/12 px-3.5 py-1.5 font-mono text-xs font-semibold text-violet-200 uppercase">
                <Users className="h-3.5 w-3.5 text-violet-400" />
                For Affiliates · Partner Revenue Share
              </div>

              <h1 className="mt-5 font-display text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl">
                Start Earning as an{' '}
                <span className="bg-gradient-to-r from-violet-400 via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                  Affiliate Partner.
                </span>
              </h1>

              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                Partner with <strong className="text-white">{BRAND.name}</strong> ({BRAND.domain})
                and earn recurring commissions by introducing traders to the platform—
                <span className="text-violet-300 font-semibold">no trading required</span>.
              </p>
            </div>

            {/* Steps before the link */}
            <div className="mt-10 rounded-2xl border border-violet-400/25 bg-[#0B1020]/90 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <span className="font-mono text-xs tracking-widest text-violet-400 uppercase">
                    How Affiliate Earning Works
                  </span>
                  <h2 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                    Click on the link below, register, complete verification, advertise your link
                    and earn
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  No Trading Required
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {AFFILIATE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl border border-slate-300/10 bg-[#05070E]/80 p-5"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-violet-500/20 font-mono text-xs font-bold text-violet-300">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-violet-400/25 bg-[#05070E]/80 p-4 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    Official Affiliate Link
                  </span>
                  <a
                    href={BRAND.affiliateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block break-all font-mono text-xs font-semibold text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200"
                  >
                    {BRAND.affiliateLink}
                  </a>
                </div>
                <a
                  href={BRAND.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-violet-500 px-4 py-2.5 text-xs font-bold text-white transition-all hover:brightness-110"
                >
                  Open Affiliate Link
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Affiliate Benefits */}
        <section className="border-b border-slate-300/10 bg-[#070B16] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
                Partner Advantages
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
                Why Join the Market Watch Affiliate Program
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {AFFILIATE_BENEFITS.map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-2xl border border-slate-300/12 bg-[#0B1020] p-7 transition-colors hover:border-violet-400/40"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-violet-400" />
                    <h3 className="font-display text-xl font-bold text-white">{benefit.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Registration CTA with Customer Link */}
        <section className="border-b border-slate-300/10 bg-[#05070E] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-violet-400/30 bg-gradient-to-b from-[#161430] to-[#080C18] p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-12">
              <span className="font-mono text-xs font-semibold tracking-widest text-violet-300 uppercase">
                Partner Registration
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-4xl">
                Register, Verify, Advertise Your Link &amp; Earn
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Click the link below to register your account, complete verification, advertise your
                link, and earn commissions—no trading required.
              </p>

              <div className="mt-8 flex flex-col items-center gap-4">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={BRAND.affiliateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-violet-500 px-8 py-4 text-sm font-bold text-white shadow-[0_0_32px_rgba(139,92,246,0.3)] transition-all hover:scale-[1.02] hover:brightness-110 sm:text-base"
                  >
                    Register &amp; Start Earning
                    <ArrowUpRight className="h-5 w-5" />
                  </a>
                  <a
                    href={BRAND.whatsappAffiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300/20 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <MessageCircle className="h-4 w-4 text-cyan-400" />
                    Message Partner Desk
                  </a>
                </div>
                <a
                  href={BRAND.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-mono text-xs text-violet-300 underline decoration-violet-400/40 underline-offset-4 hover:text-violet-200"
                >
                  {BRAND.affiliateLink}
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
