import {
  CHANGELOG,
  ChangelogEntry,
  DailyChallengeSummary,
  GRADE_LABELS,
  GRADE_SHORT_LABELS,
  PortalAppItem,
  TITLES,
  formatDaysCs,
  splitAppTitle,
} from '../utils/portalCore';

interface DailyTasksAppProps {
  summary: DailyChallengeSummary;
  onBack: () => void;
  onLaunchTask: (app: PortalAppItem) => void;
  onOpenChangelog: (entries: ChangelogEntry[]) => void;
  onOpenPrivacy: () => void;
}

const formatTodayCzech = (dateKey: string) => {
  const [y, m, d] = dateKey.split('-').map(Number);
  return `${d}. ${m}. ${y}`;
};

const formatTasksCs = (n: number) => {
  if (n === 1) return 'úkol';
  if (n >= 2 && n <= 4) return 'úkoly';
  return 'úkolů';
};

export function DailyTasksApp({
  summary,
  onBack,
  onLaunchTask,
  onOpenChangelog,
  onOpenPrivacy,
}: DailyTasksAppProps) {
  return (
    <>
      <header className="header-top">
        <div className="header-brand-row">
          <button type="button" className="brand" onClick={onBack}>
            ← Domů
          </button>
          <h1 className="app-title">
            🔥 Denní Hra
            {summary.gradeFilter !== 'all' ? ` · ${GRADE_LABELS[summary.gradeFilter]}` : ''}
          </h1>
        </div>
        <div className="header-controls">
          <span className="daily-date-label">{formatTodayCzech(summary.dateKey)}</span>
        </div>
      </header>

      <main className="container daily-container">
        <section className="stats-kpi-grid daily-kpi-row" aria-label="Série a rekord">
          <div className={`kpi-card${summary.allDoneToday ? ' daily-kpi-done' : ''}`}>
            <div className="kpi-label">Aktuální série</div>
            <div className={`kpi-value${summary.currentStreak > 0 ? ' success' : ' muted'}`}>
              {summary.currentStreak} {formatDaysCs(summary.currentStreak)}
            </div>
            <div className="kpi-sub">
              {summary.allDoneToday
                ? 'Dnešní bod máš v kapse'
                : summary.totalCount === 0
                  ? 'Pro zvolený ročník zatím nejsou úlohy'
                  : `Splň dnes ${summary.totalCount === 1 ? 'tento 1 úkol' : `${summary.totalCount <= 4 ? 'všechny' : 'všech'} ${summary.totalCount} ${formatTasksCs(summary.totalCount)}`}`}
            </div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Nejlepší rekord</div>
            <div className={`kpi-value${summary.bestStreak > 0 ? '' : ' muted'}`}>
              {summary.bestStreak} {formatDaysCs(summary.bestStreak)}
            </div>
            <div className="kpi-sub">Nejdelší série v řadě</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Splněné dny</div>
            <div className={`kpi-value${summary.totalCompletedDays > 0 ? '' : ' muted'}`}>
              {summary.totalCompletedDays}
            </div>
            <div className="kpi-sub">Celkem získaných bodů</div>
          </div>
        </section>

        {summary.allDoneToday && (
          <div className="fanfare-banner daily-done-banner" role="status" aria-live="polite">
            <div className="fanfare-trophy" aria-hidden="true">🏆</div>
            <div className="fanfare-text">
              <div className="fanfare-title">Denní Hra splněna! (+1 bod)</div>
              <div className="fanfare-sub">
                Dnešní Denní Hra je hotová a při změně ročníku se neresetuje. Zítra na tebe bude
                čekat nová sada úkolů.
              </div>
            </div>
          </div>
        )}

        <section className="daily-list-section">
          <div className="daily-section-head">
            <h2 className="section-title stats-heading-flush">
              Dnešní sada
              {summary.gradeFilter !== 'all' ? ` (${GRADE_LABELS[summary.gradeFilter]})` : ''} (
              {summary.doneCount}/{summary.totalCount})
            </h2>
            <span className="daily-rule-text">Každý úkol vyžaduje přesně 5 odpovědí</span>
          </div>

          {summary.tasks.length === 0 ? (
            <div className="empty-state">
              {summary.allDoneToday ? (
                <>
                  Dnešní Denní Hra je již splněna. Zítra na tebe bude čekat nová sada úkolů.
                </>
              ) : (
                <>
                  Pro{' '}
                  <strong>
                    {summary.gradeFilter === 'all' ? 'tento výběr' : GRADE_LABELS[summary.gradeFilter]}
                  </strong>{' '}
                  zatím nejsou přidané žádné úlohy. Zvol na hlavní stránce jiný ročník nebo „Všechny
                  ročníky“.
                </>
              )}
            </div>
          ) : (
            <div className="daily-tasks-grid">
            {summary.tasks.map((task, idx) => {
              const { icon, name } = splitAppTitle(task.app.title);
              const pct = Math.round((task.answered / task.goal) * 100);
              return (
                <article
                  key={task.app.id}
                  className={`daily-task-card${task.done ? ' done' : ''}`}
                >
                  <div className="daily-task-card-head">
                    <span className="daily-task-num" aria-hidden="true">
                      {task.done ? '✓' : idx + 1}
                    </span>
                    <span className="app-card-icon daily-icon" aria-hidden="true">
                      {icon}
                    </span>
                    <div className="daily-task-info">
                      <div className="app-card-kicker">
                        {TITLES[task.app.subject]}
                      </div>
                      <h3 className="daily-task-title">
                        {name}{' '}
                        <span className="game-grade-paren">
                          ({GRADE_SHORT_LABELS[task.app.grade]})
                        </span>
                      </h3>
                    </div>
                  </div>

                  <p className="daily-task-desc">{task.app.desc}</p>

                  <div className="daily-progress-wrap">
                    <div className="daily-progress-bar" aria-hidden="true">
                      <div
                        className={`daily-progress-fill${task.done ? ' done' : ''}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className={`daily-progress-text${task.done ? ' done' : ''}`}>
                      {task.done ? 'Splněno' : `${task.answered} / ${task.goal}`}
                    </span>
                  </div>

                  <button
                    type="button"
                    className={task.done ? 'btn btn-secondary' : 'btn btn-primary'}
                    onClick={() => onLaunchTask(task.app)}
                  >
                    {task.done ? 'Procvičit znovu' : 'Spustit úkol'}
                  </button>
                </article>
              );
            })}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <div>
          <span id="appVersion">{CHANGELOG[0].version}</span> •{' '}
          <a
            href="#changelog"
            onClick={(e) => {
              e.preventDefault();
              onOpenChangelog(CHANGELOG);
            }}
          >
            Changelog
          </a>{' '}
          •{' '}
          <a
            href="#soukromi"
            onClick={(e) => {
              e.preventDefault();
              onOpenPrivacy();
            }}
          >
            Ochrana soukromí &amp; informace
          </a>
        </div>
        <div>© 2026</div>
      </footer>
    </>
  );
}
