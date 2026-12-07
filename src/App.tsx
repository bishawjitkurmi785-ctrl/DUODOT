import { useEffect, useState } from 'react';
import { AudienceInsightsView } from './components/AudienceInsightsView';
import { BusinessAnalysisView } from './components/BusinessAnalysisView';
import { CampaignModal } from './components/CampaignModal';
import { CampaignsView } from './components/CampaignsView';
import { HomeChatView } from './components/HomeChatView';
import { PerformanceView } from './components/PerformanceView';
import { SettingsView } from './components/SettingsView';
import { Sidebar } from './components/Sidebar';
import { ToastContainer } from './components/ToastContainer';
import { TopBar } from './components/TopBar';
import {
  INITIAL_BUSINESS_PROFILE,
  INITIAL_CAMPAIGNS,
  INITIAL_CONVERSATIONS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SETTINGS,
  INITIAL_USER_PROFILE,
} from './data/seedData';
import type {
  AppNotification,
  AppSettings,
  Attachment,
  BusinessProfile,
  Campaign,
  ChatMessage,
  Conversation,
  PageId,
  ToastItem,
  UserProfile,
} from './types/duodot';
import { generateAssistantReply, transitionCampaignStatus } from './utils/duodotEngine';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [businessProfile, setBusinessProfile] = useState<BusinessProfile>(
    INITIAL_BUSINESS_PROFILE
  );
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [settings, setSettings] = useState<AppSettings>(INITIAL_SETTINGS);
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  // Start on a fresh chat screen so the welcome hero & composer are center-stage
  const [activeConversationId, setActiveConversationId] = useState<string>('new-chat');
  const [freshMessages, setFreshMessages] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);

  const [notifications, setNotifications] = useState<AppNotification[]>(
    INITIAL_NOTIFICATIONS
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const [modalCampaignId, setModalCampaignId] = useState<string | null>(null);
  const [modalMode, setModalMode] = useState<'review' | 'edit'>('review');

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const addToast = (message: string, tone: ToastItem['tone'] = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const activeConversation = conversations.find((c) => c.id === activeConversationId);
  const displayedMessages = activeConversation ? activeConversation.messages : freshMessages;

  const handleNewChat = () => {
    setActiveConversationId('new-chat');
    setFreshMessages([]);
    setActivePage('home');
  };

  const handleSelectConversation = (id: string) => {
    setActiveConversationId(id);
    setFreshMessages([]);
    setActivePage('home');
  };

  const handleDeleteConversation = (id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeConversationId === id) {
      setActiveConversationId('new-chat');
      setFreshMessages([]);
    }
    addToast('Conversation removed.', 'info');
  };

  const handleSendMessage = (text: string, attachments: Attachment[]) => {
    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: 'Just now',
      attachments,
    };

    let targetConvId = activeConversationId;

    if (activeConversationId === 'new-chat' || !activeConversation) {
      const newConvId = `conv-${Date.now()}`;
      const shortTitle = text.length > 38 ? `${text.slice(0, 38)}...` : text;
      const newConv: Conversation = {
        id: newConvId,
        title: shortTitle,
        updatedAt: 'Just now',
        messages: [userMessage],
      };
      setConversations((prev) => [newConv, ...prev]);
      setActiveConversationId(newConvId);
      setFreshMessages([]);
      targetConvId = newConvId;
    } else {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConversationId
            ? { ...c, updatedAt: 'Just now', messages: [...c.messages, userMessage] }
            : c
        )
      );
    }

    setActivePage('home');
    setIsThinking(true);

    window.setTimeout(() => {
      const reply = generateAssistantReply(text, attachments, {
        business: businessProfile,
        campaigns,
      });

      if (reply.newCampaignProposal) {
        setCampaigns((prev) => [reply.newCampaignProposal!, ...prev]);
      }

      setConversations((prev) =>
        prev.map((c) =>
          c.id === targetConvId
            ? { ...c, updatedAt: 'Just now', messages: [...c.messages, reply.assistantMessage] }
            : c
        )
      );
      setIsThinking(false);
    }, 550);
  };

  const handleAskDuodotFromPage = (prompt: string) => {
    setActiveConversationId('new-chat');
    setFreshMessages([]);
    setActivePage('home');
    // Slight tick so state resets cleanly before creating the new conversation
    window.setTimeout(() => {
      const userMessage: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: prompt,
        timestamp: 'Just now',
      };
      const newConvId = `conv-${Date.now()}`;
      const shortTitle = prompt.length > 38 ? `${prompt.slice(0, 38)}...` : prompt;
      setConversations((prev) => [
        {
          id: newConvId,
          title: shortTitle,
          updatedAt: 'Just now',
          messages: [userMessage],
        },
        ...prev,
      ]);
      setActiveConversationId(newConvId);
      setIsThinking(true);

      window.setTimeout(() => {
        const reply = generateAssistantReply(prompt, [], {
          business: businessProfile,
          campaigns,
        });
        if (reply.newCampaignProposal) {
          setCampaigns((prev) => [reply.newCampaignProposal!, ...prev]);
        }
        setConversations((prev) =>
          prev.map((c) =>
            c.id === newConvId
              ? { ...c, messages: [...c.messages, reply.assistantMessage] }
              : c
          )
        );
        setIsThinking(false);
      }, 500);
    }, 20);
  };

  const handleApproveCampaign = (campaignId: string) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === campaignId ? transitionCampaignStatus(c, 'approve', 'Approved today') : c
      )
    );
    addToast('Campaign approved and saved to Campaigns (Demo mode).', 'success');
  };

  const handleCancelCampaign = (campaignId: string) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === campaignId ? transitionCampaignStatus(c, 'cancel') : c))
    );
    addToast('Campaign draft cancelled.', 'warning');
  };

  const handlePauseCampaign = (campaignId: string) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === campaignId ? transitionCampaignStatus(c, 'pause') : c))
    );
    addToast('Campaign paused.', 'info');
  };

  const handleResumeCampaign = (campaignId: string) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === campaignId ? transitionCampaignStatus(c, 'resume') : c))
    );
    addToast('Campaign is now marked Active (Demo mode).', 'success');
  };

  const handleSaveCampaignEdit = (updated: Campaign) => {
    setCampaigns((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    addToast('Campaign settings updated.', 'success');
  };

  const modalCampaign = campaigns.find((c) => c.id === modalCampaignId) || null;
  const pendingApprovalCount = campaigns.filter(
    (c) => c.status === 'Pending Approval' || c.status === 'Draft'
  ).length;

  return (
    <div className="min-h-screen flex bg-[#F8F9FC] dark:bg-[#0D0F1A] text-[#111322] dark:text-slate-100">
      <Sidebar
        activePage={activePage}
        onSelectPage={setActivePage}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onNewChat={handleNewChat}
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
        pendingApprovalCount={pendingApprovalCount}
        userProfile={userProfile}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          activePage={activePage}
          onSelectPage={setActivePage}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          theme={settings.theme}
          onToggleTheme={() =>
            setSettings((prev) => ({
              ...prev,
              theme: prev.theme === 'light' ? 'dark' : 'light',
            }))
          }
          notifications={notifications}
          onMarkAllNotificationsRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
          }
          onNotificationClick={(notif) => {
            setNotifications((prev) =>
              prev.map((n) => (n.id === notif.id ? { ...n, unread: false } : n))
            );
            setActivePage(notif.targetPage);
          }}
          campaigns={campaigns}
          conversations={conversations}
          onSelectConversation={handleSelectConversation}
          userProfile={userProfile}
        />

        <main className="flex-1 min-w-0">
          {activePage === 'home' && (
            <HomeChatView
              messages={displayedMessages}
              isThinking={isThinking}
              onSendMessage={handleSendMessage}
              campaigns={campaigns}
              onReviewCampaign={(c) => {
                setModalCampaignId(c.id);
                setModalMode('review');
              }}
              onEditCampaign={(c) => {
                setModalCampaignId(c.id);
                setModalMode('edit');
              }}
              onApproveCampaign={handleApproveCampaign}
              onCancelCampaign={handleCancelCampaign}
              onNavigatePage={setActivePage}
              userProfile={userProfile}
            />
          )}

          {activePage === 'campaigns' && (
            <CampaignsView
              campaigns={campaigns}
              onReview={(c) => {
                setModalCampaignId(c.id);
                setModalMode('review');
              }}
              onEdit={(c) => {
                setModalCampaignId(c.id);
                setModalMode('edit');
              }}
              onApprove={handleApproveCampaign}
              onPause={handlePauseCampaign}
              onResume={handleResumeCampaign}
              onAskAiCreate={() =>
                handleAskDuodotFromPage(
                  `Create an Instagram campaign for ${businessProfile.businessName} in ${businessProfile.city} with ₹${businessProfile.defaultDailyBudget} per day.`
                )
              }
            />
          )}

          {activePage === 'analysis' && (
            <BusinessAnalysisView
              business={businessProfile}
              onAskDuodot={handleAskDuodotFromPage}
            />
          )}

          {activePage === 'audience' && (
            <AudienceInsightsView onAskDuodot={handleAskDuodotFromPage} />
          )}

          {activePage === 'performance' && (
            <PerformanceView onAskDuodot={handleAskDuodotFromPage} />
          )}

          {activePage === 'settings' && (
            <SettingsView
              business={businessProfile}
              user={userProfile}
              settings={settings}
              onSaveBusiness={(updated) => {
                setBusinessProfile(updated);
                addToast('Business profile saved.', 'success');
              }}
              onSaveUser={(updated) => {
                setUserProfile(updated);
                addToast('Personal profile saved.', 'success');
              }}
              onUpdateSettings={(updated) => {
                setSettings(updated);
                addToast('Preferences updated.', 'info');
              }}
            />
          )}
        </main>
      </div>

      <CampaignModal
        campaign={modalCampaign}
        initialMode={modalMode}
        onClose={() => setModalCampaignId(null)}
        onSaveEdit={handleSaveCampaignEdit}
        onApprove={handleApproveCampaign}
        onCancel={handleCancelCampaign}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}
