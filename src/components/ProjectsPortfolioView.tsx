import { ArrowLeft, Check, FolderGit2, ShieldCheck } from 'lucide-react';
import type { PortfolioChecklistItem, Week } from '../types/roadmap';
import { isWeekComplete } from '../utils/roadmapLogic';
import { FormattedArabicText, LtrSpan } from './LtrText';

interface ProjectsPortfolioViewProps {
  weeks: Week[];
  portfolioChecklist: PortfolioChecklistItem[];
  onSelectWeek: (weekNumber: number) => void;
  onTogglePortfolioItem: (itemId: string) => void;
}

export function ProjectsPortfolioView({
  weeks,
  portfolioChecklist,
  onSelectWeek,
  onTogglePortfolioItem,
}: ProjectsPortfolioViewProps) {
  const milestoneWeeks = weeks.filter((w) => Boolean(w.project));
  const completedProjectsCount = milestoneWeeks.filter((w) => isWeekComplete(w)).length;
  const checkedPortfolioCount = portfolioChecklist.filter((i) => i.checked).length;

  return (
    <div className="section-stack">
      <header style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800 }}>
          المشاريع والبورتفوليو
        </h1>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>
          8 مشاريع حقيقية (كل 3 أسابيع) + قائمة جاهزية البورتفوليو لمطور{' '}
          <LtrSpan>Junior Backend</LtrSpan>
        </p>
      </header>

      {/* 8 Milestone Projects */}
      <section className="section-stack">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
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
            <FolderGit2 size={18} color="#fcd34d" />
            مواصفات المشاريع الحقيقية
          </h2>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {completedProjectsCount} / {milestoneWeeks.length} مكتمل
          </span>
        </div>

        {milestoneWeeks.map((week, index) => {
          const complete = isWeekComplete(week);
          const project = week.project!;

          return (
            <article
              key={week.number}
              className="card section-stack"
              style={{
                borderColor: complete
                  ? 'rgba(16, 185, 129, 0.5)'
                  : 'var(--border-subtle)',
              }}
            >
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
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    المشروع {index + 1} — الأسبوع {week.number}
                  </div>
                  <h3 style={{ margin: '4px 0 0', fontSize: '16px', fontWeight: 800 }}>
                    <LtrSpan>{project.title}</LtrSpan>
                  </h3>
                </div>

                <span
                  className={`status-badge ${complete ? 'status-done' : 'status-not_started'}`}
                >
                  {complete ? 'مكتمل' : 'قيد العمل'}
                </span>
              </div>

              <ul
                style={{
                  margin: 0,
                  paddingRight: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontSize: '14px',
                  color: 'var(--text-secondary)',
                }}
              >
                {project.requirements.map((req, idx) => (
                  <li key={idx}>
                    <FormattedArabicText text={req} />
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onSelectWeek(week.number)}
                >
                  الانتقال للأسبوع {week.number}
                  <ArrowLeft size={16} />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Junior Backend Portfolio Checklist */}
      <section className="card section-stack">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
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
            <ShieldCheck size={18} color="#14b8a6" />
            قائمة مراجعة البورتفوليو (<LtrSpan>GitHub</LtrSpan>)
          </h2>
          <span style={{ fontSize: '13px', color: '#5eead4', fontWeight: 700 }}>
            {checkedPortfolioCount} / {portfolioChecklist.length}
          </span>
        </div>

        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
          لإقناع أصحاب العمل في مقابلات <LtrSpan>Junior Node.js/Backend</LtrSpan>، يجب أن
          يحتوي حسابك على <LtrSpan>GitHub</LtrSpan> على 3 إلى 4 مشاريع قوية تغطي البنود
          التالية:
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {portfolioChecklist.map((item) => (
            <button
              key={item.id}
              type="button"
              role="checkbox"
              aria-checked={item.checked}
              className={`check-row ${item.checked ? 'checked' : ''}`}
              onClick={() => onTogglePortfolioItem(item.id)}
            >
              <span className="check-box-visual">
                {item.checked && <Check size={15} strokeWidth={3} />}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span
                  style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    color: item.checked ? 'var(--text-muted)' : 'var(--text-primary)',
                    textDecoration: item.checked ? 'line-through' : 'none',
                  }}
                >
                  <FormattedArabicText text={item.title} />
                </span>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  <FormattedArabicText text={item.description} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
