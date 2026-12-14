import type { SignalApiResult } from '../engine/types';

interface SignalKpiStripProps {
  result: SignalApiResult;
  totalAccounts: number;
}

export function SignalKpiStrip({ result, totalAccounts }: SignalKpiStripProps) {
  const cards = [
    {
      label: 'MATCHED ACCOUNTS',
      value: `${result.matchedAccounts.length} / ${totalAccounts}`,
      sub: 'Screener filter pass',
      accent: 'text-[#171717] dark:text-[#EDEDED]',
    },
    {
      label: 'AVG ENRICHMENT LATENCY',
      value: `${result.avgLatencyMs} ms`,
      sub: 'End-to-end API response',
      accent: result.avgLatencyMs <= 500 ? 'text-emerald-500' : 'text-[#0070F3]',
    },
    {
      label: 'ENTITY MATCH CONFIDENCE',
      value: `${result.avgConfidencePct.toFixed(1)}%`,
      sub: 'Domain + LinkedIn resolution',
      accent: 'text-emerald-500',
    },
    {
      label: 'QUERY CREDIT COST',
      value: `${result.creditCostPerQuery} CR`,
      sub: 'Per enriched batch call',
      accent: 'text-[#171717] dark:text-[#EDEDED]',
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#EAEAEA] bg-[#EAEAEA] sm:grid-cols-2 lg:grid-cols-4 dark:border-[#262626] dark:bg-[#262626]">
      {cards.map((card) => (
        <div
          key={card.label}
          className="flex flex-col justify-between bg-[#FFFFFF] px-4 py-3.5 dark:bg-[#0A0A0A]"
        >
          <span className="font-mono text-[11px] tracking-wider text-[#666666] dark:text-[#888888]">
            {card.label}
          </span>
          <div className="mt-1.5">
            <span className={`font-mono text-2xl font-semibold tabular-nums ${card.accent}`}>
              {card.value}
            </span>
          </div>
          <span className="mt-1 text-xs text-[#666666] dark:text-[#888888]">{card.sub}</span>
        </div>
      ))}
    </section>
  );
}
