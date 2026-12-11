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

  const isCapstoneComplete = (weekNumber: number): boolean => {
    // WorkTrack spans Weeks 18-19; HelpDesk Live spans Weeks 20-21; Booky is Week 17
    if (weekNumber === 19) {
      const w18 = weeks.find((w) => w.number === 18);
      const w19 = weeks.find((w) => w.number === 19);
      return Boolean(w18 && w19 && isWeekComplete(w18) && isWeekComplete(w19));
    }
    if (weekNumber === 21) {
      const w20 = weeks.find((w) => w.number === 20);
      const w21 = weeks.find((w) => w.number === 21);
      return Boolean(w20 && w21 && isWeekComplete(w20) && isWeekComplete(w21));
    }
    const target = weeks.find((w) => w.number === weekNumber);
    return Boolean(target && isWeekComplete(target));
  };

  const getWeekSpanLabel = (weekNumber: number): string => {
    if (weekNumber === 19) return 'الأسابيع 18–19';
    if (weekNumber === 21) return 'الأسابيع 20–21';
    return `الأسبوع ${weekNumber}`;
  };

  const completedProjectsCount = milestoneWeeks.filter((w) =>
    isCapstoneComplete(w.number)
  ).length;
  const checkedPortfolioCount = portfolioChecklist.filter((i) => i.checked).length;

  return (
    <div className="section-stack">
      <header style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 800 }}>
          المشاريع والبورتفوليو
        </h1>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-muted)' }}>
          3 مشاريع تخرج كبرى (<LtrSpan>Booky, WorkTrack, HelpDesk Live</LtrSpan>) + قائمة
          جاهزية <LtrSpan>Junior Backend</LtrSpan>
        </p>
      </header>

      {/* 3 Major Course Capstones */}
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
            مشاريع الكورس الكبرى
          </h2>
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            {completedProjectsCount} / {milestoneWeeks.length} مكتمل
          </span>
        </div>

        {milestoneWeeks.map((week, index) => {
          const complete = isCapstoneComplete(week.number);
          const project = week.project!;
          const jumpWeek =
            week.number === 19 ? 18 : week.number === 21 ? 20 : week.number;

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
                    المشروع {index + 1} — {getWeekSpanLabel(week.number)}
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
                  onClick={() => onSelectWeek(jumpWeek)}
                >
                  الانتقال للأسبوع {jumpWeek}
                  <ArrowLeft size={16} />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Junior Backend Readiness Checklist */}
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
            قائمة جاهزية <LtrSpan>Junior Backend</LtrSpan>
          </h2>
          <span style={{ fontSize: '13px', color: '#5eead4', fontWeight: 700 }}>
            {checkedPortfolioCount} / {portfolioChecklist.length}
          </span>
        </div>

        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
          تأكد من توفر هذه العناصر الأساسية في مشاريعك على <LtrSpan>GitHub</LtrSpan> قبل
          التقديم للوظائف:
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
