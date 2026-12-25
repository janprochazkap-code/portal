import { useCallback, useEffect, useState } from 'react';
import { SpellingTrainerApp } from './components/cestina/SpellingTrainerApp';
import { VyjmenovanaSlovaApp } from './components/cestina/VyjmenovanaSlovaApp';
import { ArithmeticDrillApp } from './components/math/ArithmeticDrillApp';
import { ClockTimeApp } from './components/math/ClockTimeApp';
import { FractionsApp } from './components/math/FractionsApp';
import {
  ARITHMETIC_DRILL_CONFIGS,
  SESSION_MATH_CONFIGS,
} from './components/math/mathConfigs';
import { SessionExerciseApp } from './components/math/SessionExerciseApp';
import { RegionMatchApp } from './components/prvouka/RegionMatchApp';
import { ReparatApp } from './components/ReparatApp';
import {
  APPS,
  CHANGELOG,
  ChangelogEntry,
  PortalAppItem,
  PortalMistake,
  PortalStorageState,
  SUBJECT_TABS,
  SubjectKey,
  TITLES,
  applyDocumentScale,
  clampScale,
  clearPortalMistakes,
  getSummaryStats,
  loadPortalState,
  playFanfare,
  recordPortalMistake,
  recordPortalResult,
  resolvePortalMistake,
  savePortalState,
  showConfettiLayer,
} from './utils/portalCore';

const INTEGRATED_APP_IDS = new Set<string>([
  'math_zlomky',
  'math_hodiny',
  'cz_vyjmenovana',
  'cz_pravopis',
  'prv_map',
  'prv_districts',
  'portal_reparat',
  ...Object.keys(SESSION_MATH_CONFIGS),
  ...Object.keys(ARITHMETIC_DRILL_CONFIGS),
]);

export default function App() {
  const [portalState, setPortalState] = useState<PortalStorageState>(() => loadPortalState());
  const [activeSubject, setActiveSubject] = useState<SubjectKey>('all');
  const [activeAppId, setActiveAppId] = useState<string | null>(null);
  const [changelogEntries, setChangelogEntries] = useState<ChangelogEntry[] | null>(null);
  const [unattachedApp, setUnattachedApp] = useState<PortalAppItem | null>(null);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);

  useEffect(() => {
    applyDocumentScale(portalState.scale || 100);
  }, [portalState.scale]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setChangelogEntries(null);
        setUnattachedApp(null);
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

  const handleRecordResult = useCallback((appId: string, isCorrect: boolean) => {
    const next = recordPortalResult(appId, isCorrect);
    setPortalState({ ...next });
  }, []);

  const handleRecordMistake = useCallback(
    (entry: Omit<PortalMistake, 'id' | 'appTitle' | 'ts'>) => {
      const next = recordPortalMistake(entry);
      setPortalState({ ...next });
    },
    []
  );

  const handleResolveMistake = useCallback((id: string) => {
    const next = resolvePortalMistake(id);
    setPortalState({ ...next });
  }, []);

  const handleClearMistakes = useCallback(() => {
    const next = clearPortalMistakes();
    setPortalState({ ...next });
  }, []);

  const handleOpenChangelog = useCallback((entries: ChangelogEntry[] = CHANGELOG) => {
    setChangelogEntries(entries);
  }, []);

  const handleLaunchApp = (app: PortalAppItem) => {
    if (INTEGRATED_APP_IDS.has(app.id)) {
      setActiveAppId(app.id);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      setShowFanfareBanner(false);
      setUnattachedApp(app);
    }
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
  const modalOpen = Boolean(changelogEntries || unattachedApp);

  const mistakes = portalState.mistakes || [];

  const renderActiveApp = () => {
    if (!activeAppId) return null;

    if (activeAppId === 'portal_reparat') {
      return (
        <ReparatApp
          mistakes={mistakes}
          modalOpen={modalOpen}
          onBack={() => setActiveAppId(null)}
          onResult={handleRecordResult}
          onResolveMistake={handleResolveMistake}
          onClearAll={handleClearMistakes}
          onOpenChangelog={handleOpenChangelog}
        />
      );
    }

    if (activeAppId === 'math_zlomky') {
      return (
        <FractionsApp
          modalOpen={modalOpen}
          onBack={() => setActiveAppId(null)}
          onResult={handleRecordResult}
          onOpenChangelog={handleOpenChangelog}
        />
      );
    }

    if (activeAppId === 'math_hodiny') {
      return (
        <ClockTimeApp
          modalOpen={modalOpen}
          onBack={() => setActiveAppId(null)}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
        />
      );
    }

    if (activeAppId === 'cz_vyjmenovana') {
      return (
        <VyjmenovanaSlovaApp
          modalOpen={modalOpen}
          onBack={() => setActiveAppId(null)}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
        />
      );
    }

    if (activeAppId === 'cz_pravopis') {
      return (
        <SpellingTrainerApp
          modalOpen={modalOpen}
          onBack={() => setActiveAppId(null)}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
        />
      );
    }

    if (activeAppId === 'prv_map') {
      return (
        <RegionMatchApp
          variant="kraje"
          modalOpen={modalOpen}
          onBack={() => setActiveAppId(null)}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
        />
      );
    }

    if (activeAppId === 'prv_districts') {
      return (
        <RegionMatchApp
          variant="okresy"
          modalOpen={modalOpen}
          onBack={() => setActiveAppId(null)}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
        />
      );
    }

    const drillConfig = ARITHMETIC_DRILL_CONFIGS[activeAppId];
    if (drillConfig) {
      return (
        <ArithmeticDrillApp
          config={drillConfig}
          modalOpen={modalOpen}
          onBack={() => setActiveAppId(null)}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
        />
      );
    }

    const sessionConfig = SESSION_MATH_CONFIGS[activeAppId];
    if (sessionConfig) {
      return (
        <SessionExerciseApp
          config={sessionConfig}
          modalOpen={modalOpen}
          onBack={() => setActiveAppId(null)}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
        />
      );
    }

    return null;
  };

  return (
    <>
      {activeAppId ? (
        renderActiveApp()
      ) : (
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
                  V sekci <strong>{TITLES[activeSubject]}</strong> zatím nejsou žádné přidané
                  aplikace.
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
                        onClick={() => handleLaunchApp(app)}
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

            <section className={`reparat-card${mistakes.length === 0 ? ' clean' : ''}`}>
              <div className="reparat-info">
                <strong>
                  🩹 Reparát{' '}
                  {mistakes.length > 0 ? `(${mistakes.length} k opravě)` : '(bez chyb)'}
                </strong>
                <p>
                  {mistakes.length > 0
                    ? 'Procvič si úlohy, ve kterých ses naposledy spletl. Po správné odpovědi zmizí.'
                    : 'Momentálně nemáš uložené žádné chyby. Jakmile se někde spleteš, objeví se tady.'}
                </p>
              </div>
              <div className="reparat-actions">
                <button
                  type="button"
                  className={mistakes.length > 0 ? 'btn btn-primary' : 'btn btn-secondary'}
                  disabled={mistakes.length === 0}
                  onClick={() => {
                    setActiveAppId('portal_reparat');
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                >
                  Spustit reparát
                </button>
              </div>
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
                  handleOpenChangelog(CHANGELOG);
                }}
              >
                Changelog
              </a>
            </div>
            <div>© 2026</div>
          </footer>
        </>
      )}

      {/* Shared Changelog Modal */}
      <div
        className={`modal-backdrop${changelogEntries ? ' open' : ''}`}
        id="changelogModal"
        onClick={(e) => {
          if (e.target === e.currentTarget) setChangelogEntries(null);
        }}
      >
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="changelogHeading">
          <div className="modal-header">
            <h3 id="changelogHeading">Historie změn</h3>
            <button
              type="button"
              className="modal-close"
              onClick={() => setChangelogEntries(null)}
              aria-label="Zavřít"
            >
              &times;
            </button>
          </div>
          <div id="changelogList">
            {(changelogEntries ?? []).map((item) => (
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

      {/* Preview dialog for unattached non-Matematika sub-app HTML files */}
      <div
        className={`modal-backdrop${unattachedApp ? ' open' : ''}`}
        id="appPreviewModal"
        onClick={(e) => {
          if (e.target === e.currentTarget) setUnattachedApp(null);
        }}
      >
        {unattachedApp && (
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="appPreviewHeading">
            <div className="modal-header">
              <h3 id="appPreviewHeading">{unattachedApp.title}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setUnattachedApp(null)}
                aria-label="Zavřít"
              >
                &times;
              </button>
            </div>

            <p className="preview-note">
              Tento soubor podaplikace zatím nebyl přiložen. Pošli prosím jeho HTML/JS a hned ho
              napojím.
            </p>
            <div className="preview-path">{unattachedApp.url}</div>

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
                onClick={() => handleRecordResult(unattachedApp.id, true)}
              >
                +1 správně
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => handleRecordResult(unattachedApp.id, false)}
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
