import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Bell, Menu, Moon, Search, Sun } from 'lucide-react';
import type { AppNotification, Campaign, Conversation, PageId, UserProfile } from '../types/duodot';

interface TopBarProps {
  activePage: PageId;
  onSelectPage: (page: PageId) => void;
  onOpenMobileMenu: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  notifications: AppNotification[];
  onMarkAllNotificationsRead: () => void;
  onNotificationClick: (notif: AppNotification) => void;
  campaigns: Campaign[];
  conversations: Conversation[];
  onSelectConversation: (id: string) => void;
  userProfile: UserProfile;
}

const PAGE_LABELS: Record<PageId, string> = {
  home: 'AI Assistant',
  campaigns: 'Campaigns',
  analysis: 'Business Analysis',
  audience: 'Audience Insights',
  performance: 'Performance',
  settings: 'Settings & Profile',
};

export const TopBar: React.FC<TopBarProps> = ({
  activePage,
  onSelectPage,
  onOpenMobileMenu,
  theme,
  onToggleTheme,
  notifications,
  onMarkAllNotificationsRead,
  onNotificationClick,
  campaigns,
  conversations,
  onSelectConversation,
  userProfile,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const items: Array<{ id: string; label: string; category: string; action: () => void }> = [];

    (Object.keys(PAGE_LABELS) as PageId[]).forEach((pageId) => {
      if (PAGE_LABELS[pageId].toLowerCase().includes(q)) {
        items.push({
          id: `page-${pageId}`,
          label: PAGE_LABELS[pageId],
          category: 'Section',
          action: () => onSelectPage(pageId),
        });
      }
    });

    campaigns.forEach((c) => {
      if (`${c.name} ${c.platform} ${c.targetLocation}`.toLowerCase().includes(q)) {
        items.push({
          id: c.id,
          label: c.name,
          category: `Campaign · ${c.platform}`,
          action: () => onSelectPage('campaigns'),
        });
      }
    });

    conversations.forEach((conv) => {
      if (conv.title.toLowerCase().includes(q)) {
        items.push({
          id: conv.id,
          label: conv.title,
          category: 'Conversation',
          action: () => onSelectConversation(conv.id),
        });
      }
    });

    return items.slice(0, 6);
  }, [searchQuery, campaigns, conversations, onSelectPage, onSelectConversation]);

  return (
    <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 flex items-center justify-between gap-4 bg-white/85 dark:bg-[#111322]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10">
      {/* Left: Mobile Menu + Search */}
      <div className="flex items-center gap-3 flex-1 min-w-0 max-w-md">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 -ml-1 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div ref={searchRef} className="relative flex-1 min-w-0">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchOpen(true);
            }}
            placeholder="Search campaigns, insights, or chats..."
            aria-label="Search campaigns, insights, or chats"
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-slate-100/80 dark:bg-white/6 border border-slate-200/70 dark:border-white/10 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#5538EE]/35 focus:bg-white dark:focus:bg-[#181A2E] transition-colors"
          />

          {searchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 mt-2 rounded-xl bg-white dark:bg-[#181A2E] border border-slate-200 dark:border-white/10 shadow-lg overflow-hidden z-40">
              {searchResults.length === 0 ? (
                <div className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
                  No matches found for &ldquo;{searchQuery}&rdquo;.
                </div>
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-white/8">
                  {searchResults.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          item.action();
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-white/6 transition-colors"
                      >
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                          {item.label}
                        </span>
                        <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">
                          {item.category}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Current Context Label + Theme + Notifications + Avatar */}
      <div className="flex items-center gap-2.5 shrink-0">
        <span className="hidden md:inline-block text-xs font-medium text-slate-500 dark:text-slate-400 mr-1 whitespace-nowrap">
          {PAGE_LABELS[activePage]}
        </span>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          className="h-9 px-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/6 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
        >
          {theme === 'light' ? (
            <Moon className="w-4 h-4 text-[#5538EE]" />
          ) : (
            <Sun className="w-4 h-4 text-amber-400" />
          )}
          <span className="hidden sm:inline text-xs font-medium">
            {theme === 'light' ? 'Dark' : 'Light'}
          </span>
        </button>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label={`Notifications (${unreadCount} unread)`}
            className="relative h-9 w-9 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/6 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-[#5538EE] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-white dark:bg-[#181A2E] border border-slate-200 dark:border-white/10 shadow-xl z-40 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-white/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-900 dark:text-white">
                  Notifications
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllNotificationsRead}
                    className="text-xs font-medium text-[#5538EE] dark:text-[#A89CFF] hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="divide-y divide-slate-100 dark:divide-white/8 max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      onNotificationClick(n);
                      setNotifOpen(false);
                    }}
                    className={`w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-white/6 transition-colors ${
                      n.unread ? 'bg-[#5538EE]/[0.03] dark:bg-[#5538EE]/10' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900 dark:text-white">
                        {n.title}
                      </span>
                      <span className="text-[11px] text-slate-400 shrink-0">{n.time}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {n.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelectPage('settings')}
          aria-label="Open account profile"
          className="h-9 w-9 rounded-full overflow-hidden border border-slate-200 dark:border-white/15 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5538EE]"
        >
          <img
            src={userProfile.avatarUrl}
            alt={userProfile.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </header>
  );
};
