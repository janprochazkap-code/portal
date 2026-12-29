import { useCallback, useEffect, useState } from 'react';
import {
  ChangelogEntry,
  getAppPref,
  playFanfare,
  saveAppPref,
  showConfettiLayer,
} from '../../utils/portalCore';
import { FlagIcon } from './FlagIcon';

export interface SubjectQuizCategory {
  key: string;
  label: string;
}

export interface SubjectQuizItem {
  category: string;
  kind: 'choice' | 'blank' | 'flag';
  subtitle?: string;
  prompt?: string;
  before?: string;
  after?: string;
  context?: string;
  flagCode?: string;
  ans: string;
  choices: string[];
  hint: string;
  explain: string;
  reparatPrompt: string;
}

export interface SubjectQuizConfig {
  appId: string;
  title: string;
  unitLabel: string;
  itemNoun: string;
  nextLabel: string;
  ariaCategoryLabel: string;
  categories: SubjectQuizCategory[];
  items: SubjectQuizItem[];
  choiceLayout: 'row' | 'grid' | 'stack';
  perfectMsg: string;
  changelog: ChangelogEntry[];
}

interface SubjectQuizAppProps {
  config: SubjectQuizConfig;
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
    flagCode?: string;
  }) => void;
  onOpenChangelog: (entries: ChangelogEntry[]) => void;
  onOpenPrivacy: () => void;
}

interface QuizResult {
  item: SubjectQuizItem;
  chosen: string;
  isCorrect: boolean;
}

interface QueuedItem {
  item: SubjectQuizItem;
  choices: string[];
}

const LENGTHS = [5, 10, 15];

const shuffle = <T,>(arr: T[]): T[] => {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const buildQueue = (items: SubjectQuizItem[], cat: string, len: number): QueuedItem[] => {
  const pool = cat === 'all' ? items : items.filter((w) => w.category === cat);
  if (!pool.length) return [];
  const queue: QueuedItem[] = [];
  while (queue.length < len) {
    for (const item of shuffle(pool)) {
      if (queue.length < len) {
        queue.push({ item, choices: shuffle(item.choices) });
      }
    }
  }
  return queue;
};

export function SubjectQuizApp({
  config,
  modalOpen,
  gradeLabel,
  onBack,
  onResult,
  onMistake,
  onOpenChangelog,
  onOpenPrivacy,
}: SubjectQuizAppProps) {
  const readSaved = (cfg: SubjectQuizConfig) => {
    const pref = getAppPref(cfg.appId);
    const savedCat =
      pref.mode && cfg.categories.some((c) => c.key === pref.mode) ? pref.mode : 'all';
    const savedLen = pref.length && LENGTHS.includes(pref.length) ? pref.length : 5;
    return { cat: savedCat, length: savedLen };
  };

  const [initialPrefs] = useState(() => readSaved(config));
  const [category, setCategory] = useState(initialPrefs.cat);
  const [sessionLength, setSessionLength] = useState(initialPrefs.length);
  const [queue, setQueue] = useState<QueuedItem[]>(() =>
    buildQueue(config.items, initialPrefs.cat, initialPrefs.length)
  );
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<QuizResult[]>([]);
  const [chosen, setChosen] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);

  const startSession = useCallback(
    (nextCat: string = category, nextLen: number = sessionLength, persist = true) => {
      setCategory(nextCat);
      setSessionLength(nextLen);
      if (persist) {
        saveAppPref(config.appId, { mode: nextCat, length: nextLen });
      }
      setQueue(buildQueue(config.items, nextCat, nextLen));
      setIndex(0);
      setResults([]);
      setChosen(null);
      setAnswered(false);
      setShowHint(false);
      setFinished(false);
      setShowFanfareBanner(false);
    },
    [config.appId, config.items, category, sessionLength]
  );

  useEffect(() => {
    const saved = readSaved(config);
    setCategory(saved.cat);
    setSessionLength(saved.length);
    setQueue(buildQueue(config.items, saved.cat, saved.length));
    setIndex(0);
    setResults([]);
    setChosen(null);
    setAnswered(false);
    setShowHint(false);
    setFinished(false);
    setShowFanfareBanner(false);
  }, [config.appId, config.items]);

  const currentEntry = queue[index];
  const current = currentEntry?.item;
  const currentChoices = currentEntry?.choices || [];
  const isCurrentCorrect = current && chosen === current.ans;

  const checkChoice = useCallback(
    (val: string) => {
      if (answered || finished || !current) return;
      const isCorrect = val === current.ans;
      setAnswered(true);
      setChosen(val);
      setResults((prev) => [...prev, { item: current, chosen: val, isCorrect }]);
      onResult(config.appId, isCorrect);
      if (!isCorrect && onMistake) {
        onMistake({
          appId: config.appId,
          subtitle: current.context ? `(${current.context})` : current.subtitle,
          prompt: current.reparatPrompt,
          answer: current.ans,
          explain: current.explain,
          options: currentChoices,
          compareMode: 'choice',
          flagCode: current.flagCode,
        });
      }
    },
    [answered, finished, current, currentChoices, onResult, onMistake, config.appId]
  );

  const handleNext = useCallback(() => {
    if (!answered || finished) return;
    if (index + 1 < queue.length) {
      setIndex((prev) => prev + 1);
      setChosen(null);
      setAnswered(false);
      setShowHint(false);
    } else {
      setFinished(true);
      const okCount = results.filter((r) => r.isCorrect).length;
      if (results.length > 0 && okCount === results.length) {
        playFanfare();
        showConfettiLayer();
        setShowFanfareBanner(true);
      }
    }
  }, [answered, finished, index, queue.length, results]);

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
        } else if (answered) {
          e.preventDefault();
          handleNext();
        }
      } else if (!answered && !finished && currentChoices.length > 0) {
        if (['1', '2', '3', '4'].includes(e.key)) {
          const opt = currentChoices[Number(e.key) - 1];
          if (opt !== undefined) {
            e.preventDefault();
            checkChoice(opt);
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, finished, answered, currentChoices, startSession, handleNext, checkChoice]);

  const total = results.length;
  const correctCount = results.filter((r) => r.isCorrect).length;
  const pct = total ? Math.round((correctCount / total) * 100) : 0;

  const choicesContainerClass =
    config.choiceLayout === 'stack'
      ? 'choice-stack'
      : config.choiceLayout === 'grid'
        ? 'choice-grid'
        : 'choice-row';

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
            {config.categories.length > 1 && (
              <div className="consonant-panel" role="group" aria-label={config.ariaCategoryLabel}>
                {config.categories.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    className={`cons-btn${category === c.key ? ' active' : ''}`}
                    onClick={() => startSession(c.key, sessionLength)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}

            <div className="length-panel" role="group" aria-label="Délka cvičení">
              <span className="length-label">Délka:</span>
              {LENGTHS.map((len) => (
                <button
                  key={len}
                  type="button"
                  className={`len-btn${sessionLength === len ? ' active' : ''}`}
                  onClick={() => startSession(category, len)}
                >
                  {len} {config.unitLabel}
                </button>
              ))}
            </div>
          </div>
        </div>

        <section className="exercise-card">
          {!finished && current ? (
            <div>
              <div className="progress-text">
                {config.itemNoun} {index + 1} / {queue.length}
              </div>

              {current.kind === 'flag' && current.flagCode && (
                <>
                  {current.subtitle && <div className="prompt-subtitle">{current.subtitle}</div>}
                  <FlagIcon code={current.flagCode} />
                </>
              )}

              {current.kind === 'blank' && (
                <>
                  {current.subtitle && <div className="prompt-subtitle">{current.subtitle}</div>}
                  <div className="word-prompt">
                    {current.before}
                    <span className={`blank${answered ? (isCurrentCorrect ? ' ok' : ' err') : ''}`}>
                      {answered ? current.ans : '_'}
                    </span>
                    {current.after}
                  </div>
                  {current.context && <div className="context-sentence">({current.context})</div>}
                </>
              )}

              {current.kind === 'choice' && (
                <>
                  {current.subtitle && <div className="prompt-subtitle">{current.subtitle}</div>}
                  {current.prompt && <div className="task-prompt">{current.prompt}</div>}
                </>
              )}

              <div className={choicesContainerClass}>
                {currentChoices.map((val, idx) => {
                  let cls = 'choice-btn';
                  if (config.choiceLayout === 'stack') cls += ' choice-btn-sentence';
                  if (answered) {
                    if (val === current.ans) cls += ' correct';
                    else if (val === chosen && !isCurrentCorrect) cls += ' wrong';
                  }
                  return (
                    <button
                      key={`${val}-${idx}`}
                      type="button"
                      className={cls}
                      disabled={answered}
                      onClick={() => checkChoice(val)}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>

              <div className="actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={!answered}
                  onClick={handleNext}
                >
                  {index + 1 < queue.length ? config.nextLabel : 'Vyhodnotit'}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowHint((prev) => !prev)}
                >
                  {showHint ? 'Skrýt nápovědu' : 'Nápověda'}
                </button>
              </div>

              {showHint && !answered && <div className="hint-box show">{current.hint}</div>}

              {answered && (
                <div
                  className={`feedback show ${isCurrentCorrect ? 'ok' : 'err'}`}
                  role="status"
                  aria-live="polite"
                >
                  {isCurrentCorrect ? 'Správně! ' : `Chyba. Správně: „${current.ans}“. `}
                  {current.explain}
                </div>
              )}

              <div className="kb-tip">
                Tip: Klávesy{' '}
                <strong>1–{Math.min(4, Math.max(2, currentChoices.length))}</strong> vybírají
                odpověď, <strong>Enter</strong> nebo <strong>Mezerník</strong> posouvá na další
                úlohu.
              </div>
            </div>
          ) : (
            <div className="summary-box show">
              <div className="summary-header">
                <h2>Vyhodnocení cvičení</h2>
                {showFanfareBanner && (
                  <div className="fanfare-banner" role="status" aria-live="polite">
                    <div className="fanfare-trophy" aria-hidden="true">🏆</div>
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
                <p className="muted-text">
                  {pct === 100
                    ? config.perfectMsg
                    : pct >= 70
                      ? 'Skvělá práce, jen pár drobností.'
                      : 'Ještě to chce potrénovat – zkus cvičení zopakovat.'}
                </p>
              </div>

              <div className="summary-list">
                {results.map((r, idx) => (
                  <div className="summary-item" key={idx}>
                    <div>
                      <strong>
                        {idx + 1}. {r.item.reparatPrompt} → {r.item.ans}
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
                <button type="button" className="btn btn-primary" onClick={() => startSession()}>
                  Procvičit znovu
                </button>
                <button type="button" className="btn btn-secondary" onClick={onBack}>
                  ← Domů
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <div>
          <span id="appVersion">{config.changelog[0].version}</span> •{' '}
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
