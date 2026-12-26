import { useMemo, useState } from 'react';
import {
  APPS,
  CHANGELOG,
  ChangelogEntry,
  PortalStorageState,
  SubjectKey,
  TITLES,
} from '../utils/portalCore';

interface StatsPageProps {
  portalState: PortalStorageState;
  onBack: () => void;
  onResetStats: () => void;
  onOpenChangelog: (entries: ChangelogEntry[]) => void;
  onOpenPrivacy: () => void;
}

type GroupMode = 'day' | 'week';

interface Bucket {
  ok: number;
  err: number;
}

const pad2 = (n: number) => String(n).padStart(2, '0');

const toDateKey = (d: Date) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

const parseDateKey = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
};

const getWeekStartKey = (key: string) => {
  const d = parseDateKey(key);
  // Monday = 0, ..., Sunday = 6
  const dayOffset = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - dayOffset);
  return toDateKey(d);
};

const getWeekEndDate = (weekStartKey: string) => {
  const d = parseDateKey(weekStartKey);
  d.setDate(d.getDate() + 6);
  return d;
};

const DAY_NAMES_SHORT = ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'];

const formatDayShort = (key: string) => {
  const d = parseDateKey(key);
  return `${d.getDate()}.${d.getMonth() + 1}.`;
};

const formatDayFull = (key: string, todayKey: string, yesterdayKey: string) => {
  if (key === todayKey) return `Dnes (${formatDayShort(key)})`;
  if (key === yesterdayKey) return `Včera (${formatDayShort(key)})`;
  const d = parseDateKey(key);
  return `${DAY_NAMES_SHORT[d.getDay()]} ${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`;
};

const formatWeekShort = (weekStartKey: string) => {
  const s = parseDateKey(weekStartKey);
  const e = getWeekEndDate(weekStartKey);
  return `${s.getDate()}.${s.getMonth() + 1}.–${e.getDate()}.${e.getMonth() + 1}.`;
};

const formatWeekFull = (weekStartKey: string, currentWeekKey: string, prevWeekKey: string) => {
  const s = parseDateKey(weekStartKey);
  const e = getWeekEndDate(weekStartKey);
  const range = `${s.getDate()}. ${s.getMonth() + 1}. – ${e.getDate()}. ${e.getMonth() + 1}. ${e.getFullYear()}`;
  if (weekStartKey === currentWeekKey) return `Tento týden (${range})`;
  if (weekStartKey === prevWeekKey) return `Minulý týden (${range})`;
  return range;
};

const calcRate = (ok: number, err: number) => {
  const total = ok + err;
  return total > 0 ? Math.round((ok / total) * 100) : 0;
};

const SUBJECT_FILTER_TABS: { key: SubjectKey; label: string }[] = [
  { key: 'all', label: 'Vše' },
  { key: 'matematika', label: 'Matematika' },
  { key: 'cestina', label: 'Český jazyk' },
  { key: 'prvouka', label: 'Prvouka' },
];

export function StatsPage({
  portalState,
  onBack,
  onResetStats,
  onOpenChangelog,
  onOpenPrivacy,
}: StatsPageProps) {
  const [groupMode, setGroupMode] = useState<GroupMode>('day');
  const [selectedPeriodKey, setSelectedPeriodKey] = useState<string | null>(null);
  const [subjectFilter, setSubjectFilter] = useState<SubjectKey>('all');
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const todayKey = toDateKey(today);
  const yesterdayKey = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() - 1);
    return toDateKey(d);
  }, [today]);

  const currentWeekKey = getWeekStartKey(todayKey);
  const prevWeekKey = useMemo(() => {
    const d = parseDateKey(currentWeekKey);
    d.setDate(d.getDate() - 7);
    return toDateKey(d);
  }, [currentWeekKey]);

  const userStats = portalState.stats[portalState.profile || 'Žák'] || {};

  const { dayBuckets, weekBuckets, last14Days, last8Weeks, todaySum, weekSum, totalSum } = useMemo(() => {
    const dMap = new Map<string, Bucket>();
    const wMap = new Map<string, Bucket>();
    const totalAcc: Bucket = { ok: 0, err: 0 };

    Object.values(userStats).forEach((appStat) => {
      totalAcc.ok += appStat.total.ok;
      totalAcc.err += appStat.total.err;
      Object.entries(appStat.daily || {}).forEach(([dayKey, b]) => {
        const curD = dMap.get(dayKey) || { ok: 0, err: 0 };
        curD.ok += b.ok;
        curD.err += b.err;
        dMap.set(dayKey, curD);

        const wk = getWeekStartKey(dayKey);
        const curW = wMap.get(wk) || { ok: 0, err: 0 };
        curW.ok += b.ok;
        curW.err += b.err;
        wMap.set(wk, curW);
      });
    });

    const days: string[] = [];
    for (let i = 13; i >= 0; i -= 1) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      days.push(toDateKey(d));
    }

    const weeks: string[] = [];
    for (let i = 7; i >= 0; i -= 1) {
      const d = parseDateKey(currentWeekKey);
      d.setDate(d.getDate() - i * 7);
      weeks.push(toDateKey(d));
    }

    const tSum = dMap.get(todayKey) || { ok: 0, err: 0 };
    const wSum: Bucket = { ok: 0, err: 0 };
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const b = dMap.get(toDateKey(d));
      if (b) {
        wSum.ok += b.ok;
        wSum.err += b.err;
      }
    }

    return {
      dayBuckets: dMap,
      weekBuckets: wMap,
      last14Days: days,
      last8Weeks: weeks,
      todaySum: tSum,
      weekSum: wSum,
      totalSum: totalAcc,
    };
  }, [userStats, today, todayKey, currentWeekKey]);

  const chartSeries = useMemo(() => {
    const keys = groupMode === 'day' ? last14Days : last8Weeks;
    const map = groupMode === 'day' ? dayBuckets : weekBuckets;
    return keys.map((key) => {
      const b = map.get(key) || { ok: 0, err: 0 };
      const total = b.ok + b.err;
      return {
        key,
        shortLabel: groupMode === 'day' ? formatDayShort(key) : formatWeekShort(key),
        fullLabel:
          groupMode === 'day'
            ? formatDayFull(key, todayKey, yesterdayKey)
            : formatWeekFull(key, currentWeekKey, prevWeekKey),
        ok: b.ok,
        err: b.err,
        total,
        rate: calcRate(b.ok, b.err),
      };
    });
  }, [
    groupMode,
    last14Days,
    last8Weeks,
    dayBuckets,
    weekBuckets,
    todayKey,
    yesterdayKey,
    currentWeekKey,
    prevWeekKey,
  ]);

  const maxChartTotal = Math.max(1, ...chartSeries.map((item) => item.total));

  const perAppRows = useMemo(() => {
    const filteredApps =
      subjectFilter === 'all' ? APPS : APPS.filter((a) => a.subject === subjectFilter);

    return filteredApps
      .map((app) => {
        const s = userStats[app.id];
        let ok = 0;
        let err = 0;

        if (s) {
          if (!selectedPeriodKey) {
            ok = s.total.ok;
            err = s.total.err;
          } else if (groupMode === 'day') {
            const b = s.daily?.[selectedPeriodKey];
            if (b) {
              ok = b.ok;
              err = b.err;
            }
          } else {
            Object.entries(s.daily || {}).forEach(([dayKey, b]) => {
              if (getWeekStartKey(dayKey) === selectedPeriodKey) {
                ok += b.ok;
                err += b.err;
              }
            });
          }
        }

        const total = ok + err;
        return {
          app,
          ok,
          err,
          total,
          rate: calcRate(ok, err),
        };
      })
      .sort((a, b) => b.total - a.total || a.app.title.localeCompare(b.app.title, 'cs'));
  }, [subjectFilter, userStats, selectedPeriodKey, groupMode]);

  const activePeriodLabel = selectedPeriodKey
    ? groupMode === 'day'
      ? formatDayFull(selectedPeriodKey, todayKey, yesterdayKey)
      : formatWeekFull(selectedPeriodKey, currentWeekKey, prevWeekKey)
    : 'Celkem za celou dobu';

  const periodTableRows = useMemo(() => {
    return chartSeries
      .slice()
      .reverse()
      .filter((row) => row.total > 0);
  }, [chartSeries]);

  const hasAnyStats = totalSum.ok + totalSum.err > 0;

  const handleConfirmReset = () => {
    onResetStats();
    setSelectedPeriodKey(null);
    setConfirmReset(false);
    setResetDone(true);
  };

  const renderKpiRate = (bucket: Bucket) => {
    const count = bucket.ok + bucket.err;
    if (count === 0) {
      return <div className="kpi-value muted">—</div>;
    }
    return <div className="kpi-value success">{calcRate(bucket.ok, bucket.err)} %</div>;
  };

  return (
    <>
      <header className="header-top">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button type="button" className="brand" onClick={onBack}>
            ← Domů
          </button>
          <h1 className="app-title">📊 Statistiky</h1>
        </div>
        <div className="header-controls">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={!hasAnyStats}
            onClick={() => {
              setResetDone(false);
              setConfirmReset(true);
            }}
          >
            Resetovat statistiky
          </button>
        </div>
      </header>

      <main className="container">
        {resetDone && (
          <div className="privacy-done stats-status-banner" role="status" aria-live="polite">
            Statistiky byly vynulovány.
          </div>
        )}

        {confirmReset && (
          <div className="privacy-confirm stats-status-banner" role="alert">
            <p>
              Opravdu chceš vynulovat všechny uložené statistiky procvičování? Tuto akci nelze
              vrátit.
            </p>
            <div className="privacy-actions">
              <button type="button" className="btn btn-danger" onClick={handleConfirmReset}>
                Ano, resetovat statistiky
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
        )}

        <section>
          <h2 className="section-title">Celkové statistiky</h2>
          <div className="stats-kpi-grid">
            <div className="kpi-card">
              <div className="kpi-label">Dnes</div>
              {renderKpiRate(todaySum)}
              <div className="kpi-sub">
                Úlohy: {todaySum.ok + todaySum.err} • Chyby: {todaySum.err}
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Posledních 7 dní</div>
              {renderKpiRate(weekSum)}
              <div className="kpi-sub">
                Úlohy: {weekSum.ok + weekSum.err} • Chyby: {weekSum.err}
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Celkem</div>
              {renderKpiRate(totalSum)}
              <div className="kpi-sub">
                Úlohy: {totalSum.ok + totalSum.err} • Chyby: {totalSum.err}
              </div>
            </div>
          </div>
        </section>

        <section className="stats-card">
          <div className="stats-card-header">
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              {groupMode === 'day' ? 'Přehled po dnech (14 dní)' : 'Přehled po týdnech (8 týdnů)'}
            </h2>
            <div className="panel" role="group" aria-label="Časové rozdělení">
              <button
                type="button"
                className={`opt-btn${groupMode === 'day' ? ' active' : ''}`}
                onClick={() => {
                  setGroupMode('day');
                  setSelectedPeriodKey(null);
                }}
              >
                Podle dnů
              </button>
              <button
                type="button"
                className={`opt-btn${groupMode === 'week' ? ' active' : ''}`}
                onClick={() => {
                  setGroupMode('week');
                  setSelectedPeriodKey(null);
                }}
              >
                Podle týdnů
              </button>
            </div>
          </div>

          <p className="stats-hint">
            Kliknutím na sloupec nebo řádek vyfiltruješ statistiku jednotlivých úkolů níže.
          </p>

          <div
            className={`stats-chart${groupMode === 'week' ? ' cols-week' : ''}`}
            role="list"
            aria-label={groupMode === 'day' ? 'Graf aktivity po dnech' : 'Graf aktivity po týdnech'}
          >
            {chartSeries.map((bar) => {
              const heightPct = bar.total > 0 ? Math.max(8, Math.round((bar.total / maxChartTotal) * 100)) : 0;
              const okFlex = bar.ok;
              const errFlex = bar.err;
              const isSelected = selectedPeriodKey === bar.key;
              return (
                <button
                  key={bar.key}
                  type="button"
                  role="listitem"
                  className={`stats-bar-col${isSelected ? ' active' : ''}`}
                  onClick={() => setSelectedPeriodKey(isSelected ? null : bar.key)}
                  aria-label={`${bar.fullLabel}: ${bar.total} úloh, ${bar.ok} správně, ${bar.err} chyb`}
                  title={`${bar.fullLabel}: ${bar.total} úloh (${bar.rate} %)`}
                >
                  <span className="stats-bar-count">{bar.total > 0 ? bar.total : ''}</span>
                  <span className="stats-bar-track">
                    {bar.total > 0 && (
                      <span className="stats-bar-fill" style={{ height: `${heightPct}%` }}>
                        {errFlex > 0 && (
                          <span className="stats-bar-err" style={{ flexGrow: errFlex }} />
                        )}
                        {okFlex > 0 && (
                          <span className="stats-bar-ok" style={{ flexGrow: okFlex }} />
                        )}
                      </span>
                    )}
                  </span>
                  <span className="stats-bar-label">{bar.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="stats-legend">
            <span>
              <span className="legend-dot ok" /> Správně
            </span>
            <span>
              <span className="legend-dot err" /> Chyby
            </span>
          </div>

          {periodTableRows.length > 0 ? (
            <div className="stats-table-wrap">
              <table className="result-table">
                <thead>
                  <tr>
                    <th>{groupMode === 'day' ? 'Den' : 'Týden'}</th>
                    <th>Úlohy</th>
                    <th>Správně</th>
                    <th>Chyby</th>
                    <th>Úspěšnost</th>
                  </tr>
                </thead>
                <tbody>
                  {periodTableRows.map((row) => {
                    const isSelected = selectedPeriodKey === row.key;
                    return (
                      <tr
                        key={row.key}
                        className={`stats-row-clickable${isSelected ? ' active' : ''}`}
                        onClick={() => setSelectedPeriodKey(isSelected ? null : row.key)}
                      >
                        <td>{row.fullLabel}</td>
                        <td>{row.total}</td>
                        <td className="status-ok">{row.ok}</td>
                        <td className={row.err > 0 ? 'status-err' : ''}>{row.err}</td>
                        <td>{row.rate} %</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="stats-empty">
              {hasAnyStats
                ? 'V tomto období zatím nejsou žádné záznamy.'
                : 'Zatím nemáš uložené žádné výsledky. Spusť libovolné cvičení a tvoje statistiky se tu hned objeví.'}
            </div>
          )}
        </section>

        <section className="stats-card">
          <div className="stats-card-header">
            <div>
              <h2 className="section-title" style={{ marginBottom: '0.15rem' }}>
                Podle jednotlivých úkolů
              </h2>
              <div className="stats-period-tag">
                Období: <strong>{activePeriodLabel}</strong>
                {selectedPeriodKey && (
                  <>
                    {' '}
                    <button
                      type="button"
                      className="stats-clear-btn"
                      onClick={() => setSelectedPeriodKey(null)}
                    >
                      Zobrazit vše
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="panel" role="group" aria-label="Filtr podle předmětu">
              {SUBJECT_FILTER_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`opt-btn${subjectFilter === tab.key ? ' active' : ''}`}
                  onClick={() => setSubjectFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="stats-table-wrap">
            <table className="result-table">
              <thead>
                <tr>
                  <th>Úkol</th>
                  <th>Úlohy</th>
                  <th>Správně</th>
                  <th>Chyby</th>
                  <th>Úspěšnost</th>
                </tr>
              </thead>
              <tbody>
                {perAppRows.map((row) => (
                  <tr key={row.app.id}>
                    <td>
                      <div className="stats-app-cat">{TITLES[row.app.subject]}</div>
                      <div className="stats-app-name">{row.app.title}</div>
                    </td>
                    <td>{row.total}</td>
                    <td className={row.ok > 0 ? 'status-ok' : ''}>{row.ok}</td>
                    <td className={row.err > 0 ? 'status-err' : ''}>{row.err}</td>
                    <td>
                      {row.total > 0 ? (
                        <div className="stats-rate-cell">
                          <span>{row.rate} %</span>
                          <div className="stats-mini-bar" aria-hidden="true">
                            <div
                              className="stats-mini-fill"
                              style={{ width: `${row.rate}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <span style={{ color: 'var(--text-muted)' }}>—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
