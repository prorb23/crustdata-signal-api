import { Building2, Check, Code2, Copy } from 'lucide-react';
import { useState } from 'react';
import type { SignalApiResult } from '../engine/types';

interface SignalOutputPanelProps {
  result: SignalApiResult;
}

export function SignalOutputPanel({ result }: SignalOutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.jsonResponse);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#0A0A0A]">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] px-4 py-3 dark:border-[#262626]">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-[#0070F3]" />
            <h2 className="text-sm font-semibold text-[#171717] dark:text-[#EDEDED]">
              Enriched B2B Accounts
            </h2>
          </div>
          <span className="font-mono text-xs text-[#666666] dark:text-[#888888]">
            {result.matchedAccounts.length} RECORDS
          </span>
        </div>

        <div className="divide-y divide-[#EAEAEA] dark:divide-[#262626]">
          {result.matchedAccounts.map((acc) => (
            <div key={acc.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#171717] dark:text-[#EDEDED]">
                    {acc.companyName}
                  </span>
                  <span className="font-mono text-xs text-[#0070F3]">{acc.domain}</span>
                </div>
                <p className="mt-0.5 font-mono text-xs text-[#666666] dark:text-[#888888]">
                  {acc.hqLocation} • {acc.latestFunding} • Crawled {acc.lastCrawledAgo}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-500">
                  +{acc.headcountGrowth6mPct}% 6m
                </span>
                <span className="rounded border border-[#EAEAEA] px-2 py-0.5 font-mono text-xs text-[#666666] dark:border-[#262626] dark:text-[#888888]">
                  {acc.openEngRoles} eng roles
                </span>
              </div>
            </div>
          ))}
          {result.matchedAccounts.length === 0 && (
            <div className="p-6 text-center font-mono text-xs text-[#666666] dark:text-[#888888]">
              No accounts match current growth &amp; confidence filters.
            </div>
          )}
        </div>
      </div>

      <div className="rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#0A0A0A]">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] px-4 py-3 dark:border-[#262626]">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-[#0070F3]" />
            <h2 className="text-sm font-semibold text-[#171717] dark:text-[#EDEDED]">
              Live JSON API Response
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#EAEAEA] bg-[#FAFAFA] px-2.5 py-1 font-mono text-xs text-[#171717] transition-colors hover:border-[#0070F3] dark:border-[#262626] dark:bg-[#111111] dark:text-[#EDEDED]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy JSON'}
          </button>
        </div>

        <pre className="max-h-[300px] overflow-auto p-4 font-mono text-xs leading-relaxed text-[#171717] dark:text-[#EDEDED]">
          {result.jsonResponse}
        </pre>
      </div>
    </div>
  );
}
