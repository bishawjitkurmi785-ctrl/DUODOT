import React, { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  FileText,
  Link2,
  Megaphone,
  Mic,
  Sparkles,
  TrendingUp,
  Users,
  Wand2,
} from 'lucide-react';
import { SUGGESTED_PROMPTS } from '../data/seedData';
import type { Attachment, Campaign, ChatMessage, PageId, UserProfile } from '../types/duodot';
import { AssistantBlocks } from './AssistantBlocks';
import { CampaignApprovalCard } from './CampaignApprovalCard';
import { ChatComposer } from './ChatComposer';

interface HomeChatViewProps {
  messages: ChatMessage[];
  isThinking: boolean;
  onSendMessage: (text: string, attachments: Attachment[]) => void;
  campaigns: Campaign[];
  onReviewCampaign: (campaign: Campaign) => void;
  onEditCampaign: (campaign: Campaign) => void;
  onApproveCampaign: (campaignId: string) => void;
  onCancelCampaign: (campaignId: string) => void;
  onNavigatePage: (page: PageId) => void;
  userProfile: UserProfile;
}

const QUICK_FEATURE_CARDS: Array<{
  page: PageId;
  title: string;
  subtitle: string;
  gradient: string;
  iconBg: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    page: 'analysis',
    title: 'Business Analysis',
    subtitle: 'Find problems & opportunities',
    gradient:
      'bg-gradient-to-br from-[#DCEEFF] via-[#EDF5FF] to-[#F7FBFF] dark:from-[#1B2B44] dark:via-[#172136] dark:to-[#161829]',
    iconBg: 'bg-[#1E40AF]',
    icon: BriefcaseBusiness,
  },
  {
    page: 'audience',
    title: 'Audience Intelligence',
    subtitle: 'Know your audience better',
    gradient:
      'bg-gradient-to-br from-[#D6F6EE] via-[#E9FBF6] to-[#F5FEFC] dark:from-[#163430] dark:via-[#152829] dark:to-[#161829]',
    iconBg: 'bg-[#0F766E]',
    icon: Users,
  },
  {
    page: 'campaigns',
    title: 'Campaign Manager',
    subtitle: 'Create smarter campaigns',
    gradient:
      'bg-gradient-to-br from-[#EDE5FF] via-[#F4EFFF] to-[#FAF7FF] dark:from-[#292047] dark:via-[#1E1A35] dark:to-[#161829]',
    iconBg: 'bg-[#5538EE]',
    icon: Megaphone,
  },
  {
    page: 'performance',
    title: 'Growth Tracking',
    subtitle: 'Monitor your progress',
    gradient:
      'bg-gradient-to-br from-[#DCF7E3] via-[#ECFBF0] to-[#F6FDF8] dark:from-[#173624] dark:via-[#152920] dark:to-[#161829]',
    iconBg: 'bg-[#15803D]',
    icon: TrendingUp,
  },
];

const PROMPT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  analyze: BarChart3,
  create: Wand2,
  improve: Sparkles,
  audience: Users,
  weaknesses: AlertTriangle,
  grow: TrendingUp,
};

export const HomeChatView: React.FC<HomeChatViewProps> = ({
  messages,
  isThinking,
  onSendMessage,
  campaigns,
  onReviewCampaign,
  onEditCampaign,
  onApproveCampaign,
  onCancelCampaign,
  onNavigatePage,
  userProfile,
}) => {
  const threadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 0 || isThinking) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages.length, isThinking]);

  const hasConversation = messages.length > 0;

  // 1. Fresh Welcome Screen (matches reference image composition)
  if (!hasConversation) {
    return (
      <div className="duodot-hero-wash min-h-[calc(100vh-4rem)] flex flex-col justify-between px-4 sm:px-8 py-8 sm:py-10">
        <div className="max-w-3xl w-full mx-auto flex-1 flex flex-col justify-center items-center text-center">
          <p className="text-xs font-medium text-[#5538EE] dark:text-[#A89CFF] tracking-wide mb-3">
            Your AI Advertising Partner · Hello, {userProfile.name.split(' ')[0]}
          </p>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111322] dark:text-white [text-wrap:balance]">
            Welcome to <span className="text-[#5538EE] dark:text-[#8E7BFF]">Duodot</span>
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl [text-wrap:balance]">
            What would you like to achieve with your ads today? Tell us in plain English, and let&rsquo;s build better campaigns together.
          </p>

          {/* Main Composer */}
          <div className="w-full mt-7 text-left">
            <ChatComposer onSend={onSendMessage} showSamplePhotoShortcut />
          </div>

          {/* Suggested Prompts */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {SUGGESTED_PROMPTS.map((item) => {
              const Icon = PROMPT_ICONS[item.id] || Sparkles;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSendMessage(item.prompt, [])}
                  className="h-9 px-3.5 rounded-xl bg-white dark:bg-[#161829] border border-slate-200/90 dark:border-white/10 hover:border-[#5538EE]/50 hover:text-[#5538EE] dark:hover:text-[#A89CFF] text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-2 shadow-2xs transition-colors whitespace-nowrap"
                >
                  <Icon className="w-3.5 h-3.5 text-[#5538EE] dark:text-[#A89CFF] shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Bottom Quick Access Cards */}
        <div className="max-w-5xl w-full mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {QUICK_FEATURE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.page}
                type="button"
                onClick={() => onNavigatePage(card.page)}
                className={`group relative overflow-hidden rounded-2xl p-4 text-left border border-slate-200/70 dark:border-white/10 ${card.gradient} hover:shadow-md transition-all`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`w-9 h-9 rounded-xl ${card.iconBg} text-white flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {card.title}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {card.subtitle}
                    </div>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-white/85 dark:bg-white/10 text-slate-700 dark:text-white flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Active Conversational Thread View
  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((msg) => {
            if (msg.role === 'user') {
              return (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[88%] sm:max-w-[78%] rounded-2xl bg-[#5538EE] text-white px-4 py-3 shadow-xs space-y-2.5">
                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {msg.attachments.map((att) =>
                          att.type === 'image' && att.previewUrl ? (
                            <img
                              key={att.id}
                              src={att.previewUrl}
                              alt={att.name}
                              referrerPolicy="no-referrer"
                              className="w-28 h-24 rounded-xl object-cover border border-white/20"
                            />
                          ) : (
                            <div
                              key={att.id}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/15 text-xs text-white"
                            >
                              {att.type === 'link' ? (
                                <Link2 className="w-3 h-3" />
                              ) : att.type === 'voice' ? (
                                <Mic className="w-3 h-3" />
                              ) : (
                                <FileText className="w-3 h-3" />
                              )}
                              <span className="truncate max-w-[180px]">{att.name}</span>
                            </div>
                          )
                        )}
                      </div>
                    )}
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    <div className="text-[10px] text-white/70 text-right">{msg.timestamp}</div>
                  </div>
                </div>
              );
            }

            const linkedCampaign = msg.campaignId
              ? campaigns.find((c) => c.id === msg.campaignId)
              : undefined;

            return (
              <div key={msg.id} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#5538EE] text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                  D
                </div>
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 dark:text-white">Duodot</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-400">{msg.timestamp}</span>
                  </div>

                  <div className="text-sm leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-wrap">
                    {msg.content}
                  </div>

                  {msg.blocks && msg.blocks.length > 0 && (
                    <AssistantBlocks blocks={msg.blocks} />
                  )}

                  {linkedCampaign && (
                    <CampaignApprovalCard
                      campaign={linkedCampaign}
                      onReview={onReviewCampaign}
                      onEdit={onEditCampaign}
                      onApprove={onApproveCampaign}
                      onCancel={onCancelCampaign}
                      onOpenCampaigns={() => onNavigatePage('campaigns')}
                    />
                  )}

                  {msg.followUpSuggestions && msg.followUpSuggestions.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-2">
                      {msg.followUpSuggestions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => onSendMessage(suggestion, [])}
                          className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/12 bg-white dark:bg-[#161829] hover:border-[#5538EE]/50 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-[#5538EE] dark:hover:text-[#A89CFF] transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isThinking && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#5538EE] text-white flex items-center justify-center shrink-0 text-xs font-bold">
                D
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#161829] px-4 py-3 text-xs text-slate-500 dark:text-slate-300 flex items-center gap-2.5">
                <span className="inline-flex gap-1" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5538EE] animate-bounce [animation-delay:-0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5538EE] animate-bounce [animation-delay:-0.1s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5538EE] animate-bounce" />
                </span>
                <span>Duodot is analyzing and preparing your plan...</span>
              </div>
            </div>
          )}

          <div ref={threadEndRef} />
        </div>
      </div>

      {/* Pinned Bottom Composer */}
      <div className="px-4 sm:px-6 pb-4 pt-2 border-t border-slate-200/70 dark:border-white/10 bg-[#F8F9FC]/90 dark:bg-[#0D0F1A]/90 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto">
          <ChatComposer
            onSend={onSendMessage}
            disabled={isThinking}
            placeholder="Ask a follow-up, attach a product image, or adjust your budget..."
          />
        </div>
      </div>
    </div>
  );
};
