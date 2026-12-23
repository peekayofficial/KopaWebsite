import React from 'react';
import { BRAND } from '../data/siteData';
import { WatcherMark } from './Navbar';

export const FooterAndConcierge: React.FC<{ isSubPage?: boolean }> = ({
  isSubPage = false,
}) => {
  const homeAnchor = (hash: string) => (isSubPage ? `/${hash}` : hash);
  return (
    <footer className="bg-[#04060B] py-14 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-slate-300/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <WatcherMark className="h-8 w-8" />
              <div>
                <div className="font-display text-base font-bold tracking-wider text-white uppercase">
                  {BRAND.name}
                </div>
                <div className="font-mono text-[10px] tracking-wider text-cyan-400">
                  {BRAND.subtitle}
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {BRAND.tagline} Trade Forex Pairs, Commodities, Derived Indices, Stocks &amp; Crypto
              in one unified Weltrade account.
            </p>
            <p className="mt-3 font-mono text-xs text-amber-300/95">
              &ldquo;{BRAND.motto}&rdquo;
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Navigation
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href="?view=traders"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300"
                >
                  For Trading (Markets &amp; PDFs)
                </a>
              </li>
              <li>
                <a
                  href={BRAND.weltradeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300"
                >
                  For Traders (Weltrade)
                </a>
              </li>
              <li>
                <a href={homeAnchor('#how-it-works')} className="hover:text-cyan-300">
                  How It Works
                </a>
              </li>
              <li>
                <a href={homeAnchor('#results')} className="hover:text-cyan-300">
                  Trading Results
                </a>
              </li>
              <li>
                <a href={homeAnchor('#faq')} className="hover:text-cyan-300">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Connect
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300"
                >
                  WhatsApp: {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="break-all hover:text-cyan-300">
                  Email: {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.socials.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300"
                >
                  Facebook: {BRAND.socials.facebook.handle}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300"
                >
                  Instagram: {BRAND.socials.instagram.handle}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.socials.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300"
                >
                  TikTok: {BRAND.socials.tiktok.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          <p className="text-xs leading-relaxed text-slate-400">
            <strong className="text-slate-200">Risk Disclosure:</strong> Trading Forex, CFDs,
            Cryptocurrencies, and Synthetic Indices involves substantial risk of loss and is not
            suitable for every investor. All setups, chart ideas, and educational commentary shared
            by {BRAND.name} are for informational and educational purposes only and do not
            constitute financial advice. Never trade with money you cannot afford to lose.
          </p>
          <div className="flex flex-col justify-between gap-2 text-xs text-slate-400 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
            <span className="font-mono text-[11px] text-slate-400">
              Harare, Zimbabwe · Trading Education &amp; Market Analysis
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
