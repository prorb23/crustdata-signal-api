import { describe, expect, it } from 'vitest';
import { B2B_ACCOUNT_SIGNALS } from '../../data/accountSignals';
import { querySignalPipeline } from '../signalEngine';

describe('querySignalPipeline', () => {
  it('filters accounts by growth and confidence thresholds and projects selected fields', () => {
    const res = querySignalPipeline(B2B_ACCOUNT_SIGNALS, {
      freshnessMode: 'realtime_live_crawl',
      minGrowthPct: 40,
      minConfidence: 90,
      selectedFields: ['headcount_growth', 'tech_stack'],
    });

    expect(res.matchedAccounts.map((a) => a.domain)).toEqual(['vayuflow.ai', 'arthasec.io']);
    expect(res.jsonResponse).toContain('tech_stack');
    expect(res.jsonResponse).not.toContain('latest_funding');
  });

  it('reduces latency and credit cost in warm_index_1h mode', () => {
    const live = querySignalPipeline(B2B_ACCOUNT_SIGNALS, {
      freshnessMode: 'realtime_live_crawl',
      minGrowthPct: 0,
      minConfidence: 80,
      selectedFields: ['headcount_growth'],
    });
    const warm = querySignalPipeline(B2B_ACCOUNT_SIGNALS, {
      freshnessMode: 'warm_index_1h',
      minGrowthPct: 0,
      minConfidence: 80,
      selectedFields: ['headcount_growth'],
    });

    expect(warm.avgLatencyMs).toBeLessThan(live.avgLatencyMs);
    expect(warm.creditCostPerQuery).toBeLessThan(live.creditCostPerQuery);
  });
});
