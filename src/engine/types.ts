export type FreshnessMode = 'realtime_live_crawl' | 'warm_index_1h' | 'batch_warehouse';

export type SignalField = 'headcount_growth' | 'open_eng_roles' | 'funding_rounds' | 'tech_stack';

export interface B2BAccountSignal {
  id: string;
  companyName: string;
  domain: string;
  hqLocation: string;
  employeeCount: number;
  headcountGrowth6mPct: number;
  openEngRoles: number;
  latestFunding: string;
  techStack: string[];
  entityMatchConfidence: number;
  liveCrawlLatencyMs: number;
  lastCrawledAgo: string;
}

export interface SignalQueryConfig {
  freshnessMode: FreshnessMode;
  minGrowthPct: number;
  minConfidence: number;
  selectedFields: SignalField[];
}

export interface SignalApiResult {
  matchedAccounts: B2BAccountSignal[];
  avgLatencyMs: number;
  avgConfidencePct: number;
  creditCostPerQuery: number;
  jsonResponse: string;
  curlSnippet: string;
}
