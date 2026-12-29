import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CZECH_QUIZ_CONFIGS } from './components/cestina/czechConfigs';
import { CzechQuizApp } from './components/cestina/CzechQuizApp';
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
import { SCIENCE_IT_SESSION_CONFIGS } from './components/math/scienceItConfigs';
import { OfflineIndicator } from './components/shared/OfflineIndicator';
import { PWAInstallButton } from './components/shared/PWAInstallButton';
import { SubjectQuizApp } from './components/shared/SubjectQuizApp';
import { SUBJECT_QUIZ_CONFIGS } from './components/shared/subjectQuizConfigs';
import { DailyTasksApp } from './components/DailyTasksApp';
import { ReparatApp } from './components/ReparatApp';
import { StatsPage } from './components/StatsPage';
import {
  ACTIVE_GRADE_GROUPS,
  APPS,
  CHANGELOG,
  ChangelogEntry,
  GRADE_GROUPS,
  GRADE_LABELS,
  GRADE_SHORT_LABELS,
  GradeKey,
  PortalAppItem,
  PortalMistake,
  PortalStorageState,
  SUBJECT_TABS,
  SubjectKey,
  TITLES,
  ThemeMode,
  applyDocumentScale,
  applyDocumentTheme,
  clampScale,
  clearPortalMistakes,
  formatDaysCs,
  getDailyChallengeSummary,
  loadPortalState,
  markDailyCelebrated,
  playDailyFanfare,
  recordPortalMistake,
  recordPortalResult,
  resetAllPortalData,
  resetPortalSettings,
  resetPortalStats,
  resolvePortalMistake,
  savePortalPrefs,
  savePortalState,
  showConfettiLayer,
  splitAppTitle,
} from './utils/portalCore';

const INTEGRATED_APP_IDS = new Set<string>([
  'math_zlomky',
  'math_hodiny',
  'cz_vyjmenovana',
  'cz_pravopis',
  'prv_map',
  'prv_districts',
  'portal_reparat',
  ...Object.keys(CZECH_QUIZ_CONFIGS),
  ...Object.keys(SESSION_MATH_CONFIGS),
  ...Object.keys(ARITHMETIC_DRILL_CONFIGS),
  ...Object.keys(SUBJECT_QUIZ_CONFIGS),
  ...Object.keys(SCIENCE_IT_SESSION_CONFIGS),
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

const formatTaskCount = (count: number): string => {
  if (count === 1) return '1 úloha';
  if (count >= 2 && count <= 4) return `${count} úlohy`;
  return `${count} úloh`;
};

const computeGridCols = (containerWidth: number): number => {
  const rootFs =
    typeof window !== 'undefined'
      ? parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
      : 16;
  const minCard = 13.75 * rootFs;
  const gap = 0.75 * rootFs;
  return Math.max(1, Math.min(4, Math.floor((containerWidth + gap) / (minCard + gap))));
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

function IconHome() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}

function IconBandage() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18.2 5.8a4.2 4.2 0 0 0-5.9 0l-6.5 6.5a4.2 4.2 0 0 0 5.9 5.9l6.5-6.5a4.2 4.2 0 0 0 0-5.9Z" />
      <path d="m10 10 4 4" />
      <path d="m14 10-4 4" />
    </svg>
  );
}

function IconChart() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3v18h18" />
      <path d="M7 16v-4" />
      <path d="M12 16V8" />
      <path d="M17 16v-6" />
    </svg>
  );
}

function IconSliders() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="4" x2="20" y1="7" y2="7" />
      <line x1="4" x2="20" y1="17" y2="17" />
      <circle cx="9" cy="7" r="2.5" fill="var(--surface)" />
      <circle cx="15" cy="17" r="2.5" fill="var(--surface)" />
    </svg>
  );
}

function IconChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default function App() {
  const [portalState, setPortalState] = useState<PortalStorageState>(() => loadPortalState());
  const [activeSubject, setActiveSubjectState] = useState<SubjectKey>(
    () => loadPortalState().activeSubject || 'all'
  );
  const [gradeFilter, setGradeFilterState] = useState<'all' | GradeKey>(
    () => loadPortalState().gradeFilter || 'all'
  );
  const [activeAppId, setActiveAppId] = useState<string | null>(null);
  const [returnToDaily, setReturnToDaily] = useState(false);
  const [changelogEntries, setChangelogEntries] = useState<ChangelogEntry[] | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const [settingsResetDone, setSettingsResetDone] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const gridContainerRef = useRef<HTMLDivElement | null>(null);
  const [gridCols, setGridCols] = useState<number>(() =>
    typeof window !== 'undefined' ? computeGridCols(Math.min(window.innerWidth - 310, 960)) : 3
  );

  const themeMode: ThemeMode = portalState.theme || 'system';
  const soundMuted = Boolean(portalState.soundMuted);

  useEffect(() => {
    applyDocumentScale(portalState.scale || 100);
  }, [portalState.scale]);

  useEffect(() => {
    applyDocumentTheme(themeMode);
    if (themeMode !== 'system' || typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyDocumentTheme('system');
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, [themeMode]);

  useEffect(() => {
    if (!mobileSheetOpen) {
      setSettingsResetDone(false);
    }
  }, [mobileSheetOpen]);

  useEffect(() => {
    if (!mobileSheetOpen && !changelogEntries && !privacyOpen) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyOverscroll = body.style.overscrollBehavior;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.overscrollBehavior = prevBodyOverscroll;
    };
  }, [mobileSheetOpen, changelogEntries, privacyOpen]);

  const setActiveSubject = useCallback((subject: SubjectKey) => {
    setActiveSubjectState(subject);
    setSettingsResetDone(false);
    const next = savePortalPrefs({ activeSubject: subject });
    setPortalState({ ...next });
  }, []);

  const setGradeFilter = useCallback((grade: 'all' | GradeKey) => {
    setGradeFilterState(grade);
    setSettingsResetDone(false);
    const next = savePortalPrefs({ gradeFilter: grade });
    setPortalState({ ...next });
  }, []);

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
  }, [activeSubject, gradeFilter, activeAppId, portalState.scale]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setChangelogEntries(null);
        setPrivacyOpen(false);
        setConfirmReset(false);
        setMobileSheetOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const changeScale = (delta: number) => {
    setSettingsResetDone(false);
    setPortalState((prev) => {
      const next = { ...prev, scale: clampScale((prev.scale || 100) + delta) };
      savePortalState(next);
      return next;
    });
  };

  const resetScale = () => {
    setSettingsResetDone(false);
    setPortalState((prev) => {
      const next = { ...prev, scale: 100 };
      savePortalState(next);
      return next;
    });
  };

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setSettingsResetDone(false);
    const next = savePortalPrefs({ theme: mode });
    setPortalState({ ...next });
  }, []);

  const toggleSoundMuted = useCallback(() => {
    setSettingsResetDone(false);
    setPortalState((prev) => {
      const nextMuted = !prev.soundMuted;
      const next = savePortalPrefs({ soundMuted: nextMuted });
      return { ...next };
    });
  }, []);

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
    setActiveSubjectState('all');
    setGradeFilterState('all');
    setConfirmReset(false);
    setResetDone(true);
  }, []);

  const handleResetSettings = useCallback(() => {
    const next = resetPortalSettings();
    setPortalState({ ...next });
    setActiveSubjectState('all');
    setGradeFilterState('all');
    setSettingsResetDone(true);
  }, []);

  const handleLaunchApp = (app: PortalAppItem) => {
    if (INTEGRATED_APP_IDS.has(app.id)) {
      setActiveAppId(app.id);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleResetFilters = () => {
    setActiveSubjectState('all');
    setGradeFilterState('all');
    setSettingsResetDone(false);
    const next = savePortalPrefs({ activeSubject: 'all', gradeFilter: 'all' });
    setPortalState({ ...next });
  };

  const subjectFilteredApps = useMemo(
    () => (activeSubject === 'all' ? APPS : APPS.filter((a) => a.subject === activeSubject)),
    [activeSubject]
  );

  const gradeCounts = useMemo(() => {
    const map = new Map<GradeKey, number>();
    subjectFilteredApps.forEach((app) => {
      map.set(app.grade, (map.get(app.grade) || 0) + 1);
    });
    return map;
  }, [subjectFilteredApps]);

  const filteredApps = useMemo(
    () =>
      gradeFilter === 'all'
        ? subjectFilteredApps
        : subjectFilteredApps.filter((a) => a.grade === gradeFilter),
    [subjectFilteredApps, gradeFilter]
  );

  const groupedApps = useMemo(
    () =>
      GRADE_GROUPS.map((group) => ({
        ...group,
        items: filteredApps.filter((a) => a.grade === group.key),
      })).filter((group) => group.items.length > 0),
    [filteredApps]
  );

  const gradeRows = useMemo(() => buildGradeRows(groupedApps, gridCols), [groupedApps, gridCols]);

  const dailySummary = useMemo(
    () => getDailyChallengeSummary(portalState, undefined, gradeFilter),
    [portalState, gradeFilter]
  );

  useEffect(() => {
    const celebratedDay = portalState.dailyChallenge?.lastCelebratedDay;
    const isPortalOverview = !activeAppId || activeAppId === 'portal_daily';
    if (isPortalOverview && dailySummary.allDoneToday && celebratedDay !== dailySummary.dateKey) {
      playDailyFanfare();
      showConfettiLayer();
      const updated = markDailyCelebrated(dailySummary.dateKey);
      setPortalState({ ...updated });
    }
  }, [activeAppId, dailySummary.allDoneToday, dailySummary.dateKey, portalState.dailyChallenge?.lastCelebratedDay]);

  const handleAppBack = useCallback(() => {
    if (returnToDaily) {
      setReturnToDaily(false);
      setActiveAppId('portal_daily');
    } else {
      setActiveAppId(null);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [returnToDaily]);

  const handleLaunchFromDaily = useCallback((app: PortalAppItem) => {
    if (INTEGRATED_APP_IDS.has(app.id)) {
      setReturnToDaily(true);
      setActiveAppId(app.id);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const hasActiveFilter = activeSubject !== 'all' || gradeFilter !== 'all';
  const modalOpen = Boolean(changelogEntries || privacyOpen || mobileSheetOpen);
  const mistakes = portalState.mistakes || [];

  const headingText =
    gradeFilter === 'all'
      ? TITLES[activeSubject] || 'Předmět'
      : `${TITLES[activeSubject]} · ${GRADE_LABELS[gradeFilter]}`;

  const renderActiveApp = () => {
    if (!activeAppId) return null;
    const activeApp = APPS.find((a) => a.id === activeAppId);
    const activeGradeLabel = activeApp ? GRADE_SHORT_LABELS[activeApp.grade] : undefined;

    if (activeAppId === 'portal_daily') {
      return (
        <DailyTasksApp
          summary={dailySummary}
          onBack={() => {
            setReturnToDaily(false);
            setActiveAppId(null);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          onLaunchTask={handleLaunchFromDaily}
          onOpenChangelog={handleOpenChangelog}
          onOpenPrivacy={handleOpenPrivacy}
        />
      );
    }

    if (activeAppId === 'portal_stats') {
      return (
        <StatsPage
          portalState={portalState}
          gradeFilter={gradeFilter}
          onGradeFilterChange={setGradeFilter}
          onLaunchApp={handleLaunchApp}
          onBack={() => {
            setReturnToDaily(false);
            setActiveAppId(null);
          }}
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
          onBack={() => {
            setReturnToDaily(false);
            setActiveAppId(null);
          }}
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
          gradeLabel={activeGradeLabel}
          modalOpen={modalOpen}
          onBack={handleAppBack}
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
          gradeLabel={activeGradeLabel}
          modalOpen={modalOpen}
          onBack={handleAppBack}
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
          gradeLabel={activeGradeLabel}
          modalOpen={modalOpen}
          onBack={handleAppBack}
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
          gradeLabel={activeGradeLabel}
          modalOpen={modalOpen}
          onBack={handleAppBack}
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
          gradeLabel={activeGradeLabel}
          modalOpen={modalOpen}
          onBack={handleAppBack}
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
          gradeLabel={activeGradeLabel}
          modalOpen={modalOpen}
          onBack={handleAppBack}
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
          gradeLabel={activeGradeLabel}
          modalOpen={modalOpen}
          onBack={handleAppBack}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
          onOpenPrivacy={handleOpenPrivacy}
        />
      );
    }

    const czechConfig = CZECH_QUIZ_CONFIGS[activeAppId];
    if (czechConfig) {
      return (
        <CzechQuizApp
          config={czechConfig}
          gradeLabel={activeGradeLabel}
          modalOpen={modalOpen}
          onBack={handleAppBack}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
          onOpenPrivacy={handleOpenPrivacy}
        />
      );
    }

    const sessionConfig = SESSION_MATH_CONFIGS[activeAppId] || SCIENCE_IT_SESSION_CONFIGS[activeAppId];
    if (sessionConfig) {
      return (
        <SessionExerciseApp
          config={sessionConfig}
          gradeLabel={activeGradeLabel}
          modalOpen={modalOpen}
          onBack={handleAppBack}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
          onOpenPrivacy={handleOpenPrivacy}
        />
      );
    }

    const subjectQuizConfig = SUBJECT_QUIZ_CONFIGS[activeAppId];
    if (subjectQuizConfig) {
      return (
        <SubjectQuizApp
          config={subjectQuizConfig}
          gradeLabel={activeGradeLabel}
          modalOpen={modalOpen}
          onBack={handleAppBack}
          onResult={handleRecordResult}
          onMistake={handleRecordMistake}
          onOpenChangelog={handleOpenChangelog}
          onOpenPrivacy={handleOpenPrivacy}
        />
      );
    }

    return null;
  };

  const openDaily = () => {
    setReturnToDaily(false);
    setActiveAppId('portal_daily');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openStats = () => {
    setReturnToDaily(false);
    setActiveAppId('portal_stats');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openReparat = () => {
    setReturnToDaily(false);
    setActiveAppId('portal_reparat');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <>
      {activeAppId ? (
        renderActiveApp()
      ) : (
        <div className="portal-root">
          {/* Desktop header */}
          <header className="portal-desktop-header">
            <div className="portal-desktop-header-top">
              <div className="portal-brand-cluster">
                <button type="button" className="brand portal-brand" onClick={handleResetFilters}>
                  📚 Školní Portál
                </button>
                <span className="portal-header-sep" aria-hidden="true">|</span>
                <button
                  type="button"
                  className={`daily-header-btn${dailySummary.allDoneToday ? ' done' : ''}`}
                  onClick={openDaily}
                >
                  <span aria-hidden="true">{dailySummary.allDoneToday ? '✅' : '🔥'}</span>
                  <span>Denní Hra</span>
                  <span className="daily-header-count">
                    {dailySummary.allDoneToday
                      ? 'Splněno'
                      : dailySummary.totalCount === 0
                        ? '—'
                        : `${dailySummary.doneCount}/${dailySummary.totalCount}`}
                  </span>
                </button>
              </div>
            </div>

            <div className="portal-desktop-header-nav">
              <nav className="desktop-subject-nav" aria-label="Předměty">
                {SUBJECT_TABS.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    className={`desktop-nav-link${activeSubject === tab.key ? ' active' : ''}`}
                    onClick={() => setActiveSubject(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
          </header>

          {/* Mobile compact sticky header */}
          <header className="portal-mobile-header">
            <div className="mobile-brand-cluster">
              <button type="button" className="brand portal-brand-mobile" onClick={handleResetFilters}>
                📚 Školní Portál
              </button>
              <span className="portal-header-sep" aria-hidden="true">|</span>
              <button
                type="button"
                className={`daily-header-btn mobile${dailySummary.allDoneToday ? ' done' : ''}`}
                onClick={openDaily}
                aria-label={
                  dailySummary.allDoneToday
                    ? 'Denní Hra: dnešní úkoly jsou splněny'
                    : dailySummary.totalCount === 0
                      ? 'Denní Hra: pro zvolený ročník nejsou žádné úlohy'
                      : `Denní Hra: ${dailySummary.doneCount} z ${dailySummary.totalCount} splněno`
                }
              >
                <span aria-hidden="true">{dailySummary.allDoneToday ? '✅' : '🔥'}</span>
                <span>
                  {dailySummary.allDoneToday && dailySummary.totalCount === 0
                    ? 'Hotovo'
                    : dailySummary.totalCount === 0
                      ? '—'
                      : `${dailySummary.doneCount}/${dailySummary.totalCount}`}
                </span>
              </button>
            </div>
            <button
              type="button"
              className="mobile-filter-trigger"
              onClick={() => setMobileSheetOpen(true)}
              aria-label="Filtry a zobrazení"
            >
              <span>Filtr</span>
              <IconSliders />
            </button>
          </header>

          {/* Desktop 2-column workspace */}
          <div className="portal-desktop-shell">
            <aside className="portal-sidebar" aria-label="Filtr podle ročníku">
              <div className="sidebar-group">
                <div className="sidebar-heading">Ročník</div>
                <div className="sidebar-list" role="group" aria-label="Filtr podle ročníku">
                  <button
                    type="button"
                    className={`sidebar-item${gradeFilter === 'all' ? ' active' : ''}`}
                    onClick={() => setGradeFilter('all')}
                  >
                    <span>Všechny ročníky</span>
                    <span className="sidebar-count">{subjectFilteredApps.length}</span>
                  </button>
                  {ACTIVE_GRADE_GROUPS.map((g) => {
                    const count = gradeCounts.get(g.key) || 0;
                    const isEmpty = count === 0;
                    return (
                      <button
                        key={g.key}
                        type="button"
                        className={`sidebar-item${gradeFilter === g.key ? ' active' : ''}${isEmpty ? ' muted' : ''}`}
                        onClick={() => setGradeFilter(g.key)}
                      >
                        <span>{g.label}</span>
                        <span className="sidebar-count">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sidebar-divider" />

              <div className="sidebar-group">
                <div className="sidebar-heading">Zobrazení</div>
                <div className="scale-control sidebar-scale" aria-label="Velikost písma">
                  <button type="button" onClick={() => changeScale(-5)} aria-label="Zmenšit písmo">
                    A-
                  </button>
                  <button
                    type="button"
                    className="scale-reset-btn"
                    onClick={resetScale}
                    title="Obnovit velikost písma na 100 %"
                    aria-label={`Velikost písma ${portalState.scale} %, kliknutím obnovíš na 100 %`}
                  >
                    {portalState.scale} %
                  </button>
                  <button type="button" onClick={() => changeScale(5)} aria-label="Zvětšit písmo">
                    A+
                  </button>
                </div>

                <div className="theme-segmented" role="group" aria-label="Barevný motiv">
                  {(
                    [
                      ['light', '☀️', 'Světlý motiv'],
                      ['dark', '🌙', 'Tmavý motiv'],
                      ['system', '💻', 'Podle systému'],
                    ] as const
                  ).map(([val, icon, label]) => (
                    <button
                      key={val}
                      type="button"
                      className={`theme-seg-btn${themeMode === val ? ' active' : ''}`}
                      onClick={() => setThemeMode(val)}
                      aria-pressed={themeMode === val}
                      title={label}
                      aria-label={label}
                    >
                      <span aria-hidden="true">{icon}</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className={`sidebar-item utility-toggle-btn${soundMuted ? ' muted' : ''}`}
                  onClick={toggleSoundMuted}
                  aria-pressed={soundMuted}
                >
                  <span>{soundMuted ? '🔇 Zvuk ztlumen' : '🔊 Zvuk zapnut'}</span>
                  <span className="sidebar-count">{soundMuted ? 'Vyp' : 'Zap'}</span>
                </button>

                <PWAInstallButton compact />
              </div>

              <div className="sidebar-divider" />

              <div className="sidebar-group">
                <div className="sidebar-heading">Procvičování</div>
                <div className="sidebar-list">
                  <button
                    type="button"
                    className="sidebar-item"
                    disabled={mistakes.length === 0}
                    onClick={openReparat}
                  >
                    <span>🩹 Reparát</span>
                    <span className={`sidebar-count${mistakes.length > 0 ? ' err' : ''}`}>
                      {mistakes.length}
                    </span>
                  </button>
                  <button type="button" className="sidebar-item" onClick={openStats}>
                    <span>📊 Statistiky</span>
                    <span className="sidebar-count">→</span>
                  </button>
                </div>
              </div>
            </aside>

            <main className="portal-desktop-main">
              <div className="portal-title-bar">
                <div className="portal-title-meta">
                  <h1 className="section-title portal-main-heading">{headingText}</h1>
                  <span className="portal-count-text">{formatTaskCount(filteredApps.length)}</span>
                </div>
                {hasActiveFilter && (
                  <button
                    type="button"
                    className="stats-clear-btn"
                    onClick={handleResetFilters}
                  >
                    Zrušit filtry
                  </button>
                )}
              </div>

              {filteredApps.length === 0 ? (
                <section className="empty-state portal-empty-state">
                  <p>
                    Pro zvolenou kombinaci (<strong>{TITLES[activeSubject]}</strong>
                    {gradeFilter !== 'all' ? ` · ${GRADE_LABELS[gradeFilter]}` : ''}) zatím nejsou
                    přidané žádné úlohy.
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleResetFilters}
                  >
                    Zobrazit všechny úlohy
                  </button>
                </section>
              ) : gradeFilter === 'all' ? (
                <div className="grade-sections" ref={gridContainerRef}>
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
                            <h2 className="grade-group-title">
                              <button
                                type="button"
                                className="grade-header-btn"
                                onClick={() => setGradeFilter(seg.key)}
                                title={`Zobrazit jen ${seg.label}`}
                              >
                                {seg.isContinuation ? (
                                  <>
                                    <span className="grade-group-label-cont">{seg.label}</span>
                                    <span className="grade-group-count">(pokr.)</span>
                                  </>
                                ) : (
                                  <>
                                    <span>{seg.label}</span>
                                    <span className="grade-group-count">({seg.totalCount})</span>
                                  </>
                                )}
                              </button>
                            </h2>
                          )}
                          <div
                            className="grade-segment-grid"
                            style={{
                              gridTemplateColumns: `repeat(${seg.items.length}, minmax(0, 1fr))`,
                            }}
                          >
                            {seg.items.map((app) => {
                              const { icon, name } = splitAppTitle(app.title);
                              return (
                                <article className="app-card" key={app.id}>
                                  <div className="app-card-top">
                                    <span className="app-card-icon" aria-hidden="true">
                                      {icon}
                                    </span>
                                    <div className="app-card-meta">
                                      <div className="app-card-kicker">
                                        {TITLES[app.subject]}
                                      </div>
                                      <h3 className="app-card-title">
                                        {name}{' '}
                                        <span className="game-grade-paren">
                                          ({GRADE_SHORT_LABELS[app.grade]})
                                        </span>
                                      </h3>
                                    </div>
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
                                      Připravujeme
                                    </button>
                                  )}
                                </article>
                              );
                            })}
                          </div>
                        </section>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="apps-grid desktop-single-grade-grid">
                  {filteredApps.map((app) => {
                    const { icon, name } = splitAppTitle(app.title);
                    return (
                      <article className="app-card" key={app.id}>
                        <div className="app-card-top">
                          <span className="app-card-icon" aria-hidden="true">
                            {icon}
                          </span>
                          <div className="app-card-meta">
                            <div className="app-card-kicker">
                              {TITLES[app.subject]}
                            </div>
                            <h3 className="app-card-title">
                              {name}{' '}
                              <span className="game-grade-paren">
                                ({GRADE_SHORT_LABELS[app.grade]})
                              </span>
                            </h3>
                          </div>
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
                            Připravujeme
                          </button>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}

              <section className={`reparat-card${mistakes.length === 0 ? ' clean' : ''}`}>
                <div className="reparat-info">
                  <strong>
                    🩹 Reparát{' '}
                    {mistakes.length > 0 ? `· ${mistakes.length} k opravě` : '· bez chyb'}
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
                    onClick={openReparat}
                  >
                    Spustit reparát
                  </button>
                </div>
              </section>
            </main>
          </div>

          {/* Mobile ergonomic touch layout */}
          <main className="portal-mobile-main">
            <div className="mobile-strip-wrap">
              <div className="mobile-subject-strip" role="group" aria-label="Předměty">
                {SUBJECT_TABS.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    className={`mobile-subject-tab${activeSubject === tab.key ? ' active' : ''}`}
                    onClick={() => setActiveSubject(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mobile-strip-wrap">
              <div className="mobile-grade-strip" role="group" aria-label="Filtr podle ročníku">
                <button
                  type="button"
                  className={`mobile-grade-btn${gradeFilter === 'all' ? ' active' : ''}`}
                  onClick={() => setGradeFilter('all')}
                >
                  Vše
                </button>
                {ACTIVE_GRADE_GROUPS.map((g) => {
                  const count = gradeCounts.get(g.key) || 0;
                  return (
                    <button
                      key={g.key}
                      type="button"
                      className={`mobile-grade-btn${gradeFilter === g.key ? ' active' : ''}${count === 0 ? ' muted' : ''}`}
                      onClick={() => setGradeFilter(g.key)}
                    >
                      {GRADE_SHORT_LABELS[g.key]}
                    </button>
                  );
                })}
              </div>
            </div>

            <section
              className={`mobile-daily-card${dailySummary.allDoneToday ? ' done' : ''}`}
              aria-label="Denní Hra"
            >
              <div className="mobile-daily-head">
                <div className="mobile-daily-title">
                  <span aria-hidden="true">{dailySummary.allDoneToday ? '✅' : '🔥'}</span>
                  <strong>
                    Denní Hra
                    {dailySummary.gradeFilter !== 'all'
                      ? ` · ${GRADE_SHORT_LABELS[dailySummary.gradeFilter]}`
                      : ''}
                  </strong>
                  <span className="mobile-daily-progress">
                    {dailySummary.allDoneToday && dailySummary.totalCount === 0
                      ? 'Hotovo'
                      : dailySummary.totalCount === 0
                        ? '—'
                        : `${dailySummary.doneCount}/${dailySummary.totalCount}`}
                  </span>
                </div>
                <span className="mobile-daily-streak">
                  Série: {dailySummary.currentStreak} {formatDaysCs(dailySummary.currentStreak)}
                </span>
              </div>
              {dailySummary.tasks.length === 0 ? (
                dailySummary.allDoneToday ? (
                  <div className="mobile-daily-done-msg">
                    Dnešní Denní Hra je již splněna. Zítra na tebe bude čekat nová sada úkolů.
                  </div>
                ) : (
                  <div className="mobile-daily-empty">
                    Pro {gradeFilter === 'all' ? 'tento výběr' : GRADE_LABELS[gradeFilter]} zatím
                    nejsou žádné úlohy.
                  </div>
                )
              ) : (
                <div className="mobile-daily-rows">
                {dailySummary.tasks.map((task) => {
                  const { icon, name } = splitAppTitle(task.app.title);
                  const pct = Math.round((task.answered / task.goal) * 100);
                  return (
                    <button
                      key={task.app.id}
                      type="button"
                      className={`mobile-daily-row${task.done ? ' done' : ''}`}
                      onClick={() => handleLaunchApp(task.app)}
                    >
                      <span className="mobile-daily-icon" aria-hidden="true">
                        {task.done ? '✓' : icon}
                      </span>
                      <span className="mobile-daily-row-body">
                        <span className="mobile-daily-row-top">
                          <span className="mobile-daily-row-title-wrap">
                            <span className="mobile-daily-row-title">{name}</span>
                            <span className="game-grade-paren">
                              ({GRADE_SHORT_LABELS[task.app.grade]})
                            </span>
                          </span>
                          <span className={`mobile-daily-row-count${task.done ? ' done' : ''}`}>
                            {task.done ? 'Splněno' : `${task.answered}/${task.goal}`}
                          </span>
                        </span>
                        <span className="daily-progress-bar compact" aria-hidden="true">
                          <span
                            className={`daily-progress-fill${task.done ? ' done' : ''}`}
                            style={{ width: `${pct}%` }}
                          />
                        </span>
                      </span>
                      <span className="mobile-task-chevron">
                        <IconChevronRight />
                      </span>
                    </button>
                  );
                })}
                </div>
              )}
            </section>

            {mistakes.length > 0 && (
              <button type="button" className="mobile-reparat-banner" onClick={openReparat}>
                <span className="mobile-reparat-icon" aria-hidden="true">🩹</span>
                <span className="mobile-reparat-text">
                  <strong>Reparát · {mistakes.length} k opravě</strong>
                  <span>Procvič si poslední chyby</span>
                </span>
                <IconChevronRight />
              </button>
            )}

            <div className="mobile-summary-bar">
              <span className="mobile-summary-title">{headingText}</span>
              <span className="mobile-summary-count">{formatTaskCount(filteredApps.length)}</span>
            </div>

            {filteredApps.length === 0 ? (
              <section className="empty-state portal-empty-state">
                <p>
                  Pro zvolenou kombinaci (<strong>{TITLES[activeSubject]}</strong>
                  {gradeFilter !== 'all' ? ` · ${GRADE_LABELS[gradeFilter]}` : ''}) zatím nejsou
                  žádné úlohy.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleResetFilters}
                >
                  Zrušit filtry
                </button>
              </section>
            ) : (
              <div className="mobile-grade-list">
                {groupedApps.map((group) => (
                  <section className="mobile-grade-section" key={group.key}>
                    <div className="mobile-grade-heading">
                      <button
                        type="button"
                        className="grade-header-btn"
                        onClick={() =>
                          setGradeFilter(gradeFilter === group.key ? 'all' : group.key)
                        }
                      >
                        <span>{group.label}</span>
                      </button>
                      {gradeFilter === group.key && (
                        <button
                          type="button"
                          className="stats-clear-btn"
                          onClick={() => setGradeFilter('all')}
                        >
                          Všechny
                        </button>
                      )}
                    </div>
                    <div className="mobile-task-group">
                      {group.items.map((app) => {
                        const { icon, name } = splitAppTitle(app.title);
                        return (
                          <button
                            key={app.id}
                            type="button"
                            className="mobile-task-row"
                            disabled={!app.ready}
                            onClick={() => handleLaunchApp(app)}
                          >
                            <span className="mobile-task-icon" aria-hidden="true">
                              {icon}
                            </span>
                            <span className="mobile-task-body">
                              <span className="mobile-task-title">
                                {name}{' '}
                                <span className="game-grade-paren">
                                  ({GRADE_SHORT_LABELS[app.grade]})
                                </span>
                              </span>
                              <span className="mobile-task-desc">{app.desc}</span>
                              <span className="mobile-task-meta">
                                {TITLES[app.subject]}
                                {!app.ready ? ' · Připravujeme' : ''}
                              </span>
                            </span>
                            <span className="mobile-task-chevron">
                              <IconChevronRight />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            )}

            <div className="mobile-footer-links">
              <span>{CHANGELOG[0].version}</span>
              <span aria-hidden="true">·</span>
              <a
                href="#changelog"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenChangelog(CHANGELOG);
                }}
              >
                Changelog
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="#soukromi"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenPrivacy();
                }}
              >
                Soukromí
              </a>
            </div>
          </main>

          {/* Desktop Footer */}
          <footer className="footer portal-desktop-footer">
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

          {/* Mobile fixed bottom navigation bar */}
          <nav className="mobile-bottom-nav" aria-label="Hlavní navigace">
            <button
              type="button"
              className="mobile-tab-item active"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <IconHome />
              <span>Úkoly</span>
            </button>
            <button
              type="button"
              className="mobile-tab-item"
              disabled={mistakes.length === 0}
              onClick={openReparat}
            >
              <IconBandage />
              <span>{mistakes.length > 0 ? `Reparát (${mistakes.length})` : 'Reparát'}</span>
            </button>
            <button type="button" className="mobile-tab-item" onClick={openStats}>
              <IconChart />
              <span>Statistiky</span>
            </button>
            <button
              type="button"
              className={`mobile-tab-item${mobileSheetOpen ? ' active' : ''}`}
              onClick={() => setMobileSheetOpen(true)}
            >
              <IconSliders />
              <span>Filtry</span>
            </button>
          </nav>

          {/* Mobile Bottom Sheet for Filters & Font Scale */}
          <div
            className={`mobile-sheet-backdrop${mobileSheetOpen ? ' open' : ''}`}
            aria-hidden={!mobileSheetOpen}
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileSheetOpen(false);
            }}
          >
            <div
              className="mobile-sheet"
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobileSheetTitle"
            >
              <div className="mobile-sheet-top">
                <div className="mobile-sheet-handle" aria-hidden="true" />
                <div className="mobile-sheet-header">
                  <h2 id="mobileSheetTitle">Filtry a zobrazení</h2>
                  <button
                    type="button"
                    className="modal-close"
                    onClick={() => setMobileSheetOpen(false)}
                    aria-label="Zavřít"
                  >
                    &times;
                  </button>
                </div>
              </div>

              <div className="mobile-sheet-body">
                <div className="mobile-sheet-section">
                  <div className="mobile-sheet-label">Předmět</div>
                  <div className="mobile-sheet-grid">
                    {SUBJECT_TABS.map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        className={`mobile-sheet-option${activeSubject === tab.key ? ' active' : ''}${tab.key === 'all' && SUBJECT_TABS.length % 2 === 1 ? ' mobile-sheet-option-wide' : ''}`}
                        onClick={() => setActiveSubject(tab.key)}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mobile-sheet-section">
                  <div className="mobile-sheet-label">Ročník</div>
                  <div className="mobile-sheet-grid">
                    <button
                      type="button"
                      className={`mobile-sheet-option${gradeFilter === 'all' ? ' active' : ''}${(ACTIVE_GRADE_GROUPS.length + 1) % 2 === 1 ? ' mobile-sheet-option-wide' : ''}`}
                      onClick={() => setGradeFilter('all')}
                    >
                      Vše ({subjectFilteredApps.length})
                    </button>
                    {ACTIVE_GRADE_GROUPS.map((g) => {
                      const count = gradeCounts.get(g.key) || 0;
                      return (
                        <button
                          key={g.key}
                          type="button"
                          className={`mobile-sheet-option${gradeFilter === g.key ? ' active' : ''}${count === 0 ? ' muted' : ''}`}
                          onClick={() => setGradeFilter(g.key)}
                        >
                          {g.label} ({count})
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mobile-sheet-section">
                  <div className="mobile-sheet-label">Velikost písma</div>
                  <div className="scale-control mobile-sheet-scale" aria-label="Velikost písma">
                    <button type="button" onClick={() => changeScale(-5)}>
                      A- Menší
                    </button>
                    <button
                      type="button"
                      className="scale-reset-btn"
                      onClick={resetScale}
                      title="Obnovit velikost písma na 100 %"
                      aria-label={`Velikost písma ${portalState.scale} %, kliknutím obnovíš na 100 %`}
                    >
                      {portalState.scale} %
                    </button>
                    <button type="button" onClick={() => changeScale(5)}>
                      A+ Větší
                    </button>
                  </div>
                </div>

                <div className="mobile-sheet-section">
                  <div className="mobile-sheet-label">Motiv a zvuk</div>
                  <div className="theme-segmented mobile-sheet-theme" role="group" aria-label="Barevný motiv">
                    {(
                      [
                        ['light', '☀️ Světlý'],
                        ['dark', '🌙 Tmavý'],
                        ['system', '💻 Systém'],
                      ] as const
                    ).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        className={`theme-seg-btn${themeMode === val ? ' active' : ''}`}
                        onClick={() => setThemeMode(val)}
                        aria-pressed={themeMode === val}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className={`mobile-sheet-option mobile-sheet-mute-btn${soundMuted ? ' muted' : ''}`}
                    onClick={toggleSoundMuted}
                    aria-pressed={soundMuted}
                  >
                    {soundMuted ? '🔇 Fanfáry ztlumeny' : '🔊 Fanfáry zapnuty'}
                  </button>
                  <PWAInstallButton />
                </div>

                <div className="mobile-sheet-section">
                  <p className="mobile-sheet-reset-note">
                    Obnoví písmo, zvolené filtry i uložené volby ve cvičeních. Statistiky, Reparát a
                    Denní Hra zůstanou zachovány.
                  </p>
                  {settingsResetDone && (
                    <div className="privacy-done" role="status" aria-live="polite">
                      Nastavení bylo obnoveno na výchozí hodnoty.
                    </div>
                  )}
                  <button
                    type="button"
                    className="btn btn-secondary mobile-sheet-reset-btn"
                    onClick={handleResetSettings}
                  >
                    Obnovit výchozí nastavení
                  </button>
                </div>
              </div>

              <div className="mobile-sheet-footer">
                {hasActiveFilter && (
                  <button
                    type="button"
                    className="btn btn-secondary mobile-sheet-cta"
                    onClick={handleResetFilters}
                  >
                    Zrušit filtry
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-primary mobile-sheet-cta"
                  onClick={() => setMobileSheetOpen(false)}
                >
                  {hasActiveFilter
                    ? `Potvrdit (${filteredApps.length})`
                    : `Potvrdit a zavřít (${filteredApps.length})`}
                </button>
              </div>
            </div>
          </div>
        </div>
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
                <span className="changelog-date">({item.date})</span>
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
              <li>zvolenou velikost písma (A-/A+), barevný motiv a ztlumení zvuku,</li>
              <li>vybraný předmět, ročník a nastavení jednotlivých cvičení,</li>
              <li>statistiky procvičování (Dnes / Celkové),</li>
              <li>seznam chybných odpovědí pro režim Reparát,</li>
              <li>splněnou Denní Hru, sérii a nejlepší rekord.</li>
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
                  Opravdu chceš smazat všechny statistiky, sérii, rekord a splněné dny Denní Hry,
                  uložené chyby v Reparátu i veškeré nastavení (písmo, filtry a volby cvičení)?
                  Tuto akci nelze vrátit.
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
            <p className="info-meta">Poslední aktualizace: 29. 12. 2026</p>
          </div>
        </div>
      </div>

      <OfflineIndicator />
    </>
  );
}
