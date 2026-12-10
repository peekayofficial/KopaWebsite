import React, { useState } from 'react';
import { Menu, X, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Paths', href: '#paths' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Results', href: '#results' },
  { label: 'FAQ', href: '#faq' },
];

export const WatcherMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="1"
      y="1"
      width="38"
      height="38"
      rx="10"
      fill="#0B1020"
      stroke="url(#watcher-border)"
      strokeWidth="1.5"
    />
    <path
      d="M8 20C11.2 14.4 15.4 11.8 20 11.8C24.6 11.8 28.8 14.4 32 20C28.8 25.6 24.6 28.2 20 28.2C15.4 28.2 11.2 25.6 8 20Z"
      stroke="#22D3EE"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="20" r="4.2" stroke="#8B5CF6" strokeWidth="1.75" />
    <circle cx="20" cy="20" r="1.6" fill="#F5B742" />
    <path d="M20 7.5V10.5M20 29.5V32.5M5.5 20H8.5M31.5 20H34.5" stroke="#22D3EE" strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.65" />
    <defs>
      <linearGradient id="watcher-border" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
        <stop stopColor="#22D3EE" stopOpacity="0.7" />
        <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.7" />
      </linearGradient>
    </defs>
  </svg>
);

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-300/10 bg-[#05070E]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
        >
          <WatcherMark className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-wider text-slate-50 uppercase">
              {BRAND.name}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-cyan-400/90 uppercase">
              Harare · Global Desk
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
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
            href="#get-signals"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2 text-xs font-bold text-[#05070E] shadow-[0_0_24px_rgba(34,211,238,0.22)] transition-all hover:brightness-110"
          >
            Get Free Signals
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1.5 text-xs font-semibold text-cyan-200"
          >
            <MessageCircle className="h-3.5 w-3.5 text-cyan-400" />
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
                key={item.href}
                href={item.href}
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
                href="#get-signals"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2.5 text-sm font-bold text-[#05070E]"
              >
                Get Free Signals
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
