import React, { useEffect, useState } from 'react';
import { CheckCircle2, ShieldCheck, X, XCircle } from 'lucide-react';
import type { AdPlatform, Campaign } from '../types/duodot';
import { calculateTotalBudget, estimateReachRange } from '../utils/duodotEngine';

interface CampaignModalProps {
  campaign: Campaign | null;
  initialMode: 'review' | 'edit';
  onClose: () => void;
  onSaveEdit: (updated: Campaign) => void;
  onApprove: (campaignId: string) => void;
  onCancel: (campaignId: string) => void;
}

const PLATFORMS: AdPlatform[] = ['Instagram', 'Facebook', 'Google Ads', 'Microsoft Ads'];

export const CampaignModal: React.FC<CampaignModalProps> = ({
  campaign,
  initialMode,
  onClose,
  onSaveEdit,
  onApprove,
  onCancel,
}) => {
  const [mode, setMode] = useState<'review' | 'edit'>(initialMode);
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState<AdPlatform>('Instagram');
  const [objective, setObjective] = useState('');
  const [dailyBudget, setDailyBudget] = useState(500);
  const [durationDays, setDurationDays] = useState(14);
  const [targetLocation, setTargetLocation] = useState('');
  const [audienceSummary, setAudienceSummary] = useState('');
  const [headline, setHeadline] = useState('');
  const [primaryText, setPrimaryText] = useState('');
  const [cta, setCta] = useState('');

  useEffect(() => {
    if (!campaign) return;
    setMode(initialMode);
    setName(campaign.name);
    setPlatform(campaign.platform);
    setObjective(campaign.objective);
    setDailyBudget(campaign.dailyBudget);
    setDurationDays(campaign.durationDays);
    setTargetLocation(campaign.targetLocation);
    setAudienceSummary(campaign.audienceSummary);
    setHeadline(campaign.creative.headline);
    setPrimaryText(campaign.creative.primaryText);
    setCta(campaign.creative.cta);
  }, [campaign, initialMode]);

  if (!campaign) return null;

  const isPending = campaign.status === 'Pending Approval' || campaign.status === 'Draft';
  const computedTotal = calculateTotalBudget(dailyBudget, durationDays);
  const computedReach = estimateReachRange(dailyBudget, durationDays);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: Campaign = {
      ...campaign,
      name: name.trim() || campaign.name,
      platform,
      objective: objective.trim() || campaign.objective,
      dailyBudget: Math.max(100, Number(dailyBudget) || 500),
      durationDays: Math.max(1, Number(durationDays) || 14),
      totalBudget: computedTotal,
      estimatedReach: computedReach,
      targetLocation: targetLocation.trim() || campaign.targetLocation,
      audienceSummary: audienceSummary.trim() || campaign.audienceSummary,
      creative: {
        ...campaign.creative,
        headline: headline.trim() || campaign.creative.headline,
        primaryText: primaryText.trim() || campaign.creative.primaryText,
        cta: cta.trim() || campaign.creative.cta,
      },
    };
    onSaveEdit(updated);
    setMode('review');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Campaign details for ${campaign.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#161829] border border-slate-200 dark:border-white/12 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-white/10 flex items-center justify-between gap-4 sticky top-0 bg-white dark:bg-[#161829] z-10">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {mode === 'edit' ? 'Edit Campaign Settings' : 'Campaign Review'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {campaign.platform} · Status: {campaign.status}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close campaign dialog"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/8 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {mode === 'edit' ? (
          <form onSubmit={handleSave} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Campaign Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/40"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Platform
                </label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value as AdPlatform)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#1E2036] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/40"
                >
                  {PLATFORMS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Daily Budget (₹)
                </label>
                <input
                  type="number"
                  min={100}
                  max={100000}
                  required
                  value={dailyBudget}
                  onChange={(e) => setDailyBudget(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5538EE]/40"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Duration (Days)
                </label>
                <input
                  type="number"
                  min={1}
                  max={90}
                  required
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5538EE]/40"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Target Location
                </label>
                <input
                  type="text"
                  required
                  value={targetLocation}
                  onChange={(e) => setTargetLocation(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/40"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Objective
                </label>
                <input
                  type="text"
                  required
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/40"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Audience Summary
              </label>
              <input
                type="text"
                required
                value={audienceSummary}
                onChange={(e) => setAudienceSummary(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/40"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Ad Headline
              </label>
              <input
                type="text"
                required
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/40"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Primary Ad Text
              </label>
              <textarea
                rows={3}
                required
                value={primaryText}
                onChange={(e) => setPrimaryText(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/40"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-100 dark:border-white/10">
              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Estimated total: <strong className="text-slate-900 dark:text-white">₹{computedTotal.toLocaleString('en-IN')}</strong> · {computedReach}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMode('review')}
                  className="h-9 px-4 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-medium text-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-4 rounded-xl bg-[#5538EE] hover:bg-[#462CD0] text-white text-xs font-semibold"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="p-6 space-y-5">
            {isPending && (
              <div className="p-3.5 rounded-xl bg-[#5538EE]/8 dark:bg-[#5538EE]/15 border border-[#5538EE]/20 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#5538EE] dark:text-[#A89CFF] shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  <strong>Explicit Approval Required:</strong> Duodot never launches or bills a campaign automatically. Review these settings before approving.
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              {campaign.creative.imageUrl && (
                <img
                  src={campaign.creative.imageUrl}
                  alt={campaign.name}
                  referrerPolicy="no-referrer"
                  className="w-full sm:w-40 h-36 rounded-xl object-cover border border-slate-200 dark:border-white/10 shrink-0"
                />
              )}
              <div className="space-y-2 text-xs">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {campaign.name}
                </h3>
                <p className="font-semibold text-slate-800 dark:text-slate-100">
                  {campaign.creative.headline}
                </p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {campaign.creative.primaryText}
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  CTA Button: <strong className="text-slate-800 dark:text-slate-200">{campaign.creative.cta}</strong>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-100 dark:border-white/10 text-xs">
              <div>
                <div className="text-slate-400">Daily Budget</div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                  ₹{campaign.dailyBudget.toLocaleString('en-IN')}
                </div>
              </div>
              <div>
                <div className="text-slate-400">Total Budget</div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                  ₹{campaign.totalBudget.toLocaleString('en-IN')}
                </div>
              </div>
              <div>
                <div className="text-slate-400">Location</div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {campaign.targetLocation}
                </div>
              </div>
              <div>
                <div className="text-slate-400">Duration</div>
                <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                  {campaign.durationDays} days
                </div>
              </div>
            </div>

            <div className="text-xs space-y-1">
              <div className="text-slate-400">Target Audience</div>
              <div className="text-slate-700 dark:text-slate-200">{campaign.audienceSummary}</div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setMode('edit')}
                className="h-9 px-4 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/8"
              >
                Edit Campaign
              </button>

              <div className="flex items-center gap-2">
                {isPending && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        onCancel(campaign.id);
                        onClose();
                      }}
                      className="h-9 px-4 rounded-xl border border-slate-200 dark:border-white/12 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 flex items-center gap-1.5"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancel Campaign</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onApprove(campaign.id);
                        onClose();
                      }}
                      className="h-9 px-4 rounded-xl bg-[#5538EE] hover:bg-[#462CD0] text-white text-xs font-semibold flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approve Campaign</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
