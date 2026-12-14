import { Check, Copy, Filter, Terminal } from 'lucide-react';
import { useState } from 'react';
import type { SignalField, SignalQueryConfig } from '../engine/types';

interface QueryBuilderPanelProps {
  config: SignalQueryConfig;
  curlSnippet: string;
  onChangeMinGrowth: (pct: number) => void;
  onChangeMinConfidence: (pct: number) => void;
  onToggleField: (field: SignalField) => void;
}

const FIELDS: { id: SignalField; label: string }[] = [
  { id: 'headcount_growth', label: 'Headcount & 6m Growth' },
  { id: 'open_eng_roles', label: 'Open Engineering Roles' },
  { id: 'funding_rounds', label: 'Latest Funding Round' },
  { id: 'tech_stack', label: 'Detected Tech Stack' },
];

export function QueryBuilderPanel({
  config,
  curlSnippet,
  onChangeMinGrowth,
  onChangeMinConfidence,
  onToggleField,
}: QueryBuilderPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(curlSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] p-4 dark:border-[#262626] dark:bg-[#0A0A0A]">
        <div className="flex items-center gap-2 border-b border-[#EAEAEA] pb-3 dark:border-[#262626]">
          <Filter className="h-4 w-4 text-[#0070F3]" />
          <h2 className="text-sm font-semibold text-[#171717] dark:text-[#EDEDED]">
            Screener &amp; Field Projection
          </h2>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#666666] dark:text-[#888888]">
                Min 6-Month Headcount Growth
              </span>
              <span className="font-mono text-xs font-medium tabular-nums text-[#171717] dark:text-[#EDEDED]">
                ≥ {config.minGrowthPct}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={60}
              step={5}
              value={config.minGrowthPct}
              onChange={(e) => onChangeMinGrowth(Number(e.target.value))}
              className="mt-2 h-1.5 w-full cursor-pointer accent-[#0070F3]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#666666] dark:text-[#888888]">
                Entity Match Confidence Floor
              </span>
              <span className="font-mono text-xs font-medium tabular-nums text-[#171717] dark:text-[#EDEDED]">
                ≥ {config.minConfidence}%
              </span>
            </div>
            <input
              type="range"
              min={80}
              max={98}
              step={2}
              value={config.minConfidence}
              onChange={(e) => onChangeMinConfidence(Number(e.target.value))}
              className="mt-2 h-1.5 w-full cursor-pointer accent-[#0070F3]"
            />
          </div>

          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#666666] dark:text-[#888888]">
              Projected Payload Fields
            </span>
            <div className="mt-2 grid grid-cols-1 gap-1.5">
              {FIELDS.map((f) => {
                const active = config.selectedFields.includes(f.id);
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onToggleField(f.id)}
                    className={`rounded-md border px-3 py-1.5 text-left font-mono text-xs transition-colors ${
                      active
                        ? 'border-[#0070F3] bg-[#0070F3]/10 text-[#0070F3]'
                        : 'border-[#EAEAEA] text-[#666666] dark:border-[#262626] dark:text-[#888888]'
                    }`}
                  >
                    {active ? '✓ ' : '○ '}
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] p-4 dark:border-[#262626] dark:bg-[#0A0A0A]">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2.5 dark:border-[#262626]">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[#0070F3]" />
            <span className="font-mono text-xs font-semibold text-[#171717] dark:text-[#EDEDED]">
              cURL Request
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded border border-[#EAEAEA] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[11px] text-[#171717] dark:border-[#262626] dark:bg-[#111111] dark:text-[#EDEDED]"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre className="mt-3 overflow-x-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-[#666666] dark:text-[#888888]">
          {curlSnippet}
        </pre>
      </div>
    </div>
  );
}
