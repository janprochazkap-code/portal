import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChangelogEntry,
  getAppPref,
  playFanfare,
  saveAppPref,
  showConfettiLayer,
} from '../../utils/portalCore';
import { GeneratedSessionItem, SessionExerciseConfig } from './mathConfigs';

interface SessionExerciseAppProps {
  config: SessionExerciseConfig;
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
    compareMode?: 'number' | 'text-ci' | 'choice';
  }) => void;
  onOpenChangelog: (entries: ChangelogEntry[]) => void;
  onOpenPrivacy: () => void;
}

interface SessionResult {
  item: GeneratedSessionItem;
  chosen: string;
  isCorrect: boolean;
}

const normalizeNum = (str: string) =>
  String(str || '').trim().replace(',', '.').replace(/\s+/g, '');

export function SessionExerciseApp({
  config,
  modalOpen,
  gradeLabel,
  onBack,
  onResult,
  onMistake,
  onOpenChangelog,
  onOpenPrivacy,
}: SessionExerciseAppProps) {
  const readSaved = (cfg: SessionExerciseConfig) => {
    const pref = getAppPref(cfg.appId);
    const validMode =
      pref.mode && cfg.modes.some((m) => m.value === pref.mode)
        ? pref.mode
        : cfg.modes[0].value;
    const validLen =
      pref.length && cfg.lengths.includes(pref.length)
        ? pref.length
        : cfg.lengths[0];
    return { mode: validMode, length: validLen };
  };

  const [initialPrefs] = useState(() => readSaved(config));
  const [mode, setMode] = useState(initialPrefs.mode);
  const [sessionLength, setSessionLength] = useState(initialPrefs.length);
  const [items, setItems] = useState<GeneratedSessionItem[]>(() =>
    Array.from({ length: initialPrefs.length }, () => config.generateItem(initialPrefs.mode))
  );
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<SessionResult[]>([]);
  const [stage, setStage] = useState<'answer' | 'checked' | 'finished'>('answer');
  const [inputValue, setInputValue] = useState('');
  const [chosenChoice, setChosenChoice] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);

  const checkedAtRef = useRef(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const primaryBtnRef = useRef<HTMLButtonElement | null>(null);

  const currentItem = items[index];
  const usesChoices = Boolean(currentItem?.options && currentItem.options.length > 0);

  const startSession = useCallback(
    (nextMode = mode, nextLen = sessionLength, persist = true) => {
      setMode(nextMode);
      setSessionLength(nextLen);
      if (persist) {
        saveAppPref(config.appId, { mode: nextMode, length: nextLen });
      }
      setItems(Array.from({ length: nextLen }, () => config.generateItem(nextMode)));
      setIndex(0);
      setResults([]);
      setStage('answer');
      setInputValue('');
      setChosenChoice(null);
      setFeedback(null);
      setShowHint(false);
      setShowFanfareBanner(false);
      checkedAtRef.current = 0;
    },
    [config, mode, sessionLength]
  );

  // Reset cleanly when switching between apps
  useEffect(() => {
    const saved = readSaved(config);
    startSession(saved.mode, saved.length, false);
  }, [config.appId]);

  useEffect(() => {
    if (stage === 'answer' && !usesChoices) {
      inputRef.current?.focus();
    } else if (stage === 'checked' && !usesChoices) {
      primaryBtnRef.current?.focus();
    }
  }, [stage, index, usesChoices]);

  const checkAnswer = useCallback(
    (explicitVal: string | null = null) => {
      if (stage !== 'answer' || !currentItem) return;
      const raw = explicitVal !== null ? explicitVal : inputValue;
      if (!raw.trim()) return;

      let isCorrect = false;
      if (usesChoices) {
        isCorrect = raw === currentItem.answer;
      } else if (currentItem.compareMode === 'text-ci') {
        isCorrect =
          raw.trim().replace(/\s+/g, '').toUpperCase() ===
          currentItem.answer.trim().replace(/\s+/g, '').toUpperCase();
      } else {
        const nUser = Number(normalizeNum(raw));
        const nAns = Number(normalizeNum(currentItem.answer));
        if (!Number.isFinite(nUser)) {
          setFeedback({
            ok: false,
            text: 'Zadej platné číslo (desetinnou čárku lze napsat i jako tečku).',
          });
          return;
        }
        isCorrect = Math.abs(nUser - nAns) < 1e-6;
      }

      setStage('checked');
      setChosenChoice(raw);
      checkedAtRef.current = Date.now();
      setResults((prev) => [...prev, { item: currentItem, chosen: raw, isCorrect }]);
      onResult(config.appId, isCorrect);
      if (!isCorrect && onMistake) {
        onMistake({
          appId: config.appId,
          subtitle: currentItem.subtitle,
          prompt: currentItem.prompt,
          answer: currentItem.answer,
          explain: currentItem.explain,
          options: currentItem.options,
          compareMode: usesChoices ? 'choice' : currentItem.compareMode || 'number',
        });
      }
      setFeedback({
        ok: isCorrect,
        text: isCorrect
          ? `Správně! ${currentItem.explain || ''}`
          : `Chyba. Správná odpověď je „${currentItem.answer}“. ${currentItem.explain || ''}`,
      });
    },
    [stage, currentItem, inputValue, usesChoices, onResult, onMistake, config.appId]
  );

  const handlePrimary = useCallback(() => {
    if (stage === 'answer') {
      checkAnswer();
    } else if (stage === 'checked') {
      if (Date.now() - checkedAtRef.current < 180) return;
      if (index + 1 < items.length) {
        setIndex((prev) => prev + 1);
        setStage('answer');
        setInputValue('');
        setChosenChoice(null);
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
      if (modalOpen) return;
      const isSpaceAllowed =
        e.key === ' ' &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLButtonElement);
      if ((e.key === 'Enter' || isSpaceAllowed) && !e.repeat) {
        if (stage === 'finished' && e.key === 'Enter') {
          e.preventDefault();
          startSession();
        } else if (stage === 'checked') {
          e.preventDefault();
          handlePrimary();
        } else if (e.key === 'Enter' && !usesChoices && document.activeElement === inputRef.current) {
          e.preventDefault();
          checkAnswer();
        }
      } else if (
        usesChoices &&
        stage === 'answer' &&
        currentItem?.options &&
        ['1', '2', '3', '4'].includes(e.key)
      ) {
        const opt = currentItem.options[Number(e.key) - 1];
        if (opt !== undefined) {
          e.preventDefault();
          checkAnswer(opt);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, stage, usesChoices, currentItem, startSession, handlePrimary, checkAnswer]);

  const total = results.length;
  const okCount = results.filter((r) => r.isCorrect).length;
  const pct = total ? Math.round((okCount / total) * 100) : 0;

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
            <div className="panel" role="group" aria-label="Režim">
              <span className="panel-label">Režim:</span>
              {config.modes.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  className={`opt-btn${mode === m.value ? ' active' : ''}`}
                  onClick={() => startSession(m.value, sessionLength)}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="panel" role="group" aria-label="Délka cvičení">
              <span className="panel-label">Délka:</span>
              {config.lengths.map((len) => (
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
          {stage !== 'finished' && currentItem && (
            <div>
              <div className="progress-text">
                Úloha {index + 1} / {items.length}
              </div>
              <div className="prompt-subtitle">{currentItem.subtitle}</div>
              <div className="task-prompt">{currentItem.prompt}</div>

              {usesChoices && currentItem.options ? (
                <div
                  className={`choice-grid${currentItem.options.length === 3 ? ' cols-3' : ''}`}
                >
                  {currentItem.options.map((opt) => {
                    let cls = 'choice-btn';
                    if (stage === 'checked') {
                      if (opt === currentItem.answer) cls += ' correct';
                      else if (opt === chosenChoice && opt !== currentItem.answer) cls += ' wrong';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        className={cls}
                        disabled={stage === 'checked'}
                        onClick={() => checkAnswer(opt)}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ) : (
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
                    placeholder={currentItem.placeholder || config.placeholder}
                    aria-label={currentItem.placeholder || config.placeholder || 'Odpověď'}
                    autoComplete="off"
                  />
                </div>
              )}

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
                {currentItem.hint && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowHint((h) => !h)}
                  >
                    {showHint ? 'Skrýt nápovědu' : 'Nápověda'}
                  </button>
                )}
              </div>

              {showHint && currentItem.hint && (
                <div className="hint-box show">{currentItem.hint}</div>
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
                {config.kbTip}
                {usesChoices ? ' (Mezerník posouvá dál.)' : ''}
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
                <p className="muted-text">
                  {pct === 100
                    ? 'Výborně! Všechny úlohy máš bez jediné chyby.'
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
                        {i + 1}. {r.item.prompt} → {r.item.answer}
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
