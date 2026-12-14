import { useEffect, useMemo, useState } from 'react';
import { QueryBuilderPanel } from './components/QueryBuilderPanel';
import { SignalHeader } from './components/SignalHeader';
import { SignalKpiStrip } from './components/SignalKpiStrip';
import { SignalOutputPanel } from './components/SignalOutputPanel';
import { B2B_ACCOUNT_SIGNALS } from './data/accountSignals';
import { querySignalPipeline } from './engine/signalEngine';
import type { FreshnessMode, SignalField, SignalQueryConfig } from './engine/types';

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [config, setConfig] = useState<SignalQueryConfig>({
    freshnessMode: 'realtime_live_crawl',
    minGrowthPct: 25,
    minConfidence: 88,
    selectedFields: ['headcount_growth', 'open_eng_roles', 'funding_rounds', 'tech_stack'],
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  const result = useMemo(() => querySignalPipeline(B2B_ACCOUNT_SIGNALS, config), [config]);

  const handleToggleField = (field: SignalField) => {
    setConfig((prev) => ({
      ...prev,
      selectedFields: prev.selectedFields.includes(field)
        ? prev.selectedFields.filter((f) => f !== field)
        : [...prev.selectedFields, field],
    }));
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#171717] transition-colors dark:bg-[#000000] dark:text-[#EDEDED]">
      <SignalHeader
        freshnessMode={config.freshnessMode}
        onChangeFreshness={(freshnessMode: FreshnessMode) =>
          setConfig((prev) => ({ ...prev, freshnessMode }))
        }
        matchedCount={result.matchedAccounts.length}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <main className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 py-6 sm:px-6">
        <SignalKpiStrip result={result} totalAccounts={B2B_ACCOUNT_SIGNALS.length} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <QueryBuilderPanel
              config={config}
              curlSnippet={result.curlSnippet}
              onChangeMinGrowth={(minGrowthPct) =>
                setConfig((prev) => ({ ...prev, minGrowthPct }))
              }
              onChangeMinConfidence={(minConfidence) =>
                setConfig((prev) => ({ ...prev, minConfidence }))
              }
              onToggleField={handleToggleField}
            />
          </div>

          <div className="lg:col-span-7">
            <SignalOutputPanel result={result} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
