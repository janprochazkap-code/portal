import { useCallback, useEffect, useState } from 'react';
import {
  CZECH_SPELLING_WORDS,
  SpellingCategory,
  SpellingWord,
} from '../../data/czechSpellingWords';
import {
  ChangelogEntry,
  getAppPref,
  playFanfare,
  saveAppPref,
  showConfettiLayer,
} from '../../utils/portalCore';

interface SpellingTrainerAppProps {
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

interface SpellingResult {
  item: SpellingWord;
  chosen: string;
  isCorrect: boolean;
}

const CATEGORIES: { key: 'all' | SpellingCategory; label: string }[] = [
  { key: 'all', label: 'Vše' },
  { key: 'me_mne', label: 'mě / mně' },
  { key: 's_z', label: 's / z' },
  { key: 'iy', label: 'Tvrdé / měkké i/y' },
];

const LENGTHS = [5, 10, 15];

const PAGE_CHANGELOG: ChangelogEntry[] = [
  {
    version: 'v1.1.1',
    date: '2026-12-29',
    changes: [
      'Opravena věta u slova zapomněl (Zase jsi doma…), přirozenější použití u stvořit, sladěná věta u široko a upřesněna nápověda u z kopce.',
    ],
  },
  {
    version: 'v1.1.0',
    date: '2026-12-26',
    changes: [
      'Výchozí délka testu sjednocena na 5 slov (volba 5 / 10 / 15).',
      'Přidáno tlačítko Nápověda s pravidlem pro zvolený pravopisný jev.',
    ],
  },
  {
    version: 'v1.0.0',
    date: '2026-12-25',
    changes: [
      'Nová aplikace Pravopisný trenažér pro procvičování mě/mně, předpon a předložek s/z a tvrdých/měkkých souhlásek (i/y/í/ý).',
      'Ovládání klávesnicí (1–4 pro volbu odpovědi a Enter pro další slovo).',
    ],
  },
];

const shuffle = <T,>(arr: T[]): T[] => {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const buildQueue = (cat: 'all' | SpellingCategory, len: number): SpellingWord[] => {
  const pool =
    cat === 'all'
      ? CZECH_SPELLING_WORDS
      : CZECH_SPELLING_WORDS.filter((w) => w.category === cat);
  if (!pool.length) return [];
  const queue: SpellingWord[] = [];
  while (queue.length < len) {
    for (const item of shuffle(pool)) {
      if (queue.length < len) queue.push(item);
    }
  }
  return queue;
};

export function SpellingTrainerApp({
  modalOpen,
  gradeLabel,
  onBack,
  onResult,
  onMistake,
  onOpenChangelog,
  onOpenPrivacy,
}: SpellingTrainerAppProps) {
  const [initialPrefs] = useState(() => {
    const pref = getAppPref('cz_pravopis');
    const savedCat =
      pref.mode && CATEGORIES.some((c) => c.key === pref.mode)
        ? (pref.mode as 'all' | SpellingCategory)
        : 'all';
    const savedLen = pref.length && LENGTHS.includes(pref.length) ? pref.length : 5;
    return { cat: savedCat, length: savedLen };
  });
  const [category, setCategory] = useState<'all' | SpellingCategory>(initialPrefs.cat);
  const [sessionLength, setSessionLength] = useState(initialPrefs.length);
  const [queue, setQueue] = useState<SpellingWord[]>(() =>
    buildQueue(initialPrefs.cat, initialPrefs.length)
  );
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<SpellingResult[]>([]);
  const [chosen, setChosen] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);

  const startSession = useCallback(
    (
      nextCat: 'all' | SpellingCategory = category,
      nextLen: number = sessionLength,
      persist = true
    ) => {
      setCategory(nextCat);
      setSessionLength(nextLen);
      if (persist) {
        saveAppPref('cz_pravopis', { mode: nextCat, length: nextLen });
      }
      setQueue(buildQueue(nextCat, nextLen));
      setIndex(0);
      setResults([]);
      setChosen(null);
      setAnswered(false);
      setShowHint(false);
      setFinished(false);
      setShowFanfareBanner(false);
    },
    [category, sessionLength]
  );

  const checkChoice = useCallback(
    (val: string) => {
      if (answered || finished || !queue.length) return;
      const item = queue[index];
      const isCorrect = val === item.ans;
      setAnswered(true);
      setChosen(val);
      setResults((prev) => [...prev, { item, chosen: val, isCorrect }]);
      onResult('cz_pravopis', isCorrect);
      if (!isCorrect && onMistake) {
        onMistake({
          appId: 'cz_pravopis',
          subtitle: `(${item.sentence})`,
          prompt: `${item.before}_${item.after}`,
          answer: item.ans,
          explain: item.hint,
          options: item.choices,
          compareMode: 'choice',
        });
      }
    },
    [answered, finished, queue, index, onResult, onMistake]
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
      } else if (!answered && !finished && queue[index]) {
        if (['1', '2', '3', '4'].includes(e.key)) {
          const opt = queue[index].choices[Number(e.key) - 1];
          if (opt) {
            e.preventDefault();
            checkChoice(opt);
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, finished, answered, queue, index, startSession, handleNext, checkChoice]);

  const current = queue[index];
  const fullWord = current ? `${current.before}${current.ans}${current.after}` : '';
  const isCurrentCorrect = current && chosen === current.ans;

  const total = results.length;
  const correctCount = results.filter((r) => r.isCorrect).length;
  const pct = total ? Math.round((correctCount / total) * 100) : 0;

  return (
    <>
      <header className="header-top">
        <div className="header-brand-row">
          <button type="button" className="brand" onClick={onBack}>
            ← Domů
          </button>
          <h1 className="app-title">
            ✍️ Pravopisný trenažér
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
            <div className="consonant-panel" role="group" aria-label="Výběr pravopisného jevu">
              {CATEGORIES.map((c) => (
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

            <div className="length-panel" role="group" aria-label="Délka cvičení">
              <span className="length-label">Délka:</span>
              {LENGTHS.map((len) => (
                <button
                  key={len}
                  type="button"
                  className={`len-btn${sessionLength === len ? ' active' : ''}`}
                  onClick={() => startSession(category, len)}
                >
                  {len} slov
                </button>
              ))}
            </div>
          </div>
        </div>

        <section className="exercise-card">
          {!finished && current ? (
            <div>
              <div className="progress-text">
                Slovo {index + 1} / {queue.length}
              </div>
              <div className="word-prompt">
                {current.before}
                <span className={`blank${answered ? (isCurrentCorrect ? ' ok' : ' err') : ''}`}>
                  {answered ? current.ans : '_'}
                </span>
                {current.after}
              </div>
              <div className="context-sentence">({current.sentence})</div>

              <div className="choice-row">
                {current.choices.map((val) => {
                  let cls = 'choice-btn';
                  if (answered) {
                    if (val === current.ans) cls += ' correct';
                    else if (val === chosen && !isCurrentCorrect) cls += ' wrong';
                  }
                  return (
                    <button
                      key={val}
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
                  {index === queue.length - 1 ? 'Vyhodnotit' : 'Další slovo'}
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
                  {current.category === 'me_mne'
                    ? 'Zkus si říct příbuzné slovo nebo kořen: pokud je v něm „n“ (např. rozumný, paměť, zapomenout), píše se „mně“; jinak „mě“.'
                    : current.category === 's_z'
                      ? 'Předpona s- vyjadřuje směr dohromady, dolů nebo z povrchu pryč; předpona z- změnu stavu nebo dokončení děje. U předložek: 7. pád (s kým/čím) → s, 2. pád (z koho/čeho, odkud) → z.'
                      : 'Po tvrdých souhláskách (h, ch, k, r, d, t, n) píšeme y/ý; po měkkých souhláskách (ž, š, č, ř, c, j, ď, ť, ň) píšeme i/í.'}
                </div>
              )}

              {answered && (
                <div
                  className={`feedback show ${isCurrentCorrect ? 'ok' : 'err'}`}
                  role="status"
                  aria-live="polite"
                >
                  {isCurrentCorrect
                    ? `Správně! Píše se „${fullWord}“.`
                    : `Chyba. Správně se píše „${fullWord}“. ${current.hint}`}
                </div>
              )}

              <div className="kb-tip">
                Tip: Klávesy <strong>1–4</strong> vybírají odpověď, <strong>Enter</strong> nebo{' '}
                <strong>Mezerník</strong> posouvá na další slovo.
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
                <p className="muted-text">
                  {pct === 100
                    ? 'Výborně! Všechny pravopisné jevy máš bez chyby.'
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
                        {i + 1}. {r.item.before}
                        {r.item.ans}
                        {r.item.after}
                      </strong>
                      {!r.isCorrect && (
                        <div className="summary-wrong">
                          Tvoje volba: {r.item.before}
                          {r.chosen}
                          {r.item.after}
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
