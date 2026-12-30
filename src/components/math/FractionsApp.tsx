import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChangelogEntry,
  getAppPref,
  playFanfare,
  saveAppPref,
  showConfettiLayer,
} from '../../utils/portalCore';
import { FRACTIONS_CHANGELOG, randInt } from './mathConfigs';

interface FractionsAppProps {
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
    compareMode?: 'fraction';
  }) => void;
  onOpenChangelog: (entries: ChangelogEntry[]) => void;
  onOpenPrivacy: () => void;
}

type FractionMode = 'mixed' | 'add' | 'sub' | 'simplify' | 'mixed-num';

interface FractionTask {
  kind: 'add' | 'sub' | 'simplify' | 'mixed-num';
  label: string;
  hint: string;
  n1: number;
  d1: number;
  n2?: number;
  d2?: number;
  expected: { whole?: number; num: number; den: number };
}

interface FractionResult {
  task: FractionTask;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
}

const VALID_MODES: FractionMode[] = ['mixed', 'add', 'sub', 'simplify', 'mixed-num'];
const LENGTHS = [5, 10, 15];

const gcd = (a: number, b: number) => {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
};

const simplify = (num: number, den: number) => {
  const g = gcd(num, den);
  return { num: num / g, den: den / g };
};

const formatPrompt = (t: FractionTask) => {
  if (t.kind === 'add') return `${t.n1}/${t.d1} + ${t.n2}/${t.d2}`;
  if (t.kind === 'sub') return `${t.n1}/${t.d1} − ${t.n2}/${t.d2}`;
  if (t.kind === 'mixed-num') return `Převeď ${t.n1}/${t.d1} na smíšené číslo`;
  return `Zkrátit ${t.n1}/${t.d1}`;
};

const formatExpected = (t: FractionTask) =>
  t.kind === 'mixed-num'
    ? `${t.expected.whole ?? 0} ${t.expected.num}/${t.expected.den}`
    : `${t.expected.num}/${t.expected.den}`;

function generateAddTask(): FractionTask {
  const denoms = [2, 3, 4, 5, 6, 8, 10, 12];
  let d1 = 2;
  let d2 = 3;
  let n1 = 1;
  let n2 = 1;
  let common = 6;
  let rawNum = 5;
  do {
    d1 = denoms[randInt(0, denoms.length - 1)];
    d2 = denoms[randInt(0, denoms.length - 1)];
    n1 = randInt(1, d1 - 1);
    n2 = randInt(1, d2 - 1);
    common = (d1 * d2) / gcd(d1, d2);
    rawNum = n1 * (common / d1) + n2 * (common / d2);
  } while (rawNum % common === 0);
  const expected = simplify(rawNum, common);
  return {
    kind: 'add',
    label: 'Sčítání zlomků • zapiš výsledek v základním tvaru',
    hint: `Najdi společného jmenovatele zlomků (např. ${common}), rozšiř oba zlomky, sečti čitatele a výsledek případně zkrať.`,
    n1,
    d1,
    n2,
    d2,
    expected,
  };
}

function generateSubTask(): FractionTask {
  const denoms = [2, 3, 4, 5, 6, 8, 10, 12];
  let d1 = denoms[randInt(0, denoms.length - 1)];
  let d2 = denoms[randInt(0, denoms.length - 1)];
  let n1 = randInt(1, d1 - 1);
  let n2 = randInt(1, d2 - 1);
  if (n1 * d2 === n2 * d1) {
    n1 = Math.min(d1 - 1, n1 + 1);
    if (n1 * d2 === n2 * d1) {
      d2 = d1 === 2 ? 3 : 2;
      n2 = 1;
    }
  }
  if (n1 * d2 < n2 * d1) {
    [n1, n2] = [n2, n1];
    [d1, d2] = [d2, d1];
  }
  const common = (d1 * d2) / gcd(d1, d2);
  const rawNum = n1 * (common / d1) - n2 * (common / d2);
  const expected = simplify(rawNum, common);
  return {
    kind: 'sub',
    label: 'Odčítání zlomků • zapiš výsledek v základním tvaru',
    hint: `Najdi společného jmenovatele (např. ${common}), rozšiř oba zlomky, odečti čitatele a výsledek případně zkrať.`,
    n1,
    d1,
    n2,
    d2,
    expected,
  };
}

function generateSimplifyTask(): FractionTask {
  const baseDen = randInt(2, 9);
  const baseNum = randInt(1, baseDen - 1);
  const reduced = simplify(baseNum, baseDen);
  const factor = randInt(2, 5);
  return {
    kind: 'simplify',
    label: 'Krácení zlomku • uveď základní tvar',
    hint: `Najdi největší číslo, kterým lze dělit čitatele (${reduced.num * factor}) i jmenovatele (${reduced.den * factor}) beze zbytku.`,
    n1: reduced.num * factor,
    d1: reduced.den * factor,
    expected: reduced,
  };
}

function generateMixedNumTask(): FractionTask {
  const den = randInt(2, 10);
  const whole = randInt(1, 5);
  const rem = randInt(1, den - 1);
  const improperNum = whole * den + rem;
  const simplifiedRem = simplify(rem, den);
  return {
    kind: 'mixed-num',
    label: 'Smíšená čísla • převeď nepravý zlomek na smíšené číslo',
    hint: `Vyděl čitatele (${improperNum}) jmenovatelem (${den}). Celý podíl je celá část a zbytek zůstane nad jmenovatelem; zlomek případně zkrať.`,
    n1: improperNum,
    d1: den,
    expected: { whole, num: simplifiedRem.num, den: simplifiedRem.den },
  };
}

function createTask(mode: FractionMode): FractionTask {
  if (mode === 'mixed') {
    const r = Math.random();
    if (r < 0.25) return generateAddTask();
    if (r < 0.5) return generateSubTask();
    if (r < 0.75) return generateSimplifyTask();
    return generateMixedNumTask();
  }
  if (mode === 'add') return generateAddTask();
  if (mode === 'sub') return generateSubTask();
  if (mode === 'mixed-num') return generateMixedNumTask();
  return generateSimplifyTask();
}

function buildQueue(mode: FractionMode, len: number): FractionTask[] {
  return Array.from({ length: len }, () => createTask(mode));
}

export function FractionsApp({
  modalOpen,
  gradeLabel,
  onBack,
  onResult,
  onMistake,
  onOpenChangelog,
  onOpenPrivacy,
}: FractionsAppProps) {
  const [initialPrefs] = useState(() => {
    const pref = getAppPref('math_zlomky');
    const savedMode =
      pref.mode && VALID_MODES.includes(pref.mode as FractionMode)
        ? (pref.mode as FractionMode)
        : 'mixed';
    const savedLen =
      pref.length && LENGTHS.includes(pref.length) ? pref.length : 5;
    return { mode: savedMode, length: savedLen };
  });
  const [mode, setMode] = useState<FractionMode>(initialPrefs.mode);
  const [sessionLength, setSessionLength] = useState(initialPrefs.length);
  const [queue, setQueue] = useState<FractionTask[]>(() =>
    buildQueue(initialPrefs.mode, initialPrefs.length)
  );
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<FractionResult[]>([]);
  const [ansWhole, setAnsWhole] = useState('');
  const [ansNum, setAnsNum] = useState('');
  const [ansDen, setAnsDen] = useState('');
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);

  const numInputRef = useRef<HTMLInputElement | null>(null);
  const wholeInputRef = useRef<HTMLInputElement | null>(null);
  const nextBtnRef = useRef<HTMLButtonElement | null>(null);
  const checkedAtRef = useRef(0);

  const current = queue[index];

  useEffect(() => {
    if (!finished && !answered) {
      if (current?.kind === 'mixed-num') {
        wholeInputRef.current?.focus();
      } else {
        numInputRef.current?.focus();
      }
    } else if (answered && !finished) {
      nextBtnRef.current?.focus();
    }
  }, [current, answered, finished]);

  const startSession = useCallback(
    (nextMode: FractionMode = mode, nextLen: number = sessionLength, persist = true) => {
      setMode(nextMode);
      setSessionLength(nextLen);
      if (persist) {
        saveAppPref('math_zlomky', { mode: nextMode, length: nextLen });
      }
      setQueue(buildQueue(nextMode, nextLen));
      setIndex(0);
      setResults([]);
      setAnsWhole('');
      setAnsNum('');
      setAnsDen('');
      setAnswered(false);
      setFinished(false);
      setShowHint(false);
      setFeedback(null);
      setShowFanfareBanner(false);
      checkedAtRef.current = 0;
    },
    [mode, sessionLength]
  );

  const checkAnswer = useCallback(() => {
    if (answered || finished || !current) return;
    const numRaw = ansNum.trim();
    const denRaw = ansDen.trim();
    const num = Number(numRaw);
    const den = Number(denRaw);

    if (
      numRaw === '' ||
      denRaw === '' ||
      !Number.isInteger(num) ||
      !Number.isInteger(den) ||
      num < 0 ||
      den <= 0
    ) {
      setFeedback({
        ok: false,
        text: 'Zadej platná nezáporná celá čísla (jmenovatel musí být větší než 0).',
      });
      return;
    }

    if (current.kind === 'mixed-num') {
      const wholeRaw = ansWhole.trim();
      const whole = Number(wholeRaw);
      if (wholeRaw === '' || !Number.isInteger(whole) || whole < 0) {
        setFeedback({ ok: false, text: 'Zadej i celou část (nezáporné celé číslo).' });
        return;
      }
      const expWhole = current.expected.whole ?? 0;
      const { num: expNum, den: expDen } = current.expected;
      const isExact = whole === expWhole && num === expNum && den === expDen;
      const isValueEq =
        whole * expDen * den + num * expDen === expWhole * expDen * den + expNum * den;
      const userAnswer = `${whole} ${num}/${den}`;
      const correctAnswer = `${expWhole} ${expNum}/${expDen}`;

      setAnswered(true);
      checkedAtRef.current = Date.now();
      setResults((prev) => [...prev, { task: current, userAnswer, correctAnswer, isCorrect: isExact }]);
      onResult('math_zlomky', isExact);

      if (isExact) {
        setFeedback({ ok: true, text: `Správně! ${correctAnswer}.` });
      } else {
        onMistake?.({
          appId: 'math_zlomky',
          subtitle: current.label,
          prompt: formatPrompt(current),
          answer: correctAnswer,
          explain: 'Výsledek zapiš v základním tvaru (např. 2 1/3).',
          compareMode: 'fraction',
        });
        setFeedback({
          ok: false,
          text: isValueEq
            ? `Hodnota sedí, ale zapiš smíšené číslo v základním tvaru: ${correctAnswer}.`
            : `Bohužel, správně je ${correctAnswer}.`,
        });
      }
      return;
    }

    const { num: expNum, den: expDen } = current.expected;
    const isExactReduced = num === expNum && den === expDen;
    const isEquivalent = num * expDen === expNum * den;
    const userAnswer = `${num}/${den}`;
    const correctAnswer = `${expNum}/${expDen}`;

    setAnswered(true);
    checkedAtRef.current = Date.now();
    setResults((prev) => [
      ...prev,
      { task: current, userAnswer, correctAnswer, isCorrect: isExactReduced },
    ]);
    onResult('math_zlomky', isExactReduced);

    if (isExactReduced) {
      setFeedback({
        ok: true,
        text: `Správně! Výsledek ${correctAnswer} je v základním tvaru.`,
      });
    } else {
      onMistake?.({
        appId: 'math_zlomky',
        subtitle: current.label,
        prompt: formatPrompt(current),
        answer: correctAnswer,
        explain: 'Výsledek zapiš v základním tvaru (např. 3/4).',
        compareMode: 'fraction',
      });
      setFeedback({
        ok: false,
        text: isEquivalent
          ? `Hodnota sedí, ale zlomek ještě není zkrácený na základní tvar. Správně je ${correctAnswer}.`
          : `Bohužel, správný výsledek v základním tvaru je ${correctAnswer}.`,
      });
    }
  }, [answered, finished, ansWhole, ansNum, ansDen, current, onResult, onMistake]);

  const handleNext = useCallback(() => {
    if (!answered || finished) return;
    if (Date.now() - checkedAtRef.current < 180) return;

    if (index + 1 < queue.length) {
      setIndex((i) => i + 1);
      setAnsWhole('');
      setAnsNum('');
      setAnsDen('');
      setAnswered(false);
      setShowHint(false);
      setFeedback(null);
      checkedAtRef.current = 0;
    } else {
      setFinished(true);
      const okCount = results.filter((r) => r.isCorrect).length;
      if (queue.length > 0 && okCount === queue.length) {
        playFanfare();
        showConfettiLayer();
        setShowFanfareBanner(true);
      }
    }
  }, [answered, finished, index, queue.length, results]);

  const handlePrimary = useCallback(() => {
    if (answered) handleNext();
    else checkAnswer();
  }, [answered, handleNext, checkAnswer]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modalOpen || e.key !== 'Enter' || e.repeat) return;
      if (finished) {
        e.preventDefault();
        startSession(mode, sessionLength);
        return;
      }
      if (answered) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, answered, finished, handleNext, startSession, mode, sessionLength]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.repeat) {
      e.preventDefault();
      handlePrimary();
    }
  };

  const okCount = results.filter((r) => r.isCorrect).length;
  const errCount = results.length - okCount;
  const pct = results.length ? Math.round((okCount / results.length) * 100) : 0;

  return (
    <>
      <header className="header-top">
        <div className="header-brand-row">
          <button type="button" className="brand" onClick={onBack}>
            ← Domů
          </button>
          <h1 className="app-title">
            ½ Zlomky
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
          <div className="toolbar-row">
            <div className="panel" role="group" aria-label="Režim procvičování">
              <span className="panel-label">Režim:</span>
              {(
                [
                  ['mixed', 'Mix'],
                  ['add', 'Sčítání'],
                  ['sub', 'Odčítání'],
                  ['simplify', 'Krácení'],
                  ['mixed-num', 'Smíšená čísla'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={`opt-btn${mode === value ? ' active' : ''}`}
                  onClick={() => startSession(value, sessionLength)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="panel" role="group" aria-label="Délka testu">
              <span className="panel-label">Délka:</span>
              {LENGTHS.map((len) => (
                <button
                  key={len}
                  type="button"
                  className={`opt-btn${sessionLength === len ? ' active' : ''}`}
                  onClick={() => startSession(mode, len)}
                >
                  {len}
                </button>
              ))}
            </div>
          </div>
        </div>

        <section className="exercise-card">
          {!finished && current ? (
            <div>
              <div className="progress-text">
                Úloha {index + 1} / {queue.length}
              </div>
              <div className="exercise-meta">{current.label}</div>

              <div className="equation" onKeyDown={handleKeyDown}>
                <span className="fraction">
                  <span className="num">{current.n1}</span>
                  <span className="den">{current.d1}</span>
                </span>

                {(current.kind === 'add' || current.kind === 'sub') &&
                  current.n2 !== undefined &&
                  current.d2 !== undefined && (
                    <>
                      <span>{current.kind === 'sub' ? '−' : '+'}</span>
                      <span className="fraction">
                        <span className="num">{current.n2}</span>
                        <span className="den">{current.d2}</span>
                      </span>
                    </>
                  )}

                <span>=</span>

                <div className="mixed-answer-wrap">
                  {current.kind === 'mixed-num' && (
                    <input
                      ref={wholeInputRef}
                      type="number"
                      min={0}
                      step={1}
                      placeholder="celé"
                      className="whole-input"
                      value={ansWhole}
                      onChange={(e) => {
                        setAnsWhole(e.target.value);
                        if (!answered && feedback) setFeedback(null);
                      }}
                      disabled={answered}
                      aria-label="Celá část"
                    />
                  )}
                  <div className="answer-fraction">
                    <input
                      ref={numInputRef}
                      type="number"
                      min={0}
                      step={1}
                      placeholder="čitatel"
                      aria-label="Čitatel"
                      value={ansNum}
                      onChange={(e) => {
                        setAnsNum(e.target.value);
                        if (!answered && feedback) setFeedback(null);
                      }}
                      disabled={answered}
                    />
                    <div className="fraction-divider" />
                    <input
                      type="number"
                      min={1}
                      step={1}
                      placeholder="jmenovatel"
                      aria-label="Jmenovatel"
                      value={ansDen}
                      onChange={(e) => {
                        setAnsDen(e.target.value);
                        if (!answered && feedback) setFeedback(null);
                      }}
                      disabled={answered}
                    />
                  </div>
                </div>
              </div>

              <div className="actions">
                <button
                  ref={nextBtnRef}
                  type="button"
                  className="btn btn-primary"
                  onClick={handlePrimary}
                >
                  {answered
                    ? index === queue.length - 1
                      ? 'Vyhodnotit'
                      : 'Další úloha'
                    : 'Ověřit'}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowHint((h) => !h)}
                >
                  {showHint ? 'Skrýt nápovědu' : 'Nápověda'}
                </button>
              </div>

              {showHint && <div className="hint-box show">{current.hint}</div>}

              {feedback && (
                <div
                  className={`feedback show ${feedback.ok ? 'ok' : 'err'}`}
                  role="status"
                  aria-live="polite"
                >
                  {feedback.text}
                </div>
              )}

              <div className="kb-tip">Enter = ověřit / další úloha.</div>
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
                  {okCount} / {results.length} ({pct} %)
                </div>
                <p className="muted-text summary-sub">
                  Chyby: {errCount}
                </p>
              </div>

              <div className="stats-table-wrap">
                <table className="result-table">
                  <thead>
                    <tr>
                      <th>Zadání</th>
                      <th>Tvoje odpověď</th>
                      <th>Správně</th>
                      <th>Výsledek</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((r, i) => (
                      <tr key={i}>
                        <td>{formatPrompt(r.task)}</td>
                        <td>{r.userAnswer}</td>
                        <td>{formatExpected(r.task)}</td>
                        <td className={r.isCorrect ? 'status-ok' : 'status-err'}>
                          {r.isCorrect ? 'Správně' : 'Chyba'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="summary-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => startSession(mode, sessionLength)}
                >
                  Nové cvičení
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <div>
          <span>{FRACTIONS_CHANGELOG[0].version}</span> •{' '}
          <a
            href="#changelog"
            onClick={(e) => {
              e.preventDefault();
              onOpenChangelog(FRACTIONS_CHANGELOG);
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
