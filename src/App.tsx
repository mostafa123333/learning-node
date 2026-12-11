import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  FolderGit2,
  Home,
  RotateCcw,
  Settings,
  X,
} from 'lucide-react';
import { DashboardView } from './components/DashboardView';
import { LtrSpan } from './components/LtrText';
import { ProjectsPortfolioView } from './components/ProjectsPortfolioView';
import { ReviewQueueView } from './components/ReviewQueueView';
import { SettingsView } from './components/SettingsView';
import { TopicDetailView } from './components/TopicDetailView';
import { WeekView } from './components/WeekView';
import type {
  ActiveTab,
  AppState,
  ToastMessage,
  ToastVariant,
  Topic,
  TopicStatus,
} from './types/roadmap';
import { computeStreak, diffDays, getLocalDateKey } from './utils/dateUtils';
import { getNextReviewDate, isWeekComplete } from './utils/roadmapLogic';
import {
  createInitialState,
  exportStateAsJson,
  loadState,
  saveState,
  validateAndNormalizeState,
} from './utils/storage';

export function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [selectedWeekNumber, setSelectedWeekNumber] = useState<number>(1);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const todayKey = getLocalDateKey();

  const pushToast = useCallback((message: string, variant: ToastVariant = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  // Persist every state change to localStorage
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Check if user returned after 2+ missed days on app open
  useEffect(() => {
    const missedDays = diffDays(state.user.lastActiveDate, todayKey);
    if (missedDays >= 2) {
      pushToast('مش مهم الأيام اللي فاتت، مهم النهاردة', 'welcome');
      setState((prev) => ({
        ...prev,
        user: {
          ...prev.user,
          lastActiveDate: todayKey,
        },
      }));
    }
    // Run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const streak = useMemo(
    () => computeStreak(state.user.studyDates, todayKey),
    [state.user.studyDates, todayKey]
  );

  const dueReviewsCount = useMemo(
    () =>
      state.weeks
        .flatMap((w) => w.topics)
        .filter((t) => t.nextReviewAt !== null && t.nextReviewAt <= todayKey).length,
    [state.weeks, todayKey]
  );

  const recordStudyActivity = useCallback(
    (prevUser: AppState['user']) => {
      const alreadyLoggedToday = prevUser.studyDates.includes(todayKey);
      const nextStudyDates = alreadyLoggedToday
        ? prevUser.studyDates
        : [...prevUser.studyDates, todayKey];

      if (!alreadyLoggedToday) {
        const nextStreak = computeStreak(nextStudyDates, todayKey);
        if (nextStreak >= 3 && nextStreak % 3 === 0) {
          pushToast('تلات أيام ورا بعض، ده مش صدفة', 'streak');
        }
      }

      return {
        ...prevUser,
        studyDates: nextStudyDates,
        lastActiveDate: todayKey,
      };
    },
    [todayKey, pushToast]
  );

  const updateTopic = useCallback(
    (
      topicId: string,
      updater: (topic: Topic) => Topic,
      options?: { logActivity?: boolean }
    ) => {
      setState((prev) => {
        const nextWeeks = prev.weeks.map((week) => ({
          ...week,
          topics: week.topics.map((topic) =>
            topic.id === topicId ? updater(topic) : topic
          ),
        }));

        return {
          ...prev,
          weeks: nextWeeks,
          user: options?.logActivity ? recordStudyActivity(prev.user) : prev.user,
        };
      });
    },
    [recordStudyActivity]
  );

  const handleChangeTopicStatus = useCallback(
    (topicId: string, newStatus: TopicStatus) => {
      let oldStatus: TopicStatus | null = null;
      let weekHadProject = false;
      let weekWasComplete = false;
      let targetWeekNumber = 1;

      for (const week of state.weeks) {
        const found = week.topics.find((t) => t.id === topicId);
        if (found) {
          oldStatus = found.status;
          targetWeekNumber = week.number;
          weekHadProject = Boolean(week.project);
          weekWasComplete = isWeekComplete(week);
          break;
        }
      }

      if (oldStatus === newStatus) return;

      const shouldLog =
        newStatus === 'learning' || newStatus === 'done' || newStatus === 'needs_review';

      setState((prev) => {
        const nextWeeks = prev.weeks.map((week) => ({
          ...week,
          topics: week.topics.map((topic) => {
            if (topic.id !== topicId) return topic;
            return {
              ...topic,
              status: newStatus,
              nextReviewAt: newStatus === 'done' ? null : topic.nextReviewAt,
            };
          }),
        }));

        const updatedWeek = nextWeeks.find((w) => w.number === targetWeekNumber);
        const weekNowComplete = updatedWeek ? isWeekComplete(updatedWeek) : false;

        if (weekHadProject && !weekWasComplete && weekNowComplete) {
          pushToast('عاش! ده مشروع يتحط في الـ CV بثقة', 'success');
        } else if (oldStatus === 'not_started' && newStatus === 'learning') {
          pushToast('يلا بينا، نص ساعة بس وهتلاقي الدنيا اتوضحت', 'info');
        } else if (newStatus === 'done') {
          pushToast('ده مش مذاكرة، ده شغل حقيقي', 'success');
        }

        return {
          ...prev,
          weeks: nextWeeks,
          user: shouldLog ? recordStudyActivity(prev.user) : prev.user,
        };
      });
    },
    [state.weeks, pushToast, recordStudyActivity]
  );

  const handleToggleOutcome = useCallback(
    (topicId: string, outcomeId: string) => {
      updateTopic(
        topicId,
        (topic) => ({
          ...topic,
          outcomes: topic.outcomes.map((o) =>
            o.id === outcomeId ? { ...o, checked: !o.checked } : o
          ),
        }),
        { logActivity: true }
      );
    },
    [updateTopic]
  );

  const handleToggleTaskStep = useCallback(
    (topicId: string, stepId: string) => {
      updateTopic(
        topicId,
        (topic) => ({
          ...topic,
          taskChecklist: topic.taskChecklist.map((c) =>
            c.id === stepId ? { ...c, checked: !c.checked } : c
          ),
        }),
        { logActivity: true }
      );
    },
    [updateTopic]
  );

  const handleUpdateNotes = useCallback(
    (topicId: string, notes: string) => {
      updateTopic(topicId, (topic) => ({ ...topic, notes }));
    },
    [updateTopic]
  );

  const handleUpdateResourceUrl = useCallback(
    (topicId: string, url: string | null) => {
      updateTopic(topicId, (topic) => ({ ...topic, resourceUrl: url }));
    },
    [updateTopic]
  );

  const handleStudyAgain = useCallback(
    (topicId: string) => {
      const nowIso = new Date().toISOString();
      updateTopic(
        topicId,
        (topic) => {
          const nextReviewAt = getNextReviewDate(topic.reviewCount, todayKey);
          return {
            ...topic,
            status: 'needs_review',
            reviewCount: topic.reviewCount + 1,
            lastReviewedAt: nowIso,
            nextReviewAt,
          };
        },
        { logActivity: true }
      );
      pushToast('تمت جدولة الموضوع في قائمة المراجعة المتباعدة', 'info');
    },
    [todayKey, updateTopic, pushToast]
  );

  const handleCompleteReview = useCallback(
    (topicId: string) => {
      const nowIso = new Date().toISOString();
      updateTopic(
        topicId,
        (topic) => {
          const nextReviewAt = getNextReviewDate(topic.reviewCount, todayKey);
          return {
            ...topic,
            status: 'needs_review',
            reviewCount: topic.reviewCount + 1,
            lastReviewedAt: nowIso,
            nextReviewAt,
          };
        },
        { logActivity: true }
      );
      pushToast('المراجعة دي اللي بتخلي المعلومة تثبت', 'success');
    },
    [todayKey, updateTopic, pushToast]
  );

  const handleMasterTopic = useCallback(
    (topicId: string) => {
      const nowIso = new Date().toISOString();
      let weekHadProject = false;
      let weekWasComplete = false;
      let targetWeekNumber = 1;

      for (const week of state.weeks) {
        if (week.topics.some((t) => t.id === topicId)) {
          targetWeekNumber = week.number;
          weekHadProject = Boolean(week.project);
          weekWasComplete = isWeekComplete(week);
          break;
        }
      }

      setState((prev) => {
        const nextWeeks = prev.weeks.map((week) => ({
          ...week,
          topics: week.topics.map((topic) =>
            topic.id === topicId
              ? {
                  ...topic,
                  status: 'done' as TopicStatus,
                  lastReviewedAt: nowIso,
                  nextReviewAt: null,
                }
              : topic
          ),
        }));

        const updatedWeek = nextWeeks.find((w) => w.number === targetWeekNumber);
        const weekNowComplete = updatedWeek ? isWeekComplete(updatedWeek) : false;

        if (weekHadProject && !weekWasComplete && weekNowComplete) {
          pushToast('عاش! ده مشروع يتحط في الـ CV بثقة', 'success');
        } else {
          pushToast('ده مش مذاكرة، ده شغل حقيقي', 'success');
        }

        return {
          ...prev,
          weeks: nextWeeks,
          user: recordStudyActivity(prev.user),
        };
      });
    },
    [state.weeks, pushToast, recordStudyActivity]
  );

  const handleTogglePortfolioItem = useCallback(
    (itemId: string) => {
      setState((prev) => ({
        ...prev,
        portfolioChecklist: prev.portfolioChecklist.map((item) =>
          item.id === itemId ? { ...item, checked: !item.checked } : item
        ),
        user: recordStudyActivity(prev.user),
      }));
    },
    [recordStudyActivity]
  );

  const handleChangeHoursPerWeek = useCallback((hours: number) => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        hoursPerWeek: hours,
      },
    }));
  }, []);

  const handleImportJson = useCallback(
    (rawText: string) => {
      try {
        const parsed = JSON.parse(rawText);
        const normalized = validateAndNormalizeState(parsed);
        setState(normalized);
        pushToast('تم استيراد النسخة الاحتياطية بنجاح', 'success');
      } catch {
        pushToast('ملف النسخة الاحتياطية غير صالح', 'info');
      }
    },
    [pushToast]
  );

  const handleResetProgress = useCallback(() => {
    const fresh = createInitialState();
    setState(fresh);
    setSelectedWeekNumber(1);
    setSelectedTopicId(null);
    setActiveTab('dashboard');
    pushToast('تمت إعادة تعيين التقدم بنجاح', 'info');
  }, [pushToast]);

  const openWeek = (weekNumber: number) => {
    setSelectedWeekNumber(weekNumber);
    setActiveTab('week');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openTopic = (topicId: string) => {
    const foundWeek = state.weeks.find((w) =>
      w.topics.some((t) => t.id === topicId)
    );
    if (foundWeek) {
      setSelectedWeekNumber(foundWeek.number);
    }
    setSelectedTopicId(topicId);
    setActiveTab('topic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentWeek =
    state.weeks.find((w) => w.number === selectedWeekNumber) || state.weeks[0];

  const currentTopic = selectedTopicId
    ? state.weeks.flatMap((w) => w.topics).find((t) => t.id === selectedTopicId) ||
      null
    : null;

  const navItems: {
    id: Exclude<ActiveTab, 'topic'>;
    label: string;
    icon: typeof Home;
    badge?: number;
  }[] = [
    { id: 'dashboard', label: 'الرئيسية', icon: Home },
    { id: 'week', label: 'الأسبوع', icon: BookOpen },
    {
      id: 'review',
      label: 'المراجعة',
      icon: RotateCcw,
      badge: dueReviewsCount > 0 ? dueReviewsCount : undefined,
    },
    { id: 'projects', label: 'المشاريع', icon: FolderGit2 },
    { id: 'settings', label: 'الإعدادات', icon: Settings },
  ];

  const effectiveNavTab = activeTab === 'topic' ? 'week' : activeTab;

  return (
    <div className="app-shell">
      {/* Toasts */}
      {toasts.length > 0 && (
        <div className="toast-container" aria-live="polite">
          {toasts.map((toast) => (
            <div key={toast.id} className={`toast-item ${toast.variant}`}>
              <span>{toast.message}</span>
              <button
                type="button"
                aria-label="إغلاق التنبيه"
                onClick={() =>
                  setToasts((prev) => prev.filter((t) => t.id !== toast.id))
                }
                style={{ minWidth: '32px', minHeight: '32px', color: 'var(--text-muted)' }}
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="desktop-sidebar">
        <div style={{ padding: '4px 8px' }}>
          <div style={{ fontSize: '17px', fontWeight: 800, color: '#5eead4' }}>
            <LtrSpan>Node.js Roadmap</LtrSpan>
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            خطة 24 أسبوعاً • <LtrSpan>Junior Backend</LtrSpan>
          </div>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = effectiveNavTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-nav-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={18} />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span
                    style={{
                      background: 'var(--amber)',
                      color: '#0f172a',
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: '999px',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Top Header */}
      <header className="mobile-header">
        <div style={{ fontSize: '15px', fontWeight: 800, color: '#5eead4' }}>
          <LtrSpan>Node.js Backend Roadmap</LtrSpan>
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 700 }}>
          أسبوع {selectedWeekNumber}/24
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'dashboard' && (
          <DashboardView
            weeks={state.weeks}
            hoursPerWeek={state.user.hoursPerWeek}
            streak={streak}
            todayKey={todayKey}
            onSelectWeek={openWeek}
            onSelectTopic={openTopic}
            onChangeTopicStatus={handleChangeTopicStatus}
          />
        )}

        {activeTab === 'week' && (
          <WeekView
            week={currentWeek}
            onChangeWeek={openWeek}
            onSelectTopic={openTopic}
            onChangeTopicStatus={handleChangeTopicStatus}
          />
        )}

        {activeTab === 'topic' && currentTopic && (
          <TopicDetailView
            topic={currentTopic}
            onBackToWeek={openWeek}
            onChangeStatus={handleChangeTopicStatus}
            onToggleOutcome={handleToggleOutcome}
            onToggleTaskStep={handleToggleTaskStep}
            onUpdateNotes={handleUpdateNotes}
            onUpdateResourceUrl={handleUpdateResourceUrl}
            onStudyAgain={handleStudyAgain}
          />
        )}

        {activeTab === 'review' && (
          <ReviewQueueView
            weeks={state.weeks}
            todayKey={todayKey}
            onCompleteReview={handleCompleteReview}
            onMasterTopic={handleMasterTopic}
            onSelectTopic={openTopic}
          />
        )}

        {activeTab === 'projects' && (
          <ProjectsPortfolioView
            weeks={state.weeks}
            portfolioChecklist={state.portfolioChecklist}
            onSelectWeek={openWeek}
            onTogglePortfolioItem={handleTogglePortfolioItem}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            state={state}
            todayKey={todayKey}
            onChangeHoursPerWeek={handleChangeHoursPerWeek}
            onExportJson={() => exportStateAsJson(state)}
            onImportJson={handleImportJson}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="bottom-nav" aria-label="التنقل الرئيسي">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = effectiveNavTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`bottom-nav-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.badge !== undefined && (
                <span className="nav-badge">{item.badge}</span>
              )}
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
