import { ArrowLeft, CalendarClock, CheckCircle2, RotateCcw } from 'lucide-react';
import type { Topic, Week } from '../types/roadmap';
import { diffDays, formatArabicDate } from '../utils/dateUtils';
import { getIntervalForReviewCount } from '../utils/roadmapLogic';
import { FormattedArabicText, LtrSpan } from './LtrText';

interface ReviewQueueViewProps {
  weeks: Week[];
  interviewTopics: Topic[];
  todayKey: string;
  onCompleteReview: (topicId: string) => void;
  onMasterTopic: (topicId: string) => void;
  onSelectTopic: (topicId: string) => void;
}

export function ReviewQueueView({
  weeks,
  interviewTopics,
  todayKey,
  onCompleteReview,
  onMasterTopic,
  onSelectTopic,
}: ReviewQueueViewProps) {
  const scheduledTopics = [
    ...weeks.flatMap((w) => w.topics),
    ...interviewTopics,
  ].filter((t) => t.nextReviewAt !== null);

  const dueTopics = scheduledTopics
    .filter((t) => t.nextReviewAt! <= todayKey)
    .sort((a, b) => a.nextReviewAt!.localeCompare(b.nextReviewAt!));

  const upcomingTopics = scheduledTopics
    .filter((t) => t.nextReviewAt! > todayKey)
    .sort((a, b) => a.nextReviewAt!.localeCompare(b.nextReviewAt!));

  const getContextLabel = (topic: Topic) =>
    topic.weekNumber === -1
      ? 'تحضير الإنترفيو'
      : `الأسبوع ${topic.weekNumber}`;

  return (
    <div className="section-stack">
      <header style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800 }}>
          قائمة المراجعة المتباعدة
        </h1>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>
          الفترات: 1، 3، 7، 21، 45 يوماً لتثبيت المعلومة بدون نسيان.
        </p>
      </header>

      {/* Due Today / Overdue */}
      <section className="section-stack">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 700, color: '#fcd34d' }}>
            مستحق للمراجعة الآن ({dueTopics.length})
          </h2>
        </div>

        {dueTopics.length === 0 ? (
          <div className="card" style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
            لا توجد مراجعات مستحقة اليوم. يمكنك الضغط على «ذاكر تاني» داخل أي موضوع لجدولته هنا.
          </div>
        ) : (
          dueTopics.map((topic) => {
            const overdue = Math.max(0, diffDays(topic.nextReviewAt!, todayKey));
            const nextDays = getIntervalForReviewCount(topic.reviewCount);

            return (
              <article
                key={topic.id}
                className="card section-stack"
                style={{ borderColor: 'rgba(245, 158, 11, 0.45)' }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      {getContextLabel(topic)} • <LtrSpan>{topic.lessonRef}</LtrSpan> • مراجعة
                      رقم {topic.reviewCount}
                    </div>
                    <h3 style={{ margin: '4px 0', fontSize: '16px', fontWeight: 700 }}>
                      <FormattedArabicText text={topic.name} />
                    </h3>
                  </div>

                  <span
                    className="status-badge status-needs_review"
                    style={{ whiteSpace: 'nowrap' }}
                  >
                    {overdue === 0
                      ? 'مستحق اليوم'
                      : `متأخر ${overdue} ${overdue === 1 ? 'يوم' : 'أيام'}`}
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <button
                    type="button"
                    className="btn btn-amber"
                    onClick={() => onCompleteReview(topic.id)}
                  >
                    <RotateCcw size={16} />
                    تمت المراجعة (+{nextDays} {nextDays === 1 ? 'يوم' : 'أيام'})
                  </button>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onMasterTopic(topic.id)}
                  >
                    <CheckCircle2 size={16} />
                    خلاص أتقنته
                  </button>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onSelectTopic(topic.id)}
                  >
                    فتح الموضوع
                    <ArrowLeft size={16} />
                  </button>
                </div>
              </article>
            );
          })
        )}
      </section>

      {/* Upcoming Scheduled Reviews */}
      <section className="section-stack">
        <h2
          style={{
            margin: 0,
            fontSize: '17px',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <CalendarClock size={18} color="#38bdf8" />
          مراجعات مجدولة لاحقاً ({upcomingTopics.length})
        </h2>

        {upcomingTopics.length === 0 ? (
          <div className="card" style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            لا توجد مراجعات قادمة مجدولة حالياً.
          </div>
        ) : (
          upcomingTopics.map((topic) => {
            const daysUntil = diffDays(todayKey, topic.nextReviewAt!);
            return (
              <article
                key={topic.id}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    {getContextLabel(topic)} • <LtrSpan>{topic.lessonRef}</LtrSpan> •{' '}
                    {formatArabicDate(topic.nextReviewAt!)} (بعد {daysUntil}{' '}
                    {daysUntil === 1 ? 'يوم' : 'أيام'})
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 700 }}>
                    <FormattedArabicText text={topic.name} />
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onSelectTopic(topic.id)}
                >
                  عرض
                  <ArrowLeft size={16} />
                </button>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}
