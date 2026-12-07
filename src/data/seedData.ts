import type {
  AppNotification,
  AppSettings,
  BusinessProfile,
  Campaign,
  Conversation,
  DateRangeKey,
  PerformanceDataset,
  UserProfile,
} from '../types/duodot';

export const ASSET_AVATAR_OWNER = '/src/assets/images/avatar_business_owner_1796588327187.jpg';
export const ASSET_SNEAKERS = '/src/assets/images/product_white_sneakers_1796588327257.jpg';
export const ASSET_SUMMER_APPAREL = '/src/assets/images/product_summer_apparel_1796588328241.jpg';

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Rahul Sharma',
  role: 'Business Owner',
  email: 'rahul@urbanthread.in',
  avatarUrl: ASSET_AVATAR_OWNER,
};

export const INITIAL_BUSINESS_PROFILE: BusinessProfile = {
  businessName: 'UrbanThread Studio',
  category: 'Modern Menswear & Footwear',
  website: 'https://urbanthread.in',
  city: 'Bengaluru',
  defaultDailyBudget: 500,
  goal: 'Grow online store orders & local boutique visits',
};

export const INITIAL_SETTINGS: AppSettings = {
  theme: 'light',
  preferredPlatforms: ['Instagram', 'Facebook', 'Google Ads'],
  notifications: {
    approvalReminders: true,
    weeklySummary: true,
    budgetAlerts: true,
  },
};

export const SUGGESTED_PROMPTS: Array<{ id: string; label: string; prompt: string }> = [
  {
    id: 'analyze',
    label: 'Analyze my business',
    prompt: 'Analyze my business and tell me where my biggest advertising opportunities are.',
  },
  {
    id: 'create',
    label: 'Create an advertisement',
    prompt: 'Create an Instagram advertisement for my new summer linen collection with a ₹500 daily budget in Bengaluru.',
  },
  {
    id: 'improve',
    label: 'Improve my campaign',
    prompt: 'Review my active campaigns and suggest simple ways I can improve results without spending more.',
  },
  {
    id: 'audience',
    label: 'Understand my audience',
    prompt: 'Find out which audience segments are engaging with my ads and who needs a better follow-up.',
  },
  {
    id: 'weaknesses',
    label: 'Find my advertising weaknesses',
    prompt: 'Analyze my business and tell me why some of my ads are not performing well.',
  },
  {
    id: 'grow',
    label: 'Grow my business',
    prompt: 'Suggest a 30-day growth plan for UrbanThread Studio using ₹500 to ₹800 per day.',
  },
];

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'cmp-summer-linen',
    name: 'Summer Linen Capsule — Bengaluru',
    platform: 'Instagram',
    objective: 'Online Store Sales',
    dailyBudget: 500,
    durationDays: 14,
    totalBudget: 7000,
    targetLocation: 'Bengaluru, Karnataka',
    audienceSummary: 'Adults 22–36 interested in minimal fashion, weekend wear & local boutiques',
    estimatedReach: '14,000 – 22,000 people',
    status: 'Pending Approval',
    approvalRequired: true,
    creative: {
      headline: 'Breathe Easy in Pure Summer Linen',
      primaryText:
        'Lightweight, tailored linen shirts crafted for warm Bengaluru afternoons. Explore the limited summer drop with free local delivery.',
      caption: 'Stay cool from Indiranagar coffee runs to evening plans. Shop the Summer Linen Drop.',
      cta: 'Shop Collection',
      creativeConcept: 'Clean natural daylight shot of folded sage linen shirt & sunglasses on stone.',
      imageUrl: ASSET_SUMMER_APPAREL,
      destinationUrl: 'https://urbanthread.in/summer-linen',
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
    createdAt: 'Today, 10:15 AM',
    isDemo: true,
  },
  {
    id: 'cmp-white-sneakers',
    name: 'Everyday White Sneakers Launch',
    platform: 'Instagram',
    objective: 'Website Traffic & Conversions',
    dailyBudget: 650,
    durationDays: 21,
    totalBudget: 13650,
    targetLocation: 'Bengaluru & Mumbai',
    audienceSummary: 'Young professionals 21–35 interested in clean streetwear & footwear',
    estimatedReach: '28,000 – 41,000 people',
    status: 'Active',
    approvalRequired: false,
    approvedAt: 'Nov 24, 2026',
    creative: {
      headline: 'Minimalist Leather Sneakers Built for Daily Miles',
      primaryText:
        'Clean silhouette, cushioned sole, zero visual noise. Pair effortlessly with denim or linen.',
      caption: 'Your everyday white sneaker upgrade is here. Tap to pick your size.',
      cta: 'Shop Now',
      creativeConcept: 'Natural window-lit sneaker product shot on warm travertine.',
      imageUrl: ASSET_SNEAKERS,
      destinationUrl: 'https://urbanthread.in/sneakers',
    },
    metrics: {
      impressions: 42800,
      reach: 31400,
      clicks: 1156,
      ctr: 2.7,
      conversions: 48,
      cpc: 8.4,
      spend: 9710,
      roas: 3.4,
    },
    createdAt: 'Nov 24, 2026',
    isDemo: true,
  },
  {
    id: 'cmp-search-footwear',
    name: 'High-Intent Local Search — Footwear',
    platform: 'Google Ads',
    objective: 'Store Visits & Purchases',
    dailyBudget: 450,
    durationDays: 30,
    totalBudget: 13500,
    targetLocation: 'Bengaluru (15 km radius)',
    audienceSummary: 'Shoppers actively searching "minimalist white sneakers Bengaluru" and "linen shirts"',
    estimatedReach: '12,000 – 18,500 searches',
    status: 'Active',
    approvalRequired: false,
    approvedAt: 'Nov 18, 2026',
    creative: {
      headline: 'UrbanThread Bengaluru — Minimalist Sneakers & Linen',
      primaryText:
        'Crafted everyday essentials in Indiranagar & online. Same-day delivery in Bengaluru.',
      caption: 'Search ad text preview for local high-intent buyers.',
      cta: 'Visit Store',
      creativeConcept: 'Search ad with sitelink extensions for Sneakers, Linen Shirts, and Store Map.',
      destinationUrl: 'https://urbanthread.in',
    },
    metrics: {
      impressions: 19400,
      reach: 16200,
      clicks: 795,
      ctr: 4.1,
      conversions: 39,
      cpc: 10.2,
      spend: 8109,
      roas: 4.1,
    },
    createdAt: 'Nov 18, 2026',
    isDemo: true,
  },
  {
    id: 'cmp-retarget-cart',
    name: 'Warm Visitor Reminder — Cart & Viewers',
    platform: 'Facebook',
    objective: 'Recover Missed Orders',
    dailyBudget: 350,
    durationDays: 14,
    totalBudget: 4900,
    targetLocation: 'All India (Top Metros)',
    audienceSummary: 'Aggregated visitors who viewed a product page in the last 14 days without ordering',
    estimatedReach: '6,500 – 9,500 people',
    status: 'Paused',
    approvalRequired: false,
    approvedAt: 'Nov 10, 2026',
    creative: {
      headline: 'Still Thinking About Your Weekend Look?',
      primaryText:
        'Free exchanges and express dispatch on all UrbanThread essentials this week.',
      caption: 'Complete your order in two clicks.',
      cta: 'Complete Order',
      creativeConcept: 'Carousel combining sneakers and linen shirt styling.',
      imageUrl: ASSET_SNEAKERS,
      destinationUrl: 'https://urbanthread.in/cart',
    },
    metrics: {
      impressions: 14200,
      reach: 8900,
      clicks: 241,
      ctr: 1.7,
      conversions: 11,
      cpc: 11.8,
      spend: 2844,
      roas: 2.3,
    },
    createdAt: 'Nov 10, 2026',
    isDemo: true,
  },
  {
    id: 'cmp-bing-office',
    name: 'Smart Casual Office Wear — Desktop Search',
    platform: 'Microsoft Ads',
    objective: 'Website Leads & Orders',
    dailyBudget: 300,
    durationDays: 15,
    totalBudget: 4500,
    targetLocation: 'Bengaluru, Pune, Hyderabad',
    audienceSummary: 'Workday desktop shoppers searching smart casual shirts and minimalist footwear',
    estimatedReach: '7,000 – 11,000 searches',
    status: 'Draft',
    approvalRequired: true,
    creative: {
      headline: 'Breathable Workday Shirts — UrbanThread Studio',
      primaryText:
        'Tailored linen and cotton-blend shirts built for long studio and office days.',
      caption: 'Desktop search listing with transparent pricing.',
      cta: 'Browse Shirts',
      creativeConcept: 'Search ad highlighting breathable fabric and easy 14-day returns.',
      destinationUrl: 'https://urbanthread.in/workwear',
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
    createdAt: 'Nov 29, 2026',
    isDemo: true,
  },
  {
    id: 'cmp-autumn-clear',
    name: 'Autumn Essentials End-of-Season',
    platform: 'Facebook',
    objective: 'Clearance Sales',
    dailyBudget: 400,
    durationDays: 10,
    totalBudget: 4000,
    targetLocation: 'Bengaluru',
    audienceSummary: 'Adults 24–40 interested in menswear & boutique apparel',
    estimatedReach: '18,000 – 25,000 people',
    status: 'Completed',
    approvalRequired: false,
    approvedAt: 'Oct 18, 2026',
    creative: {
      headline: 'Final Sizes from Our Autumn Studio Edit',
      primaryText: 'Up to 25% off remaining autumn pieces while stock lasts.',
      caption: 'Last chance before our summer capsule arrives.',
      cta: 'Shop Edit',
      creativeConcept: 'Clean studio flatlay featuring folded neutrals.',
      imageUrl: ASSET_SUMMER_APPAREL,
      destinationUrl: 'https://urbanthread.in/archive',
    },
    metrics: {
      impressions: 36400,
      reach: 24100,
      clicks: 874,
      ctr: 2.4,
      conversions: 34,
      cpc: 4.58,
      spend: 4000,
      roas: 3.8,
    },
    createdAt: 'Oct 18, 2026',
    isDemo: true,
  },
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-summer-drop',
    title: 'Summer Linen Drop — Instagram Ad',
    updatedAt: 'Today, 10:15 AM',
    messages: [
      {
        id: 'm1',
        role: 'user',
        content:
          'Create an Instagram campaign for my new summer linen collection. Target young professionals in Bengaluru with a daily budget of ₹500.',
        timestamp: '10:14 AM',
        attachments: [
          {
            id: 'att-linen',
            type: 'image',
            name: 'summer-linen-shirt.jpg',
            previewUrl: ASSET_SUMMER_APPAREL,
          },
        ],
      },
      {
        id: 'm2',
        role: 'assistant',
        content:
          'I prepared a clean Instagram campaign draft for your Summer Linen Capsule in Bengaluru at ₹500/day. Review the ad copy and budget plan below, and let me know if you want to adjust anything before approving.',
        timestamp: '10:15 AM',
        campaignId: 'cmp-summer-linen',
        blocks: [
          {
            type: 'ad_creative',
            title: 'Ad Copy & Platform Preview',
            platforms: ['Instagram', 'Facebook'],
            creative: INITIAL_CAMPAIGNS[0].creative,
          },
        ],
        followUpSuggestions: [
          'Lower the daily budget to ₹400',
          'Also test this on Facebook',
          'Show who is most likely to engage',
        ],
      },
    ],
  },
  {
    id: 'conv-weakness-check',
    title: 'Why cart reminder ads slowed down',
    updatedAt: 'Yesterday',
    messages: [
      {
        id: 'm3',
        role: 'user',
        content: 'My Facebook cart reminder campaign has low clicks lately. Can you check what is holding it back?',
        timestamp: 'Yesterday, 4:20 PM',
      },
      {
        id: 'm4',
        role: 'assistant',
        content:
          'I reviewed your Warm Visitor Reminder campaign. Its click-through rate is 1.7% (lower than your 2.7% sneaker average) mainly because the same message has been shown repeatedly to a small audience and lacks a clear time-bound reason to return.',
        timestamp: 'Yesterday, 4:21 PM',
        blocks: [
          {
            type: 'weakness_detection',
            title: 'What Is Holding This Campaign Back',
            items: [
              {
                issue: 'Repeated ad message causing viewer fatigue',
                impact: 'People recognize the ad and scroll past without clicking.',
                fix: 'Swap in your summer linen lifestyle photo and highlight free 24-hour exchange.',
                severity: 'High',
              },
              {
                issue: 'Generic call to action ("Complete Order")',
                impact: 'Feels pushy for browsers who were still comparing sizes.',
                fix: 'Test "Check Size Availability" or "See Fit Guide & Delivery" instead.',
                severity: 'Medium',
              },
            ],
          },
        ],
        followUpSuggestions: [
          'Rewrite the Facebook reminder ad for me',
          'Move ₹150/day from Facebook to Google Search',
        ],
      },
    ],
  },
];

export const BUSINESS_ANALYSIS_DATA = {
  overview: {
    summary:
      'UrbanThread Studio has strong visual product appeal in clean everyday footwear and breathable menswear. Your local search demand in Bengaluru is healthy, while social reminder ads need fresher messaging to convert browsers into buyers.',
    category: 'Direct-to-Consumer Apparel & Minimalist Footwear',
    positioning: 'Accessible everyday minimalism with local Bengaluru studio trust',
    primaryObjective: 'Balanced mix of new customer discovery and high-intent store orders',
  },
  healthDimensions: [
    {
      label: 'Messaging Clarity',
      status: 'Needs Improvement',
      tone: 'warning' as const,
      summary: 'Your sneaker ad has clear value, while reminder ads rely on generic checkout prompts.',
    },
    {
      label: 'Audience Targeting',
      status: 'Healthy',
      tone: 'good' as const,
      summary: 'Bengaluru & Mumbai young-professional targeting aligns cleanly with product pricing.',
    },
    {
      label: 'Budget Efficiency',
      status: 'Moderate',
      tone: 'info' as const,
      summary: 'Google Search delivers 4.1x return; shifting ₹150/day from paused social ads can lift efficiency.',
    },
    {
      label: 'Creative Variety',
      status: 'Needs Attention',
      tone: 'warning' as const,
      summary: 'Only two core product visuals are active across campaigns, risking ad fatigue after 2 weeks.',
    },
  ],
  weaknesses: [
    {
      id: 'w1',
      issue: 'Generic calls to action on reminder ads',
      impact: 'Shoppers who clicked once hesitate when asked to "Complete Order" without extra reassurance.',
      fix: 'Lead with free size exchanges, fabric details, and same-day Bengaluru delivery.',
      severity: 'High' as const,
    },
    {
      id: 'w2',
      issue: 'Limited visual variety across Instagram placements',
      impact: 'Viewers seeing the same still photo 4+ times stop engaging, raising cost per click.',
      fix: 'Add 2 fresh lifestyle angles (outfit pairing + close-up fabric texture).',
      severity: 'High' as const,
    },
    {
      id: 'w3',
      issue: 'Landing page speed & clarity on mobile',
      impact: 'Roughly 38% of mobile ad clickers leave before choosing a size.',
      fix: 'Show price, fabric, delivery date, and size picker above the fold on mobile.',
      severity: 'Medium' as const,
    },
    {
      id: 'w4',
      issue: 'Under-used local Google Search demand',
      impact: 'High-intent shoppers searching "linen shirts Bengaluru" see competitor ads first.',
      fix: 'Increase daily search cap by ₹150/day on weekdays when search intent peaks.',
      severity: 'Low' as const,
    },
  ],
  opportunities: [
    {
      title: 'Pair sneakers with summer linen in bundle ads',
      detail: 'Customers buying white sneakers frequently browse casual shirts—bundling raises average order value.',
    },
    {
      title: 'Highlight same-day Bengaluru dispatch',
      detail: 'Local convenience differentiates UrbanThread from slow marketplace deliveries.',
    },
    {
      title: 'Capture weekday desktop searchers via Microsoft Ads',
      detail: 'Lower cost per click during office hours for breathable smart-casual workwear.',
    },
  ],
  recommendations: [
    {
      title: 'Refresh your headline to lead with comfort & fit',
      detail: 'Replace "Shop New Arrivals" with "Breathe Easy in Pure Summer Linen — Delivered Today in Bengaluru."',
      area: 'Ad Messaging',
    },
    {
      title: 'Pause fatigued reminder creative and test a fit-guide hook',
      detail: 'Give hesitant clickers a helpful reason to revisit your product page.',
      area: 'Creative & CTA',
    },
    {
      title: 'Focus 60% of daily budget on high-converting placements',
      detail: 'Keep ₹350/day on Instagram Discovery and ₹300/day on Google Local Search before scaling.',
      area: 'Budget Allocation',
    },
    {
      title: 'Launch your pending Summer Linen Capsule after review',
      detail: 'Your summer linen draft is ready in Campaigns and awaiting your explicit approval.',
      area: 'Campaign Pipeline',
    },
  ],
};

export const AUDIENCE_INSIGHTS_DATA = {
  privacyNote:
    'All audience insights use aggregated, privacy-compliant behavioral groups. Duodot never tracks or identifies individual people.',
  engagementSegments: [
    {
      id: 'seg-watchers',
      name: 'Watchers who do not click',
      sharePercent: 44,
      countLabel: '18,400 aggregated views',
      pattern: 'Stop to view photos for 3+ seconds but scroll past without visiting the site.',
      recommendation:
        'Test a stronger opening headline and show the price & local delivery badge directly on the visual.',
    },
    {
      id: 'seg-clickers',
      name: 'Clickers who do not purchase',
      sharePercent: 28,
      countLabel: '1,390 aggregated clicks',
      pattern: 'Tap through to the product page and check sizes, then exit before checkout.',
      recommendation:
        'Run a gentle reminder ad highlighting 14-day hassle-free size exchange and customer fit reviews.',
    },
    {
      id: 'seg-engagers',
      name: 'Regular engagers & repeat visitors',
      sharePercent: 19,
      countLabel: '620 aggregated high-intent visitors',
      pattern: 'Save posts, share styles, and return within 7 days—your highest conversion group.',
      recommendation:
        'Prioritize this group for new capsule launches and early-access bundle offers.',
    },
    {
      id: 'seg-dropoff',
      name: 'Quick scroll-past viewers',
      sharePercent: 9,
      countLabel: '3,900 aggregated brief impressions',
      pattern: 'Stop engaging after seeing the same creative more than 3 times.',
      recommendation:
        'Rotate in fresh lifestyle photography every 10–14 days and cap repeat frequency.',
    },
  ],
  ageGroups: [
    { label: '18–24', share: 24, engagementNote: 'High Instagram saves, price sensitive' },
    { label: '25–34', share: 48, engagementNote: 'Highest conversion rate & repeat orders' },
    { label: '35–44', share: 20, engagementNote: 'Strong Google Search & linen shirt buyers' },
    { label: '45+', share: 8, engagementNote: 'Gift & classic staple buyers' },
  ],
  locations: [
    { city: 'Bengaluru', share: 46, roasNote: '3.9x return · Same-day delivery lift' },
    { city: 'Mumbai', share: 24, roasNote: '3.2x return · Strong sneaker demand' },
    { city: 'Hyderabad', share: 15, roasNote: '2.9x return · Growing summer apparel interest' },
    { city: 'Pune & Delhi NCR', share: 15, roasNote: '2.7x return · Weekend browsing peak' },
  ],
  interests: [
    'Minimalist Everyday Fashion',
    'Local Indie Boutiques',
    'Smart Casual Workwear',
    'Sustainable Linen & Natural Fabrics',
    'Urban Footwear & Lifestyle',
  ],
};

export const PERFORMANCE_DATASETS: Record<DateRangeKey, PerformanceDataset> = {
  '7d': {
    range: '7d',
    rangeLabel: 'Last 7 Days',
    previousPeriodLabel: 'vs. prior 7 days',
    summary: {
      spend: 6850,
      spendDelta: '+6%',
      impressions: 34200,
      impressionsDelta: '+14%',
      reach: 24900,
      reachDelta: '+11%',
      clicks: 982,
      clicksDelta: '+18%',
      ctr: 2.87,
      ctrDelta: '+0.24%',
      conversions: 38,
      conversionsDelta: '+22%',
      cpc: 6.98,
      cpcDelta: '-9%',
      roas: 3.7,
      roasDelta: '+0.4x',
    },
    series: [
      { label: 'Mon', spend: 920, clicks: 124, conversions: 4, impressions: 4400 },
      { label: 'Tue', spend: 950, clicks: 132, conversions: 5, impressions: 4650 },
      { label: 'Wed', spend: 980, clicks: 141, conversions: 5, impressions: 4820 },
      { label: 'Thu', spend: 960, clicks: 138, conversions: 6, impressions: 4900 },
      { label: 'Fri', spend: 1020, clicks: 152, conversions: 7, impressions: 5300 },
      { label: 'Sat', spend: 1040, clicks: 156, conversions: 6, impressions: 5250 },
      { label: 'Sun', spend: 980, clicks: 139, conversions: 5, impressions: 4880 },
    ],
    budgetPlan: {
      plannedDaily: 1100,
      actualDailyAvg: 979,
      estimatedMonthlyReach: '95,000 – 125,000 people',
      actualReachSoFar: 24900,
    },
  },
  '30d': {
    range: '30d',
    rangeLabel: 'Last 30 Days',
    previousPeriodLabel: 'vs. prior 30 days',
    summary: {
      spend: 24663,
      spendDelta: '+12%',
      impressions: 112800,
      impressionsDelta: '+19%',
      reach: 80600,
      reachDelta: '+16%',
      clicks: 3066,
      clicksDelta: '+24%',
      ctr: 2.72,
      ctrDelta: '+0.31%',
      conversions: 132,
      conversionsDelta: '+28%',
      cpc: 8.04,
      cpcDelta: '-11%',
      roas: 3.5,
      roasDelta: '+0.5x',
    },
    series: [
      { label: 'Wk 1', spend: 5400, clicks: 640, conversions: 24, impressions: 24200 },
      { label: 'Wk 2', spend: 5950, clicks: 725, conversions: 29, impressions: 26800 },
      { label: 'Wk 3', spend: 6463, clicks: 819, conversions: 37, impressions: 29600 },
      { label: 'Wk 4', spend: 6850, clicks: 882, conversions: 42, impressions: 32200 },
    ],
    budgetPlan: {
      plannedDaily: 1100,
      actualDailyAvg: 822,
      estimatedMonthlyReach: '95,000 – 125,000 people',
      actualReachSoFar: 80600,
    },
  },
  '90d': {
    range: '90d',
    rangeLabel: 'Last 90 Days',
    previousPeriodLabel: 'vs. prior 90 days',
    summary: {
      spend: 68400,
      spendDelta: '+18%',
      impressions: 318500,
      impressionsDelta: '+27%',
      reach: 214000,
      reachDelta: '+22%',
      clicks: 8280,
      clicksDelta: '+31%',
      ctr: 2.6,
      ctrDelta: '+0.28%',
      conversions: 346,
      conversionsDelta: '+34%',
      cpc: 8.26,
      cpcDelta: '-14%',
      roas: 3.4,
      roasDelta: '+0.6x',
    },
    series: [
      { label: 'Month 1', spend: 19800, clicks: 2290, conversions: 89, impressions: 91200 },
      { label: 'Month 2', spend: 23937, clicks: 2924, conversions: 125, impressions: 114500 },
      { label: 'Month 3', spend: 24663, clicks: 3066, conversions: 132, impressions: 112800 },
    ],
    budgetPlan: {
      plannedDaily: 900,
      actualDailyAvg: 760,
      estimatedMonthlyReach: '85,000 – 115,000 people / mo',
      actualReachSoFar: 214000,
    },
  },
};

export const OPTIMIZATION_SUGGESTIONS = [
  {
    id: 'opt-1',
    situation: 'Warm Visitor Reminder on Facebook has a 1.7% CTR and rising cost per click.',
    suggestedAction: 'Pause the old checkout prompt and test a "Free Size Exchange" linen & sneaker carousel.',
    expectedDirection: 'Likely to lift click-through rate closer to your 2.5% account average.',
  },
  {
    id: 'opt-2',
    situation: 'Google Search ("minimalist sneakers Bengaluru") delivers 4.1x return but caps out by 6 PM.',
    suggestedAction: 'Shift ₹150/day from paused Facebook budget into Google Local Search.',
    expectedDirection: 'Could capture additional evening high-intent buyers without increasing total spend.',
  },
  {
    id: 'opt-3',
    situation: 'Instagram sneaker ad has run 18 days with the same single image.',
    suggestedAction: 'Introduce a second lifestyle image (summer shirt + sneakers) for A/B comparison.',
    expectedDirection: 'Helps prevent creative fatigue and stabilize cost per click.',
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Campaign waiting for your approval',
    description: 'Summer Linen Capsule — Bengaluru (₹500/day) is ready for your review.',
    time: '15m ago',
    unread: true,
    targetPage: 'campaigns',
  },
  {
    id: 'notif-2',
    title: 'Google Search efficiency rose this week',
    description: 'Cost per click dropped 9% across Bengaluru local searches.',
    time: '3h ago',
    unread: true,
    targetPage: 'performance',
  },
  {
    id: 'notif-3',
    title: 'Audience fatigue spotted on Facebook',
    description: 'Warm Visitor Reminder needs a fresher image and headline.',
    time: 'Yesterday',
    unread: false,
    targetPage: 'analysis',
  },
];
