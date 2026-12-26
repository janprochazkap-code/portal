import { useCallback, useEffect, useRef, useState } from 'react';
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
import { StatsPage } from './components/StatsPage';
import {
  APPS,
  CHANGELOG,
  ChangelogEntry,
  GRADE_GROUPS,
  GradeKey,
  PortalAppItem,
  PortalMistake,
  PortalStorageState,
  SUBJECT_TABS,
  SubjectKey,
  TITLES,
  applyDocumentScale,
  clampScale,
  clearPortalMistakes,
  loadPortalState,
  playFanfare,
  recordPortalMistake,
  recordPortalResult,
  resetAllPortalData,
  resetPortalStats,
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

interface GradeRowSegment {
  key: GradeKey;
  label: string;
  totalCount: number;
  isContinuation: boolean;
  showHeader: boolean;
  items: PortalAppItem[];
}

interface GradeVisualRow {
  id: string;
  compactTop: boolean;
  segments: GradeRowSegment[];
}

const computeGridCols = (containerWidth: number): number => {
  const rootFs =
    typeof window !== 'undefined'
      ? parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
      : 16;
  const minCard = 17 * rootFs;
  const gap = 1 * rootFs;
  return Math.max(1, Math.min(3, Math.floor((containerWidth + gap) / (minCard + gap))));
};

const buildGradeRows = (
  groups: { key: GradeKey; label: string; items: PortalAppItem[] }[],
  cols: number
): GradeVisualRow[] => {
  const flat: { item: PortalAppItem; key: GradeKey; label: string; totalCount: number }[] = [];
  for (const g of groups) {
    for (const item of g.items) {
      flat.push({ item, key: g.key, label: g.label, totalCount: g.items.length });
    }
  }

  const rows: GradeVisualRow[] = [];
  const seenGrades = new Set<GradeKey>();
  let prevFullRowGrade: GradeKey | null = null;

  for (let i = 0; i < flat.length; i += cols) {
    const slice = flat.slice(i, i + cols);
    const segments: GradeRowSegment[] = [];

    for (const entry of slice) {
      const last = segments[segments.length - 1];
      if (last && last.key === entry.key) {
        last.items.push(entry.item);
      } else {
        const isContinuation = seenGrades.has(entry.key);
        const showHeader = !isContinuation || prevFullRowGrade !== entry.key;
        segments.push({
          key: entry.key,
          label: entry.label,
          totalCount: entry.totalCount,
          isContinuation,
          showHeader,
          items: [entry.item],
        });
        seenGrades.add(entry.key);
      }
    }

    const compactTop = segments.length === 1 && !segments[0].showHeader;
    rows.push({
      id: `${i}-${segments.map((s) => `${s.key}:${s.items.length}`).join('-')}`,
      compactTop,
      segments,
    });

    prevFullRowGrade = segments.length === 1 ? segments[0].key : null;
  }

  return rows;
};

export default function App() {
  const [portalState, setPortalState] = useState<PortalStorageState>(() => loadPortalState());
  const [activeSubject, setActiveSubject] = useState<SubjectKey>('all');
  const [activeAppId, setActiveAppId] = useState<string | null>(null);
  const [changelogEntries, setChangelogEntries] = useState<ChangelogEntry[] | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const [unattachedApp, setUnattachedApp] = useState<PortalAppItem | null>(null);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);
  const gridContainerRef = useRef<HTMLDivElement | null>(null);
  const [gridCols, setGridCols] = useState<number>(() =>
    typeof window !== 'undefined' ? computeGridCols(Math.min(window.innerWidth - 48, 1104)) : 3
  );

  useEffect(() => {
    applyDocumentScale(portalState.scale || 100);
  }, [portalState.scale]);

  useEffect(() => {
    const el = gridContainerRef.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) {
        setGridCols(computeGridCols(el.clientWidth));
      }
    };
    update();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [activeSubject, activeAppId, portalState.scale]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setChangelogEntries(null);
        setPrivacyOpen(false);
        setConfirmReset(false);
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

  const handleOpenPrivacy = useCallback(() => {
    setConfirmReset(false);
    setResetDone(false);
    setPrivacyOpen(true);
  }, []);

  const handleClosePrivacy = useCallback(() => {
    setPrivacyOpen(false);
    setConfirmReset(false);
  }, []);

  const handleResetStats = useCallback(() => {
    const next = resetPortalStats();
    setPortalState({ ...next });
  }, []);

  const handleResetAllData = useCallback(() => {
    const fresh = resetAllPortalData();
    setPortalState(fresh);
    setConfirmReset(false);
    setResetDone(true);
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

  const groupedApps = GRADE_GROUPS.map((group) => ({
    ...group,
    items: filteredApps.filter((a) => a.grade === group.key),
  })).filter((group) => group.items.length > 0);

  const gradeRows = buildGradeRows(groupedApps, gridCols);

  const modalOpen = Boolean(changelogEntries || privacyOpen || unattachedApp);

  const mistakes = portalState.mistakes || [];

  const renderActiveApp = () => {
    if (!activeAppId) return null;

    if (activeAppId === 'portal_stats') {
      return (
        <StatsPage
          portalState={portalState}
          onBack={() => setActiveAppId(null)}
          onResetStats={handleResetStats}
          onOpenChangelog={handleOpenChangelog}
          onOpenPrivacy={handleOpenPrivacy}
        />
      );
    }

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
          onOpenPrivacy={handleOpenPrivacy}
        />
      );
    }

    if (activeAppId === 'math_zlomky') {
      return (
        <FractionsApp
          modalOpen={modalOpen}
          onBack={() => setActiveAppId(null)}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
          onOpenPrivacy={handleOpenPrivacy}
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
          onOpenPrivacy={handleOpenPrivacy}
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
          onOpenPrivacy={handleOpenPrivacy}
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
          onOpenPrivacy={handleOpenPrivacy}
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
          onOpenPrivacy={handleOpenPrivacy}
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
          onOpenPrivacy={handleOpenPrivacy}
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
          onOpenPrivacy={handleOpenPrivacy}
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
          onOpenPrivacy={handleOpenPrivacy}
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
            <button
              type="button"
              className="subject-tab subject-tab-stats"
              onClick={() => {
                setActiveAppId('portal_stats');
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
            >
              📊 Statistiky
            </button>
          </nav>

          <main className="container">
            <h2 className="section-title" id="sectionTitle">
              {TITLES[activeSubject] || 'Předmět'}
            </h2>

            {filteredApps.length === 0 ? (
              <section className="apps-grid" id="appsGrid">
                <div className="empty-state">
                  V sekci <strong>{TITLES[activeSubject]}</strong> zatím nejsou žádné přidané
                  aplikace.
                </div>
              </section>
            ) : (
              <div className="grade-sections" id="appsGrid" ref={gridContainerRef}>
                {gradeRows.map((row) => (
                  <div
                    className={`grade-row${row.compactTop ? ' grade-row-compact' : ''}`}
                    key={row.id}
                    style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}
                  >
                    {row.segments.map((seg) => (
                      <section
                        className="grade-segment"
                        key={`${row.id}-${seg.key}`}
                        style={{ gridColumn: `span ${seg.items.length}` }}
                      >
                        {seg.showHeader && (
                          <h3 className="grade-group-title">
                            {seg.isContinuation ? (
                              <>
                                <span className="grade-group-label-cont">{seg.label}</span>
                                <span className="grade-group-count">(pokr.)</span>
                              </>
                            ) : (
                              <>
                                {seg.label}{' '}
                                <span className="grade-group-count">({seg.totalCount})</span>
                              </>
                            )}
                          </h3>
                        )}
                        <div
                          className="grade-segment-grid"
                          style={{
                            gridTemplateColumns: `repeat(${seg.items.length}, minmax(0, 1fr))`,
                          }}
                        >
                          {seg.items.map((app) => (
                            <article className="app-card" key={app.id}>
                              <div className="app-card-header">
                                <div>
                                  <div className="app-category">
                                    {TITLES[app.subject] || app.subject}
                                  </div>
                                  <strong>{app.title}</strong>
                                </div>
                                <span className="badge">
                                  {app.ready ? 'Dostupné' : 'Připravujeme'}
                                </span>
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
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                ))}
              </div>
            )}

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
              </a>{' '}
              •{' '}
              <a
                href="#soukromi"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenPrivacy();
                }}
              >
                Ochrana soukromí &amp; informace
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
        aria-hidden={!changelogEntries}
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

      {/* Shared Privacy & Legal Info Modal */}
      <div
        className={`modal-backdrop${privacyOpen ? ' open' : ''}`}
        id="privacyModal"
        aria-hidden={!privacyOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClosePrivacy();
        }}
      >
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="privacyHeading">
          <div className="modal-header">
            <h3 id="privacyHeading">Ochrana soukromí &amp; informace</h3>
            <button
              type="button"
              className="modal-close"
              onClick={handleClosePrivacy}
              aria-label="Zavřít"
            >
              &times;
            </button>
          </div>

          <div className="info-section">
            <h4>Ochrana soukromí a lokální úložiště</h4>
            <p>
              Tento nekomerční vzdělávací portál nevyžaduje registraci, neobsahuje reklamy,
              nepoužívá analytické ani sledovací soubory cookies a neodesílá vaše výsledky ani
              osobní údaje na žádný server. Je proto bezpečně vhodný i pro děti bez nutnosti
              registrace nebo souhlasu zákonného zástupce.
            </p>
            <p>
              Pro správnou funkci ukládá data výhradně lokálně ve vašem prohlížeči
              (<code>localStorage</code> pod klíčem <code>skolni_portal_data_v1</code>):
            </p>
            <ul>
              <li>zvolenou velikost písma (A-/A+),</li>
              <li>statistiky procvičování (Dnes / Celkové),</li>
              <li>seznam chybných odpovědí pro režim Reparát.</li>
            </ul>
            <p>
              Data zůstávají uložena přímo ve vašem zařízení, dokud je sami nesmažete.
              Provozovatel k těmto datům nemá žádný přístup a nemůže je vzdáleně zobrazit ani
              odstranit.
            </p>

            {resetDone && (
              <div className="privacy-done" role="status" aria-live="polite">
                Všechna uložená data byla z tohoto prohlížeče smazána.
              </div>
            )}

            {confirmReset ? (
              <div className="privacy-confirm" role="alert">
                <p>
                  Opravdu chceš smazat všechny statistiky, uložené chyby v Reparátu i nastavení
                  písma? Tuto akci nelze vrátit.
                </p>
                <div className="privacy-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleResetAllData}
                  >
                    Ano, smazat vše
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setConfirmReset(false)}
                  >
                    Zrušit
                  </button>
                </div>
              </div>
            ) : (
              <div className="privacy-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setResetDone(false);
                    setConfirmReset(true);
                  }}
                >
                  Smazat všechna uložená data
                </button>
              </div>
            )}
          </div>

          <div className="info-section">
            <h4>Technické záznamy hostingu</h4>
            <p>
              Web je hostován na službě <strong>GitHub Pages</strong> provozované společností{' '}
              <strong>GitHub, Inc.</strong> Při načtení stránky může poskytovatel hostingu
              zpracovávat běžné technické údaje nezbytné pro doručení webu a zabezpečení provozu
              (např. IP adresu, čas přístupu či typ prohlížeče), přičemž může docházet k jejich
              přenosu mimo Evropský hospodářský prostor (do USA) na základě standardních
              smluvních doložek či rámce EU–US Data Privacy Framework. Podrobnosti najdete v{' '}
              <a
                href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement"
                target="_blank"
                rel="noopener noreferrer"
              >
                zásadách ochrany soukromí GitHubu
              </a>
              .
            </p>
          </div>

          <div className="info-section">
            <h4>Obsah, AI a omezení odpovědnosti</h4>
            <p>
              Úlohy a cvičení slouží pouze jako neoficiální vzdělávací pomůcka k procvičování
              a jsou poskytovány <strong>bez záruky</strong> úplnosti a bezchybnosti. Aplikace
              za běhu nevyužívá žádné AI služby ani chatboty; část kódu a zadání vznikla s
              pomocí nástrojů umělé inteligence a byla následně upravena a automaticky
              zkontrolována.
            </p>
          </div>

          <div className="info-section">
            <h4>Licence, provozovatel a kontakt</h4>
            <p>
              Stránky neobsahují žádné externí fotografie, obrázky třetích stran ani externí
              písma (používají systémové fonty, emoji a vlastní vektorovou grafiku SVG). Použité
              softwarové knihovny podléhají svým open-source licencím (zejména MIT a Apache-2.0).
            </p>
            <p>
              Provozovatel: osobní nekomerční vzdělávací projekt – Školní Portál (2026).
              Samostatný kontaktní e-mail bude doplněn před veřejným spuštěním webu.
            </p>
            <p className="info-meta">Poslední aktualizace: 26. 12. 2026</p>
          </div>
        </div>
      </div>

      {/* Preview dialog for unattached non-Matematika sub-app HTML files */}
      <div
        className={`modal-backdrop${unattachedApp ? ' open' : ''}`}
        id="appPreviewModal"
        aria-hidden={!unattachedApp}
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
