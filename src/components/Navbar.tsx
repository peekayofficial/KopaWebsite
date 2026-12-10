import React, { useState } from 'react';
import { Menu, X, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/siteData';

const NAV_LINKS = [
  { label: 'For Traders', href: '?view=traders', external: true },
  { label: 'Affiliates', href: '?view=affiliates', external: true },
  { label: 'How It Works', href: '#how-it-works', external: false },
  { label: 'Results', href: '#results', external: false },
  { label: 'FAQ', href: '#faq', external: false },
];

export const WatcherMark: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <div
    className={`overflow-hidden rounded-xl border border-cyan-400/45 bg-[#0B1020] shadow-[0_0_18px_rgba(34,211,238,0.2)] ${className}`}
  >
    <img
      src={BRAND.logoSrc}
      alt={`${BRAND.name} Bitcoin Logo`}
      className="h-full w-full object-cover object-center"
    />
  </div>
);

export const Navbar: React.FC<{ isSubPage?: boolean; registerHref?: string }> = ({
  isSubPage = false,
  registerHref = BRAND.derivLink,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const resolveHref = (item: (typeof NAV_LINKS)[number]) => {
    if (!item.external && isSubPage) {
      return `/${item.href}`;
    }
    return item.href;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-300/10 bg-[#05070E]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href={isSubPage ? '?' : '#'}
          className="group flex min-w-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 sm:gap-3"
        >
          <WatcherMark className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10" />
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-display text-sm font-bold tracking-wider text-slate-50 uppercase sm:text-base">
              {BRAND.name}
            </span>
            <span className="truncate font-mono text-[9px] tracking-tight text-cyan-400/95 sm:text-[10px] sm:tracking-wider">
              {BRAND.domain}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={resolveHref(item)}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300/15 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <MessageCircle className="h-3.5 w-3.5 text-cyan-400" />
            WhatsApp Desk
          </a>
          <a
            href={isSubPage ? registerHref : '#get-signals'}
            target={isSubPage ? '_blank' : undefined}
            rel={isSubPage ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 text-xs font-bold text-[#05070E] shadow-[0_0_24px_rgba(34,211,238,0.22)] transition-all hover:brightness-110"
          >
            {isSubPage ? 'Register Now' : 'Get Free Signals'}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 md:hidden">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-2 py-1.5 text-[11px] font-semibold text-cyan-200"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300/15 p-2 text-slate-300 hover:text-white"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-300/10 bg-[#080C18] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={resolveHref(item)}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-300/10 pt-3">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-4 py-2.5 text-sm font-semibold text-cyan-200"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp ({BRAND.phoneDisplay})
              </a>
              <a
                href={isSubPage ? registerHref : '#get-signals'}
                target={isSubPage ? '_blank' : undefined}
                rel={isSubPage ? 'noopener noreferrer' : undefined}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2.5 text-sm font-bold text-[#05070E]"
              >
                {isSubPage ? 'Register Now' : 'Get Free Signals'}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
