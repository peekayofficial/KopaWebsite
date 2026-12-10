import React from 'react';
import { TICKER_ITEMS } from '../data/siteData';

export const MarketTicker: React.FC = () => {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className="overflow-hidden border-b border-slate-300/10 bg-[#080C18] py-3"
      aria-label="Covered instruments and trading principles"
    >
      <div className="animate-ticker flex items-center gap-8 px-4">
        {repeated.map((item, idx) => {
          const dotColor =
            item.accent === 'cyan'
              ? 'bg-cyan-400'
              : item.accent === 'violet'
                ? 'bg-violet-400'
                : 'bg-amber-400';

          return (
            <div key={`${item.symbol}-${idx}`} className="flex shrink-0 items-center gap-3">
              <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-wide text-slate-100">
                {item.symbol}
              </span>
              <span className="font-mono text-[11px] text-slate-400">{item.market}</span>
              <span className="text-xs text-slate-500">·</span>
              <span className="text-xs text-slate-300">{item.focus}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
