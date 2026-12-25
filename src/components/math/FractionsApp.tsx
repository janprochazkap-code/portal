import { useCallback, useEffect, useRef, useState } from 'react';
import { ChangelogEntry } from '../../utils/portalCore';
import { FRACTIONS_CHANGELOG, randInt } from './mathConfigs';

interface FractionsAppProps {
  modalOpen: boolean;
  onBack: () => void;
  onResult: (appId: string, isCorrect: boolean) => void;
  onOpenChangelog: (entries: ChangelogEntry[]) => void;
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

const lcm = (a: number, b: number) => (a * b) / gcd(a, b);

const simplifyFraction = (num: number, den: number) => {
  const d = gcd(num, den);
  return { num: num / d, den: den / d };
};

function generateAddTask(): FractionTask {
  const denominators = [2, 3, 4, 5, 6, 8, 10, 12];
  const sameDen = Math.random() < 0.35;
  const d1 = denominators[randInt(0, denominators.length - 1)];
  let d2 = sameDen ? d1 : denominators[randInt(0, denominators.length - 1)];
  while (lcm(d1, d2) > 24) d2 = denominators[randInt(0, 5)];
  const n1 = randInt(1, d1 - 1);
  const n2 = randInt(1, d2 - 1);
  const commonDen = lcm(d1, d2);
  const sumNum = n1 * (commonDen / d1) + n2 * (commonDen / d2);
  const reduced = simplifyFraction(sumNum, commonDen);
  return {
    kind: 'add',
    label: 'Sčítání zlomků • Zadej výsledek v základním tvaru',
    hint:
      d1 === d2
        ? `Jmenovatelé jsou stejní (${d1}). Sečti čitatele a výsledek případně zkrať.`
        : `Společný jmenovatel je ${commonDen}. Převeď oba zlomky na ${commonDen}, sečti čitatele a zkrať.`,
    n1,
    d1,
    n2,
    d2,
    expected: reduced,
  };
}

function generateSubTask(): FractionTask {
  const denominators = [2, 3, 4, 5, 6, 8, 10, 12];
  const sameDen = Math.random() < 0.35;
  const d1 = denominators[randInt(0, denominators.length - 1)];
  let d2 = sameDen ? d1 : denominators[randInt(0, denominators.length - 1)];
  while (lcm(d1, d2) > 24) d2 = denominators[randInt(0, 5)];
  let n1 = randInt(1, d1 - 1);
  let n2 = randInt(1, d2 - 1);
  const commonDen = lcm(d1, d2);
  let num1 = n1 * (commonDen / d1);
  let num2 = n2 * (commonDen / d2);
  let fD1 = d1;
  let fD2 = d2;
  if (num1 < num2) {
    [n1, n2] = [n2, n1];
    [fD1, fD2] = [d2, d1];
    [num1, num2] = [num2, num1];
  }
  const diffNum = num1 - num2;
  if (diffNum === 0) return generateSubTask();
  const reduced = simplifyFraction(diffNum, commonDen);
  return {
    kind: 'sub',
    label: 'Odčítání zlomků • Zadej výsledek v základním tvaru',
    hint:
      fD1 === fD2
        ? `Jmenovatelé jsou stejní (${fD1}). Odečti čitatele a výsledek případně zkrať.`
        : `Společný jmenovatel je ${commonDen}. Převeď oba zlomky na ${commonDen}, odečti čitatele a zkrať.`,
    n1,
    d1: fD1,
    n2,
    d2: fD2,
    expected: reduced,
  };
}

function generateSimplifyTask(): FractionTask {
  const divisors = [2, 3, 4, 5, 6];
  const factor = divisors[randInt(0, divisors.length - 1)];
  const baseDen = randInt(3, 12);
  const baseNum = randInt(1, baseDen - 1);
  const baseGcd = gcd(baseNum, baseDen);
  const cleanNum = baseNum / baseGcd;
  const cleanDen = baseDen / baseGcd;
  const num = cleanNum * factor;
  const den = cleanDen * factor;
  return {
    kind: 'simplify',
    label: 'Krácení zlomků • Převeď na základní tvar',
    hint: `Najdi největší společné číslo, kterým jdou dělit ${num} i ${den} (např. zkoušej 2, 3, 4, 5, 6).`,
    n1: num,
    d1: den,
    expected: simplifyFraction(num, den),
  };
}

function generateMixedNumTask(): FractionTask {
  const den = [2, 3, 4, 5, 6, 8, 10][randInt(0, 6)];
  const whole = randInt(1, 5);
  const rem = randInt(1, den - 1);
  const simplifiedRem = simplifyFraction(rem, den);
  const improperNum = whole * den + rem;
  return {
    kind: 'mixed-num',
    label: 'Smíšená čísla • Převeď nepravý zlomek na smíšené číslo',
    hint: `Vyděl ${improperNum} ÷ ${den} = ${whole} a zbytek ${rem}. Výsledný zlomek případně zkrať na základní tvar.`,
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

export function FractionsApp({ modalOpen, onBack, onResult, onOpenChangelog }: FractionsAppProps) {
  const [mode, setMode] = useState<FractionMode>('mixed');
  const [current, setCurrent] = useState<FractionTask>(() => createTask('mixed'));
  const [ansWhole, setAnsWhole] = useState('');
  const [ansNum, setAnsNum] = useState('');
  const [ansDen, setAnsDen] = useState('');
  const [answered, setAnswered] = useState(false);
  const [okCount, setOkCount] = useState(0);
  const [errCount, setErrCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const numInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!answered) {
      numInputRef.current?.focus();
    }
  }, [current, answered]);

  const nextTask = useCallback((nextMode: FractionMode = mode) => {
    setMode(nextMode);
    setCurrent(createTask(nextMode));
    setAnsWhole('');
    setAnsNum('');
    setAnsDen('');
    setAnswered(false);
    setShowHint(false);
    setFeedback(null);
  }, [mode]);

  const checkAnswer = useCallback(() => {
    if (answered) return;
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
      const isValueEq = whole * expDen * den + num * expDen === expWhole * expDen * den + expNum * den;
      setAnswered(true);
      if (isExact) {
        setOkCount((c) => c + 1);
        setStreak((s) => s + 1);
        onResult('math_zlomky', true);
        setFeedback({ ok: true, text: `Správně! ${expWhole} ${expNum}/${expDen}.` });
      } else {
        setErrCount((c) => c + 1);
        setStreak(0);
        onResult('math_zlomky', false);
        setFeedback({
          ok: false,
          text: isValueEq
            ? `Hodnota sedí, ale zapiš smíšené číslo v základním tvaru: ${expWhole} ${expNum}/${expDen}.`
            : `Bohužel, správně je ${expWhole} ${expNum}/${expDen}.`,
        });
      }
      return;
    }

    const { num: expNum, den: expDen } = current.expected;
    const isExactReduced = num === expNum && den === expDen;
    const isEquivalent = num * expDen === expNum * den;
    setAnswered(true);

    if (isExactReduced) {
      setOkCount((c) => c + 1);
      setStreak((s) => s + 1);
      onResult('math_zlomky', true);
      setFeedback({
        ok: true,
        text: `Správně! Výsledek ${expNum}/${expDen} je v základním tvaru.`,
      });
    } else {
      setErrCount((c) => c + 1);
      setStreak(0);
      onResult('math_zlomky', false);
      setFeedback({
        ok: false,
        text: isEquivalent
          ? `Hodnota sedí, ale zlomek ještě není zkrácený na základní tvar. Správně je ${expNum}/${expDen}.`
          : `Bohužel, správný výsledek v základním tvaru je ${expNum}/${expDen}.`,
      });
    }
  }, [answered, ansWhole, ansNum, ansDen, current, onResult]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modalOpen || e.key !== 'Enter' || e.repeat) return;
      if (answered) {
        e.preventDefault();
        nextTask();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, answered, nextTask]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.repeat) {
      e.preventDefault();
      if (answered) nextTask();
      else checkAnswer();
    }
  };

  return (
    <>
      <header className="header-top">
        <button type="button" className="brand" onClick={onBack}>
          ← Domů
        </button>
        <div className="header-controls" />
      </header>

      <main className="container">
        <div className="app-toolbar">
          <div className="mode-switch" role="tablist" aria-label="Režim procvičování">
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
                className={`mode-btn${mode === value ? ' active' : ''}`}
                onClick={() => nextTask(value)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="session-stats">
            <span className="session-pill">
              Správně: <strong>{okCount}</strong>
            </span>
            <span className="session-pill">
              Chyby: <strong>{errCount}</strong>
            </span>
            <span className="session-pill">
              Série: <strong>{streak}</strong>
            </span>
          </div>
        </div>

        <section className="exercise-card">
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
                  type="number"
                  min={0}
                  step={1}
                  placeholder="celé"
                  className="whole-input"
                  value={ansWhole}
                  onChange={(e) => setAnsWhole(e.target.value)}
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
                  value={ansNum}
                  onChange={(e) => setAnsNum(e.target.value)}
                  disabled={answered}
                />
                <div className="fraction-divider" />
                <input
                  type="number"
                  min={1}
                  step={1}
                  placeholder="jmenovatel"
                  value={ansDen}
                  onChange={(e) => setAnsDen(e.target.value)}
                  disabled={answered}
                />
              </div>
            </div>
          </div>

          <div className="actions">
            <button
              type="button"
              className="btn btn-primary"
              disabled={answered}
              onClick={checkAnswer}
            >
              Zkontrolovat
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowHint(true)}
            >
              Nápověda
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => nextTask()}
            >
              Další příklad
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
          </a>
        </div>
        <div>© 2026</div>
      </footer>
    </>
  );
}
