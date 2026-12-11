import { useState } from 'react';
import { ArrowLeft, GraduationCap, PlayCircle } from 'lucide-react';
import type { Topic, TopicStatus } from '../types/roadmap';
import { FormattedArabicText, LtrSpan } from './LtrText';

interface InterviewPrepViewProps {
  topics: Topic[];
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

export function InterviewPrepView({
  topics,
  onSelectTopic,
  onChangeTopicStatus,
}: InterviewPrepViewProps) {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const completedCount = topics.filter((t) => t.status === 'done').length;
  const percent =
    topics.length === 0 ? 0 : Math.round((completedCount / topics.length) * 100);

  const filteredTopics =
    filter === 'all' ? topics : topics.filter((t) => t.status === filter);

  return (
    <div className="section-stack">
      <header className="card section-stack">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <GraduationCap size={22} color="#38bdf8" />
          <div>
            <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 800 }}>
              تحضير الإنترفيو (مؤجل حالياً)
            </h1>
            <p style={{ margin: '2px 0 0', fontSize: '13px', color: 'var(--text-muted)' }}>
              <LtrSpan>Lessons 22–32</LtrSpan> — موضوعات <LtrSpan>JS Internals</LtrSpan> الاختيارية
              (لا تؤثر على نسبة التقدم الأساسية أو «الخطوة الجاية»).
            </p>
          </div>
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
              المكتمل: {completedCount} من {topics.length} دروس
            </span>
            <strong>{percent}%</strong>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${percent}%` }} />
          </div>
        </div>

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
      </header>

      <section className="section-stack">
        {filteredTopics.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
            لا توجد دروس مطابقة لهذا الفلتر.
          </div>
        ) : (
          filteredTopics.map((topic) => (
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
                <div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#7dd3fc',
                      background: 'var(--sky-soft)',
                      padding: '3px 10px',
                      borderRadius: '999px',
                      marginBottom: '6px',
                    }}
                  >
                    <PlayCircle size={13} />
                    <LtrSpan>{topic.lessonRef}</LtrSpan>
                  </div>
                  <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
                    <FormattedArabicText text={topic.name} />
                  </h2>
                </div>

                <span className={`status-badge status-${topic.status}`}>
                  {STATUS_LABELS[topic.status]}
                </span>
              </div>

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

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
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
          ))
        )}
      </section>
    </div>
  );
}
