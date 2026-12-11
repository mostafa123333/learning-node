import { useRef, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import type { AppState } from '../types/roadmap';
import { formatArabicDate } from '../utils/dateUtils';
import { getOverallStats } from '../utils/roadmapLogic';
import { LtrSpan } from './LtrText';

interface SettingsViewProps {
  state: AppState;
  todayKey: string;
  onChangeHoursPerWeek: (hours: number) => void;
  onExportJson: () => void;
  onImportJson: (rawText: string) => void;
  onResetProgress: () => void;
}

export function SettingsView({
  state,
  todayKey,
  onChangeHoursPerWeek,
  onExportJson,
  onImportJson,
  onResetProgress,
}: SettingsViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stats = getOverallStats(state.weeks, state.user.hoursPerWeek, todayKey);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    onImportJson(text);
    e.target.value = '';
  };

  return (
    <div className="section-stack">
      <header style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800 }}>الإعدادات</h1>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>
          تخصيص ساعات المذاكرة والنسخ الاحتياطي لبياناتك المحفوظة محلياً.
        </p>
      </header>

      {/* Hours Per Week */}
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
            <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
              ساعات المذاكرة الأسبوعية
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--text-muted)' }}>
              الافتراضي في الخارطة 6 ساعات أسبوعياً (من 1 إلى 40 ساعة).
            </p>
          </div>

          <input
            type="number"
            min={1}
            max={40}
            aria-label="عدد الساعات أسبوعياً"
            className="input-dark"
            style={{ width: '80px', textAlign: 'center', fontWeight: 800 }}
            value={state.user.hoursPerWeek}
            onChange={(e) => {
              const val = Number(e.target.value);
              if (!Number.isNaN(val)) {
                onChangeHoursPerWeek(Math.min(40, Math.max(1, val)));
              }
            }}
          />
        </div>

        <input
          type="range"
          min={1}
          max={40}
          aria-label="تحديد ساعات المذاكرة الأسبوعية"
          value={state.user.hoursPerWeek}
          onChange={(e) => onChangeHoursPerWeek(Number(e.target.value))}
          style={{ width: '100%', accentColor: '#14b8a6', minHeight: '44px' }}
        />

        <div
          style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '12px',
            padding: '12px',
            fontSize: '13px',
            color: 'var(--text-secondary)',
          }}
        >
          الانتهاء المتوقع بالمعدل الحالي:{' '}
          <strong style={{ color: '#5eead4' }}>
            {stats.allDone ? 'مكتمل بالكامل!' : formatArabicDate(stats.estimatedCompletionDate)}
          </strong>{' '}
          (متبقي {stats.remainingHours} ساعة)
        </div>
      </section>

      {/* Backup & Restore */}
      <section className="card section-stack">
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>
          النسخ الاحتياطي والاستعادة (<LtrSpan>JSON</LtrSpan>)
        </h2>
        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
          جميع بياناتك محفوظة في متصفحك (<LtrSpan>localStorage</LtrSpan>). يمكنك تصدير نسخة
          احتياطية أو استعادتها في أي وقت.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <button type="button" className="btn btn-primary" onClick={onExportJson}>
            <Download size={16} />
            تصدير التقدم (<LtrSpan>JSON</LtrSpan>)
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} />
            استيراد نسخة احتياطية
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>
      </section>

      {/* Reset Progress */}
      <section
        className="card section-stack"
        style={{ borderColor: 'rgba(251, 113, 133, 0.35)' }}
      >
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#fda4af' }}>
          إعادة تعيين التقدم
        </h2>
        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
          سيؤدي هذا إلى مسح كل التقدم والملاحظات والمراجعات والعودة إلى نقطة البداية.
        </p>
        <div>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => setConfirmReset(true)}
          >
            <RotateCcw size={16} />
            إعادة تعيين التقدم بالكامل
          </button>
        </div>
      </section>

      {/* Confirmation Modal */}
      {confirmReset && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card section-stack">
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800 }}>
              تأكيد إعادة التعيين
            </h3>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)' }}>
              هل أنت متأكد من مسح كل التقدم المحفوظ والبدء من الأسبوع الأول من جديد؟ لا يمكن
              التراجع عن هذه الخطوة.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmReset(false)}
              >
                إلغاء
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  setConfirmReset(false);
                  onResetProgress();
                }}
              >
                نعم، امسح التقدم
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
