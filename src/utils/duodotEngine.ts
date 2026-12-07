import {
  ASSET_SNEAKERS,
  ASSET_SUMMER_APPAREL,
  AUDIENCE_INSIGHTS_DATA,
  BUSINESS_ANALYSIS_DATA,
  OPTIMIZATION_SUGGESTIONS,
} from '../data/seedData';
import type {
  AdPlatform,
  Attachment,
  BusinessProfile,
  Campaign,
  CampaignStatus,
  ChatMessage,
  StructuredBlock,
} from '../types/duodot';

export function calculateTotalBudget(dailyBudget: number, durationDays: number): number {
  const safeDaily = Math.max(100, Math.round(dailyBudget));
  const safeDays = Math.max(1, Math.round(durationDays));
  return safeDaily * safeDays;
}

export function estimateReachRange(dailyBudget: number, durationDays: number): string {
  const total = calculateTotalBudget(dailyBudget, durationDays);
  const low = Math.round((total * 2.1) / 100) * 100;
  const high = Math.round((total * 3.2) / 100) * 100;
  return `${low.toLocaleString('en-IN')} – ${high.toLocaleString('en-IN')} people`;
}

export function parseBudgetFromText(text: string, fallback = 500): number {
  const match = text.match(/(?:₹|rs\.?|inr|\$)?\s*(\d{3,6})\s*(?:\/?\s*(?:per\s+)?day|daily)?/i);
  if (match) {
    const parsed = Number.parseInt(match[1], 10);
    if (Number.isFinite(parsed) && parsed >= 100 && parsed <= 500000) {
      return parsed;
    }
  }
  return fallback;
}

export function detectPlatformsFromText(text: string): AdPlatform[] {
  const lower = text.toLowerCase();
  const detected: AdPlatform[] = [];
  if (lower.includes('instagram') || lower.includes('ig ') || lower.includes('reels')) {
    detected.push('Instagram');
  }
  if (lower.includes('facebook') || lower.includes('fb ') || lower.includes('meta')) {
    detected.push('Facebook');
  }
  if (lower.includes('google') || lower.includes('search')) {
    detected.push('Google Ads');
  }
  if (lower.includes('microsoft') || lower.includes('bing')) {
    detected.push('Microsoft Ads');
  }
  return detected.length > 0 ? detected : ['Instagram', 'Facebook'];
}

export function detectLocationFromText(text: string, fallbackCity: string): string {
  const cities = [
    'Bengaluru',
    'Bangalore',
    'Mumbai',
    'Delhi',
    'Hyderabad',
    'Pune',
    'Chennai',
    'Kolkata',
    'India',
  ];
  const lower = text.toLowerCase();
  for (const city of cities) {
    if (lower.includes(city.toLowerCase())) {
      return city === 'Bangalore' ? 'Bengaluru' : city;
    }
  }
  return fallbackCity || 'Bengaluru';
}

export function filterCampaigns(
  campaigns: Campaign[],
  filters: {
    status: CampaignStatus | 'All';
    platform: AdPlatform | 'All';
    search: string;
  }
): Campaign[] {
  const query = filters.search.trim().toLowerCase();
  return campaigns.filter((c) => {
    if (filters.status !== 'All' && c.status !== filters.status) return false;
    if (filters.platform !== 'All' && c.platform !== filters.platform) return false;
    if (query) {
      const hay = `${c.name} ${c.platform} ${c.objective} ${c.targetLocation} ${c.creative.headline}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export type CampaignAction = 'approve' | 'cancel' | 'pause' | 'resume';

export function transitionCampaignStatus(
  campaign: Campaign,
  action: CampaignAction,
  nowLabel = 'Just now'
): Campaign {
  switch (action) {
    case 'approve':
      if (campaign.status === 'Cancelled' || campaign.status === 'Completed') {
        return campaign;
      }
      return {
        ...campaign,
        status: 'Approved',
        approvalRequired: false,
        approvedAt: nowLabel,
      };
    case 'cancel':
      return {
        ...campaign,
        status: 'Cancelled',
        approvalRequired: false,
      };
    case 'pause':
      if (campaign.status !== 'Active' && campaign.status !== 'Approved') {
        return campaign;
      }
      return {
        ...campaign,
        status: 'Paused',
      };
    case 'resume':
      // Enforce approval rule: drafts or pending approval cannot become active without explicit approval
      if (campaign.approvalRequired || campaign.status === 'Pending Approval' || campaign.status === 'Draft') {
        return campaign;
      }
      if (campaign.status === 'Paused' || campaign.status === 'Approved') {
        return {
          ...campaign,
          status: 'Active',
        };
      }
      return campaign;
  }
}

export interface AssistantReplyResult {
  assistantMessage: ChatMessage;
  newCampaignProposal?: Campaign;
}

export function generateAssistantReply(
  userText: string,
  attachments: Attachment[],
  context: {
    business: BusinessProfile;
    campaigns: Campaign[];
  }
): AssistantReplyResult {
  const lower = userText.toLowerCase();
  const hasImage = attachments.some((a) => a.type === 'image');
  const imageAttachment = attachments.find((a) => a.type === 'image');
  const linkAttachment = attachments.find((a) => a.type === 'link');
  const fileAttachment = attachments.find((a) => a.type === 'file');
  const voiceAttachment = attachments.find((a) => a.type === 'voice');

  const dailyBudget = parseBudgetFromText(userText, context.business.defaultDailyBudget || 500);
  const platforms = detectPlatformsFromText(userText);
  const primaryPlatform = platforms[0];
  const location = detectLocationFromText(userText, context.business.city);
  const nowTime = 'Just now';

  const isWeaknessQuery =
    lower.includes('weakness') ||
    lower.includes('why') ||
    lower.includes('not performing') ||
    lower.includes('problem') ||
    lower.includes('wrong');

  const isAudienceQuery =
    lower.includes('audience') ||
    lower.includes('who is') ||
    lower.includes('engaging') ||
    lower.includes('customer group') ||
    lower.includes('clicking');

  const isImproveQuery =
    lower.includes('improve') ||
    lower.includes('optimize') ||
    lower.includes('better') ||
    lower.includes('fix');

  const isBudgetOrGrowthQuery =
    lower.includes('grow') ||
    lower.includes('growth') ||
    lower.includes('plan') ||
    (lower.includes('budget') && !lower.includes('create') && !lower.includes('campaign') && !lower.includes('ad'));

  const isAnalysisQuery =
    lower.includes('analyze') ||
    lower.includes('analyse') ||
    lower.includes('business');

  const isCampaignOrAdCreate =
    hasImage ||
    Boolean(linkAttachment) ||
    Boolean(voiceAttachment) ||
    lower.includes('create') ||
    lower.includes('campaign') ||
    lower.includes('advertisement') ||
    lower.includes('make an ad') ||
    lower.includes('launch') ||
    lower.includes('promote') ||
    lower.includes('more customers') ||
    lower.includes('₹');

  // 1. Campaign & Ad Creation (with mandatory Approval Card)
  if (isCampaignOrAdCreate && !isWeaknessQuery && !isAudienceQuery && !isImproveQuery) {
    const durationDays = 14;
    const totalBudget = calculateTotalBudget(dailyBudget, durationDays);
    const estimatedReach = estimateReachRange(dailyBudget, durationDays);

    const subjectHint = lower.includes('sneaker') || lower.includes('shoe')
      ? 'Minimalist Footwear Drop'
      : lower.includes('clothing') || lower.includes('linen') || lower.includes('summer') || lower.includes('shirt')
        ? 'Summer Apparel Collection'
        : `${context.business.businessName} Growth Campaign`;

    const chosenImage =
      imageAttachment?.previewUrl ||
      (lower.includes('sneaker') || lower.includes('shoe') ? ASSET_SNEAKERS : ASSET_SUMMER_APPAREL);

    const destination = linkAttachment?.url || context.business.website;

    const proposalId = `cmp-${Date.now()}`;
    const proposal: Campaign = {
      id: proposalId,
      name: `${subjectHint} — ${location}`,
      platform: primaryPlatform,
      objective: lower.includes('visit') || lower.includes('local') ? 'Local Store Visits & Sales' : 'More Customers & Online Orders',
      dailyBudget,
      durationDays,
      totalBudget,
      targetLocation: location,
      audienceSummary: `Young professionals & shoppers (22–36) in ${location} interested in ${context.business.category.toLowerCase()}`,
      estimatedReach,
      status: 'Pending Approval',
      approvalRequired: true,
      creative: {
        headline:
          lower.includes('sneaker') || lower.includes('shoe')
            ? `Clean Everyday Sneakers — Delivered in ${location}`
            : `Fresh ${subjectHint} for ${location}`,
        primaryText: `Discover ${context.business.businessName}'s newest styles crafted for everyday comfort. ${
          linkAttachment ? `Explore full details at ${linkAttachment.url}.` : 'Order online with fast local dispatch and easy exchanges.'
        }`,
        caption: `Built for warm days and effortless style in ${location}. Tap to explore.`,
        cta: 'Shop Now',
        creativeConcept: imageAttachment
          ? `Uses your uploaded image (${imageAttachment.name}) paired with clean headline overlay and clear pricing.`
          : 'Clean studio product spotlight with warm natural lighting and concise headline.',
        imageUrl: chosenImage,
        destinationUrl: destination,
      },
      metrics: {
        impressions: 0,
        reach: 0,
        clicks: 0,
        ctr: 0,
        conversions: 0,
        cpc: 0,
        spend: 0,
        roas: 0,
      },
      createdAt: 'Just now',
      isDemo: true,
    };

    const attachmentContextParts: string[] = [];
    if (imageAttachment) attachmentContextParts.push(`your product photo (${imageAttachment.name})`);
    if (linkAttachment) attachmentContextParts.push(`the link ${linkAttachment.url}`);
    if (fileAttachment) attachmentContextParts.push(`your attached brief (${fileAttachment.name})`);
    if (voiceAttachment) attachmentContextParts.push('your voice instructions');

    const contextAck =
      attachmentContextParts.length > 0
        ? `Using ${attachmentContextParts.join(', ')}, `
        : '';

    const blocks: StructuredBlock[] = [
      {
        type: 'ad_creative',
        title: 'Prepared Ad Creative & Multi-Platform Preview',
        platforms: platforms.length > 1 ? platforms : [primaryPlatform, 'Facebook', 'Google Ads'],
        creative: proposal.creative,
      },
      {
        type: 'budget_intelligence',
        title: 'Estimated Budget Plan',
        dailyBudget,
        durationDays,
        totalBudget,
        estimatedReach,
        estimatedClicks: `${Math.round((totalBudget / 9) * 0.85).toLocaleString('en-IN')} – ${Math.round((totalBudget / 7.5) * 1.1).toLocaleString('en-IN')} clicks`,
        split: [
          { label: `${primaryPlatform} Discovery`, sharePercent: 70, amount: Math.round(dailyBudget * 0.7) },
          { label: 'Warm Visitor Follow-Up', sharePercent: 30, amount: Math.round(dailyBudget * 0.3) },
        ],
        note: 'These reach figures are planning estimates based on typical local rates, not guaranteed outcomes.',
      },
    ];

    return {
      newCampaignProposal: proposal,
      assistantMessage: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: `${contextAck}I put together a ${primaryPlatform} campaign draft for ${location} at ₹${dailyBudget.toLocaleString('en-IN')}/day. Nothing will ever go live automatically—please review the campaign card below and approve or edit it when you are ready.`,
        timestamp: nowTime,
        campaignId: proposalId,
        blocks,
        followUpSuggestions: [
          'Change daily budget to ₹750',
          'Make the headline shorter and punchier',
          'Also target Mumbai alongside Bengaluru',
        ],
      },
    };
  }

  // 2. Weakness Detection
  if (isWeaknessQuery) {
    return {
      assistantMessage: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: `I reviewed ${context.business.businessName}'s current ads and found the main reasons clicks and conversions slow down. Fixing these starts with clearer calls to action and fresher visuals.`,
        timestamp: nowTime,
        blocks: [
          {
            type: 'weakness_detection',
            title: 'Advertising Weaknesses Detected',
            items: BUSINESS_ANALYSIS_DATA.weaknesses.slice(0, 3),
          },
          {
            type: 'recommendations',
            title: 'Specific Next Steps',
            items: BUSINESS_ANALYSIS_DATA.recommendations.slice(0, 3).map((r) => ({
              action: r.title,
              reason: r.detail,
              area: r.area,
            })),
          },
        ],
        followUpSuggestions: [
          'Create a fresh ad to replace the fatigued one',
          'Check which audience segment is dropping off',
        ],
      },
    };
  }

  // 3. Audience Intelligence & Engagement
  if (isAudienceQuery) {
    return {
      assistantMessage: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: `Here is how different groups are interacting with ${context.business.businessName}'s ads. All groups are aggregated and privacy-safe—showing behavior patterns without tracking individuals.`,
        timestamp: nowTime,
        blocks: [
          {
            type: 'audience_snapshot',
            title: 'Audience Engagement Breakdown',
            segments: AUDIENCE_INSIGHTS_DATA.engagementSegments.map((s) => ({
              name: s.name,
              sharePercent: s.sharePercent,
              behavior: s.pattern,
              suggestion: s.recommendation,
            })),
          },
        ],
        followUpSuggestions: [
          'Build a follow-up ad for clickers who did not buy',
          'Which city gives the best return?',
        ],
      },
    };
  }

  // 4. Campaign Optimization / Improve
  if (isImproveQuery) {
    return {
      assistantMessage: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: `Based on your sample campaign performance, you do not need to increase total spending to get better results. Rebalancing ₹150/day and refreshing one ad creative are the highest-leverage improvements right now.`,
        timestamp: nowTime,
        blocks: [
          {
            type: 'optimization_plan',
            title: 'Campaign Optimization Plan',
            items: OPTIMIZATION_SUGGESTIONS.map((o) => ({
              situation: o.situation,
              suggestedAction: o.suggestedAction,
              expectedDirection: o.expectedDirection,
            })),
            disclaimer: 'Suggestions indicate expected direction of improvement based on past patterns and are not guaranteed results.',
          },
        ],
        followUpSuggestions: [
          'Prepare a new lifestyle ad draft for Instagram',
          'Analyze my business opportunities',
        ],
      },
    };
  }

  // 5. Business Analysis
  if (isAnalysisQuery) {
    return {
      assistantMessage: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: `Here is a plain-English snapshot of ${context.business.businessName}'s position in ${context.business.city}, where customers are responding best, and what to focus on next.`,
        timestamp: nowTime,
        blocks: [
          {
            type: 'business_analysis',
            title: `Business Analysis — ${context.business.businessName}`,
            category: BUSINESS_ANALYSIS_DATA.overview.category,
            positioning: BUSINESS_ANALYSIS_DATA.overview.positioning,
            customerNeeds: [
              'Breathable fabrics suited for warm weather',
              'Versatile minimal styles that work from office to weekend',
              'Clear size assurance and fast local delivery',
            ],
            opportunities: BUSINESS_ANALYSIS_DATA.opportunities.map((o) => `${o.title}: ${o.detail}`),
            recommendedObjectives: [
              'Website Purchases (Google Search for high-intent local buyers)',
              'Product Discovery (Instagram Reels & Stories with fresh lifestyle visuals)',
            ],
          },
          {
            type: 'recommendations',
            title: 'Priority Recommendations',
            items: BUSINESS_ANALYSIS_DATA.recommendations.slice(0, 3).map((r) => ({
              action: r.title,
              reason: r.detail,
              area: r.area,
            })),
          },
        ],
        followUpSuggestions: [
          'Create an Instagram campaign from this analysis',
          'Find my advertising weaknesses',
        ],
      },
    };
  }

  // 6. Growth & Budget Planning
  if (isBudgetOrGrowthQuery) {
    const total30 = calculateTotalBudget(dailyBudget, 30);
    return {
      assistantMessage: {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: `With ₹${dailyBudget.toLocaleString('en-IN')}/day (about ₹${total30.toLocaleString('en-IN')} over 30 days), the smartest growth path for ${context.business.businessName} is splitting budget between capturing high-intent local searchers and introducing your best products on Instagram.`,
        timestamp: nowTime,
        blocks: [
          {
            type: 'budget_intelligence',
            title: '30-Day Growth Budget Allocation',
            dailyBudget,
            durationDays: 30,
            totalBudget: total30,
            estimatedReach: estimateReachRange(dailyBudget, 30),
            estimatedClicks: `${Math.round((total30 / 8.5) * 0.9).toLocaleString('en-IN')} – ${Math.round((total30 / 7.2) * 1.05).toLocaleString('en-IN')} clicks`,
            split: [
              { label: 'Instagram New Customer Discovery', sharePercent: 50, amount: Math.round(dailyBudget * 0.5) },
              { label: 'Google Local High-Intent Search', sharePercent: 35, amount: Math.round(dailyBudget * 0.35) },
              { label: 'Facebook Warm Visitor Reminder', sharePercent: 15, amount: Math.round(dailyBudget * 0.15) },
            ],
            note: 'Budget projections are demonstration estimates—actual delivery varies by season and competition.',
          },
        ],
        followUpSuggestions: [
          `Create this Instagram campaign at ₹${dailyBudget}/day`,
          'Show my current performance numbers',
        ],
      },
    };
  }

  // 7. Conversational Clarification / Default Helpful Partner Response
  return {
    assistantMessage: {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: `I can help with that for ${context.business.businessName}. To prepare the sharpest recommendation or campaign draft, tell me a quick detail or two: which product or service do you want to promote, what is your comfortable daily budget (for example ₹500/day), and which city should we target?`,
      timestamp: nowTime,
      followUpSuggestions: [
        'Create an Instagram campaign for sneakers at ₹500/day in Bengaluru',
        'Analyze my business and find weaknesses',
        'Understand which audience segment clicks most',
      ],
    },
  };
}
