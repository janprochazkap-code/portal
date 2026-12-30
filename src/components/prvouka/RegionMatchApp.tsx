import { useCallback, useEffect, useRef, useState } from 'react';
import { KRAJE_DATA, OKRESY_DATA, RegionPair } from '../../data/geoData';
import {
  ChangelogEntry,
  getAppPref,
  playFanfare,
  saveAppPref,
  showConfettiLayer,
} from '../../utils/portalCore';

interface RegionMatchAppProps {
  variant: 'kraje' | 'okresy';
  modalOpen: boolean;
  gradeLabel?: string;
  onBack: () => void;
  onResult: (appId: string, isCorrect: boolean) => void;
  onMistake?: (entry: {
    appId: string;
    subtitle?: string;
    prompt: string;
    answer: string;
    explain?: string;
    options?: string[];
    compareMode?: 'choice';
  }) => void;
  onOpenChangelog: (entries: ChangelogEntry[]) => void;
  onOpenPrivacy: () => void;
}

type MatchMode = 'region-to-city' | 'city-to-region';

interface RegionResult {
  item: RegionPair;
  chosen: string;
  correctVal: string;
  isCorrect: boolean;
}

const shuffle = <T,>(arr: T[]): T[] => {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const VARIANT_CONFIG = {
  kraje: {
    appId: 'prv_map',
    title: '🗺️ Kraje ČR',
    regionToCityLabel: 'Kraj → město',
    cityToRegionLabel: 'Město → kraj',
    regionPromptSub: 'Vyber krajské město pro:',
    cityPromptSub: 'Který kraj má krajské město:',
    nextLabel: 'Další kraj',
    unitPluralGen: 'kraje',
    unitPluralAcc: 'kraje',
    okMsg: (item: RegionPair) => `Správně! ${item.region} – krajské město ${item.city}.`,
    lengths: [
      { value: 5, label: '5' },
      { value: 10, label: '10' },
      { value: 15, label: '15' },
    ],
    data: KRAJE_DATA,
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 otázek.',
          'Přidáno tlačítko Nápověda (první písmeno správné odpovědi).',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-24',
        changes: [
          'Nová aplikace Kraje ČR pro přiřazování všech 14 krajů a jejich krajských měst.',
          'Dva režimy procvičování: Kraj → město a Město → kraj.',
          'Volba délky cvičení (5, 10 nebo 14 otázek), závěrečné vyhodnocení a fanfára při 100 % úspěšnosti.',
          'Ovládání i klávesnicí: 1–4 pro výběr odpovědi a Enter pro přechod na další otázku.',
        ],
      },
    ],
  },
  okresy: {
    appId: 'prv_districts',
    title: '🏙️ Okresní města',
    regionToCityLabel: 'Okres → město',
    cityToRegionLabel: 'Město → okres',
    regionPromptSub: 'Vyber okresní město pro:',
    cityPromptSub: 'Který okres má okresní město:',
    nextLabel: 'Další okres',
    unitPluralGen: 'okresy',
    unitPluralAcc: 'okresní města',
    okMsg: (item: RegionPair) => `Správně! ${item.region} – okresní město ${item.city}.`,
    lengths: [
      { value: 5, label: '5' },
      { value: 10, label: '10' },
      { value: 15, label: '15' },
    ],
    data: OKRESY_DATA,
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 otázek.',
          'Přidáno tlačítko Nápověda (první písmeno správné odpovědi).',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-24',
        changes: [
          'Nová aplikace Okresní města pro přiřazování okresů ČR a jejich okresních měst.',
          'Dva režimy procvičování: Okres → město a Město → okres.',
          'Volba délky cvičení (5, 10, 15 nebo vše), závěrečné vyhodnocení a fanfára při 100 % úspěšnosti.',
          'Ovládání i klávesnicí: 1–4 pro výběr odpovědi a Enter pro přechod na další otázku.',
        ],
      },
    ],
  },
};

function buildQueue(data: RegionPair[], mode: MatchMode, len: number): RegionPair[] {
  let pool: RegionPair[];
  if (mode === 'city-to-region') {
    const cityCounts = new Map<string, number>();
    data.forEach((r) => cityCounts.set(r.city, (cityCounts.get(r.city) || 0) + 1));
    // Exclude Praha capital special case and districts that share the exact same city name
    // (Praha, Brno, Plzeň) so city-to-region always has a single unambiguous correct answer.
    const uniqueCityPool = data.filter(
      (r) => r.region !== 'Hlavní město Praha' && (cityCounts.get(r.city) || 0) === 1
    );
    pool = uniqueCityPool.length > 0 ? uniqueCityPool : data.filter((r) => r.region !== 'Hlavní město Praha');
    // For kraje, keep Středočeský kraj → Praha once Hlavní město Praha is removed.
    if (data.length === KRAJE_DATA.length) {
      pool = data.filter((r) => r.region !== 'Hlavní město Praha');
    }
  } else {
    pool = data.slice();
  }
  const queue: RegionPair[] = [];
  while (queue.length < len) {
    const batch = shuffle(pool);
    if (queue.length > 0 && batch.length > 1 && batch[0] === queue[queue.length - 1]) {
      [batch[0], batch[1]] = [batch[1], batch[0]];
    }
    queue.push(...batch);
  }
  return queue.slice(0, len);
}

function buildOptions(data: RegionPair[], item: RegionPair, mode: MatchMode): string[] {
  const isRegionToCity = mode === 'region-to-city';
  const correctVal = isRegionToCity ? item.city : item.region;
  const allValues = Array.from(new Set(data.map((r) => (isRegionToCity ? r.city : r.region)))).filter(
    (v) => v !== correctVal && (isRegionToCity || v !== 'Hlavní město Praha')
  );
  const distractors = shuffle(allValues).slice(0, 3);
  return shuffle([correctVal, ...distractors]);
}

export function RegionMatchApp({
  variant,
  modalOpen,
  gradeLabel,
  onBack,
  onResult,
  onMistake,
  onOpenChangelog,
  onOpenPrivacy,
}: RegionMatchAppProps) {
  const cfg = VARIANT_CONFIG[variant];
  const readSaved = (c: typeof cfg) => {
    const pref = getAppPref(c.appId);
    const savedMode: MatchMode =
      pref.mode === 'region-to-city' || pref.mode === 'city-to-region'
        ? pref.mode
        : 'region-to-city';
    const validLens = c.lengths.map((l) => l.value);
    const savedLen =
      pref.length && validLens.includes(pref.length) ? pref.length : c.lengths[0].value;
    return { mode: savedMode, length: savedLen };
  };

  const [initialSession] = useState(() => {
    const saved = readSaved(cfg);
    const q = buildQueue(cfg.data, saved.mode, saved.length);
    return {
      mode: saved.mode,
      length: saved.length,
      queue: q,
      options: q[0] ? buildOptions(cfg.data, q[0], saved.mode) : [],
    };
  });
  const [mode, setMode] = useState<MatchMode>(initialSession.mode);
  const [sessionLength, setSessionLength] = useState(initialSession.length);
  const [queue, setQueue] = useState<RegionPair[]>(initialSession.queue);
  const [options, setOptions] = useState<string[]>(initialSession.options);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<RegionResult[]>([]);
  const [chosen, setChosen] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);

  const answeredAtRef = useRef(0);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);

  const startSession = useCallback(
    (nextMode: MatchMode = mode, nextLen: number = sessionLength, persist = true) => {
      const nextQueue = buildQueue(cfg.data, nextMode, nextLen);
      setMode(nextMode);
      setSessionLength(nextLen);
      if (persist) {
        saveAppPref(cfg.appId, { mode: nextMode, length: nextLen });
      }
      setQueue(nextQueue);
      setOptions(nextQueue[0] ? buildOptions(cfg.data, nextQueue[0], nextMode) : []);
      setIndex(0);
      setResults([]);
      setChosen(null);
      setAnswered(false);
      setShowHint(false);
      setFinished(false);
      setShowFanfareBanner(false);
      answeredAtRef.current = 0;
    },
    [cfg.appId, cfg.data, mode, sessionLength]
  );

  // Reset cleanly when switching between Kraje and Okresy
  useEffect(() => {
    const saved = readSaved(cfg);
    startSession(saved.mode, saved.length, false);
  }, [variant]);

  useEffect(() => {
    if (answered && !finished) {
      nextBtnRef.current?.focus();
    }
  }, [answered, finished]);

  const currentItem = queue[index];
  const isRegionToCity = mode === 'region-to-city';
  const correctVal = currentItem ? (isRegionToCity ? currentItem.city : currentItem.region) : '';

  const checkChoice = useCallback(
    (val: string) => {
      if (answered || finished || !currentItem) return;
      const isCorrect = val === correctVal;
      setAnswered(true);
      setChosen(val);
      answeredAtRef.current = Date.now();
      setResults((prev) => [...prev, { item: currentItem, chosen: val, correctVal, isCorrect }]);
      onResult(cfg.appId, isCorrect);
      if (!isCorrect && onMistake) {
        onMistake({
          appId: cfg.appId,
          subtitle: isRegionToCity ? cfg.regionPromptSub : cfg.cityPromptSub,
          prompt: isRegionToCity ? currentItem.region : currentItem.city,
          answer: correctVal,
          explain: `${currentItem.region} – ${currentItem.city}.`,
          options,
          compareMode: 'choice',
        });
      }
    },
    [answered, finished, currentItem, correctVal, onResult, onMistake, cfg, isRegionToCity, options]
  );

  const handleNext = useCallback(() => {
    if (!answered || finished) return;
    if (Date.now() - answeredAtRef.current < 250) return;
    if (index + 1 < queue.length) {
      const nextIdx = index + 1;
      setIndex(nextIdx);
      setOptions(buildOptions(cfg.data, queue[nextIdx], mode));
      setChosen(null);
      setAnswered(false);
      setShowHint(false);
      answeredAtRef.current = 0;
    } else {
      setFinished(true);
      const okCount = results.filter((r) => r.isCorrect).length;
      if (results.length > 0 && okCount === results.length) {
        playFanfare();
        showConfettiLayer();
        setShowFanfareBanner(true);
      }
    }
  }, [answered, finished, index, queue, cfg.data, mode, results]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modalOpen) return;
      const isAdvanceKey =
        (e.key === 'Enter' || (e.key === ' ' && !(e.target instanceof HTMLButtonElement))) &&
        !e.repeat;
      if (isAdvanceKey) {
        if (finished && e.key === 'Enter') {
          e.preventDefault();
          startSession();
        } else if (answered && document.activeElement !== nextBtnRef.current) {
          e.preventDefault();
          handleNext();
        }
      } else if (!answered && !finished && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (options[idx]) {
          e.preventDefault();
          checkChoice(options[idx]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, finished, answered, options, startSession, handleNext, checkChoice]);

  const total = results.length;
  const correctCount = results.filter((r) => r.isCorrect).length;
  const pct = total ? Math.round((correctCount / total) * 100) : 0;

  let verdict = 'Ještě to chce potrénovat – zkus cvičení zopakovat.';
  if (pct === 100) verdict = `Výborně! Všechny ${cfg.unitPluralGen} máš bez jediné chyby.`;
  else if (pct >= 80) verdict = `Skvělá práce! ${cfg.unitPluralAcc[0].toUpperCase()}${cfg.unitPluralAcc.slice(1)} už máš skoro v malíku.`;
  else if (pct >= 50) verdict = 'Dobrý základ, mrkni na položky označené jako Chyba.';

  return (
    <>
      <header className="header-top">
        <div className="header-brand-row">
          <button type="button" className="brand" onClick={onBack}>
            ← Domů
          </button>
          <h1 className="app-title">
            {cfg.title}
            {gradeLabel ? (
              <>
                {' '}
                <span className="game-grade-paren">({gradeLabel})</span>
              </>
            ) : null}
          </h1>
        </div>
        <div className="header-controls" />
      </header>

      <main className="container">
        <div className="app-toolbar">
          <div className="toolbar-left">
            <div className="panel" role="group" aria-label="Směr přiřazování">
              <span className="panel-label">Režim:</span>
              <button
                type="button"
                className={`opt-btn${mode === 'region-to-city' ? ' active' : ''}`}
                onClick={() => startSession('region-to-city', sessionLength)}
              >
                {cfg.regionToCityLabel}
              </button>
              <button
                type="button"
                className={`opt-btn${mode === 'city-to-region' ? ' active' : ''}`}
                onClick={() => startSession('city-to-region', sessionLength)}
              >
                {cfg.cityToRegionLabel}
              </button>
            </div>

            <div className="panel" role="group" aria-label="Délka cvičení">
              <span className="panel-label">Délka:</span>
              {cfg.lengths.map((len) => (
                <button
                  key={len.value}
                  type="button"
                  className={`opt-btn${sessionLength === len.value ? ' active' : ''}`}
                  onClick={() => startSession(mode, len.value)}
                >
                  {len.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <section className="exercise-card">
          {!finished && currentItem ? (
            <div>
              <div className="progress-text">
                Otázka {index + 1} / {queue.length}
              </div>
              <div className="prompt-subtitle">
                {isRegionToCity ? cfg.regionPromptSub : cfg.cityPromptSub}
              </div>
              <div className="region-prompt">
                {isRegionToCity ? currentItem.region : currentItem.city}
              </div>

              <div className="choice-grid">
                {options.map((opt) => {
                  let cls = 'choice-btn';
                  if (answered) {
                    if (opt === correctVal) cls += ' correct';
                    else if (opt === chosen && opt !== correctVal) cls += ' wrong';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      disabled={answered}
                      onClick={() => checkChoice(opt)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div className="actions">
                <button
                  ref={nextBtnRef}
                  type="button"
                  className="btn btn-primary btn-compact"
                  disabled={!answered}
                  onClick={handleNext}
                >
                  {index === queue.length - 1 ? 'Vyhodnotit' : cfg.nextLabel}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowHint((h) => !h)}
                >
                  {showHint ? 'Skrýt nápovědu' : 'Nápověda'}
                </button>
              </div>

              {showHint && (
                <div className="hint-box show">
                  Správná odpověď začíná na písmeno „
                  {correctVal
                    .replace(/^(Okres |Hlavní město |Kraj )/i, '')
                    .charAt(0)
                    .toUpperCase()}
                  “.
                </div>
              )}

              {answered && (
                <div
                  className={`feedback show ${chosen === correctVal ? 'ok' : 'err'}`}
                  role="status"
                  aria-live="polite"
                >
                  {chosen === correctVal
                    ? cfg.okMsg(currentItem)
                    : `Chyba. Správná odpověď je „${correctVal}“ (${currentItem.region} – ${currentItem.city}).`}
                </div>
              )}

              <div className="kb-tip">
                Tip: Klávesy <strong>1–4</strong> vybírají odpověď, <strong>Enter</strong> nebo{' '}
                <strong>Mezerník</strong> posouvá na další otázku.
              </div>
            </div>
          ) : (
            <div className="summary-box show">
              <div className="summary-header">
                <h2>Vyhodnocení cvičení</h2>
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
                <div className="summary-score">
                  {correctCount} / {total} ({pct} %)
                </div>
                <p className="muted-text">{verdict}</p>
              </div>

              <div className="summary-list">
                {results.map((r, i) => (
                  <div className="summary-item" key={i}>
                    <div>
                      <strong>
                        {i + 1}. {r.item.region} → {r.item.city}
                      </strong>
                      {!r.isCorrect && (
                        <div className="summary-wrong">
                          Tvoje volba: {r.chosen}
                        </div>
                      )}
                    </div>
                    <span className={`summary-badge ${r.isCorrect ? 'ok' : 'err'}`}>
                      {r.isCorrect ? 'Správně' : 'Chyba'}
                    </span>
                  </div>
                ))}
              </div>

              <div className="actions">
                <button
                  type="button"
                  className="btn btn-primary btn-compact"
                  onClick={() => startSession()}
                >
                  Spustit znovu
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <div>
          <span>{cfg.changelog[0].version}</span> •{' '}
          <a
            href="#changelog"
            onClick={(e) => {
              e.preventDefault();
              onOpenChangelog(cfg.changelog);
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
