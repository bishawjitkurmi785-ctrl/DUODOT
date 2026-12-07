export type PageId =
  | 'home'
  | 'analysis'
  | 'campaigns'
  | 'audience'
  | 'performance'
  | 'settings';

export type AdPlatform = 'Instagram' | 'Facebook' | 'Google Ads' | 'Microsoft Ads';

export type CampaignStatus =
  | 'Pending Approval'
  | 'Approved'
  | 'Active'
  | 'Paused'
  | 'Draft'
  | 'Completed'
  | 'Cancelled';

export type DateRangeKey = '7d' | '30d' | '90d';

export interface Attachment {
  id: string;
  type: 'image' | 'file' | 'link' | 'voice';
  name: string;
  url?: string;
  previewUrl?: string;
  sizeLabel?: string;
  durationSec?: number;
  transcript?: string;
}

export interface AdCreativeDraft {
  headline: string;
  primaryText: string;
  caption: string;
  cta: string;
  creativeConcept: string;
  imageUrl?: string;
  destinationUrl?: string;
}

export interface Campaign {
  id: string;
  name: string;
  platform: AdPlatform;
  objective: string;
  dailyBudget: number;
  durationDays: number;
  totalBudget: number;
  targetLocation: string;
  audienceSummary: string;
  estimatedReach: string;
  status: CampaignStatus;
  approvalRequired: boolean;
  approvedAt?: string;
  creative: AdCreativeDraft;
  metrics: {
    impressions: number;
    reach: number;
    clicks: number;
    ctr: number;
    conversions: number;
    cpc: number;
    spend: number;
    roas: number;
  };
  createdAt: string;
  isDemo: true;
}

export type StructuredBlock =
  | {
      type: 'business_analysis';
      title: string;
      category: string;
      positioning: string;
      customerNeeds: string[];
      opportunities: string[];
      recommendedObjectives: string[];
    }
  | {
      type: 'weakness_detection';
      title: string;
      items: Array<{
        issue: string;
        impact: string;
        fix: string;
        severity: 'High' | 'Medium' | 'Low';
      }>;
    }
  | {
      type: 'recommendations';
      title: string;
      items: Array<{
        action: string;
        reason: string;
        area: string;
      }>;
    }
  | {
      type: 'ad_creative';
      title: string;
      platforms: AdPlatform[];
      creative: AdCreativeDraft;
    }
  | {
      type: 'budget_intelligence';
      title: string;
      dailyBudget: number;
      durationDays: number;
      totalBudget: number;
      estimatedReach: string;
      estimatedClicks: string;
      split: Array<{ label: string; sharePercent: number; amount: number }>;
      note: string;
    }
  | {
      type: 'audience_snapshot';
      title: string;
      segments: Array<{
        name: string;
        sharePercent: number;
        behavior: string;
        suggestion: string;
      }>;
    }
  | {
      type: 'optimization_plan';
      title: string;
      items: Array<{
        situation: string;
        suggestedAction: string;
        expectedDirection: string;
      }>;
      disclaimer: string;
    };

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  attachments?: Attachment[];
  blocks?: StructuredBlock[];
  campaignId?: string;
  followUpSuggestions?: string[];
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface BusinessProfile {
  businessName: string;
  category: string;
  website: string;
  city: string;
  defaultDailyBudget: number;
  goal: string;
}

export interface UserProfile {
  name: string;
  role: string;
  email: string;
  avatarUrl: string;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  preferredPlatforms: AdPlatform[];
  notifications: {
    approvalReminders: boolean;
    weeklySummary: boolean;
    budgetAlerts: boolean;
  };
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  targetPage: PageId;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'warning';
}

export interface PerformancePoint {
  label: string;
  spend: number;
  clicks: number;
  conversions: number;
  impressions: number;
}

export interface PerformanceDataset {
  range: DateRangeKey;
  rangeLabel: string;
  previousPeriodLabel: string;
  summary: {
    spend: number;
    spendDelta: string;
    impressions: number;
    impressionsDelta: string;
    reach: number;
    reachDelta: string;
    clicks: number;
    clicksDelta: string;
    ctr: number;
    ctrDelta: string;
    conversions: number;
    conversionsDelta: string;
    cpc: number;
    cpcDelta: string;
    roas: number;
    roasDelta: string;
  };
  series: PerformancePoint[];
  budgetPlan: {
    plannedDaily: number;
    actualDailyAvg: number;
    estimatedMonthlyReach: string;
    actualReachSoFar: number;
  };
}
