import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  PauseCircle,
  PlayCircle,
  Plus,
  Search,
  XCircle,
} from 'lucide-react';
import type { AdPlatform, Campaign, CampaignStatus } from '../types/duodot';
import { filterCampaigns } from '../utils/duodotEngine';

interface CampaignsViewProps {
  campaigns: Campaign[];
  onReview: (campaign: Campaign) => void;
  onEdit: (campaign: Campaign) => void;
  onApprove: (campaignId: string) => void;
  onPause: (campaignId: string) => void;
  onResume: (campaignId: string) => void;
  onAskAiCreate: () => void;
}

const STATUS_FILTERS: Array<CampaignStatus | 'All'> = [
  'All',
  'Pending Approval',
  'Approved',
  'Active',
  'Paused',
  'Draft',
  'Completed',
];

const PLATFORM_FILTERS: Array<AdPlatform | 'All'> = [
  'All',
  'Instagram',
  'Facebook',
  'Google Ads',
  'Microsoft Ads',
];

export const CampaignsView: React.FC<CampaignsViewProps> = ({
  campaigns,
  onReview,
  onEdit,
  onApprove,
  onPause,
  onResume,
  onAskAiCreate,
}) => {
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | 'All'>('All');
  const [platformFilter, setPlatformFilter] = useState<AdPlatform | 'All'>('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () =>
      filterCampaigns(campaigns, {
        status: statusFilter,
        platform: platformFilter,
        search,
      }),
    [campaigns, statusFilter, platformFilter, search]
  );

  const renderStatus = (status: CampaignStatus) => {
    if (status === 'Active' || status === 'Approved') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{status}</span>
        </span>
      );
    }
    if (status === 'Pending Approval' || status === 'Draft') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>{status}</span>
        </span>
      );
    }
    if (status === 'Paused') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <PauseCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{status}</span>
        </span>
      );
    }
    if (status === 'Cancelled') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
          <XCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{status}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>{status}</span>
      </span>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Campaigns
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Review drafts, approve proposed budgets, and manage active ads across platforms. Sample demo data.
          </p>
        </div>
        <button
          type="button"
          onClick={onAskAiCreate}
          className="h-10 px-4 rounded-xl bg-[#5538EE] hover:bg-[#462CD0] text-white text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create Campaign with AI</span>
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-2 border-b border-slate-200/80 dark:border-white/10">
        {/* Status Segmented Tabs */}
        <div
          role="group"
          aria-label="Filter campaigns by status"
          className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/6"
        >
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                statusFilter === st
                  ? 'bg-white dark:bg-[#23263E] text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Platform Filter & Search */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
          <select
            aria-label="Filter by advertising platform"
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value as AdPlatform | 'All')}
            className="h-9 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#161829] text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35"
          >
            {PLATFORM_FILTERS.map((pl) => (
              <option key={pl} value={pl}>
                {pl === 'All' ? 'All Platforms' : pl}
              </option>
            ))}
          </select>

          <div className="relative flex-1 sm:w-52">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter campaigns..."
              aria-label="Filter campaigns by keyword"
              className="w-full h-9 pl-8 pr-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#161829] text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35"
            />
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        Showing {filtered.length} of {campaigns.length} campaigns
      </div>

      {/* Campaign List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            No campaigns match your current filters
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Clear your search or switch status and platform filters to see all campaigns.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('All');
              setPlatformFilter('All');
              setSearch('');
            }}
            className="h-9 px-4 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/8"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] overflow-hidden">
          <div className="divide-y divide-slate-100 dark:divide-white/10">
            {filtered.map((campaign) => {
              const needsApproval =
                campaign.status === 'Pending Approval' || campaign.status === 'Draft';
              return (
                <div
                  key={campaign.id}
                  className="p-4 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition-colors"
                >
                  {/* Left: Info */}
                  <div className="flex items-start gap-4 min-w-0 flex-1">
                    {campaign.creative.imageUrl ? (
                      <img
                        src={campaign.creative.imageUrl}
                        alt={campaign.name}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-xl object-cover border border-slate-200 dark:border-white/10 shrink-0"
                      />
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-slate-100 dark:bg-white/8 border border-slate-200 dark:border-white/10 flex items-center justify-center text-xs font-semibold text-slate-500 dark:text-slate-300 shrink-0">
                        Ad
                      </div>
                    )}

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                          {campaign.name}
                        </h3>
                        {renderStatus(campaign.status)}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                        <span>{campaign.platform}</span>
                        <span aria-hidden="true">·</span>
                        <span>{campaign.objective}</span>
                        <span aria-hidden="true">·</span>
                        <span>{campaign.targetLocation}</span>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 truncate max-w-xl">
                        {campaign.creative.headline}
                      </p>
                    </div>
                  </div>

                  {/* Middle: Budget & Performance Preview */}
                  <div className="grid grid-cols-3 sm:flex items-center gap-6 shrink-0 text-xs">
                    <div>
                      <div className="text-slate-400">Daily Budget</div>
                      <div className="mt-0.5 font-semibold text-slate-900 dark:text-white tabular-nums">
                        ₹{campaign.dailyBudget.toLocaleString('en-IN')}/day
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Clicks (Demo)</div>
                      <div className="mt-0.5 font-semibold text-slate-900 dark:text-white tabular-nums">
                        {campaign.metrics.clicks > 0
                          ? campaign.metrics.clicks.toLocaleString('en-IN')
                          : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">CTR / ROAS</div>
                      <div className="mt-0.5 font-semibold text-slate-900 dark:text-white tabular-nums">
                        {campaign.metrics.clicks > 0
                          ? `${campaign.metrics.ctr}% · ${campaign.metrics.roas}x`
                          : 'Not started'}
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onReview(campaign)}
                      className="h-9 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Details</span>
                    </button>

                    {needsApproval && (
                      <button
                        type="button"
                        onClick={() => onApprove(campaign.id)}
                        className="h-9 px-3.5 rounded-xl bg-[#5538EE] hover:bg-[#462CD0] text-white text-xs font-semibold whitespace-nowrap"
                      >
                        Approve
                      </button>
                    )}

                    {campaign.status === 'Active' && (
                      <button
                        type="button"
                        onClick={() => onPause(campaign.id)}
                        className="h-9 px-3 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/8 flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <PauseCircle className="w-3.5 h-3.5" />
                        <span>Pause</span>
                      </button>
                    )}

                    {(campaign.status === 'Paused' || campaign.status === 'Approved') && (
                      <button
                        type="button"
                        onClick={() => onResume(campaign.id)}
                        className="h-9 px-3 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-xs font-medium text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>{campaign.status === 'Approved' ? 'Activate Demo' : 'Resume'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onEdit(campaign)}
                      className="h-9 px-3 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white whitespace-nowrap"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
