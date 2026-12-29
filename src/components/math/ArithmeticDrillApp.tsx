import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChangelogEntry,
  getAppPref,
  playFanfare,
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
  onOpenChangelog: (entries: ChangelogEntry[]) => void;
  onOpenPrivacy: () => void;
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
    const unitsB = q.b % 10;
    const toTen = 10 - (q.a % 10);
    if (unitsB > 0 && q.a % 10 !== 0 && unitsB > toTen) {
      return `Přes desítku: od ${q.a} do nejbližší desítky chybí ${toTen}. Nejdřív doplň desítku a pak přičti zbytek.`;
    }
    return `Rozlož druhé číslo (${q.b}) na desítky a jednotky a přičítej postupně.`;
  }
  if (q.op === 'sub') {
    return `Rozlož odčítané číslo (${q.b}) na desítky a jednotky, nebo si pomoz připočítáním od ${q.b} do ${q.a}.`;
  }
  if (q.op === 'mul') {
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
      if (allMode) {
        if (op === 'add') {
          const a = randInt(0, maxRes);
          const b = randInt(0, maxRes - a);
          queue.push({ op, symbol: '+', a, b, ans: a + b });
        } else {
          const a = randInt(0, maxRes);
          const b = randInt(0, a);
          queue.push({ op, symbol: '−', a, b, ans: a - b });
        }
      } else {
        const pool = tables.filter((n) => n <= maxRes);
        const candidates = pool.length ? pool : tables;
        let a = candidates[randInt(0, candidates.length - 1)];
        let b = candidates[randInt(0, candidates.length - 1)];
        if (op === 'add') {
          if (a + b > maxRes) {
            const smaller = candidates.filter((n) => n <= Math.max(0, maxRes - a));
            if (smaller.length) {
              b = smaller[randInt(0, smaller.length - 1)];
            } else {
              a = Math.min(a, maxRes);
              b = 0;
            }
          }
          queue.push({ op, symbol: '+', a, b, ans: a + b });
        } else {
          if (b > a) [a, b] = [b, a];
          queue.push({ op, symbol: '−', a, b, ans: Math.max(0, a - b) });
        }
      }
    } else {
      const op = Math.random() < 0.5 ? 'mul' : 'div';
      if (allMode) {
        if (op === 'mul') {
          const maxFactor = Math.max(1, Math.min(20, Math.floor(Math.sqrt(maxRes))));
          const a = randInt(1, maxFactor);
          const maxB = Math.max(1, Math.min(20, Math.floor(maxRes / a)));
          const b = randInt(1, maxB);
          queue.push({ op, symbol: '×', a, b, ans: a * b });
        } else {
          const b = randInt(1, Math.max(1, Math.min(12, maxRes)));
          const maxQ = Math.max(1, Math.floor(maxRes / b));
          const ans = randInt(1, Math.min(20, maxQ));
          const a = b * ans;
          queue.push({ op, symbol: '÷', a, b, ans });
        }
      } else {
        const pool = tables.filter((n) => n > 0 && n <= maxRes);
        const candidates = pool.length ? pool : FALLBACK_TABLES;
        const b = candidates[randInt(0, candidates.length - 1)];
        const maxQ = Math.max(1, Math.floor(maxRes / b));
        if (op === 'mul') {
          const validA = candidates.filter((n) => n * b <= maxRes);
          const fallbackA = FALLBACK_TABLES.filter((n) => n * b <= maxRes);
          const a = validA.length
            ? validA[randInt(0, validA.length - 1)]
            : fallbackA.length
              ? fallbackA[randInt(0, fallbackA.length - 1)]
              : randInt(1, maxQ);
          queue.push({ op, symbol: '×', a, b, ans: a * b });
        } else {
          const validAns = candidates.filter((n) => n * b <= maxRes);
          const fallbackAns = FALLBACK_TABLES.filter((n) => n * b <= maxRes);
          const ans = validAns.length
            ? validAns[randInt(0, validAns.length - 1)]
            : fallbackAns.length
              ? fallbackAns[randInt(0, fallbackAns.length - 1)]
              : randInt(1, maxQ);
          const a = b * ans;
          queue.push({ op, symbol: '÷', a, b, ans });
        }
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
  onOpenChangelog,
  onOpenPrivacy,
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
                  {allSelected ? '(vybráno vše)' : `(vybráno: ${combinedLabel})`}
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

      <footer className="footer">
        <div>
          <span>{config.changelog[0].version}</span> •{' '}
          <a
            href="#changelog"
            onClick={(e) => {
              e.preventDefault();
              onOpenChangelog(config.changelog);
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
