import React from 'react';
import {
  BarChart3,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  Home,
  Megaphone,
  MessageSquare,
  Plus,
  Settings,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import type { Conversation, PageId, UserProfile } from '../types/duodot';
import { DuodotLogo } from './DuodotLogo';

interface SidebarProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNewChat: () => void;
  conversations: Conversation[];
  activeConversationId: string;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  pendingApprovalCount: number;
  userProfile: UserProfile;
}

const NAV_ITEMS: Array<{
  id: PageId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
  { id: 'analysis', label: 'Business Analysis', icon: BriefcaseBusiness },
  { id: 'audience', label: 'Audience Insights', icon: Users },
  { id: 'performance', label: 'Performance', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onSelectPage,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onNewChat,
  conversations,
  activeConversationId,
  onSelectConversation,
  onDeleteConversation,
  pendingApprovalCount,
  userProfile,
}) => {
  const handleNavClick = (page: PageId) => {
    onSelectPage(page);
    onCloseMobile();
  };

  const sidebarBody = (isMobile: boolean) => {
    const isCompact = !isMobile && collapsed;

    return (
      <div className="flex h-full flex-col bg-[#0D0E1B] text-slate-200 select-none">
        {/* Brand Header */}
        <div
          className={`flex items-center ${
            isCompact ? 'justify-center px-3' : 'justify-between px-4'
          } h-16 border-b border-white/10 shrink-0`}
        >
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            aria-label="Go to Duodot Home"
            className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFA] rounded-lg"
          >
            <DuodotLogo collapsed={isCompact} />
          </button>

          {isMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            !isCompact && (
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Collapse sidebar"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )
          )}
        </div>

        {/* Expand button when collapsed on desktop */}
        {isCompact && (
          <div className="flex justify-center pt-3">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* New Chat Action */}
        <div className={`px-3 pt-4 pb-2 shrink-0`}>
          <button
            type="button"
            onClick={() => {
              onNewChat();
              onCloseMobile();
            }}
            aria-label="Start a new chat"
            className={`w-full flex items-center ${
              isCompact ? 'justify-center px-0' : 'justify-start px-3.5'
            } gap-2.5 h-10 rounded-xl bg-white/8 hover:bg-white/14 text-white text-sm font-medium border border-white/10 transition-colors whitespace-nowrap`}
          >
            <Plus className="w-4 h-4 shrink-0 text-[#A89CFF]" />
            {!isCompact && <span>New Chat</span>}
          </button>
        </div>

        {/* Primary Navigation */}
        <nav aria-label="Main Navigation" className="px-3 py-2 space-y-1 shrink-0">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                title={isCompact ? item.label : undefined}
                className={`w-full flex items-center ${
                  isCompact ? 'justify-center px-0' : 'justify-between px-3.5'
                } h-10 rounded-xl text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#5538EE] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/8'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  {!isCompact && <span className="truncate">{item.label}</span>}
                </span>
                {!isCompact && item.id === 'campaigns' && pendingApprovalCount > 0 && (
                  <span className="text-[11px] font-mono-num text-white/80">
                    {pendingApprovalCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Conversations History */}
        {!isCompact && (
          <div className="flex-1 min-h-0 flex flex-col px-3 pt-4 pb-2 overflow-hidden">
            <div className="px-2 pb-2 text-[11px] font-medium text-slate-400 tracking-wide">
              Conversations
            </div>
            <div className="flex-1 overflow-y-auto space-y-1 pr-1">
              {conversations.length === 0 ? (
                <p className="px-2 py-2 text-xs text-slate-500">
                  Your recent chats will appear here.
                </p>
              ) : (
                conversations.map((conv) => {
                  const isCurrent = activePage === 'home' && conv.id === activeConversationId;
                  return (
                    <div
                      key={conv.id}
                      className={`group flex items-center justify-between gap-1 rounded-lg px-2.5 py-2 text-xs transition-colors ${
                        isCurrent
                          ? 'bg-white/10 text-white'
                          : 'text-slate-400 hover:bg-white/6 hover:text-slate-200'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onSelectConversation(conv.id);
                          onCloseMobile();
                        }}
                        className="flex items-center gap-2 min-w-0 flex-1 text-left"
                      >
                        <MessageSquare className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                        <span className="truncate">{conv.title}</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteConversation(conv.id);
                        }}
                        aria-label={`Delete conversation ${conv.title}`}
                        className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 rounded text-slate-400 hover:text-rose-300 transition-opacity"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* Prototype Info & User Profile Footer */}
        <div className="mt-auto border-t border-white/10 p-3 shrink-0 space-y-2.5">
          {!isCompact && (
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <p className="text-xs font-medium text-white">Interactive Prototype</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                Sample data only. Campaigns require your explicit approval.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => handleNavClick('settings')}
            aria-label="Open profile and settings"
            className={`w-full flex items-center ${
              isCompact ? 'justify-center px-0' : 'justify-start px-2'
            } gap-2.5 py-1.5 rounded-xl hover:bg-white/8 transition-colors text-left`}
          >
            <img
              src={userProfile.avatarUrl}
              alt={userProfile.name}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover shrink-0 border border-white/15"
            />
            {!isCompact && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-white truncate">{userProfile.name}</p>
                <p className="text-[11px] text-slate-400 truncate">{userProfile.role}</p>
              </div>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 h-screen sticky top-0 transition-[width] duration-200 ${
          collapsed ? 'w-[72px]' : 'w-[256px]'
        }`}
      >
        {sidebarBody(false)}
      </aside>

      {/* Mobile Slide-out Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[272px] max-w-[82vw] h-full shadow-2xl">
            {sidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
};
