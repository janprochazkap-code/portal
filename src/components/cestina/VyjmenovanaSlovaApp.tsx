import { useCallback, useEffect, useState } from 'react';
import { VYJM_WORDS, VyjmWord } from '../../data/vyjmenovanaWords';
import {
  ChangelogEntry,
  getAppPref,
  playFanfare,
  saveAppPref,
  showConfettiLayer,
} from '../../utils/portalCore';

interface VyjmenovanaSlovaAppProps {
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

type ConsKey = VyjmWord['cons'];
type AnsKey = VyjmWord['ans'];

interface WordResult {
  item: VyjmWord;
  chosen: AnsKey;
  isCorrect: boolean;
}

const ALL_CONSONANTS: ConsKey[] = ['B', 'L', 'M', 'P', 'S', 'V', 'Z'];
const CHOICES: AnsKey[] = ['i', 'y', 'í', 'ý'];
const LENGTHS = [5, 10, 15];

const PAGE_CHANGELOG: ChangelogEntry[] = [
  {
    version: 'v1.11.1',
    date: '2026-12-29',
    changes: [
      'Opraveno bíč → bič, zímoviště → zimoviště, lipový (krátké i) a infinitiv třpytit se.',
      'Nahrazeny chybné tvary polyknout → polykat, ližička → limonáda, brzyký → získat, ozývěna → vyzývavý a opravena věta u slova rozbít.',
    ],
  },
  {
    version: 'v1.11.0',
    date: '2026-12-26',
    changes: [
      'Přidáno tlačítko Nápověda se seznamem vyjmenovaných slov pro danou souhlásku (bez prozrazení odpovědi).',
      'Opraven počet slov v zápisu v1.9.0 na 244 ověřených položek.',
    ],
  },
  {
    version: 'v1.10.6',
    date: '2026-12-23',
    changes: ['Odstraněny ukazatele Správně, Chyby a Série ze záhlaví cvičení.'],
  },
  {
    version: 'v1.10.5',
    date: '2026-12-22',
    changes: ['Napojeno grafické zobrazení fanfáry (banner + konfety) při 100 % úspěšnosti.'],
  },
  {
    version: 'v1.10.4',
    date: '2026-12-22',
    changes: ['Lokální fanfára nahrazena sdíleným voláním PortalCore.celebratePerfect() z core.js.'],
  },
  {
    version: 'v1.10.3',
    date: '2026-12-22',
    changes: [
      'Při dokončení celého cvičení bez jediné chyby (100 %) se přehraje fanfára přes Web Audio API.',
    ],
  },
  {
    version: 'v1.10.2',
    date: '2026-12-22',
    changes: [
      'Tlačítko „Vybrat vše“ zkráceno na „Vše“.',
      'Přidána délka testu 15 slov.',
      'Odstraněn přehled počtu slov v databázi u jednotlivých písmen.',
      'Polička s volbami i/y/í/ý je kompaktnější.',
      'Nápovědná věta pod doplňovaným slovem je celá v závorce.',
    ],
  },
  {
    version: 'v1.10.1',
    date: '2026-12-21',
    changes: ['Zpětný odkaz v hlavičce přejmenován z „Zpět na portál“ na „Domů“.'],
  },
  {
    version: 'v1.10.0',
    date: '2026-12-21',
    changes: [
      'Databáze slov (WORDS) vytažena do samostatného souboru vyjmenovana-words.js a aplikační logika do vyjmenovana-slova.js.',
    ],
  },
  {
    version: 'v1.9.5',
    date: '2026-12-21',
    changes: [
      'Odstraněna nevhodná a nesmyslná slovní spojení (např. koberec tlumí kroky, sigál, zimřík, pilát, lištivý leták a nesouladné nápovědy).',
    ],
  },
  {
    version: 'v1.9.4',
    date: '2026-12-21',
    changes: ['Ukazatele Správně, Chyby, Série a přehled počtu slov zarovnány vlevo.'],
  },
  {
    version: 'v1.9.3',
    date: '2026-12-21',
    changes: [
      'Opraven chybějící podtržítko ve větě u položky b_valý (bývalý zámek) a dalších vět bez mezery.',
    ],
  },
  {
    version: 'v1.9.2',
    date: '2026-12-21',
    changes: [
      'Opravena chyba zdvojeného samohláskového základu u položek ruzy_ňský, sý_rovka, sý_korka, sý_rový, vý_ří a žvý_kačka.',
    ],
  },
  {
    version: 'v1.9.1',
    date: '2026-12-21',
    changes: ['Nahrazena položka kopy_tní za ověřený tvar kop_tka (příbuzné ke slovu kopyto).'],
  },
  {
    version: 'v1.9.0',
    date: '2026-12-21',
    changes: [
      'Odstraněna duplicita v databázi slov u písmena Z a po vyčištění dat ověřeno celkem 244 položek.',
      'Pod ukazateli Správně, Chyby a Série doplněn přehled počtu slov v databázi u každého písmena v závorce.',
    ],
  },
  {
    version: 'v1.8.0',
    date: '2026-12-21',
    changes: [
      'Doplněny chytáky, odvozeniny a předponové tvary u všech souhlásek (celkem 256 položek).',
    ],
  },
  {
    version: 'v1.7.0',
    date: '2026-12-21',
    changes: [
      'Vyčištěna slovní zásoba: odstraněny sporné/vymyšlené tvary (např. b_ciklový, s_gál, z_č, v_rba).',
      'Sjednoceno na 30 ověřených položek u každého písmena (celkem 210 slov).',
    ],
  },
  {
    version: 'v1.6.0',
    date: '2026-12-21',
    changes: [
      'Ke každému písmenu přidáno 20 slov (celkem 219 položek).',
      'Kontrola a oprava nesouladů ve slovní zásobě (včetně býval / bývalo).',
    ],
  },
  {
    version: 'v1.5.0',
    date: '2026-12-21',
    changes: [
      'Tlačítko „Vše“ přejmenováno na „Vybrat vše“.',
      'Přidána volba délky cvičení (5 nebo 10 slov) a závěrečné vyhodnocení.',
      'Odstraněno tlačítko Nápověda.',
      'V nadpisu se zobrazují pouze vybraná písmena (bez závorek a počtu slov).',
    ],
  },
  {
    version: 'v1.4.0',
    date: '2026-12-21',
    changes: [
      'Přidán vlastní changelog podstránky Vyjmenovaná slova.',
      'Úprava formátu počtu slov v informačním řádku.',
    ],
  },
  {
    version: 'v1.3.0',
    date: '2026-12-21',
    changes: ['Odstraněno ovládání velikosti písma z hlavičky podstránky.'],
  },
  {
    version: 'v1.2.0',
    date: '2026-12-21',
    changes: ['Vícenásobný výběr souhlásek (B, L, M, P, S, V, Z) a tlačítko Vše.'],
  },
  {
    version: 'v1.1.0',
    date: '2026-12-21',
    changes: [
      'Výrazný nadpis v hlavičce a rozšíření slovní zásoby na 79 ověřených položek s nápovědami.',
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

const buildQueue = (consSet: Set<ConsKey>, len: number): VyjmWord[] => {
  const pool = VYJM_WORDS.filter((w) => consSet.has(w.cons));
  if (!pool.length) return [];
  const queue: VyjmWord[] = [];
  while (queue.length < len) {
    const batch = shuffle(pool);
    for (const w of batch) {
      if (queue.length < len) queue.push(w);
    }
  }
  return queue;
};

const CONS_RULES: Record<ConsKey, string> = {
  B: 'Vyjmenovaná slova po B: být, bydlit, obyvatel, byt, příbytek, nábytek, dobytek, obyčej, bystrý, bylina, kobyla, býk, Přibyslav. Přemýšlej, zda je slovo příbuzné k některému z nich.',
  L: 'Vyjmenovaná slova po L: slyšet, mlýn, blýskat se, polykat, plynout, plýtvat, vzlykat, lysý, lýtko, lýko, lyže, pelyněk, plyš.',
  M: 'Vyjmenovaná slova po M: my, mýt, myslit, mýlit se, hmyz, myš, hlemýžď, mýtit, zamykat, smýkat, dmýchat, chmýří, nachomýtnout se, mýto, mykat, mys.',
  P: 'Vyjmenovaná slova po P: pýcha, pytel, pysk, netopýr, slepýš, pyl, kopyto, klopýtat, třpytit se, zpytovat, pykat, pýr, pýřit se, čepýřit se.',
  S: 'Vyjmenovaná slova po S: syn, sytý, sýr, syrový, sychravý, usychat, sýkora, sýček, sysel, syčet, sypat.',
  V: 'Vyjmenovaná slova po V: vy, vysoký, výt, výskat, zvykat, žvýkat, vydra, výr, vyžle, povyk, výheň a slova s předponou vy-/vý-.',
  Z: 'Vyjmenovaná slova po Z: brzy, jazyk, nazývat se, Ruzyně.',
};

export function VyjmenovanaSlovaApp({
  modalOpen,
  gradeLabel,
  onBack,
  onResult,
  onMistake,
  onOpenChangelog,
  onOpenPrivacy,
}: VyjmenovanaSlovaAppProps) {
  const [initialPrefs] = useState(() => {
    const pref = getAppPref('cz_vyjmenovana');
    const validCons = Array.isArray(pref.consonants)
      ? pref.consonants.filter((c): c is ConsKey => ALL_CONSONANTS.includes(c as ConsKey))
      : [];
    const savedCons = validCons.length > 0 ? new Set(validCons) : new Set(ALL_CONSONANTS);
    const savedLen = pref.length && LENGTHS.includes(pref.length) ? pref.length : 5;
    return { cons: savedCons, length: savedLen };
  });
  const [selectedCons, setSelectedCons] = useState<Set<ConsKey>>(initialPrefs.cons);
  const [sessionLength, setSessionLength] = useState(initialPrefs.length);
  const [queue, setQueue] = useState<VyjmWord[]>(() =>
    buildQueue(initialPrefs.cons, initialPrefs.length)
  );
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<WordResult[]>([]);
  const [chosen, setChosen] = useState<AnsKey | null>(null);
  const [answered, setAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showFanfareBanner, setShowFanfareBanner] = useState(false);

  const selectedLabel = (() => {
    const list = ALL_CONSONANTS.filter((c) => selectedCons.has(c));
    return list.length ? list.join(', ') : 'Žádné písmeno';
  })();

  const startSession = useCallback(
    (nextCons: Set<ConsKey> = selectedCons, nextLen: number = sessionLength, persist = true) => {
      setSelectedCons(nextCons);
      setSessionLength(nextLen);
      if (persist) {
        saveAppPref('cz_vyjmenovana', {
          consonants: ALL_CONSONANTS.filter((c) => nextCons.has(c)),
          length: nextLen,
        });
      }
      setQueue(buildQueue(nextCons, nextLen));
      setIndex(0);
      setResults([]);
      setChosen(null);
      setAnswered(false);
      setShowHint(false);
      setFinished(false);
      setShowFanfareBanner(false);
    },
    [selectedCons, sessionLength]
  );

  const checkChoice = useCallback(
    (val: AnsKey) => {
      if (answered || finished || !queue.length) return;
      const item = queue[index];
      const isCorrect = val === item.ans;
      setAnswered(true);
      setChosen(val);
      setResults((prev) => [...prev, { item, chosen: val, isCorrect }]);
      onResult('cz_vyjmenovana', isCorrect);
      if (!isCorrect && onMistake) {
        onMistake({
          appId: 'cz_vyjmenovana',
          subtitle: `(${item.sentence})`,
          prompt: `${item.before}_${item.after}`,
          answer: item.ans,
          explain: `${item.before}${item.ans}${item.after}. ${item.hint}`,
          options: CHOICES,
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
      } else if (!answered && !finished) {
        const k = e.key.toLowerCase();
        if (k === 'i' || k === 'y' || k === 'í' || k === 'ý') {
          checkChoice(k);
        } else if (['1', '2', '3', '4'].includes(e.key)) {
          const opt = CHOICES[Number(e.key) - 1];
          if (opt) {
            e.preventDefault();
            checkChoice(opt);
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, finished, answered, startSession, handleNext, checkChoice]);

  const allSelected = ALL_CONSONANTS.every((c) => selectedCons.has(c));
  const current = queue[index];
  const fullWord = current ? `${current.before}${current.ans}${current.after}` : '';
  const isCurrentCorrect = current && chosen === current.ans;

  const total = results.length;
  const correctCount = results.filter((r) => r.isCorrect).length;
  const pct = total ? Math.round((correctCount / total) * 100) : 0;

  let verdict = 'Ještě to chce potrénovat – zkus cvičení zopakovat.';
  if (pct === 100) verdict = 'Výborně! Všechna slova máš bez jediné chyby.';
  else if (pct >= 80) verdict = 'Skvělá práce! Většinu slov už máš jistou.';
  else if (pct >= 50) verdict = 'Dobrý základ, mrkni na slova označená jako Chyba.';

  return (
    <>
      <header className="header-top">
        <div className="header-brand-row">
          <button type="button" className="brand" onClick={onBack}>
            ← Domů
          </button>
          <h1 className="app-title">
            📖 Vyjmenovaná slova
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
            <div className="consonant-panel" role="group" aria-label="Výběr souhlásek k procvičování">
              <button
                type="button"
                className={`cons-btn${allSelected ? ' active' : ''}`}
                aria-pressed={allSelected}
                onClick={() => {
                  const next = allSelected ? new Set<ConsKey>() : new Set<ConsKey>(ALL_CONSONANTS);
                  startSession(next, sessionLength);
                }}
              >
                Vše
              </button>
              <span className="cons-divider" aria-hidden="true" />
              {ALL_CONSONANTS.map((c) => {
                const active = selectedCons.has(c);
                return (
                  <button
                    key={c}
                    type="button"
                    className={`cons-btn${active ? ' active' : ''}`}
                    aria-pressed={active}
                    onClick={() => {
                      const next = new Set(selectedCons);
                      if (next.has(c)) next.delete(c);
                      else next.add(c);
                      startSession(next, sessionLength);
                    }}
                  >
                    {c}
                  </button>
                );
              })}
            </div>

            <div className="length-panel" role="group" aria-label="Délka cvičení">
              <span className="length-label">Délka:</span>
              {LENGTHS.map((len) => (
                <button
                  key={len}
                  type="button"
                  className={`len-btn${sessionLength === len ? ' active' : ''}`}
                  onClick={() => startSession(selectedCons, len)}
                >
                  {len} slov
                </button>
              ))}
            </div>
          </div>
        </div>

        <section className="exercise-card">
          {!finished ? (
            <div>
              <div className="exercise-meta">{selectedLabel}</div>

              {!current ? (
                <>
                  <div className="progress-text">Vyber alespoň jedno písmeno</div>
                  <div className="word-prompt">—</div>
                  <div className="context-sentence">
                    Kliknutím na B, L, M, P, S, V nebo Z zvol písmena k procvičování (nebo klikni na
                    Vše).
                  </div>
                </>
              ) : (
                <>
                  <div className="progress-text">
                    Slovo {index + 1} / {queue.length}
                  </div>
                  <div className="word-prompt">
                    {current.before}
                    <span
                      className={`blank${
                        answered ? (isCurrentCorrect ? ' ok' : ' err') : ''
                      }`}
                    >
                      {answered ? current.ans : '_'}
                    </span>
                    {current.after}
                  </div>
                  <div className="context-sentence">({current.sentence})</div>
                </>
              )}

              <div className="choice-row">
                {CHOICES.map((val) => {
                  let cls = 'choice-btn';
                  if (answered && current) {
                    if (val === current.ans) cls += ' correct';
                    else if (val === chosen && !isCurrentCorrect) cls += ' wrong';
                  }
                  return (
                    <button
                      key={val}
                      type="button"
                      className={cls}
                      disabled={!current || answered}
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
                  disabled={!current || !answered}
                  onClick={handleNext}
                >
                  {current && index === queue.length - 1 ? 'Vyhodnotit' : 'Další slovo'}
                </button>
                {current && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowHint((h) => !h)}
                  >
                    {showHint ? 'Skrýt nápovědu' : 'Nápověda'}
                  </button>
                )}
              </div>

              {showHint && current && (
                <div className="hint-box show">{CONS_RULES[current.cons]}</div>
              )}

              {answered && current && (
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
                Tip: Klávesy <strong>1–4</strong> nebo <strong>I / Y / Í / Ý</strong> vybírají
                odpověď, <strong>Enter</strong> nebo <strong>Mezerník</strong> posouvá na další
                slovo.
              </div>
            </div>
          ) : (
            <div className="summary-box show">
              <div className="summary-header">
                <div className="exercise-meta">{selectedLabel}</div>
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
                {results.map((r, i) => {
                  const full = `${r.item.before}${r.item.ans}${r.item.after}`;
                  const wrongWord = `${r.item.before}${r.chosen}${r.item.after}`;
                  return (
                    <div className="summary-item" key={i}>
                      <div>
                        <strong>
                          {i + 1}. {full}
                        </strong>{' '}
                        <span className="summary-meta">({r.item.cons})</span>
                        {!r.isCorrect && (
                          <div className="summary-wrong">
                            Tvoje volba: {wrongWord}
                          </div>
                        )}
                      </div>
                      <span className={`summary-badge ${r.isCorrect ? 'ok' : 'err'}`}>
                        {r.isCorrect ? 'Správně' : 'Chyba'}
                      </span>
                    </div>
                  );
                })}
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
