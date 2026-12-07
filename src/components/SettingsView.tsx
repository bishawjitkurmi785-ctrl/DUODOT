import React, { useState } from 'react';
import { Check, Moon, ShieldAlert, Sun } from 'lucide-react';
import type { AdPlatform, AppSettings, BusinessProfile, UserProfile } from '../types/duodot';

interface SettingsViewProps {
  business: BusinessProfile;
  user: UserProfile;
  settings: AppSettings;
  onSaveBusiness: (updated: BusinessProfile) => void;
  onSaveUser: (updated: UserProfile) => void;
  onUpdateSettings: (updated: AppSettings) => void;
}

const ALL_PLATFORMS: AdPlatform[] = ['Instagram', 'Facebook', 'Google Ads', 'Microsoft Ads'];

export const SettingsView: React.FC<SettingsViewProps> = ({
  business,
  user,
  settings,
  onSaveBusiness,
  onSaveUser,
  onUpdateSettings,
}) => {
  const [bizForm, setBizForm] = useState<BusinessProfile>(business);
  const [userForm, setUserForm] = useState<UserProfile>(user);

  const togglePlatform = (platform: AdPlatform) => {
    const exists = settings.preferredPlatforms.includes(platform);
    const next = exists
      ? settings.preferredPlatforms.filter((p) => p !== platform)
      : [...settings.preferredPlatforms, platform];
    onUpdateSettings({
      ...settings,
      preferredPlatforms: next.length > 0 ? next : [platform],
    });
  };

  const handleBusinessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveBusiness(bizForm);
  };

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveUser(userForm);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Settings &amp; Profile
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Update your business details, preferred platforms, and appearance.
        </p>
      </div>

      {/* Demo Prototype Disclosure */}
      <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] px-4 py-3 flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
        <ShieldAlert className="w-4 h-4 text-[#5538EE] dark:text-[#A89CFF] shrink-0" />
        <span>
          <strong>Frontend Prototype Mode:</strong> No external ad accounts are connected and no real ads are published or billed.
        </span>
      </div>

      {/* Business Profile */}
      <form
        onSubmit={handleBusinessSubmit}
        className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-4"
      >
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          Business Profile
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Business Name
            </label>
            <input
              type="text"
              required
              value={bizForm.businessName}
              onChange={(e) => setBizForm({ ...bizForm, businessName: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Business Category
            </label>
            <input
              type="text"
              required
              value={bizForm.category}
              onChange={(e) => setBizForm({ ...bizForm, category: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Website URL
            </label>
            <input
              type="url"
              value={bizForm.website}
              onChange={(e) => setBizForm({ ...bizForm, website: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Primary City &amp; Default Daily Budget (₹)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={bizForm.city}
                onChange={(e) => setBizForm({ ...bizForm, city: e.target.value })}
                aria-label="Primary City"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35"
              />
              <input
                type="number"
                min={100}
                value={bizForm.defaultDailyBudget}
                onChange={(e) =>
                  setBizForm({ ...bizForm, defaultDailyBudget: Number(e.target.value) || 500 })
                }
                aria-label="Default Daily Budget"
                className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35"
              />
            </div>
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
            Primary Advertising Goal
          </label>
          <input
            type="text"
            value={bizForm.goal}
            onChange={(e) => setBizForm({ ...bizForm, goal: e.target.value })}
            className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            className="h-9 px-4 rounded-xl bg-[#5538EE] hover:bg-[#462CD0] text-white text-xs font-semibold transition-colors"
          >
            Save Business Profile
          </button>
        </div>
      </form>

      {/* Personal Profile */}
      <form
        onSubmit={handleUserSubmit}
        className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-4"
      >
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          Personal Profile
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={userForm.name}
              onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Role
            </label>
            <input
              type="text"
              value={userForm.role}
              onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={userForm.email}
              onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            className="h-9 px-4 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-white/6 hover:bg-slate-50 dark:hover:bg-white/10 text-xs font-semibold text-slate-800 dark:text-white transition-colors"
          >
            Save Personal Profile
          </button>
        </div>
      </form>

      {/* Platforms, Notifications & Appearance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Preferred Advertising Platforms
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Select which platforms Duodot prioritizes when drafting new campaigns.
          </p>
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            {ALL_PLATFORMS.map((platform) => {
              const selected = settings.preferredPlatforms.includes(platform);
              return (
                <button
                  key={platform}
                  type="button"
                  onClick={() => togglePlatform(platform)}
                  className={`h-10 px-3 rounded-xl border text-xs font-medium flex items-center justify-between transition-colors ${
                    selected
                      ? 'border-[#5538EE] bg-[#5538EE]/8 text-[#5538EE] dark:text-[#A89CFF]'
                      : 'border-slate-200 dark:border-white/12 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <span>{platform}</span>
                  {selected && <Check className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Appearance &amp; Notifications
          </h2>

          <div className="flex items-center justify-between text-xs">
            <div>
              <div className="font-medium text-slate-900 dark:text-white">Theme Mode</div>
              <div className="text-slate-500 dark:text-slate-400">Choose light or dark workspace</div>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-white/6">
              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, theme: 'light' })}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${
                  settings.theme === 'light'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-500 dark:text-slate-300'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, theme: 'dark' })}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${
                  settings.theme === 'dark'
                    ? 'bg-[#23263E] text-white shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-white/10 space-y-2.5 text-xs">
            {(
              [
                ['approvalReminders', 'Campaign approval reminders'],
                ['weeklySummary', 'Weekly plain-English summary'],
                ['budgetAlerts', 'Daily budget threshold alerts'],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="flex items-center justify-between cursor-pointer">
                <span className="text-slate-700 dark:text-slate-200">{label}</span>
                <input
                  type="checkbox"
                  checked={settings.notifications[key]}
                  onChange={(e) =>
                    onUpdateSettings({
                      ...settings,
                      notifications: {
                        ...settings.notifications,
                        [key]: e.target.checked,
                      },
                    })
                  }
                  className="w-4 h-4 accent-[#5538EE] rounded"
                />
              </label>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
