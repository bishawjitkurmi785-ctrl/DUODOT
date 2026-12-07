import React, { useState } from 'react';
import { ArrowUpRight, Info, Sparkles } from 'lucide-react';
import { OPTIMIZATION_SUGGESTIONS, PERFORMANCE_DATASETS } from '../data/seedData';
import type { DateRangeKey } from '../types/duodot';

interface PerformanceViewProps {
  onAskDuodot: (prompt: string) => void;
}

const DATE_RANGES: Array<{ key: DateRangeKey; label: string }> = [
  { key: '7d', label: 'Last 7 Days' },
  { key: '30d', label: 'Last 30 Days' },
  { key: '90d', label: 'Last 90 Days' },
];

export const PerformanceView: React.FC<PerformanceViewProps> = ({ onAskDuodot }) => {
  const [range, setRange] = useState<DateRangeKey>('30d');
  const [metricFocus, setMetricFocus] = useState<'clicks' | 'conversions' | 'spend'>('clicks');

  const data = PERFORMANCE_DATASETS[range];
  const maxVal = Math.max(...data.series.map((p) => p[metricFocus]), 1);

  const kpiCards = [
    {
      label: 'Total Ad Spend',
      value: `₹${data.summary.spend.toLocaleString('en-IN')}`,
      delta: data.summary.spendDelta,
      hint: 'Total amount invested across platforms',
    },
    {
      label: 'Impressions',
      value: data.summary.impressions.toLocaleString('en-IN'),
      delta: data.summary.impressionsDelta,
      hint: 'Total times your ads appeared on screen',
    },
    {
      label: 'People Reached',
      value: data.summary.reach.toLocaleString('en-IN'),
      delta: data.summary.reachDelta,
      hint: 'Estimated unique people who saw an ad',
    },
    {
      label: 'Link Clicks',
      value: data.summary.clicks.toLocaleString('en-IN'),
      delta: data.summary.clicksDelta,
      hint: 'People who tapped through to your store',
    },
    {
      label: 'Click-Through Rate (CTR)',
      value: `${data.summary.ctr}%`,
      delta: data.summary.ctrDelta,
      hint: 'Share of viewers who clicked your ad',
    },
    {
      label: 'Conversions (Orders)',
      value: data.summary.conversions.toLocaleString('en-IN'),
      delta: data.summary.conversionsDelta,
      hint: 'Completed purchases attributed to ads',
    },
    {
      label: 'Cost Per Click (CPC)',
      value: `₹${data.summary.cpc.toFixed(2)}`,
      delta: data.summary.cpcDelta,
      hint: 'Average cost each time someone clicks',
    },
    {
      label: 'Return on Ad Spend (ROAS)',
      value: `${data.summary.roas}x`,
      delta: data.summary.roasDelta,
      hint: 'Revenue earned per ₹1 spent on ads',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Header + Date Range Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Performance &amp; Growth Tracking
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Clear metrics and period comparisons in plain English.
          </p>
        </div>

        <div
          role="group"
          aria-label="Select date range"
          className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/6 self-start sm:self-auto"
        >
          {DATE_RANGES.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setRange(item.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                range === item.key
                  ? 'bg-white dark:bg-[#23263E] text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Demonstration Data Notice */}
      <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] px-4 py-3 flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
        <Info className="w-4 h-4 text-[#5538EE] dark:text-[#A89CFF] shrink-0" />
        <span>
          <strong>Demonstration Data:</strong> Metrics shown below simulate a small apparel &amp; footwear store to preview Duodot&rsquo;s reporting.
        </span>
      </div>

      {/* 8 KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-4 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {kpi.label}
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 font-mono-num whitespace-nowrap shrink-0">
                {kpi.delta}
              </span>
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white font-mono-num">
              {kpi.value}
            </div>
            <p className="text-[11px] text-slate-400">
              {kpi.hint} · {data.previousPeriodLabel}
            </p>
          </div>
        ))}
      </div>

      {/* Trend Chart + Budget Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Growth Trend ({data.rangeLabel})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Period-over-period progression across your demo campaigns.
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/6">
              {(['clicks', 'conversions', 'spend'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMetricFocus(m)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition-colors ${
                    metricFocus === m
                      ? 'bg-white dark:bg-[#23263E] text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Clean Responsive Bar Chart */}
          <div className="h-56 flex items-end gap-3 sm:gap-5 pt-6 border-b border-slate-100 dark:border-white/10 pb-2">
            {data.series.map((point) => {
              const val = point[metricFocus];
              const heightPct = Math.max(10, Math.round((val / maxVal) * 100));
              const formattedVal =
                metricFocus === 'spend'
                  ? `₹${val.toLocaleString('en-IN')}`
                  : val.toLocaleString('en-IN');

              return (
                <div
                  key={point.label}
                  className="flex-1 h-full flex flex-col items-center justify-end gap-2 group"
                >
                  <span className="text-[11px] font-mono-num font-medium text-slate-600 dark:text-slate-300">
                    {formattedVal}
                  </span>
                  <div className="w-full max-w-[48px] flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-xl bg-[#5538EE]/85 group-hover:bg-[#5538EE] transition-all"
                      style={{ height: `${heightPct}%` }}
                      title={`${point.label}: ${formattedVal}`}
                    />
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {point.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Budget Intelligence */}
        <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Budget Intelligence
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Estimates vs. actual sample delivery so you always know where your money goes.
          </p>

          <div className="space-y-3 pt-2 text-xs">
            <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-white/10">
              <span className="text-slate-500 dark:text-slate-400">Planned Daily Cap</span>
              <span className="font-semibold text-slate-900 dark:text-white font-mono-num">
                ₹{data.budgetPlan.plannedDaily.toLocaleString('en-IN')}/day
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-white/10">
              <span className="text-slate-500 dark:text-slate-400">Actual Daily Avg (Demo)</span>
              <span className="font-semibold text-slate-900 dark:text-white font-mono-num">
                ₹{data.budgetPlan.actualDailyAvg.toLocaleString('en-IN')}/day
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-white/10">
              <span className="text-slate-500 dark:text-slate-400">Estimated Monthly Reach</span>
              <span className="font-semibold text-slate-900 dark:text-white font-mono-num">
                {data.budgetPlan.estimatedMonthlyReach}
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-slate-500 dark:text-slate-400">Actual Reach ({data.rangeLabel})</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400 font-mono-num">
                {data.budgetPlan.actualReachSoFar.toLocaleString('en-IN')} people
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onAskDuodot('Help me plan my next 30-day budget using ₹600 per day across Instagram and Google.')
            }
            className="w-full h-9 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#5538EE]/50 hover:text-[#5538EE] dark:hover:text-[#A89CFF] transition-colors"
          >
            Ask Duodot to Optimize Budget
          </button>
        </section>
      </div>

      {/* Campaign Optimization Suggestions */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#5538EE] dark:text-[#A89CFF]" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              Campaign Optimization Suggestions
            </h2>
          </div>
          <span className="text-[11px] text-slate-400">
            Directional guidance · Results are never guaranteed
          </span>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-white/10">
          {OPTIMIZATION_SUGGESTIONS.map((item) => (
            <div
              key={item.id}
              className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
            >
              <div className="space-y-1 max-w-2xl">
                <div className="text-slate-500 dark:text-slate-400">
                  <strong>Current situation:</strong> {item.situation}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {item.suggestedAction}
                </div>
                <div className="text-emerald-700 dark:text-emerald-400">
                  Expected direction: {item.expectedDirection}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAskDuodot(`Apply this optimization idea for me: ${item.suggestedAction}`)
                }
                className="h-9 px-3.5 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#5538EE]/50 flex items-center gap-1.5 whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                <span>Discuss in Chat</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
