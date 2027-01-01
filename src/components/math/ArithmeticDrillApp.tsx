import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getAppPref,
  playFanfare,
  playMistakeMelody,
  saveAppPref,
  showConfettiLayer,
} from '../../utils/portalCore';
import { ArithmeticDrillConfig, randInt } from './mathConfigs';

interface ArithmeticDrillAppProps {
  config: ArithmeticDrillConfig;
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
    compareMode?: 'number';
  }) => void;
}

interface DrillQuestion {
  op: 'add' | 'sub' | 'mul' | 'div';
  symbol: string;
  a: number;
  b: number;
  ans: number;
}

interface DrillResult {
  q: DrillQuestion;
  chosen: number;
  isCorrect: boolean;
}

const ALL_TABLES = [4, 5, 6, 7, 8, 9, 10];
const FALLBACK_TABLES = [1, 2, 3];
const MAX_OPTIONS = [
  { value: 50, label: '50' },
  { value: 100, label: '100' },
  { value: 200, label: '200' },
  { value: 0, label: 'do 500' },
];
const LENGTH_OPTIONS = [5, 10, 15];

function getDrillHint(q: DrillQuestion): string {
  if (q.op === 'add') {
    if (q.b === 0) return 'Přičtením nuly se číslo nezmění.';
    const unitsB = q.b % 10;
    const toTen = 10 - (q.a % 10);
    if (unitsB > 0 && q.a % 10 !== 0 && unitsB > toTen) {
      return `Přes desítku: od ${q.a} do nejbližší desítky chybí ${toTen}. Nejdřív doplň desítku a pak přičti zbytek.`;
    }
    if (q.b <= 10) {
      return `Přičti ${q.b} k číslu ${q.a} (můžeš si číslo ${q.b} rozložit na menší části).`;
    }
    return `Rozlož druhé číslo (${q.b}) na desítky a jednotky a přičítej postupně.`;
  }
  if (q.op === 'sub') {
    if (q.b === 0) return 'Odečtením nuly se číslo nezmění.';
    if (q.b <= 10) {
      const unitsA = q.a % 10;
      if (unitsA > 0 && q.b > unitsA) {
        return `Přes desítku: nejdřív odečti ${unitsA} do desítky (${q.a - unitsA}) a pak odečti zbytek (${q.b - unitsA}).`;
      }
      return `Odečti ${q.b} od čísla ${q.a}, nebo si pomoz připočítáním od ${q.b} do ${q.a}.`;
    }
    return `Rozlož odčítané číslo (${q.b}) na desítky a jednotky, nebo si pomoz připočítáním od ${q.b} do ${q.a}.`;
  }
  if (q.op === 'mul') {
    if (q.a === 0 || q.b === 0) {
      return 'Násobením nulou je výsledek vždy 0.';
    }
    if (q.b === 9 || q.a === 9) {
      const other = q.b === 9 ? q.a : q.b;
      return `Trik pro násobení 9: vynásob ${other} × 10 a jednou ${other} odečti.`;
    }
    if (q.b === 5 || q.a === 5) {
      const other = q.b === 5 ? q.a : q.b;
      return `Trik pro násobení 5: vynásob ${other} × 10 a výsledek vyděl 2.`;
    }
    return `Násobení je opakované sčítání: můžeš si menší činitel rozložit na jednodušší části (např. na 2 a zbytek).`;
  }
  return `Použij opačnou operaci (násobení): čím musíš vynásobit ${q.b}, abys dostal ${q.a}?`;
}

function buildQueue(
  kind: ArithmeticDrillConfig['kind'],
  selectedTables: Set<number>,
  maxResult: number,
  sessionLength: number
): DrillQuestion[] {
  const allMode = ALL_TABLES.every((t) => selectedTables.has(t));
  const list = ALL_TABLES.filter((t) => selectedTables.has(t));
  const tables = allMode
    ? ALL_TABLES
    : Array.from(new Set([...list, ...FALLBACK_TABLES]));
  const maxRes = maxResult > 0 ? maxResult : 500;
  const queue: DrillQuestion[] = [];

  for (let i = 0; i < sessionLength; i += 1) {
    if (kind === 'add_sub') {
      const op = Math.random() < 0.5 ? 'add' : 'sub';
      const rawBPool = allMode ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : tables;
      const bPool = rawBPool.filter((n) => n <= maxRes);
      const bCandidates = bPool.length ? bPool : [0];
      const b = bCandidates[randInt(0, bCandidates.length - 1)];
      if (op === 'add') {
        const a = randInt(0, maxRes - b);
        queue.push({ op, symbol: '+', a, b, ans: a + b });
      } else {
        const a = randInt(b, maxRes);
        queue.push({ op, symbol: '−', a, b, ans: a - b });
      }
    } else {
      const op = Math.random() < 0.5 ? 'mul' : 'div';
      const basePool = allMode ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : tables;
      const validPairs: [number, number][] = [];
      if (op === 'mul') {
        for (const a of basePool) {
          for (const b of basePool) {
            if (a * b <= maxRes) validPairs.push([a, b]);
          }
        }
        const [a, b] = validPairs.length
          ? validPairs[randInt(0, validPairs.length - 1)]
          : [1, 1];
        queue.push({ op, symbol: '×', a, b, ans: a * b });
      } else {
        const divPool = basePool.filter((n) => n > 0 && n <= maxRes);
        const divisors = divPool.length ? divPool : [1];
        for (const b of divisors) {
          for (const ans of divisors) {
            if (b * ans <= maxRes) validPairs.push([b, ans]);
          }
        }
        const [b, ans] = validPairs.length
          ? validPairs[randInt(0, validPairs.length - 1)]
          : [1, 1];
        queue.push({ op, symbol: '÷', a: b * ans, b, ans });
      }
    }
  }
  return queue;
}

export function ArithmeticDrillApp({
  config,
  modalOpen,
  gradeLabel,
  onBack,
  onResult,
  onMistake,
}: ArithmeticDrillAppProps) {
  const readSaved = (appId: string) => {
    const pref = getAppPref(appId);
    const savedTables = Array.isArray(pref.tables)
      ? new Set(pref.tables.filter((t) => ALL_TABLES.includes(t)))
      : new Set(ALL_TABLES);
    const savedMax =
      typeof pref.maxResult === 'number' && MAX_OPTIONS.some((o) => o.value === pref.maxResult)
        ? pref.maxResult
        : 100;
    const savedLen =
      typeof pref.length === 'number' && LENGTH_OPTIONS.includes(pref.length)
        ? pref.length
        : 5;
    return { tables: savedTables, maxResult: savedMax, length: savedLen };
  };

  const [initialPrefs] = useState(() => readSaved(config.appId));
  const [selectedTables, setSelectedTables] = useState<Set<number>>(initialPrefs.tables);
  const [maxResult, setMaxResult] = useState(initialPrefs.maxResult);
  const [sessionLength, setSessionLength] = useState(initialPrefs.length);
  const [queue, setQueue] = useState<DrillQuestion[]>(() =>
    buildQueue(config.kind, initialPrefs.tables, initialPrefs.maxResult, initialPrefs.length)
  );
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<DrillResult[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [answered, setAnswered] = useState(false);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);

  const answeredAtRef = useRef(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const checkBtnRef = useRef<HTMLButtonElement | null>(null);

  const startSession = useCallback(
    (
      nextTables: Set<number> = selectedTables,
      nextMax: number = maxResult,
      nextLen: number = sessionLength,
      persist = true
    ) => {
      setSelectedTables(nextTables);
      setMaxResult(nextMax);
      setSessionLength(nextLen);
      if (persist) {
        saveAppPref(config.appId, {
          tables: ALL_TABLES.filter((t) => nextTables.has(t)),
          maxResult: nextMax,
          length: nextLen,
        });
      }
      setQueue(buildQueue(config.kind, nextTables, nextMax, nextLen));
      setIndex(0);
      setResults([]);
      setInputValue('');
      setAnswered(false);
      setLastCorrect(null);
      setFeedback(null);
      setShowHint(false);
      setFinished(false);
      setShowFanfareBanner(false);
      answeredAtRef.current = 0;
    },
    [config.appId, config.kind, selectedTables, maxResult, sessionLength]
  );

  useEffect(() => {
    const saved = readSaved(config.appId);
    startSession(saved.tables, saved.maxResult, saved.length, false);
  }, [config.appId]);

  useEffect(() => {
    if (!finished && !answered) {
      inputRef.current?.focus();
    } else if (!finished && answered) {
      checkBtnRef.current?.focus();
    }
  }, [finished, answered, index]);

  const handleCheck = useCallback(() => {
    if (finished || !queue.length) return;
    if (answered) {
      if (Date.now() - answeredAtRef.current < 250) return;
      if (index + 1 < queue.length) {
        setIndex((prev) => prev + 1);
        setInputValue('');
        setAnswered(false);
        setLastCorrect(null);
        setShowHint(false);
        setFeedback(null);
        answeredAtRef.current = 0;
      } else {
        setFinished(true);
        const okCount = results.filter((r) => r.isCorrect).length;
        if (results.length > 0 && okCount === results.length) {
          playFanfare();
          showConfettiLayer();
          setShowFanfareBanner(true);
        } else if (results.length > 0) {
          playMistakeMelody();
        }
      }
      return;
    }

    const raw = inputValue.trim();
    if (raw === '') return;

    const chosen = Number(raw);
    if (!Number.isFinite(chosen)) return;
    const q = queue[index];
    const isCorrect = chosen === q.ans;
    const isLast = index === queue.length - 1;

    setAnswered(true);
    setLastCorrect(isCorrect);
    answeredAtRef.current = Date.now();
    setResults((prev) => [...prev, { q, chosen, isCorrect }]);
    onResult(config.appId, isCorrect);
    if (!isCorrect && onMistake) {
      onMistake({
        appId: config.appId,
        subtitle: 'Vypočítej:',
        prompt: `${q.a} ${q.symbol} ${q.b} = ?`,
        answer: String(q.ans),
        explain: `${q.a} ${q.symbol} ${q.b} = ${q.ans}.`,
        compareMode: 'number',
      });
    }

    if (isCorrect) {
      setFeedback({
        ok: true,
        text: isLast
          ? `Správně! ${q.a} ${q.symbol} ${q.b} = ${q.ans}. Kliknutím na „Vyhodnotit“ zobrazíš výsledek.`
          : `Správně! ${q.a} ${q.symbol} ${q.b} = ${q.ans}. Kliknutím na „Další příklad“ pokračuješ.`,
      });
    } else {
      setFeedback({
        ok: false,
        text: `Chyba. Správný výsledek je ${q.a} ${q.symbol} ${q.b} = ${q.ans}. Kliknutím na tlačítko pokračuješ.`,
      });
    }
  }, [finished, queue, answered, index, results, inputValue, onResult, onMistake, config.appId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.repeat) return;
      if (modalOpen) return;
      if (finished) {
        e.preventDefault();
        startSession();
        return;
      }
      if (document.activeElement === inputRef.current) return;
      if (document.activeElement === checkBtnRef.current) return;
      e.preventDefault();
      handleCheck();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, finished, handleCheck, startSession]);

  const allSelected = ALL_TABLES.every((t) => selectedTables.has(t));
  const selectedList = ALL_TABLES.filter((t) => selectedTables.has(t));
  const combinedLabel = Array.from(new Set([...selectedList, ...FALLBACK_TABLES]))
    .sort((a, b) => a - b)
    .join(', ');

  const q = queue[index];
  const total = results.length;
  const correctCount = results.filter((r) => r.isCorrect).length;
  const pct = total ? Math.round((correctCount / total) * 100) : 0;

  let verdict = 'Ještě to chce potrénovat – zkus cvičení zopakovat.';
  if (pct === 100) verdict = 'Výborně! Všechny příklady máš bez jediné chyby.';
  else if (pct >= 80) verdict = 'Skvělá práce! Jde ti to výborně.';
  else if (pct >= 50) verdict = 'Dobrý základ, mrkni na příklady označené jako Chyba.';

  return (
    <>
      <header className="header-top">
        <div className="header-brand-row">
          <button type="button" className="brand" onClick={onBack}>
            ← Domů
          </button>
          <h1 className="app-title">
            {config.title}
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
            <div className="panel" role="group" aria-label="Výběr čísel">
              <button
                type="button"
                className={`opt-btn${allSelected ? ' active' : ''}`}
                onClick={() => {
                  const next = allSelected ? new Set<number>() : new Set<number>(ALL_TABLES);
                  startSession(next, maxResult, sessionLength);
                }}
              >
                Vše
              </button>
              <span className="panel-divider" aria-hidden="true" />
              {ALL_TABLES.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`opt-btn${selectedTables.has(t) ? ' active' : ''}`}
                  onClick={() => {
                    const next = new Set(selectedTables);
                    if (next.has(t)) next.delete(t);
                    else next.add(t);
                    startSession(next, maxResult, sessionLength);
                  }}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="panel" role="group" aria-label="Maximální výsledek">
              <span className="panel-label">Max:</span>
              {MAX_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`opt-btn${maxResult === opt.value ? ' active' : ''}`}
                  onClick={() => startSession(selectedTables, opt.value, sessionLength)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="panel" role="group" aria-label="Délka cvičení">
              <span className="panel-label">Délka:</span>
              {LENGTH_OPTIONS.map((len) => (
                <button
                  key={len}
                  type="button"
                  className={`opt-btn${sessionLength === len ? ' active' : ''}`}
                  onClick={() => startSession(selectedTables, maxResult, len)}
                >
                  {len}
                </button>
              ))}
            </div>
          </div>
        </div>

        <section className="exercise-card">
          {!finished && q && (
            <div>
              <div className="progress-text">
                Příklad {index + 1} / {queue.length}
                {selectedTables.size === 0 ? ' • čísla 1–3' : ''}
              </div>

              <div className="math-prompt">
                <span>{q.a}</span>
                <span>{q.symbol}</span>
                <span>{q.b}</span>
                <span>=</span>
                <input
                  ref={inputRef}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  className={`answer-input-drill${
                    answered ? (lastCorrect ? ' ok' : ' err') : ''
                  }`}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.repeat) {
                      e.preventDefault();
                      handleCheck();
                    }
                  }}
                  disabled={answered}
                  autoComplete="off"
                  aria-label="Výsledek"
                />
              </div>

              <div className="actions">
                <button
                  ref={checkBtnRef}
                  type="button"
                  className="btn btn-primary btn-compact"
                  onClick={handleCheck}
                >
                  {!answered
                    ? 'Ověřit'
                    : index === queue.length - 1
                      ? 'Vyhodnotit'
                      : 'Další příklad'}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowHint((h) => !h)}
                >
                  {showHint ? 'Skrýt nápovědu' : 'Nápověda'}
                </button>
                <div className="selected-info">
                  {config.kind === 'add_sub'
                    ? allSelected
                      ? '(druhé číslo: 0–10)'
                      : `(druhé číslo: ${combinedLabel})`
                    : allSelected
                      ? '(vybráno: 0–10)'
                      : `(vybráno: ${combinedLabel})`}
                </div>
              </div>

              {showHint && <div className="hint-box show">{getDrillHint(q)}</div>}

              {feedback && (
                <div
                  className={`feedback show ${feedback.ok ? 'ok' : 'err'}`}
                  role="status"
                  aria-live="polite"
                >
                  {feedback.text}
                </div>
              )}

              <div className="kb-tip">
                Tip: <strong>Enter</strong> ověří odpověď a posune na další příklad.
              </div>
            </div>
          )}

          {finished && (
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
                        {i + 1}. {r.q.a} {r.q.symbol} {r.q.b} = {r.q.ans}
                      </strong>
                      {!r.isCorrect && (
                        <div className="summary-wrong">
                          Tvoje odpověď: {r.chosen}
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
    </>
  );
}
