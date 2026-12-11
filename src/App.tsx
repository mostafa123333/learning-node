import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  FolderGit2,
  GraduationCap,
  Home,
  RotateCcw,
  Settings,
  X,
} from 'lucide-react';
import { DashboardView } from './components/DashboardView';
import { InterviewPrepView } from './components/InterviewPrepView';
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
import {
  CAPSTONE_GROUPS,
  getNextReviewDate,
  isCapstoneCompletedForWeek,
} from './utils/roadmapLogic';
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

  useEffect(() => {
    saveState(state);
  }, [state]);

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
      [...state.weeks.flatMap((w) => w.topics), ...state.interviewTopics].filter(
        (t) => t.nextReviewAt !== null && t.nextReviewAt <= todayKey
      ).length,
    [state.weeks, state.interviewTopics, todayKey]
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
        const mapTopic = (topic: Topic) =>
          topic.id === topicId ? updater(topic) : topic;

        return {
          ...prev,
          foundationTopics: prev.foundationTopics.map(mapTopic),
          weeks: prev.weeks.map((week) => ({
            ...week,
            topics: week.topics.map(mapTopic),
          })),
          interviewTopics: prev.interviewTopics.map(mapTopic),
          user: options?.logActivity ? recordStudyActivity(prev.user) : prev.user,
        };
      });
    },
    [recordStudyActivity]
  );

  const handleChangeTopicStatus = useCallback(
    (topicId: string, newStatus: TopicStatus) => {
      const allTopics = [
        ...state.foundationTopics,
        ...state.weeks.flatMap((w) => w.topics),
        ...state.interviewTopics,
      ];
      const targetTopic = allTopics.find((t) => t.id === topicId);
      if (!targetTopic || targetTopic.status === newStatus) return;

      const oldStatus = targetTopic.status;
      const inCapstoneGroup = Boolean(CAPSTONE_GROUPS[targetTopic.weekNumber]);
      const capstoneWasComplete = inCapstoneGroup
        ? isCapstoneCompletedForWeek(state.weeks, targetTopic.weekNumber)
        : false;

      const shouldLog =
        newStatus === 'learning' || newStatus === 'done' || newStatus === 'needs_review';

      setState((prev) => {
        const applyStatus = (topic: Topic) =>
          topic.id === topicId
            ? {
                ...topic,
                status: newStatus,
                nextReviewAt: newStatus === 'done' ? null : topic.nextReviewAt,
              }
            : topic;

        const nextWeeks = prev.weeks.map((week) => ({
          ...week,
          topics: week.topics.map(applyStatus),
        }));

        const capstoneNowComplete = inCapstoneGroup
          ? isCapstoneCompletedForWeek(nextWeeks, targetTopic.weekNumber)
          : false;

        if (inCapstoneGroup && !capstoneWasComplete && capstoneNowComplete) {
          pushToast('عاش! ده مشروع يتحط في الـ CV بثقة', 'success');
        } else if (oldStatus === 'not_started' && newStatus === 'learning') {
          pushToast('يلا بينا، نص ساعة بس وهتلاقي الدنيا اتوضحت', 'info');
        } else if (newStatus === 'done') {
          pushToast('ده مش مذاكرة، ده شغل حقيقي', 'success');
        }

        return {
          ...prev,
          foundationTopics: prev.foundationTopics.map(applyStatus),
          weeks: nextWeeks,
          interviewTopics: prev.interviewTopics.map(applyStatus),
          user: shouldLog ? recordStudyActivity(prev.user) : prev.user,
        };
      });
    },
    [state.foundationTopics, state.weeks, state.interviewTopics, pushToast, recordStudyActivity]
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
      let inCapstoneGroup = false;
      let capstoneWasComplete = false;
      let targetWeekNumber = 1;

      for (const week of state.weeks) {
        if (week.topics.some((t) => t.id === topicId)) {
          targetWeekNumber = week.number;
          inCapstoneGroup = Boolean(CAPSTONE_GROUPS[targetWeekNumber]);
          capstoneWasComplete = inCapstoneGroup
            ? isCapstoneCompletedForWeek(state.weeks, targetWeekNumber)
            : false;
          break;
        }
      }

      setState((prev) => {
        const markMastered = (topic: Topic) =>
          topic.id === topicId
            ? {
                ...topic,
                status: 'done' as TopicStatus,
                lastReviewedAt: nowIso,
                nextReviewAt: null,
              }
            : topic;

        const nextWeeks = prev.weeks.map((week) => ({
          ...week,
          topics: week.topics.map(markMastered),
        }));

        const capstoneNowComplete = inCapstoneGroup
          ? isCapstoneCompletedForWeek(nextWeeks, targetWeekNumber)
          : false;

        if (inCapstoneGroup && !capstoneWasComplete && capstoneNowComplete) {
          pushToast('عاش! ده مشروع يتحط في الـ CV بثقة', 'success');
        } else {
          pushToast('ده مش مذاكرة، ده شغل حقيقي', 'success');
        }

        return {
          ...prev,
          weeks: nextWeeks,
          interviewTopics: prev.interviewTopics.map(markMastered),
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
    if (weekNumber === -1) {
      setActiveTab('interview');
    } else if (weekNumber === 0) {
      setActiveTab('dashboard');
    } else {
      setSelectedWeekNumber(weekNumber);
      setActiveTab('week');
    }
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
    ? [
        ...state.foundationTopics,
        ...state.weeks.flatMap((w) => w.topics),
        ...state.interviewTopics,
      ].find((t) => t.id === selectedTopicId) || null
    : null;

  const mobileNavItems: {
    id: Exclude<ActiveTab, 'topic' | 'interview'>;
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

  const sidebarNavItems: {
    id: Exclude<ActiveTab, 'topic'>;
    label: string;
    icon: typeof Home;
    badge?: number;
  }[] = [
    ...mobileNavItems.slice(0, 4),
    { id: 'interview', label: 'تحضير الإنترفيو', icon: GraduationCap },
    mobileNavItems[4],
  ];

  const effectiveNavTab =
    activeTab === 'topic'
      ? currentTopic?.weekNumber === -1
        ? 'interview'
        : 'week'
      : activeTab;

  return (
    <div className="app-shell">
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
          <div style={{ fontSize: '16px', fontWeight: 800, color: '#5eead4' }}>
            <LtrSpan>Node.js Mastery</LtrSpan>
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            خطة {state.weeks.length} أسبوعاً • <LtrSpan>Junior Backend</LtrSpan>
          </div>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {sidebarNavItems.map((item) => {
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
          <LtrSpan>Node.js Backend Mastery</LtrSpan>
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 700 }}>
          أسبوع {selectedWeekNumber}/{state.weeks.length}
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'dashboard' && (
          <DashboardView
            foundationTopics={state.foundationTopics}
            weeks={state.weeks}
            interviewTopics={state.interviewTopics}
            hoursPerWeek={state.user.hoursPerWeek}
            streak={streak}
            todayKey={todayKey}
            onSelectWeek={openWeek}
            onSelectTopic={openTopic}
            onChangeTopicStatus={handleChangeTopicStatus}
            onOpenInterviewPrep={() => setActiveTab('interview')}
          />
        )}

        {activeTab === 'week' && (
          <WeekView
            week={currentWeek}
            totalWeeks={state.weeks.length}
            onChangeWeek={openWeek}
            onSelectTopic={openTopic}
            onChangeTopicStatus={handleChangeTopicStatus}
          />
        )}

        {activeTab === 'interview' && (
          <InterviewPrepView
            topics={state.interviewTopics}
            onSelectTopic={openTopic}
            onChangeTopicStatus={handleChangeTopicStatus}
          />
        )}

        {activeTab === 'topic' && currentTopic && (
          <TopicDetailView
            topic={currentTopic}
            onBack={openWeek}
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
            interviewTopics={state.interviewTopics}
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
        {mobileNavItems.map((item) => {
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
