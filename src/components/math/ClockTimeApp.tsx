import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChangelogEntry,
  getAppPref,
  playFanfare,
  saveAppPref,
  showConfettiLayer,
} from '../../utils/portalCore';
import { randInt } from './mathConfigs';

interface ClockTimeAppProps {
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
    compareMode?: 'number' | 'text-ci' | 'time';
    clock?: { hour: number; minute: number };
  }) => void;
  onOpenChangelog: (entries: ChangelogEntry[]) => void;
  onOpenPrivacy: () => void;
}

type ClockMode = 'all' | 'read' | 'interval';
const VALID_MODES: ClockMode[] = ['all', 'read', 'interval'];
const LENGTHS = [5, 10, 15];

interface ClockTask {
  kind: 'read' | 'interval';
  subtitle: string;
  prompt: string;
  hour?: number;
  minute?: number;
  answer: string;
  explain: string;
  placeholder: string;
}

interface ClockResult {
  task: ClockTask;
  chosen: string;
  isCorrect: boolean;
}

const PAGE_CHANGELOG: ChangelogEntry[] = [
  {
    version: 'v1.2.0',
    date: '2026-12-28',
    changes: [
      'Chyby ze čtení analogového ciferníku se nyní ukládají do Reparátu včetně zobrazení hodin.',
      'Chybová hláška při neplatném vstupu zmizí hned při úpravě odpovědi.',
      'U časových intervalů se nyní vyžaduje kladný počet minut (> 0).',
    ],
  },
  {
    version: 'v1.1.0',
    date: '2026-12-26',
    changes: [
      'Sjednocena volba délky testu na 5 / 10 / 15 úloh (výchozí 5).',
      'Přidáno tlačítko Nápověda pro čtení hodin i časové intervaly.',
      'Doplněn popisek aria-label u vstupního pole.',
    ],
  },
  {
    version: 'v1.0.0',
    date: '2026-12-25',
    changes: [
      'Nová aplikace Hodiny a čas s analogovým ciferníkem.',
      'Dva režimy: Čtení z hodin (HH:MM) a Časové intervaly v minutách.',
    ],
  },
];

const pad2 = (n: number) => String(n).padStart(2, '0');

export const normalizeTime = (raw: string): string | null => {
  const m = raw.trim().replace('.', ':').match(/^(\d{1,2})\s*:\s*(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (min < 0 || min > 59) return null;
  if (h < 0 || h > 24 || (h === 24 && min !== 0)) return null;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${pad2(min)}`;
};

function generateTask(mode: ClockMode): ClockTask {
  const isRead = mode === 'read' || (mode === 'all' && randInt(0, 1) === 0);
  if (isRead) {
    const hour = randInt(1, 12);
    const minute = randInt(0, 11) * 5;
    const ans = `${hour}:${pad2(minute)}`;
    const nextHour = hour === 12 ? 1 : hour + 1;
    const hourDesc =
      minute === 0
        ? `ukazuje přesně na ${hour}`
        : `je mezi ${hour} a ${nextHour}`;
    return {
      kind: 'read',
      subtitle: 'Kolik je hodin? (zapiš ve tvaru H:MM, např. 3:15)',
      prompt: 'Přečti čas z ciferníku',
      hour,
      minute,
      answer: ans,
      explain: `Malá ručička ${hourDesc} a velká ukazuje na ${minute} minut → ${ans}.`,
      placeholder: 'např. 3:15',
    };
  }
  const startTotal = randInt(6 * 12, 20 * 12) * 5; // 6:00–20:00 in 5-min steps
  const duration = randInt(3, 21) * 5; // 15–105 min
  const endTotal = startTotal + duration;
  const sH = Math.floor(startTotal / 60);
  const sM = startTotal % 60;
  const eH = Math.floor(endTotal / 60);
  const eM = endTotal % 60;
  const startStr = `${sH}:${pad2(sM)}`;
  const endStr = `${eH}:${pad2(eM)}`;
  return {
    kind: 'interval',
    subtitle: 'Kolik minut uběhlo?',
    prompt: `Od ${startStr} do ${endStr}`,
    answer: String(duration),
    explain: `Od ${startStr} do ${endStr} uběhne ${duration} minut.`,
    placeholder: 'Počet minut',
  };
}

export function AnalogClock({ hour, minute }: { hour: number; minute: number }) {
  const minuteAngle = minute * 6;
  const hourAngle = ((hour % 12) + minute / 60) * 30;
  const numbers = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  return (
    <div className="clock-wrapper">
      <svg className="clock-svg" viewBox="0 0 220 220" role="img" aria-label="Analogové hodiny">
        <circle cx="110" cy="110" r="102" fill="#FFFFFF" stroke="#1E293B" strokeWidth="5" />
        {Array.from({ length: 60 }, (_, i) => {
          const isHour = i % 5 === 0;
          const angle = (i * 6 * Math.PI) / 180;
          const r1 = isHour ? 86 : 92;
          const r2 = 96;
          return (
            <line
              key={i}
              x1={110 + r1 * Math.sin(angle)}
              y1={110 - r1 * Math.cos(angle)}
              x2={110 + r2 * Math.sin(angle)}
              y2={110 - r2 * Math.cos(angle)}
              stroke={isHour ? '#1E293B' : '#94A3B8'}
              strokeWidth={isHour ? 3 : 1.5}
              strokeLinecap="round"
            />
          );
        })}
        {numbers.map((num, idx) => {
          const angle = (idx * 30 * Math.PI) / 180;
          const r = 71;
          return (
            <text
              key={num}
              x={110 + r * Math.sin(angle)}
              y={110 - r * Math.cos(angle) + 6}
              textAnchor="middle"
              fontSize="17"
              fontWeight="800"
              fill="#1E293B"
            >
              {num}
            </text>
          );
        })}
        {/* Hour hand */}
        <line
          x1="110"
          y1="110"
          x2={110 + 48 * Math.sin((hourAngle * Math.PI) / 180)}
          y2={110 - 48 * Math.cos((hourAngle * Math.PI) / 180)}
          stroke="#1E293B"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        {/* Minute hand */}
        <line
          x1="110"
          y1="110"
          x2={110 + 70 * Math.sin((minuteAngle * Math.PI) / 180)}
          y2={110 - 70 * Math.cos((minuteAngle * Math.PI) / 180)}
          stroke="#2563EB"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="110" cy="110" r="6" fill="#2563EB" />
      </svg>
    </div>
  );
}

export function ClockTimeApp({
  modalOpen,
  gradeLabel,
  onBack,
  onResult,
  onMistake,
  onOpenChangelog,
  onOpenPrivacy,
}: ClockTimeAppProps) {
  const [initialPrefs] = useState(() => {
    const pref = getAppPref('math_hodiny');
    const savedMode =
      pref.mode && VALID_MODES.includes(pref.mode as ClockMode)
        ? (pref.mode as ClockMode)
        : 'all';
    const savedLen = pref.length && LENGTHS.includes(pref.length) ? pref.length : 5;
    return { mode: savedMode, length: savedLen };
  });
  const [mode, setMode] = useState<ClockMode>(initialPrefs.mode);
  const [sessionLength, setSessionLength] = useState(initialPrefs.length);
  const [items, setItems] = useState<ClockTask[]>(() =>
    Array.from({ length: initialPrefs.length }, () => generateTask(initialPrefs.mode))
  );
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<ClockResult[]>([]);
  const [stage, setStage] = useState<'answer' | 'checked' | 'finished'>('answer');
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);

  const checkedAtRef = useRef(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const primaryBtnRef = useRef<HTMLButtonElement | null>(null);

  const current = items[index];

  const startSession = useCallback(
    (nextMode: ClockMode = mode, nextLen: number = sessionLength, persist = true) => {
      setMode(nextMode);
      setSessionLength(nextLen);
      if (persist) {
        saveAppPref('math_hodiny', { mode: nextMode, length: nextLen });
      }
      setItems(Array.from({ length: nextLen }, () => generateTask(nextMode)));
      setIndex(0);
      setResults([]);
      setStage('answer');
      setInputValue('');
      setFeedback(null);
      setShowHint(false);
      setShowFanfareBanner(false);
      checkedAtRef.current = 0;
    },
    [mode, sessionLength]
  );

  useEffect(() => {
    if (stage === 'answer') inputRef.current?.focus();
    else if (stage === 'checked') primaryBtnRef.current?.focus();
  }, [stage, index]);

  const checkAnswer = useCallback(() => {
    if (stage !== 'answer' || !current) return;
    const raw = inputValue.trim();
    if (!raw) return;

    let isCorrect = false;
    if (current.kind === 'read') {
      const normUser = normalizeTime(raw);
      if (normUser === null) {
        setFeedback({
          ok: false,
          text: 'Zapiš čas ve tvaru H:MM (např. 3:15 nebo 15:15).',
        });
        return;
      }
      isCorrect = normUser === current.answer;
    } else {
      const cleaned = raw.replace(/\s*min(ut|uty|\.)?$/i, '').replace(',', '.');
      const nUser = Number(cleaned);
      if (!cleaned || !Number.isFinite(nUser) || nUser <= 0) {
        setFeedback({
          ok: false,
          text: 'Zadej kladný počet minut (např. 45).',
        });
        return;
      }
      const nAns = Number(current.answer);
      isCorrect = Math.abs(nUser - nAns) < 1e-6;
    }

    setStage('checked');
    checkedAtRef.current = Date.now();
    setResults((prev) => [...prev, { task: current, chosen: raw, isCorrect }]);
    onResult('math_hodiny', isCorrect);
    if (!isCorrect && onMistake) {
      if (current.kind === 'read' && current.hour !== undefined && current.minute !== undefined) {
        onMistake({
          appId: 'math_hodiny',
          subtitle: current.subtitle,
          prompt: `${current.prompt} (${current.hour}:${pad2(current.minute)})`,
          answer: current.answer,
          explain: current.explain,
          compareMode: 'time',
          clock: { hour: current.hour, minute: current.minute },
        });
      } else if (current.kind === 'interval') {
        onMistake({
          appId: 'math_hodiny',
          subtitle: current.subtitle,
          prompt: current.prompt,
          answer: current.answer,
          explain: current.explain,
          compareMode: 'number',
        });
      }
    }
    setFeedback({
      ok: isCorrect,
      text: isCorrect
        ? `Správně! ${current.explain}`
        : `Chyba. Správná odpověď je „${current.answer}“. ${current.explain}`,
    });
  }, [stage, current, inputValue, onResult, onMistake]);

  const handlePrimary = useCallback(() => {
    if (stage === 'answer') {
      checkAnswer();
    } else if (stage === 'checked') {
      if (Date.now() - checkedAtRef.current < 180) return;
      if (index + 1 < items.length) {
        setIndex((prev) => prev + 1);
        setStage('answer');
        setInputValue('');
        setFeedback(null);
        setShowHint(false);
        checkedAtRef.current = 0;
      } else {
        setStage('finished');
        const okCount = results.filter((r) => r.isCorrect).length;
        if (results.length > 0 && okCount === results.length) {
          playFanfare();
          showConfettiLayer();
          setShowFanfareBanner(true);
        }
      }
    }
  }, [stage, checkAnswer, index, items.length, results]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modalOpen || e.key !== 'Enter' || e.repeat) return;
      if (stage === 'finished') {
        e.preventDefault();
        startSession();
      } else if (stage === 'checked') {
        e.preventDefault();
        handlePrimary();
      } else if (document.activeElement === inputRef.current) {
        e.preventDefault();
        checkAnswer();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, stage, startSession, handlePrimary, checkAnswer]);

  const total = results.length;
  const okCount = results.filter((r) => r.isCorrect).length;
  const pct = total ? Math.round((okCount / total) * 100) : 0;

  return (
    <>
      <header className="header-top">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button type="button" className="brand" onClick={onBack}>
            ← Domů
          </button>
          <h1 className="app-title">
            🕒 Hodiny a čas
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
            <div className="panel" role="group" aria-label="Režim">
              <span className="panel-label">Režim:</span>
              {(
                [
                  ['all', 'Vše'],
                  ['read', 'Čtení z hodin'],
                  ['interval', 'Intervaly'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  className={`opt-btn${mode === val ? ' active' : ''}`}
                  onClick={() => startSession(val, sessionLength)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="panel" role="group" aria-label="Délka cvičení">
              <span className="panel-label">Délka:</span>
              {[5, 10, 15].map((len) => (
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
          {stage !== 'finished' && current && (
            <div>
              <div className="progress-text">
                Úloha {index + 1} / {items.length}
              </div>
              <div className="prompt-subtitle">{current.subtitle}</div>
              {current.kind === 'read' &&
              current.hour !== undefined &&
              current.minute !== undefined ? (
                <AnalogClock hour={current.hour} minute={current.minute} />
              ) : (
                <div className="task-prompt">{current.prompt}</div>
              )}

              <div className="answer-row">
                <input
                  ref={inputRef}
                  type="text"
                  className="answer-input"
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    if (stage === 'answer' && feedback) setFeedback(null);
                  }}
                  disabled={stage === 'checked'}
                  placeholder={current.placeholder}
                  aria-label={current.kind === 'read' ? 'Čas na hodinách' : 'Odpověď v minutách'}
                  autoComplete="off"
                />
              </div>

              <div className="actions">
                <button
                  ref={primaryBtnRef}
                  type="button"
                  className="btn btn-primary"
                  onClick={handlePrimary}
                >
                  {stage === 'checked'
                    ? index === items.length - 1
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

              {showHint && (
                <div className="hint-box show">
                  {current.kind === 'read'
                    ? 'Krátká ručička ukazuje hodinu, dlouhá minuty (každé velké číslo znamená 5 minut). Můžeš psát 12hodinový i 24hodinový tvar.'
                    : '1 hodina = 60 minut. Rozděl si časový rozdíl na celé hodiny a zbývající minuty.'}
                </div>
              )}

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
                Enter = ověřit / další úloha. U hodin lze psát 12hodinový i 24hodinový tvar (např.
                3:15 nebo 15:15).
              </div>
            </div>
          )}

          {stage === 'finished' && (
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
                  {okCount} / {total} ({pct} %)
                </div>
                <p style={{ color: 'var(--text-muted)' }}>
                  {pct === 100
                    ? 'Výborně! Čas máš v malíku.'
                    : pct >= 70
                      ? 'Skvělá práce, jen pár drobností.'
                      : 'Ještě to chce potrénovat – zkus cvičení zopakovat.'}
                </p>
              </div>

              <div className="summary-list">
                {results.map((r, i) => (
                  <div className="summary-item" key={i}>
                    <div>
                      <strong>
                        {i + 1}. {r.task.kind === 'read' ? 'Hodiny' : r.task.prompt} →{' '}
                        {r.task.answer}
                      </strong>
                      {!r.isCorrect && (
                        <div style={{ color: 'var(--error)', fontSize: '0.82rem' }}>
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
                <button type="button" className="btn btn-primary" onClick={() => startSession()}>
                  Spustit znovu
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <div>
          <span>{PAGE_CHANGELOG[0].version}</span> •{' '}
          <a
            href="#changelog"
            onClick={(e) => {
              e.preventDefault();
              onOpenChangelog(PAGE_CHANGELOG);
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
