import React from 'react';
import {
  CheckCircle2,
  Eye,
  Pencil,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type { Campaign } from '../types/duodot';

interface CampaignApprovalCardProps {
  campaign: Campaign;
  onReview: (campaign: Campaign) => void;
  onEdit: (campaign: Campaign) => void;
  onApprove: (campaignId: string) => void;
  onCancel: (campaignId: string) => void;
  onOpenCampaigns: () => void;
}

export const CampaignApprovalCard: React.FC<CampaignApprovalCardProps> = ({
  campaign,
  onReview,
  onEdit,
  onApprove,
  onCancel,
  onOpenCampaigns,
}) => {
  const isPending = campaign.status === 'Pending Approval' || campaign.status === 'Draft';
  const isApproved = campaign.status === 'Approved' || campaign.status === 'Active';
  const isCancelled = campaign.status === 'Cancelled';

  return (
    <div className="mt-3 rounded-2xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#161829] overflow-hidden">
      {/* Header Banner */}
      <div className="px-4 py-3 border-b border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 bg-slate-50/80 dark:bg-white/[0.03]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#5538EE] dark:text-[#A89CFF] shrink-0" />
          <span className="text-xs font-semibold text-slate-900 dark:text-white">
            {isPending
              ? 'Approval Required — Review Before Publishing'
              : isApproved
                ? `Campaign Approved (${campaign.approvedAt || 'Ready'})`
                : `Campaign ${campaign.status}`}
          </span>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {campaign.platform} · {campaign.objective}
        </span>
      </div>

      {/* Main Details */}
      <div className="p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {campaign.creative.imageUrl && (
            <img
              src={campaign.creative.imageUrl}
              alt={campaign.name}
              referrerPolicy="no-referrer"
              className="w-full sm:w-28 h-28 rounded-xl object-cover border border-slate-200 dark:border-white/10 shrink-0"
            />
          )}
          <div className="flex-1 min-w-0 space-y-1.5">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              {campaign.name}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Headline: <span className="font-medium text-slate-800 dark:text-slate-100">{campaign.creative.headline}</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Audience: {campaign.audienceSummary}
            </p>
          </div>
        </div>

        {/* Clean Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100 dark:border-white/10">
          <div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Daily Budget</div>
            <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
              ₹{campaign.dailyBudget.toLocaleString('en-IN')}/day
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Total ({campaign.durationDays} days)
            </div>
            <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
              ₹{campaign.totalBudget.toLocaleString('en-IN')}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Location</div>
            <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white truncate">
              {campaign.targetLocation}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Est. Reach</div>
            <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
              {campaign.estimatedReach}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onReview(campaign)}
              className="h-9 px-3.5 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/6 hover:bg-slate-50 dark:hover:bg-white/10 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Review Campaign</span>
            </button>

            {!isCancelled && (
              <button
                type="button"
                onClick={() => onEdit(campaign)}
                className="h-9 px-3.5 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/6 hover:bg-slate-50 dark:hover:bg-white/10 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Campaign</span>
              </button>
            )}

            {isPending && (
              <>
                <button
                  type="button"
                  onClick={() => onApprove(campaign.id)}
                  className="h-9 px-4 rounded-xl bg-[#5538EE] hover:bg-[#462CD0] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Approve Campaign</span>
                </button>
                <button
                  type="button"
                  onClick={() => onCancel(campaign.id)}
                  className="h-9 px-3.5 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Cancel Campaign</span>
                </button>
              </>
            )}

            {isApproved && (
              <button
                type="button"
                onClick={onOpenCampaigns}
                className="h-9 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>View in Campaigns</span>
              </button>
            )}
          </div>

          <span className="text-[11px] text-slate-400">
            Demo preview · No live account charged
          </span>
        </div>
      </div>
    </div>
  );
};
