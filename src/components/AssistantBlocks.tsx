import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import type { AdPlatform, StructuredBlock } from '../types/duodot';

interface AssistantBlocksProps {
  blocks: StructuredBlock[];
}

export const AssistantBlocks: React.FC<AssistantBlocksProps> = ({ blocks }) => {
  return (
    <div className="mt-3 space-y-3">
      {blocks.map((block, index) => {
        if (block.type === 'ad_creative') {
          return <AdCreativePreviewBlock key={index} block={block} />;
        }

        if (block.type === 'business_analysis') {
          return (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#161829] p-4 space-y-3"
            >
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                {block.title}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="text-slate-400">Category</div>
                  <div className="mt-0.5 font-medium text-slate-800 dark:text-slate-100">
                    {block.category}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Positioning</div>
                  <div className="mt-0.5 font-medium text-slate-800 dark:text-slate-100">
                    {block.positioning}
                  </div>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    Customer Needs
                  </div>
                  <ul className="space-y-1.5 text-slate-600 dark:text-slate-300">
                    {block.customerNeeds.map((need, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#5538EE] dark:text-[#A89CFF] font-bold">·</span>
                        <span>{need}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200 mb-1.5">
                    Market Opportunities
                  </div>
                  <ul className="space-y-1.5 text-slate-600 dark:text-slate-300">
                    {block.opportunities.map((opp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">·</span>
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        }

        if (block.type === 'weakness_detection') {
          return (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#161829] p-4 space-y-3"
            >
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                {block.title}
              </h4>
              <div className="divide-y divide-slate-100 dark:divide-white/10">
                {block.items.map((item, i) => (
                  <div key={i} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                        <AlertCircle
                          className={`w-3.5 h-3.5 shrink-0 ${
                            item.severity === 'High'
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        />
                        <span>{item.issue}</span>
                      </div>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
                        {item.severity} impact
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.impact}</p>
                    <p className="text-xs text-slate-700 dark:text-slate-200">
                      <span className="font-semibold text-[#5538EE] dark:text-[#A89CFF]">Suggested fix: </span>
                      {item.fix}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (block.type === 'recommendations') {
          return (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#161829] p-4 space-y-2.5"
            >
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-[#5538EE] dark:text-[#A89CFF]" />
                <span>{block.title}</span>
              </h4>
              <div className="divide-y divide-slate-100 dark:divide-white/10">
                {block.items.map((rec, i) => (
                  <div key={i} className="py-2.5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900 dark:text-white">
                        {rec.action}
                      </span>
                      <span className="text-[11px] text-slate-400 shrink-0">{rec.area}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{rec.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (block.type === 'budget_intelligence') {
          return (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#161829] p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {block.title}
                </h4>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Planning Estimate
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <div className="text-slate-400">Daily Budget</div>
                  <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                    ₹{block.dailyBudget.toLocaleString('en-IN')}/day
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Total ({block.durationDays}d)</div>
                  <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                    ₹{block.totalBudget.toLocaleString('en-IN')}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Est. Reach</div>
                  <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                    {block.estimatedReach}
                  </div>
                </div>
                <div>
                  <div className="text-slate-400">Est. Clicks</div>
                  <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                    {block.estimatedClicks}
                  </div>
                </div>
              </div>
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-white/10">
                {block.split.map((row, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-200 font-medium">
                        {row.label}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                        {row.sharePercent}% · ₹{row.amount}/day
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#5538EE]"
                        style={{ width: `${row.sharePercent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">{block.note}</p>
            </div>
          );
        }

        if (block.type === 'audience_snapshot') {
          return (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#161829] p-4 space-y-3"
            >
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                {block.title}
              </h4>
              <div className="divide-y divide-slate-100 dark:divide-white/10">
                {block.segments.map((seg, i) => (
                  <div key={i} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {seg.name}
                      </span>
                      <span className="font-mono-num text-[#5538EE] dark:text-[#A89CFF] font-semibold">
                        {seg.sharePercent}%
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{seg.behavior}</p>
                    <p className="text-xs text-slate-700 dark:text-slate-200">
                      <span className="font-medium">Action: </span>
                      {seg.suggestion}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (block.type === 'optimization_plan') {
          return (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#161829] p-4 space-y-3"
            >
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#5538EE] dark:text-[#A89CFF]" />
                <span>{block.title}</span>
              </h4>
              <div className="divide-y divide-slate-100 dark:divide-white/10">
                {block.items.map((item, i) => (
                  <div key={i} className="py-2.5 first:pt-0 last:pb-0 space-y-1 text-xs">
                    <div className="text-slate-500 dark:text-slate-400">{item.situation}</div>
                    <div className="font-semibold text-slate-900 dark:text-white">
                      {item.suggestedAction}
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.expectedDirection}</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">{block.disclaimer}</p>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
};

const AdCreativePreviewBlock: React.FC<{
  block: Extract<StructuredBlock, { type: 'ad_creative' }>;
}> = ({ block }) => {
  const [selectedPlatform, setSelectedPlatform] = useState<AdPlatform>(
    block.platforms[0] || 'Instagram'
  );

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#161829] overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-900 dark:text-white">
          {block.title}
        </span>
        <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-white/8">
          {block.platforms.map((platform) => (
            <button
              key={platform}
              type="button"
              onClick={() => setSelectedPlatform(platform)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap ${
                selectedPlatform === platform
                  ? 'bg-white dark:bg-[#23263E] text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 grid grid-cols-1 sm:grid-cols-5 gap-4 items-start">
        {/* Copy Details */}
        <div className="sm:col-span-3 space-y-2.5 text-xs">
          <div>
            <div className="text-[11px] text-slate-400">Headline</div>
            <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
              {block.creative.headline}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Primary Text</div>
            <p className="mt-0.5 text-slate-700 dark:text-slate-200 leading-relaxed">
              {block.creative.primaryText}
            </p>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Caption &amp; Concept</div>
            <p className="mt-0.5 text-slate-600 dark:text-slate-300">
              {block.creative.caption}
            </p>
          </div>
          <div className="pt-1 flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
            <span>CTA: <strong className="text-slate-800 dark:text-slate-200">{block.creative.cta}</strong></span>
            <span aria-hidden="true">·</span>
            <span>Format: {selectedPlatform}</span>
          </div>
        </div>

        {/* Simulated Platform Card Preview */}
        <div className="sm:col-span-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] overflow-hidden">
          {selectedPlatform !== 'Google Ads' && selectedPlatform !== 'Microsoft Ads' && block.creative.imageUrl ? (
            <img
              src={block.creative.imageUrl}
              alt={block.creative.headline}
              referrerPolicy="no-referrer"
              className="w-full h-32 object-cover"
            />
          ) : (
            <div className="px-3 pt-3 text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
              Sponsored · {block.creative.destinationUrl || 'urbanthread.in'}
            </div>
          )}
          <div className="p-3 space-y-1.5">
            <div className="text-xs font-semibold text-slate-900 dark:text-white line-clamp-2">
              {block.creative.headline}
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {selectedPlatform} Preview
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5538EE] dark:text-[#A89CFF]">
                {block.creative.cta}
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
