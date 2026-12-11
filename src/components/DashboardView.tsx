import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Flame,
  GraduationCap,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type { Topic, TopicStatus, Week } from '../types/roadmap';
import { formatArabicDate } from '../utils/dateUtils';
import {
  getNextAction,
  getOverallStats,
  getWeekProgress,
  isWeekComplete,
} from '../utils/roadmapLogic';
import { FormattedArabicText, LtrSpan } from './LtrText';

interface DashboardViewProps {
  foundationTopics: Topic[];
  weeks: Week[];
  interviewTopics: Topic[];
  hoursPerWeek: number;
  streak: number;
  todayKey: string;
  onSelectWeek: (weekNumber: number) => void;
  onSelectTopic: (topicId: string) => void;
  onChangeTopicStatus: (topicId: string, status: TopicStatus) => void;
  onOpenInterviewPrep: () => void;
}

export function DashboardView({
  foundationTopics,
  weeks,
  interviewTopics,
  hoursPerWeek,
  streak,
  todayKey,
  onSelectWeek,
  onSelectTopic,
  onChangeTopicStatus,
  onOpenInterviewPrep,
}: DashboardViewProps) {
  const stats = getOverallStats(weeks, hoursPerWeek, todayKey);
  const nextAction = getNextAction(weeks, todayKey);
  const interviewDone = interviewTopics.filter((t) => t.status === 'done').length;

  return (
    <div className="section-stack">
      <header style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800 }}>
          <LtrSpan>Ultimate NodeJS Backend Mastery</LtrSpan>
        </h1>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>
          خطة <LtrSpan>30</LtrSpan> أسبوعاً مريحة • <LtrSpan>{hoursPerWeek}h / week</LtrSpan>
        </p>
      </header>

      {/* Overall Core Progress & Key Metrics */}
      <section className="card section-stack">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              تقدم الكورس الأساسي (أسابيع 1–30)
            </div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: '#5eead4' }}>
              <LtrSpan>{stats.progressPercent}%</LtrSpan>
            </div>
          </div>
          <div style={{ textAlign: 'left', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <div>
              المكتمل: <strong style={{ color: 'var(--text-primary)' }}>{stats.completedTopics}</strong> /{' '}
              {stats.totalTopics} موضوع
            </div>
            <div>
              المتبقي: <strong style={{ color: 'var(--text-primary)' }}>{stats.remainingHours}</strong> ساعة
            </div>
          </div>
        </div>

        <div className="progress-track" aria-label="نسبة التقدم الإجمالي">
          <div
            className="progress-fill"
            style={{ width: `${stats.progressPercent}%` }}
          />
        </div>

        <div className="grid-stats">
          <div
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <CheckCircle2 size={20} color="#14b8a6" />
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>الأسبوع الحالي</div>
              <div style={{ fontSize: '15px', fontWeight: 700 }}>
                الأسبوع {stats.currentWeekNumber} من {stats.totalWeeks}
              </div>
            </div>
          </div>

          <div
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <Calendar size={20} color="#38bdf8" />
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                الانتهاء المتوقع ({hoursPerWeek} س/أسبوع)
              </div>
              <div style={{ fontSize: '15px', fontWeight: 700 }}>
                {stats.allDone ? 'مكتمل بالكامل!' : formatArabicDate(stats.estimatedCompletionDate)}
              </div>
            </div>
          </div>

          <div
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '12px',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <Flame size={20} color="#f59e0b" />
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>سلسلة المذاكرة</div>
              <div style={{ fontSize: '15px', fontWeight: 700 }}>
                {streak} {streak === 1 ? 'يوم' : 'أيام'} متتالية
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Foundation & Optional Interview Prep Row */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
          gap: '12px',
        }}
      >
        <div
          className="card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            borderColor: 'rgba(16, 185, 129, 0.35)',
          }}
        >
          <div>
            <div style={{ fontSize: '12px', color: '#5eead4', fontWeight: 700 }}>
              الأساسيات المكتملة مسبقاً
            </div>
            <div style={{ fontSize: '14px', fontWeight: 700 }}>
              <LtrSpan>Lessons 1–8</LtrSpan> (مكتمل)
            </div>
          </div>
          <span className="status-badge status-done">
            {foundationTopics.filter((t) => t.status === 'done').length}/{foundationTopics.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenInterviewPrep}
          className="card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            textAlign: 'right',
            borderColor: 'rgba(56, 189, 248, 0.35)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <GraduationCap size={20} color="#38bdf8" />
            <div>
              <div style={{ fontSize: '12px', color: '#7dd3fc', fontWeight: 700 }}>
                مسار اختياري (مؤجل حالياً)
              </div>
              <div style={{ fontSize: '14px', fontWeight: 700 }}>
                تحضير الإنترفيو (<LtrSpan>دروس 22–32</LtrSpan>)
              </div>
            </div>
          </div>
          <span className="status-badge status-learning">
            {interviewDone}/{interviewTopics.length}
          </span>
        </button>
      </section>

      {/* Next Action Card ("الخطوة الجاية") */}
      <section className="card card-highlight section-stack">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '13px',
              fontWeight: 800,
              color: '#5eead4',
            }}
          >
            <Sparkles size={16} />
            الخطوة الجاية
          </span>
          {nextAction.type !== 'all_done' && (
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              الأسبوع {nextAction.topic.weekNumber} •{' '}
              <FormattedArabicText text={nextAction.topic.lessonRef} />
              {nextAction.topic.durationLabel ? (
                <>
                  {' '}
                  • <FormattedArabicText text={nextAction.topic.durationLabel} />
                </>
              ) : null}
            </span>
          )}
        </div>

        {nextAction.type === 'review_due' && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ fontSize: '16px', fontWeight: 700 }}>
                <FormattedArabicText text={nextAction.topic.name} />
              </div>
              <div style={{ fontSize: '13px', color: '#fcd34d' }}>
                <RotateCcw size={14} style={{ verticalAlign: 'middle', marginLeft: '4px' }} />
                مراجعة مستحقة{' '}
                {nextAction.overdueDays === 0
                  ? 'اليوم'
                  : `متأخرة ${nextAction.overdueDays} ${nextAction.overdueDays === 1 ? 'يوم' : 'أيام'}`}
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-amber"
                onClick={() => onSelectTopic(nextAction.topic.id)}
              >
                فتح الموضوع للمراجعة
                <ArrowLeft size={16} />
              </button>
            </div>
          </>
        )}

        {nextAction.type === 'learning_step' && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ fontSize: '16px', fontWeight: 700 }}>
                <FormattedArabicText text={nextAction.topic.name} />
              </div>
              <div
                style={{
                  fontSize: '14px',
                  color: 'var(--text-secondary)',
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '10px',
                  padding: '10px 12px',
                }}
              >
                <span style={{ color: '#7dd3fc', fontWeight: 700, marginLeft: '6px' }}>
                  {nextAction.stepKind === 'outcome' ? 'هدف متبقي:' : 'خطوة عملية:'}
                </span>
                <FormattedArabicText text={nextAction.stepLabel} />
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onSelectTopic(nextAction.topic.id)}
              >
                متابعة التنفيذ
                <ArrowLeft size={16} />
              </button>
            </div>
          </>
        )}

        {nextAction.type === 'start_topic' && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ fontSize: '16px', fontWeight: 700 }}>
                <FormattedArabicText text={nextAction.topic.name} />
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                المصدر: <FormattedArabicText text={nextAction.topic.resourceLabel} />
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  if (nextAction.topic.status === 'not_started') {
                    onChangeTopicStatus(nextAction.topic.id, 'learning');
                  }
                  onSelectTopic(nextAction.topic.id);
                }}
              >
                <Play size={16} />
                ابدأ هذا الموضوع
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onSelectWeek(nextAction.topic.weekNumber)}
              >
                عرض الأسبوع {nextAction.topic.weekNumber}
              </button>
            </div>
          </>
        )}

        {nextAction.type === 'all_done' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Trophy size={28} color="#fcd34d" />
            <div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: '#5eead4' }}>
                مبروك! خلصت الـ 30 أسبوع الأساسية بالكامل
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                تقدر دلوقتي تراجع مسار الإنترفيو (<LtrSpan>دروس 22–32</LtrSpan>) وتجهز
                مشاريعك على <LtrSpan>GitHub</LtrSpan>.
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Quick Jump to All 30 Core Weeks */}
      <section className="section-stack">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 700 }}>
            الانتقال السريع للأسابيع (1 – 30)
          </h2>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            اضغط على أي أسبوع للتفاصيل
          </span>
        </div>

        <div className="weeks-grid">
          {weeks.map((week) => {
            const prog = getWeekProgress(week);
            const complete = isWeekComplete(week);
            const isCurrent = week.number === stats.currentWeekNumber && !stats.allDone;

            return (
              <button
                key={week.number}
                type="button"
                onClick={() => onSelectWeek(week.number)}
                className="card"
                style={{
                  textAlign: 'right',
                  padding: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  borderColor: complete
                    ? 'rgba(16, 185, 129, 0.5)'
                    : isCurrent
                      ? 'rgba(20, 184, 166, 0.6)'
                      : 'var(--border-subtle)',
                  background: isCurrent
                    ? 'rgba(20, 184, 166, 0.08)'
                    : 'var(--bg-card)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                  }}
                >
                  <span style={{ fontSize: '14px', fontWeight: 800 }}>
                    أسبوع {week.number}
                  </span>
                  {week.project && (
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        padding: '2px 6px',
                        borderRadius: '999px',
                        background: 'var(--amber-soft)',
                        color: '#fcd34d',
                      }}
                    >
                      مشروع
                    </span>
                  )}
                </div>

                <div
                  style={{
                    fontSize: '11px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.4,
                    width: '100%',
                    minWidth: 0,
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                  }}
                >
                  <LtrSpan>{week.title}</LtrSpan>
                </div>

                <div className="progress-track" style={{ height: '6px' }}>
                  <div
                    className="progress-fill"
                    style={{ width: `${prog.percent}%` }}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                    width: '100%',
                  }}
                >
                  <span>
                    {prog.completed}/{prog.total}
                  </span>
                  <span>{prog.percent}%</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
