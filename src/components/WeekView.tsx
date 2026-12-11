import { useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FolderGit2,
  Hammer,
  PlayCircle,
  Search,
} from 'lucide-react';
import type { TopicStatus, Week } from '../types/roadmap';
import { getWeekProgress } from '../utils/roadmapLogic';
import { FormattedArabicText, LtrSpan } from './LtrText';

interface WeekViewProps {
  week: Week;
  totalWeeks: number;
  onChangeWeek: (weekNumber: number) => void;
  onSelectTopic: (topicId: string) => void;
  onChangeTopicStatus: (topicId: string, status: TopicStatus) => void;
}

type StatusFilter = 'all' | TopicStatus;

const STATUS_LABELS: Record<TopicStatus, string> = {
  not_started: 'لم يبدأ',
  learning: 'قيد التعلم',
  needs_review: 'يحتاج مراجعة',
  done: 'مكتمل',
};

const FILTER_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'الكل' },
  { value: 'learning', label: 'قيد التعلم' },
  { value: 'needs_review', label: 'يحتاج مراجعة' },
  { value: 'done', label: 'مكتمل' },
];

export function WeekView({
  week,
  totalWeeks,
  onChangeWeek,
  onSelectTopic,
  onChangeTopicStatus,
}: WeekViewProps) {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const progress = getWeekProgress(week);

  const filteredTopics =
    filter === 'all'
      ? week.topics
      : week.topics.filter((t) => t.status === filter);

  return (
    <div className="section-stack">
      {/* Week Header & Navigation */}
      <section className="card section-stack">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={week.number <= 1}
              onClick={() => onChangeWeek(week.number - 1)}
              aria-label="الأسبوع السابق"
              style={{ opacity: week.number <= 1 ? 0.4 : 1, padding: '8px 12px' }}
            >
              <ChevronRight size={18} />
            </button>

            <div>
              <h1 style={{ margin: 0, fontSize: '19px', fontWeight: 800 }}>
                الأسبوع {week.number}: <LtrSpan>{week.title}</LtrSpan>
              </h1>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '6px',
                  fontSize: '13px',
                  color: 'var(--text-muted)',
                }}
              >
                <Clock size={14} />
                <span>الوقت المقدر: {week.hours} ساعات</span>
                {week.videoSummary && (
                  <span>
                    • <FormattedArabicText text={week.videoSummary} />
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              className="btn btn-secondary"
              disabled={week.number >= totalWeeks}
              onClick={() => onChangeWeek(week.number + 1)}
              aria-label="الأسبوع التالي"
              style={{ opacity: week.number >= totalWeeks ? 0.4 : 1, padding: '8px 12px' }}
            >
              <ChevronLeft size={18} />
            </button>
          </div>

          <select
            aria-label="اختر الأسبوع"
            className="input-dark"
            style={{ width: 'auto', minHeight: '44px' }}
            value={week.number}
            onChange={(e) => onChangeWeek(Number(e.target.value))}
          >
            {Array.from({ length: totalWeeks }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                الأسبوع {num}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '13px',
              color: 'var(--text-secondary)',
            }}
          >
            <span>
              تقدم الأسبوع: {progress.completed} من {progress.total} موضوعات
            </span>
            <strong>{progress.percent}%</strong>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress.percent}%` }}
            />
          </div>
        </div>

        {/* Status Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setFilter(opt.value)}
              className="pill-btn"
              style={{
                borderColor:
                  filter === opt.value ? 'var(--accent)' : 'var(--border-subtle)',
                background:
                  filter === opt.value ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                color: filter === opt.value ? '#5eead4' : 'var(--text-secondary)',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      {/* Topics List */}
      <section className="section-stack">
        {filteredTopics.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            لا توجد موضوعات مطابقة لهذا الفلتر في الأسبوع {week.number}.
          </div>
        ) : (
          filteredTopics.map((topic) => {
            const checkedOutcomes = topic.outcomes.filter((o) => o.checked).length;
            const checkedTasks = topic.taskChecklist.filter((c) => c.checked).length;
            const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(
              topic.resourceLabel
            )}`;

            return (
              <article key={topic.id} className="card section-stack">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: 1, minWidth: 'min(200px, 100%)' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '12px',
                        fontWeight: 700,
                        color: '#5eead4',
                        background: 'var(--accent-soft)',
                        padding: '3px 10px',
                        borderRadius: '999px',
                        marginBottom: '8px',
                      }}
                    >
                      <PlayCircle size={13} />
                      <span>
                        <FormattedArabicText text={topic.lessonRef} />
                        {topic.durationLabel ? (
                          <>
                            {' '}
                            • <FormattedArabicText text={topic.durationLabel} />
                          </>
                        ) : null}
                      </span>
                    </div>

                    <h2 style={{ margin: '0 0 6px', fontSize: '16px', fontWeight: 700 }}>
                      <FormattedArabicText text={topic.name} />
                    </h2>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      الأهداف: {checkedOutcomes}/{topic.outcomes.length} • الخطوات:{' '}
                      {checkedTasks}/{topic.taskChecklist.length}
                    </div>
                  </div>
                  <span className={`status-badge status-${topic.status}`}>
                    {STATUS_LABELS[topic.status]}
                  </span>
                </div>

                {/* Quick Status Buttons */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {(Object.keys(STATUS_LABELS) as TopicStatus[]).map((statusKey) => (
                    <button
                      key={statusKey}
                      type="button"
                      onClick={() => onChangeTopicStatus(topic.id, statusKey)}
                      className={`pill-btn ${
                        topic.status === statusKey ? `active-${statusKey}` : ''
                      }`}
                    >
                      {STATUS_LABELS[statusKey]}
                    </button>
                  ))}
                </div>

                {/* Resource Link + Topic Detail Button */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    paddingTop: '4px',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  {topic.resourceUrl ? (
                    <a
                      href={topic.resourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ fontSize: '13px' }}
                    >
                      <ExternalLink size={15} />
                      <FormattedArabicText text={topic.resourceLabel} />
                    </a>
                  ) : (
                    <a
                      href={searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ fontSize: '13px' }}
                      title="المصدر من الكورس (اضغط للبحث أو أضف رابط الدرس المباشر من التفاصيل)"
                    >
                      <Search size={15} />
                      <FormattedArabicText text={topic.resourceLabel} />
                    </a>
                  )}

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onSelectTopic(topic.id)}
                  >
                    التفاصيل والملاحظات
                    <ArrowLeft size={16} />
                  </button>
                </div>
              </article>
            );
          })
        )}
      </section>

      {/* Hands-On Task Card */}
      <section className="card section-stack">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#5eead4',
            fontWeight: 800,
            fontSize: '15px',
          }}
        >
          <Hammer size={18} />
          المهمة العملية للأسبوع {week.number}
        </div>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
          <FormattedArabicText text={week.task} />
        </p>
      </section>

      {/* Milestone Project Card */}
      {week.project && (
        <section
          className="card section-stack"
          style={{
            borderColor: 'rgba(245, 158, 11, 0.45)',
            background:
              'linear-gradient(135deg, rgba(245, 158, 11, 0.08), rgba(30, 41, 59, 0.96))',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#fcd34d',
              fontWeight: 800,
              fontSize: '16px',
            }}
          >
            <FolderGit2 size={18} />
            المشروع الرئيسي: <LtrSpan>{week.project.title}</LtrSpan>
          </div>
          <ul
            style={{
              margin: 0,
              paddingRight: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              color: 'var(--text-secondary)',
              fontSize: '14px',
            }}
          >
            {week.project.requirements.map((req, idx) => (
              <li key={idx}>
                <FormattedArabicText text={req} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
