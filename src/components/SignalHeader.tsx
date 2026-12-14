import { Database, Moon, Radio, Sun } from 'lucide-react';
import type { FreshnessMode } from '../engine/types';

interface SignalHeaderProps {
  freshnessMode: FreshnessMode;
  onChangeFreshness: (m: FreshnessMode) => void;
  matchedCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
}

const MODES: { id: FreshnessMode; label: string }[] = [
  { id: 'realtime_live_crawl', label: 'LIVE CRAWL (<2s)' },
  { id: 'warm_index_1h', label: 'WARM INDEX (1h)' },
  { id: 'batch_warehouse', label: 'BATCH (24h)' },
];

export function SignalHeader({
  freshnessMode,
  onChangeFreshness,
  matchedCount,
  isDark,
  onToggleTheme,
}: SignalHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#EAEAEA] bg-[#FFFFFF]/90 backdrop-blur-md dark:border-[#262626] dark:bg-[#000000]/90">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#EAEAEA] bg-[#FAFAFA] dark:border-[#262626] dark:bg-[#0A0A0A]">
            <Database className="h-4 w-4 text-[#0070F3]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
                Crustdata SignalLab
              </span>
              <span className="rounded border border-[#EAEAEA] bg-[#FAFAFA] px-1.5 py-0.5 font-mono text-[10px] text-[#666666] dark:border-[#262626] dark:bg-[#111111] dark:text-[#888888]">
                REAL-TIME B2B API
              </span>
            </div>
            <p className="text-xs text-[#666666] dark:text-[#888888]">
              Live Firmographic Enrichment, Hiring Signals &amp; Field Projection Console
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-md border border-[#EAEAEA] bg-[#FAFAFA] p-0.5 dark:border-[#262626] dark:bg-[#0A0A0A]">
            {MODES.map((m) => {
              const active = m.id === freshnessMode;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onChangeFreshness(m.id)}
                  className={`rounded px-2.5 py-1 font-mono text-xs transition-colors ${
                    active
                      ? 'bg-[#171717] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#000000]'
                      : 'text-[#666666] hover:text-[#171717] dark:text-[#888888] dark:hover:text-[#EDEDED]'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-500">
            <Radio className="h-3.5 w-3.5" />
            {matchedCount} ACCOUNTS MATCHED
          </span>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark or light theme"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[#EAEAEA] bg-[#FFFFFF] text-[#666666] transition-colors hover:border-[#171717] hover:text-[#171717] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#888888] dark:hover:border-[#EDEDED] dark:hover:text-[#EDEDED]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
