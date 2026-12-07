import React from 'react';
import { ArrowRight, ShieldCheck, Users } from 'lucide-react';
import { AUDIENCE_INSIGHTS_DATA } from '../data/seedData';

interface AudienceInsightsViewProps {
  onAskDuodot: (prompt: string) => void;
}

export const AudienceInsightsView: React.FC<AudienceInsightsViewProps> = ({
  onAskDuodot,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Audience Insights
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Understand who watches, clicks, engages, or scrolls past—based on aggregated sample behavior.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onAskDuodot(
              'Create an Instagram campaign targeting my regular engagers and clickers who did not buy.'
            )
          }
          className="h-10 px-4 rounded-xl bg-[#5538EE] hover:bg-[#462CD0] text-white text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          <Users className="w-4 h-4" />
          <span>Create Audience Campaign</span>
        </button>
      </div>

      {/* Privacy Guarantee */}
      <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] px-4 py-3 flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
        <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
        <span>{AUDIENCE_INSIGHTS_DATA.privacyNote}</span>
      </div>

      {/* Engagement Segments */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          Audience Engagement Behavior
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {AUDIENCE_INSIGHTS_DATA.engagementSegments.map((seg) => (
            <div
              key={seg.id}
              className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {seg.name}
                    </h3>
                    <div className="text-xs text-slate-400 tabular-nums">{seg.countLabel}</div>
                  </div>
                  <span className="text-lg font-bold text-[#5538EE] dark:text-[#A89CFF] font-mono-num">
                    {seg.sharePercent}%
                  </span>
                </div>

                <div className="h-2 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#5538EE]"
                    style={{ width: `${seg.sharePercent}%` }}
                  />
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {seg.pattern}
                </p>
                <p className="text-xs text-slate-800 dark:text-slate-100 leading-relaxed">
                  <strong className="text-[#5538EE] dark:text-[#A89CFF]">AI suggestion: </strong>
                  {seg.recommendation}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onAskDuodot(
                    `Create an ad campaign tailored for "${seg.name}" following this idea: ${seg.recommendation}`
                  )
                }
                className="self-start text-xs font-semibold text-[#5538EE] dark:text-[#A89CFF] hover:underline flex items-center gap-1"
              >
                <span>Build ad for this group</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Age Groups & Location Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Age-Group Distribution
          </h2>
          <div className="space-y-4">
            {AUDIENCE_INSIGHTS_DATA.ageGroups.map((group) => (
              <div key={group.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    Ages {group.label}
                  </span>
                  <span className="font-mono-num text-slate-600 dark:text-slate-300">
                    {group.share}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#5538EE]"
                    style={{ width: `${group.share}%` }}
                  />
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {group.engagementNote}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Top Performing Locations
          </h2>
          <div className="space-y-4">
            {AUDIENCE_INSIGHTS_DATA.locations.map((loc) => (
              <div key={loc.city} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {loc.city}
                  </span>
                  <span className="font-mono-num text-slate-600 dark:text-slate-300">
                    {loc.share}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-600"
                    style={{ width: `${loc.share}%` }}
                  />
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {loc.roasNote}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Key Audience Interests */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-2">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          Core Customer Interests
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {AUDIENCE_INSIGHTS_DATA.interests.join(' · ')}
        </p>
      </section>
    </div>
  );
};
