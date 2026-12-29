import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChangelogEntry,
  PortalMistake,
  playFanfare,
  showConfettiLayer,
} from '../utils/portalCore';
import { AnalogClock, normalizeTime } from './math/ClockTimeApp';
import { FlagIcon } from './shared/FlagIcon';

interface ReparatAppProps {
  mistakes: PortalMistake[];
  modalOpen: boolean;
  onBack: () => void;
  onResult: (appId: string, isCorrect: boolean) => void;
  onResolveMistake: (id: string) => void;
  onClearAll: () => void;
  onOpenChangelog: (entries: ChangelogEntry[]) => void;
  onOpenPrivacy: () => void;
}

const PAGE_CHANGELOG: ChangelogEntry[] = [
  {
    version: 'v1.3.0',
    date: '2026-12-28',
    changes: [
      'Podpora opravování úloh ze čtení hodin přímo s vykresleným analogovým ciferníkem.',
    ],
  },
  {
    version: 'v1.2.0',
    date: '2026-12-28',
    changes: [
      'Opraveno vymazání seznamu chyb: fronta oprav se nyní ihned vyprázdní a přepne na stav bez chyb.',
      'Přidány klávesové zkratky 1–4 pro výběrové otázky.',
      'Dlouhé věty v možnostech (např. Čárka ve větě) se zobrazují přehledně pod sebou.',
    ],
  },
  {
    version: 'v1.1.0',
    date: '2026-12-26',
    changes: [
      'Přidána podpora opravování zlomků v základním tvaru (např. 2 1/3 nebo 3/4).',
      'Přidáno tlačítko Nápověda a popisek aria-label u vstupu.',
    ],
  },
  {
    version: 'v1.0.0',
    date: '2026-12-25',
    changes: [
      'Nový režim Reparát pro procvičování posledních vlastních chyb ze všech předmětů.',
      'Správná odpověď chybu automaticky odstraní ze seznamu k opravě.',
    ],
  },
];

const normalizeNum = (str: string) =>
  String(str || '').trim().replace(',', '.').replace(/\s+/g, '');

export function ReparatApp({
  mistakes,
  modalOpen,
  onBack,
  onResult,
  onResolveMistake,
  onClearAll,
  onOpenChangelog,
  onOpenPrivacy,
}: ReparatAppProps) {
  const [queue, setQueue] = useState<PortalMistake[]>(() => mistakes.slice());
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState<'answer' | 'checked' | 'finished'>(() =>
    mistakes.length > 0 ? 'answer' : 'finished'
  );
  const [inputValue, setInputValue] = useState('');
  const [chosen, setChosen] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [fixedCount, setFixedCount] = useState(0);
  const [stillWrongCount, setStillWrongCount] = useState(0);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const primaryBtnRef = useRef<HTMLButtonElement | null>(null);
  const checkedAtRef = useRef(0);

  const current = queue[index];
  const usesChoices = Boolean(current?.options && current.options.length > 0);

  useEffect(() => {
    if (stage === 'answer' && !usesChoices) inputRef.current?.focus();
    else if (stage === 'checked') primaryBtnRef.current?.focus();
  }, [stage, index, usesChoices]);

  const checkAnswer = useCallback(
    (explicitVal: string | null = null) => {
      if (stage !== 'answer' || !current) return;
      const raw = explicitVal !== null ? explicitVal : inputValue;
      if (!raw.trim()) return;

      let isCorrect = false;
      if (usesChoices || current.compareMode === 'choice') {
        isCorrect = raw === current.answer;
      } else if (current.compareMode === 'text-ci') {
        isCorrect =
          raw.trim().replace(/\s+/g, '').toUpperCase() ===
          current.answer.trim().replace(/\s+/g, '').toUpperCase();
      } else if (current.compareMode === 'time') {
        const normUser = normalizeTime(raw);
        const normAns = normalizeTime(current.answer);
        if (normUser === null) {
          setFeedback({
            ok: false,
            text: 'Zapiš čas ve tvaru H:MM (např. 3:15 nebo 15:15).',
          });
          return;
        }
        isCorrect = normUser === normAns;
      } else if (current.compareMode === 'fraction') {
        const normFrac = (s: string) =>
          s
            .trim()
            .replace(/\s*\/\s*/g, '/')
            .replace(/\s+/g, ' ');
        isCorrect = normFrac(raw) === normFrac(current.answer);
      } else {
        const nUser = Number(normalizeNum(raw));
        const nAns = Number(normalizeNum(current.answer));
        isCorrect = !Number.isNaN(nUser) && Math.abs(nUser - nAns) < 1e-6;
      }

      setStage('checked');
      setChosen(raw);
      checkedAtRef.current = Date.now();
      onResult(current.appId, isCorrect);

      if (isCorrect) {
        setFixedCount((c) => c + 1);
        onResolveMistake(current.id);
        setFeedback({
          ok: true,
          text: `Opraveno! Správná odpověď je „${current.answer}“. ${current.explain || ''}`,
        });
      } else {
        setStillWrongCount((c) => c + 1);
        setFeedback({
          ok: false,
          text: `Ještě to zkus příště. Správná odpověď je „${current.answer}“. ${current.explain || ''}`,
        });
      }
    },
    [stage, current, inputValue, usesChoices, onResult, onResolveMistake]
  );

  const handleNext = useCallback(() => {
    if (stage !== 'checked') return;
    if (Date.now() - checkedAtRef.current < 180) return;
    if (index + 1 < queue.length) {
      setIndex((i) => i + 1);
      setStage('answer');
      setInputValue('');
      setChosen(null);
      setFeedback(null);
      setShowHint(false);
      checkedAtRef.current = 0;
    } else {
      setStage('finished');
      if (queue.length > 0 && stillWrongCount === 0) {
        playFanfare();
        showConfettiLayer();
        setShowFanfareBanner(true);
      }
    }
  }, [stage, index, queue.length, stillWrongCount]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modalOpen) return;
      const isSpaceAllowed =
        e.key === ' ' &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLButtonElement);
      if ((e.key === 'Enter' || isSpaceAllowed) && !e.repeat) {
        if (stage === 'checked') {
          e.preventDefault();
          handleNext();
        } else if (
          e.key === 'Enter' &&
          stage === 'answer' &&
          !usesChoices &&
          document.activeElement === inputRef.current
        ) {
          e.preventDefault();
          checkAnswer();
        }
      } else if (
        stage === 'answer' &&
        usesChoices &&
        current?.options &&
        ['1', '2', '3', '4'].includes(e.key)
      ) {
        const opt = current.options[Number(e.key) - 1];
        if (opt !== undefined) {
          e.preventDefault();
          checkAnswer(opt);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, stage, usesChoices, current, handleNext, checkAnswer]);

  const restartFromCurrent = () => {
    setQueue(mistakes.slice());
    setIndex(0);
    setFixedCount(0);
    setStillWrongCount(0);
    setInputValue('');
    setChosen(null);
    setFeedback(null);
    setShowHint(false);
    setShowFanfareBanner(false);
    checkedAtRef.current = 0;
    setStage(mistakes.length > 0 ? 'answer' : 'finished');
  };

  const handleClearAll = () => {
    onClearAll();
    setQueue([]);
    setIndex(0);
    setFixedCount(0);
    setStillWrongCount(0);
    setInputValue('');
    setChosen(null);
    setFeedback(null);
    setShowHint(false);
    setShowFanfareBanner(false);
    checkedAtRef.current = 0;
    setStage('finished');
  };

  const hasLongChoices = Boolean(current?.options?.some((opt) => opt.length > 26));

  return (
    <>
      <header className="header-top">
        <div className="header-brand-row">
          <button type="button" className="brand" onClick={onBack}>
            ← Domů
          </button>
          <h1 className="app-title">🩹 Reparát</h1>
        </div>
        <div className="header-controls">
          {mistakes.length > 0 && (
            <button type="button" className="btn btn-secondary" onClick={handleClearAll}>
              Vymazat seznam chyb
            </button>
          )}
        </div>
      </header>

      <main className="container">
        <section className="exercise-card">
          {stage !== 'finished' && current ? (
            <div>
              <div className="exercise-meta">{current.appTitle}</div>
              <div className="progress-text">
                Chyba {index + 1} / {queue.length}
              </div>
              {current.subtitle && <div className="prompt-subtitle">{current.subtitle}</div>}
              {current.clock ? (
                <AnalogClock hour={current.clock.hour} minute={current.clock.minute} />
              ) : current.flagCode ? (
                <FlagIcon code={current.flagCode} size="sm" />
              ) : (
                <div className="task-prompt">{current.prompt}</div>
              )}

              {usesChoices && current.options ? (
                <div
                  className={
                    hasLongChoices
                      ? 'choice-stack'
                      : `choice-grid${current.options.length === 3 ? ' cols-3' : ''}`
                  }
                >
                  {current.options.map((opt) => {
                    let cls = 'choice-btn';
                    if (hasLongChoices) cls += ' choice-btn-sentence';
                    if (stage === 'checked') {
                      if (opt === current.answer) cls += ' correct';
                      else if (opt === chosen && opt !== current.answer) cls += ' wrong';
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
                    placeholder={
                      current.compareMode === 'fraction'
                        ? 'např. 2 1/3 nebo 3/4'
                        : current.compareMode === 'time'
                          ? 'např. 3:15'
                          : 'Tvoje odpověď'
                    }
                    aria-label={
                      current.compareMode === 'fraction'
                        ? 'Zlomek v základním tvaru'
                        : current.compareMode === 'time'
                          ? 'Čas na hodinách'
                          : 'Tvoje odpověď'
                    }
                    autoComplete="off"
                  />
                </div>
              )}

              <div className="actions">
                <button
                  ref={primaryBtnRef}
                  type="button"
                  className="btn btn-primary"
                  onClick={() => (stage === 'checked' ? handleNext() : checkAnswer())}
                >
                  {stage === 'checked'
                    ? index === queue.length - 1
                      ? 'Vyhodnotit'
                      : 'Další chyba'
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
                  {current.compareMode === 'fraction'
                    ? 'Zapiš výsledek v základním tvaru jako „čitatel/jmenovatel“ nebo smíšené číslo „celé čitatel/jmenovatel“ (např. 2 1/3).'
                    : current.compareMode === 'time'
                      ? 'Malá ručička ukazuje hodinu, velká minuty (každé číslo = 5 minut). Zapiš čas jako H:MM (např. 3:15).'
                      : current.compareMode === 'text-ci'
                        ? 'Na velikosti písmen nezáleží. Zkontroluj správné pořadí znaků (např. u římských číslic I, V, X, L, C, D, M).'
                        : `Úloha ze cvičení ${current.appTitle}. Zkus si vzpomenout na pravidlo z tohoto tématu (správnou odpověď uvidíš po ověření).`}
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

              {usesChoices && current.options && (
                <div className="kb-tip">
                  Tip: Klávesy{' '}
                  <strong>1–{Math.min(4, Math.max(2, current.options.length))}</strong> vybírají
                  odpověď, <strong>Enter</strong> nebo <strong>Mezerník</strong> posouvá na další
                  chybu.
                </div>
              )}
            </div>
          ) : (
            <div className="summary-box show">
              <div className="summary-header">
                <h2>
                  {queue.length === 0 ? 'Žádné chyby k opravě!' : 'Vyhodnocení reparátu'}
                </h2>
                {showFanfareBanner && (
                  <div className="fanfare-banner" role="status" aria-live="polite">
                    <div className="fanfare-trophy">🏆</div>
                    <div className="fanfare-text">
                      <div className="fanfare-title">Všechny chyby opraveny!</div>
                      <div className="fanfare-sub">
                        Perfektní práce – tvůj Reparát je vyčištěný.
                      </div>
                    </div>
                  </div>
                )}
                {queue.length > 0 && (
                  <div className="summary-score">
                    Opraveno {fixedCount} / {queue.length}
                  </div>
                )}
                <p className="muted-text">
                  {mistakes.length === 0
                    ? 'Skvělá práce! Momentálně nemáš uložené žádné chyby k procvičení.'
                    : `Zbývá k opravě: ${mistakes.length}.`}
                </p>
              </div>
              <div className="actions">
                {mistakes.length > 0 ? (
                  <button type="button" className="btn btn-primary" onClick={restartFromCurrent}>
                    Pokračovat v opravě
                  </button>
                ) : (
                  <button type="button" className="btn btn-primary" onClick={onBack}>
                    Zpět domů
                  </button>
                )}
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
