import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { AUDIENCE_INSIGHTS_DATA, BUSINESS_ANALYSIS_DATA } from '../data/seedData';
import type { BusinessProfile } from '../types/duodot';

interface BusinessAnalysisViewProps {
  business: BusinessProfile;
  onAskDuodot: (prompt: string) => void;
}

export const BusinessAnalysisView: React.FC<BusinessAnalysisViewProps> = ({
  business,
  onAskDuodot,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Business Analysis
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Plain-English health check, detected weaknesses, and practical growth opportunities for{' '}
            <strong className="text-slate-900 dark:text-white">{business.businessName}</strong>.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onAskDuodot(
              `Analyze ${business.businessName} in ${business.city} and suggest our best next advertising campaign.`
            )
          }
          className="h-10 px-4 rounded-xl bg-[#5538EE] hover:bg-[#462CD0] text-white text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          <span>Refresh Analysis in Chat</span>
        </button>
      </div>

      {/* Business Overview */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Business Overview
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {business.category} · {business.city}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {BUSINESS_ANALYSIS_DATA.overview.summary}
        </p>
        <div className="pt-3 border-t border-slate-100 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <div className="text-slate-400">Positioning</div>
            <div className="mt-1 font-medium text-slate-800 dark:text-slate-100">
              {BUSINESS_ANALYSIS_DATA.overview.positioning}
            </div>
          </div>
          <div>
            <div className="text-slate-400">Primary Goal</div>
            <div className="mt-1 font-medium text-slate-800 dark:text-slate-100">
              {business.goal}
            </div>
          </div>
          <div>
            <div className="text-slate-400">Default Daily Budget</div>
            <div className="mt-1 font-medium text-slate-800 dark:text-slate-100 tabular-nums">
              ₹{business.defaultDailyBudget.toLocaleString('en-IN')}/day
            </div>
          </div>
        </div>
      </section>

      {/* Advertising Health */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          Advertising Health
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BUSINESS_ANALYSIS_DATA.healthDimensions.map((dim) => (
            <div
              key={dim.label}
              className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-4 space-y-2"
            >
              <div className="text-xs text-slate-500 dark:text-slate-400">{dim.label}</div>
              <div
                className={`text-sm font-semibold flex items-center gap-1.5 ${
                  dim.tone === 'good'
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : dim.tone === 'warning'
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-[#5538EE] dark:text-[#A89CFF]'
                }`}
              >
                {dim.tone === 'good' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{dim.status}</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {dim.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Detected Weaknesses */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-white/10">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Detected Advertising Weaknesses
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Issues limiting your clicks or conversions, paired with clear fixes.
          </p>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-white/10">
          {BUSINESS_ANALYSIS_DATA.weaknesses.map((w) => (
            <div
              key={w.id}
              className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <AlertCircle
                    className={`w-4 h-4 shrink-0 ${
                      w.severity === 'High'
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  />
                  <span>{w.issue}</span>
                  <span className="text-xs font-normal text-slate-400">
                    · {w.severity} impact
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{w.impact}</p>
                <p className="text-xs text-slate-700 dark:text-slate-200">
                  <strong className="text-[#5538EE] dark:text-[#A89CFF]">Recommended fix: </strong>
                  {w.fix}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAskDuodot(`Help me fix this advertising weakness: "${w.issue}". ${w.fix}`)
                }
                className="h-9 px-3.5 rounded-xl border border-slate-200 dark:border-white/12 hover:border-[#5538EE]/50 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-[#5538EE] dark:hover:text-[#A89CFF] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                <span>Fix with Duodot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Growth Opportunities & AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Growth Opportunities</span>
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-white/10">
            {BUSINESS_ANALYSIS_DATA.opportunities.map((opp, i) => (
              <div key={i} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {opp.title}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {opp.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#5538EE] dark:text-[#A89CFF]" />
            <span>AI Recommendations</span>
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-white/10">
            {BUSINESS_ANALYSIS_DATA.recommendations.map((rec, i) => (
              <div key={i} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {rec.title}
                  </span>
                  <span className="text-[11px] text-slate-400 shrink-0">{rec.area}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {rec.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Compact Audience Overview */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Audience Overview
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Core buyers are ages 25–34 (48%) concentrated in {business.city} and Mumbai. Top opportunity: converting the 28% who click without purchasing.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onAskDuodot('Understand my audience and show how to convert clickers who did not buy.')}
          className="h-9 px-4 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/8 whitespace-nowrap shrink-0"
        >
          Ask About Audience
        </button>
      </section>
    </div>
  );
};
