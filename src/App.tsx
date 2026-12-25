import { useEffect, useState } from 'react';
import {
  APPS,
  CHANGELOG,
  PortalAppItem,
  PortalStorageState,
  SUBJECT_TABS,
  SubjectKey,
  TITLES,
  applyDocumentScale,
  clampScale,
  getSummaryStats,
  loadPortalState,
  playFanfare,
  recordPortalResult,
  savePortalState,
  showConfettiLayer,
} from './utils/portalCore';

export default function App() {
  const [portalState, setPortalState] = useState<PortalStorageState>(() => loadPortalState());
  const [activeSubject, setActiveSubject] = useState<SubjectKey>('all');
  const [changelogOpen, setChangelogOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<PortalAppItem | null>(null);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);

  useEffect(() => {
    applyDocumentScale(portalState.scale || 100);
  }, [portalState.scale]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setChangelogOpen(false);
        setSelectedApp(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const changeScale = (delta: number) => {
    setPortalState((prev) => {
      const next = { ...prev, scale: clampScale((prev.scale || 100) + delta) };
      savePortalState(next);
      return next;
    });
  };

  const handleRecordSample = (appId: string, isCorrect: boolean) => {
    const next = recordPortalResult(appId, isCorrect);
    setPortalState({ ...next });
  };

  const handleTestFanfare = () => {
    playFanfare();
    showConfettiLayer();
    setShowFanfareBanner(true);
  };

  const filteredApps =
    activeSubject === 'all' ? APPS : APPS.filter((a) => a.subject === activeSubject);

  const statsIds = activeSubject === 'all' ? null : filteredApps.map((a) => a.id);
  const stats = getSummaryStats(portalState, statsIds);

  return (
    <>
      <header className="header-top">
        <button
          type="button"
          className="brand"
          onClick={() => setActiveSubject('all')}
        >
          📚 Školní Portál
        </button>
        <div className="header-controls">
          <div className="scale-control" aria-label="Velikost písma">
            <button type="button" onClick={() => changeScale(-5)}>
              A-
            </button>
            <span id="scaleValue">{portalState.scale} %</span>
            <button type="button" onClick={() => changeScale(5)}>
              A+
            </button>
          </div>
        </div>
      </header>

      <nav className="subject-nav" id="subjectNav" aria-label="Předměty">
        {SUBJECT_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`subject-tab${activeSubject === tab.key ? ' active' : ''}`}
            onClick={() => setActiveSubject(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className="container">
        <h2 className="section-title" id="sectionTitle">
          {TITLES[activeSubject] || 'Předmět'}
        </h2>

        <section className="apps-grid" id="appsGrid">
          {filteredApps.length === 0 ? (
            <div className="empty-state">
              V sekci <strong>{TITLES[activeSubject]}</strong> zatím nejsou žádné přidané aplikace.
            </div>
          ) : (
            filteredApps.map((app) => (
              <article className="app-card" key={app.id}>
                <div className="app-card-header">
                  <div>
                    <div className="app-category">{TITLES[app.subject] || app.subject}</div>
                    <strong>{app.title}</strong>
                  </div>
                  <span className="badge">{app.ready ? 'Dostupné' : 'Připravujeme'}</span>
                </div>
                <p>{app.desc}</p>
                {app.ready ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setShowFanfareBanner(false);
                      setSelectedApp(app);
                    }}
                  >
                    Spustit
                  </button>
                ) : (
                  <button type="button" className="btn btn-secondary" disabled>
                    Nedostupné
                  </button>
                )}
              </article>
            ))
          )}
        </section>

        <section className="stats-wrapper">
          <h2 className="section-title">Statistiky</h2>
          <div className="stats-section">
            <div className="stats-group">
              <h3>Dnes</h3>
              <div className="kpi-row">
                <div className="kpi-card">
                  <div className="kpi-label">Úspěšnost</div>
                  <div className="kpi-value success" id="todayRate">
                    {stats.today.rate} %
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Úlohy / Chyby</div>
                  <div className="kpi-value" id="todayCounts">
                    {stats.today.ok + stats.today.err} / {stats.today.err}
                  </div>
                </div>
              </div>
            </div>

            <div className="stats-group">
              <h3>Celkové</h3>
              <div className="kpi-row">
                <div className="kpi-card">
                  <div className="kpi-label">Úspěšnost</div>
                  <div className="kpi-value success" id="totalRate">
                    {stats.total.rate} %
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Úlohy / Chyby</div>
                  <div className="kpi-value" id="totalCounts">
                    {stats.total.ok + stats.total.err} / {stats.total.err}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <span id="appVersion">{CHANGELOG[0].version}</span> •{' '}
          <a
            href="#changelog"
            onClick={(e) => {
              e.preventDefault();
              setChangelogOpen(true);
            }}
          >
            Changelog
          </a>
        </div>
        <div>© 2026</div>
      </footer>

      {/* Changelog Modal */}
      <div
        className={`modal-backdrop${changelogOpen ? ' open' : ''}`}
        id="changelogModal"
        onClick={(e) => {
          if (e.target === e.currentTarget) setChangelogOpen(false);
        }}
      >
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="changelogHeading">
          <div className="modal-header">
            <h3 id="changelogHeading">Historie změn</h3>
            <button
              type="button"
              className="modal-close"
              onClick={() => setChangelogOpen(false)}
              aria-label="Zavřít"
            >
              &times;
            </button>
          </div>
          <div id="changelogList">
            {CHANGELOG.map((item) => (
              <div className="changelog-item" key={item.version}>
                <strong>{item.version}</strong>{' '}
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  ({item.date})
                </span>
                <ul>
                  {item.changes.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Preview dialog for unattached sub-app HTML files */}
      <div
        className={`modal-backdrop${selectedApp ? ' open' : ''}`}
        id="appPreviewModal"
        onClick={(e) => {
          if (e.target === e.currentTarget) setSelectedApp(null);
        }}
      >
        {selectedApp && (
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="appPreviewHeading">
            <div className="modal-header">
              <h3 id="appPreviewHeading">{selectedApp.title}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedApp(null)}
                aria-label="Zavřít"
              >
                &times;
              </button>
            </div>

            <p className="preview-note">
              Tento soubor podaplikace zatím nebyl přiložen, takže tady běží jen hlavní rozcestník.
              Pošli prosím jeho HTML/JS a hned ho napojím.
            </p>
            <div className="preview-path">{selectedApp.url}</div>

            {showFanfareBanner && (
              <div className="fanfare-banner" role="status" aria-live="polite">
                <div className="fanfare-trophy">🏆</div>
                <div className="fanfare-text">
                  <div className="fanfare-title">Bez chyby! Famózní výkon!</div>
                  <div className="fanfare-sub">
                    100 % úspěšnost – fanfára dohrála do posledního tónu.
                  </div>
                </div>
              </div>
            )}

            <div className="preview-actions">
              <button type="button" className="btn btn-primary" onClick={handleTestFanfare}>
                Přehrát fanfáru
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => handleRecordSample(selectedApp.id, true)}
              >
                +1 správně
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => handleRecordSample(selectedApp.id, false)}
              >
                +1 chyba
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
