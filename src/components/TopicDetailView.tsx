import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Link2,
  PlayCircle,
  RotateCcw,
  Search,
} from 'lucide-react';
import type { Topic, TopicStatus } from '../types/roadmap';
import { formatArabicDate } from '../utils/dateUtils';
import { getIntervalForReviewCount } from '../utils/roadmapLogic';
import { FormattedArabicText, LtrSpan } from './LtrText';

interface TopicDetailViewProps {
  topic: Topic;
  onBack: (weekNumber: number) => void;
  onChangeStatus: (topicId: string, status: TopicStatus) => void;
  onToggleOutcome: (topicId: string, outcomeId: string) => void;
  onToggleTaskStep: (topicId: string, stepId: string) => void;
  onUpdateNotes: (topicId: string, notes: string) => void;
  onUpdateResourceUrl: (topicId: string, url: string | null) => void;
  onStudyAgain: (topicId: string) => void;
}

const STATUS_OPTIONS: { value: TopicStatus; label: string }[] = [
  { value: 'not_started', label: 'لم يبدأ' },
  { value: 'learning', label: 'قيد التعلم' },
  { value: 'needs_review', label: 'يحتاج مراجعة' },
  { value: 'done', label: 'مكتمل' },
];

export function TopicDetailView({
  topic,
  onBack,
  onChangeStatus,
  onToggleOutcome,
  onToggleTaskStep,
  onUpdateNotes,
  onUpdateResourceUrl,
  onStudyAgain,
}: TopicDetailViewProps) {
  const [editingUrl, setEditingUrl] = useState(false);
  const [urlDraft, setUrlDraft] = useState(topic.resourceUrl || '');

  const allOutcomesChecked =
    topic.outcomes.length > 0 && topic.outcomes.every((o) => o.checked);
  const allTasksChecked =
    topic.taskChecklist.length > 0 && topic.taskChecklist.every((c) => c.checked);
  const showSmartCompletionPrompt =
    allOutcomesChecked && allTasksChecked && topic.status !== 'done';

  const nextIntervalDays = getIntervalForReviewCount(topic.reviewCount);
  const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(
    topic.resourceLabel
  )}`;

  const backLabel =
    topic.weekNumber === -1
      ? 'العودة لتحضير الإنترفيو'
      : topic.weekNumber === 0
        ? 'العودة للرئيسية'
        : `العودة للأسبوع ${topic.weekNumber}`;

  const handleSaveUrl = () => {
    const trimmed = urlDraft.trim();
    if (!trimmed) {
      onUpdateResourceUrl(topic.id, null);
      setEditingUrl(false);
      return;
    }
    const normalized =
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? trimmed
        : `https://${trimmed}`;
    onUpdateResourceUrl(topic.id, normalized);
    setEditingUrl(false);
  };

  return (
    <div className="section-stack">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onBack(topic.weekNumber)}
        >
          <ArrowRight size={16} />
          {backLabel}
        </button>

        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          {topic.weekNumber === -1
            ? 'تحضير الإنترفيو'
            : topic.weekNumber === 0
              ? 'الأساسيات'
              : `الأسبوع ${topic.weekNumber}`}
        </span>
      </div>

      {/* Topic Header & Resource Link */}
      <section className="card section-stack">
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            alignSelf: 'flex-start',
            fontSize: '12px',
            fontWeight: 700,
            color: '#5eead4',
            background: 'var(--accent-soft)',
            padding: '4px 12px',
            borderRadius: '999px',
          }}
        >
          <PlayCircle size={14} />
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

        <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 800 }}>
          <FormattedArabicText text={topic.name} />
        </h1>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          {topic.resourceUrl ? (
            <a
              href={topic.resourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <ExternalLink size={16} />
              <FormattedArabicText text={topic.resourceLabel} />
            </a>
          ) : (
            <a
              href={searchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Search size={16} />
              بحث عن: <FormattedArabicText text={topic.resourceLabel} />
            </a>
          )}

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setUrlDraft(topic.resourceUrl || '');
              setEditingUrl((prev) => !prev);
            }}
          >
            <Link2 size={16} />
            {topic.resourceUrl ? 'تعديل رابط الدرس' : 'إضافة رابط الدرس المباشر'}
          </button>
        </div>

        {editingUrl && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <input
              type="url"
              dir="ltr"
              className="input-dark"
              style={{ flex: 1, minWidth: '200px' }}
              placeholder="https://..."
              value={urlDraft}
              onChange={(e) => setUrlDraft(e.target.value)}
            />
            <button type="button" className="btn btn-primary" onClick={handleSaveUrl}>
              حفظ الرابط
            </button>
          </div>
        )}

        {/* Status Pills */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>حالة الموضوع:</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeStatus(topic.id, opt.value)}
                className={`pill-btn ${
                  topic.status === opt.value ? `active-${opt.value}` : ''
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Spaced Repetition Action ("ذاكر تاني") */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            paddingTop: '12px',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            <div>
              عدد المراجعات: <strong>{topic.reviewCount}</strong>
            </div>
            {topic.nextReviewAt && (
              <div>
                المراجعة القادمة:{' '}
                <strong style={{ color: '#fcd34d' }}>
                  {formatArabicDate(topic.nextReviewAt)}
                </strong>
              </div>
            )}
          </div>

          <button
            type="button"
            className="btn btn-amber"
            onClick={() => onStudyAgain(topic.id)}
          >
            <RotateCcw size={16} />
            ذاكر تاني (بعد {nextIntervalDays}{' '}
            {nextIntervalDays === 1 ? 'يوم' : 'أيام'})
          </button>
        </div>
      </section>

      {/* Smart Completion Prompt */}
      {showSmartCompletionPrompt && (
        <section
          className="card card-highlight"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckCircle2 size={22} color="#10b981" />
            <div>
              <div style={{ fontWeight: 800, fontSize: '15px' }}>خلصت الجزء ده؟</div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                أنهيت كل الأهداف والخطوات العملية لهذا الموضوع.
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onChangeStatus(topic.id, 'done')}
          >
            علّم كمكتمل
          </button>
        </section>
      )}

      {/* Outcomes Checklist */}
      <section className="card section-stack">
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
          أهداف الفهم والتطبيق (<LtrSpan>Outcomes</LtrSpan>)
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {topic.outcomes.map((item) => (
            <button
              key={item.id}
              type="button"
              role="checkbox"
              aria-checked={item.checked}
              className={`check-row ${item.checked ? 'checked' : ''}`}
              onClick={() => onToggleOutcome(topic.id, item.id)}
            >
              <span className="check-box-visual">
                {item.checked && <Check size={15} strokeWidth={3} />}
              </span>
              <span
                style={{
                  fontSize: '14px',
                  textDecoration: item.checked ? 'line-through' : 'none',
                  color: item.checked ? 'var(--text-muted)' : 'var(--text-primary)',
                }}
              >
                <FormattedArabicText text={item.label} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Task Checklist */}
      <section className="card section-stack">
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
          خطوات التطبيق العملي (<LtrSpan>Task Checklist</LtrSpan>)
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {topic.taskChecklist.map((step) => (
            <button
              key={step.id}
              type="button"
              role="checkbox"
              aria-checked={step.checked}
              className={`check-row ${step.checked ? 'checked' : ''}`}
              onClick={() => onToggleTaskStep(topic.id, step.id)}
            >
              <span className="check-box-visual">
                {step.checked && <Check size={15} strokeWidth={3} />}
              </span>
              <span
                style={{
                  fontSize: '14px',
                  textDecoration: step.checked ? 'line-through' : 'none',
                  color: step.checked ? 'var(--text-muted)' : 'var(--text-primary)',
                }}
              >
                <FormattedArabicText text={step.label} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Auto-saving Notes */}
      <section className="card section-stack">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
            ملاحظاتك الشخصية
          </h2>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            يُحفظ تلقائياً
          </span>
        </div>
        <textarea
          className="textarea-dark"
          rows={5}
          placeholder="اكتب ملخصاً سريعاً، روابط إضافية، أو نقاط تحتاج ترجع لها..."
          value={topic.notes}
          onChange={(e) => onUpdateNotes(topic.id, e.target.value)}
        />
      </section>
    </div>
  );
}
