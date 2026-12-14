import type { B2BAccountSignal, SignalApiResult, SignalQueryConfig } from './types';

const MODE_META: Record<
  SignalQueryConfig['freshnessMode'],
  { latencyFactor: number; creditCost: number; freshnessParam: string }
> = {
  realtime_live_crawl: { latencyFactor: 1.0, creditCost: 3, freshnessParam: 'live' },
  warm_index_1h: { latencyFactor: 0.18, creditCost: 1, freshnessParam: '1h' },
  batch_warehouse: { latencyFactor: 0.06, creditCost: 0.25, freshnessParam: '24h' },
};

/**
 * Filters B2B company accounts by growth & entity confidence thresholds,
 * applies field projection, and generates live JSON + cURL API snippets.
 */
export function querySignalPipeline(
  accounts: B2BAccountSignal[],
  config: SignalQueryConfig
): SignalApiResult {
  const meta = MODE_META[config.freshnessMode];

  const matchedAccounts = accounts.filter(
    (acc) =>
      acc.headcountGrowth6mPct >= config.minGrowthPct &&
      acc.entityMatchConfidence * 100 >= config.minConfidence
  );

  const avgLatencyMs =
    matchedAccounts.length > 0
      ? Math.round(
          (matchedAccounts.reduce((s, a) => s + a.liveCrawlLatencyMs * meta.latencyFactor, 0) /
            matchedAccounts.length)
        )
      : 0;

  const avgConfidencePct =
    matchedAccounts.length > 0
      ? Math.round(
          (matchedAccounts.reduce((s, a) => s + a.entityMatchConfidence * 100, 0) /
            matchedAccounts.length) *
            10
        ) / 10
      : 0;

  const projected = matchedAccounts.map((acc) => {
    const item: Record<string, unknown> = {
      company_name: acc.companyName,
      domain: acc.domain,
      hq: acc.hqLocation,
      confidence: acc.entityMatchConfidence,
    };
    if (config.selectedFields.includes('headcount_growth')) {
      item.employee_count = acc.employeeCount;
      item.headcount_growth_6m_pct = acc.headcountGrowth6mPct;
    }
    if (config.selectedFields.includes('open_eng_roles')) {
      item.open_eng_roles = acc.openEngRoles;
    }
    if (config.selectedFields.includes('funding_rounds')) {
      item.latest_funding = acc.latestFunding;
    }
    if (config.selectedFields.includes('tech_stack')) {
      item.tech_stack = acc.techStack;
    }
    return item;
  });

  const jsonResponse = JSON.stringify(
    {
      freshness: meta.freshnessParam,
      count: projected.length,
      latency_ms: avgLatencyMs,
      data: projected,
    },
    null,
    2
  );

  const fieldsQuery = config.selectedFields.join(',') || 'domain';
  const curlSnippet = `curl -X POST "https://api.crustdata.com/screener/company/enrich" \\
  -H "Authorization: Token $CRUSTDATA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"freshness":"${meta.freshnessParam}","min_growth_6m_pct":${config.minGrowthPct},"fields":"${fieldsQuery}"}'`;

  return {
    matchedAccounts,
    avgLatencyMs,
    avgConfidencePct,
    creditCostPerQuery: meta.creditCost,
    jsonResponse,
    curlSnippet,
  };
}
