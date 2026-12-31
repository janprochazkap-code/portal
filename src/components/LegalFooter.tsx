import { useEffect, useRef, useState } from 'react';
import {
  CHANGELOG,
  ChangelogEntry,
  PortalStorageState,
  STORAGE_KEY,
} from '../utils/portalCore';

export type LegalTab =
  | 'all'
  | 'autor'
  | 'gdpr'
  | 'ai'
  | 'cookies'
  | 'podminky'
  | 'licence'
  | 'pristupnost'
  | 'changelog';

export const LEGAL_UPDATED_DATE = '31. 12. 2026';

const TABS: { key: LegalTab; label: string }[] = [
  { key: 'all', label: 'Vše' },
  { key: 'autor', label: 'Autor' },
  { key: 'gdpr', label: 'GDPR' },
  { key: 'ai', label: 'AI' },
  { key: 'cookies', label: 'Cookies & data' },
  { key: 'podminky', label: 'Podmínky' },
  { key: 'licence', label: 'Licence' },
  { key: 'pristupnost', label: 'Přístupnost' },
  { key: 'changelog', label: 'Changelog' },
];

const OPEN_SOURCE_LICENSES: { name: string; version: string; license: string; note: string }[] = [
  { name: 'React & React DOM', version: '19.3.1', license: 'MIT', note: 'Uživatelské rozhraní' },
  { name: 'Vite', version: '8.4.6', license: 'MIT', note: 'Vývojový server a build' },
  { name: '@vitejs/plugin-react', version: '6.4.0', license: 'MIT', note: 'Podpora Reactu pro Vite' },
  { name: 'Tailwind CSS', version: '4.3.5', license: 'MIT', note: 'CSS utility framework' },
  { name: '@tailwindcss/vite', version: '4.3.5', license: 'MIT', note: 'Integrace Tailwindu do Vite' },
  { name: 'vite-plugin-pwa (Workbox)', version: '2.0.0', license: 'MIT', note: 'PWA manifest a offline cache' },
  { name: 'Autoprefixer', version: '10.7.1', license: 'MIT', note: 'CSS prefixy' },
  { name: 'TypeScript', version: '7.1.2', license: 'Apache-2.0', note: 'Typová kontrola' },
  { name: 'tsx', version: '4.23.16', license: 'MIT', note: 'Spouštění TS skriptů při vývoji' },
];

interface LegalFooterProps {
  isOpen: boolean;
  activeTab: LegalTab;
  portalState: PortalStorageState;
  pageChangelog?: ChangelogEntry[] | null;
  pageLabel?: string;
  hasMobileBottomNav?: boolean;
  onOpen: (tab?: LegalTab) => void;
  onSelectTab: (tab: LegalTab) => void;
  onClose: () => void;
  onResetAllData: () => void;
}

function getStorageSummary(state: PortalStorageState) {
  let hasKey = false;
  let byteSize = 0;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== null) {
      hasKey = true;
      byteSize = new Blob([raw]).size;
    }
  } catch {
    // ignore storage access issues
  }

  const statsAppsCount = Object.values(state.stats || {}).reduce(
    (sum, byApp) => sum + Object.keys(byApp || {}).length,
    0
  );
  const mistakesCount = (state.mistakes || []).length;
  const completedDaysSet = new Set<string>([
    ...(state.dailyChallenge?.completedDays || []),
    ...Object.keys(state.dailyChallenge?.completedByDay || {}),
  ]);
  const completedDaysCount = completedDaysSet.size;
  const appPrefsCount = Object.keys(state.appPrefs || {}).length;
  const totalItems = statsAppsCount + mistakesCount + completedDaysCount + appPrefsCount;

  const formattedSize =
    byteSize >= 1024 ? `${(byteSize / 1024).toFixed(1).replace('.', ',')} kB` : `${byteSize} B`;

  return {
    hasKey,
    formattedSize,
    statsAppsCount,
    mistakesCount,
    completedDaysCount,
    appPrefsCount,
    totalItems,
  };
}

export function LegalFooter({
  isOpen,
  activeTab,
  portalState,
  pageChangelog,
  pageLabel,
  hasMobileBottomNav = false,
  onOpen,
  onSelectTab,
  onClose,
  onResetAllData,
}: LegalFooterProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setConfirmReset(false);
      return;
    }
    setResetDone(false);
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.scrollTop = 0;
    }
  }, [activeTab, isOpen]);

  const show = (tab: Exclude<LegalTab, 'all'>) => activeTab === 'all' || activeTab === tab;
  const summary = getStorageSummary(portalState);
  const showSeparatePageChangelog = Boolean(
    pageChangelog && pageChangelog.length > 0 && pageChangelog !== CHANGELOG
  );

  const handleConfirmDelete = () => {
    onResetAllData();
    setConfirmReset(false);
    setResetDone(true);
  };

  return (
    <>
      <footer className={`footer legal-footer${hasMobileBottomNav ? ' has-mobile-nav' : ''}`}>
        <div className="legal-footer-links">
          <span className="legal-footer-version" id="appVersion">
            {CHANGELOG[0].version}
          </span>
          <span aria-hidden="true">·</span>
          <a
            href="#autor"
            onClick={(e) => {
              e.preventDefault();
              onOpen('autor');
            }}
          >
            Autor
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="#gdpr"
            onClick={(e) => {
              e.preventDefault();
              onOpen('gdpr');
            }}
          >
            GDPR
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="#ai"
            onClick={(e) => {
              e.preventDefault();
              onOpen('ai');
            }}
          >
            AI
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="#cookies"
            onClick={(e) => {
              e.preventDefault();
              onOpen('cookies');
            }}
          >
            Cookies &amp; data
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="#podminky"
            onClick={(e) => {
              e.preventDefault();
              onOpen('podminky');
            }}
          >
            Podmínky
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="#licence"
            onClick={(e) => {
              e.preventDefault();
              onOpen('licence');
            }}
          >
            Licence
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="#pristupnost"
            onClick={(e) => {
              e.preventDefault();
              onOpen('pristupnost');
            }}
          >
            Přístupnost
          </a>
          <span aria-hidden="true">·</span>
          <a
            href="#changelog"
            onClick={(e) => {
              e.preventDefault();
              onOpen('changelog');
            }}
          >
            Changelog
          </a>
        </div>
        <div className="legal-footer-copy">© 2026 Jan Procházka</div>
      </footer>

      <div
        className={`modal-backdrop${isOpen ? ' open' : ''}`}
        id="legalModal"
        aria-hidden={!isOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          ref={modalRef}
          className="modal legal-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legalModalHeading"
        >
          <div className="modal-header legal-modal-header">
            <div>
              <h3 id="legalModalHeading">Právní informace, GDPR, AI a Changelog</h3>
              <p className="legal-modal-sub">
                Verze {CHANGELOG[0].version} · Aktualizace právních informací: {LEGAL_UPDATED_DATE}
              </p>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Zavřít dialog právních informací"
            >
              &times;
            </button>
          </div>

          <div className="legal-tabs" role="tablist" aria-label="Sekce právních informací">
            {TABS.map((t) => {
              const selected = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`legal-tab${selected ? ' active' : ''}`}
                  onClick={() => {
                    setConfirmReset(false);
                    onSelectTab(t.key);
                  }}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="legal-modal-body" role="tabpanel">
            {show('autor') && (
              <section className="info-section" id="legal-autor">
                <h4>1. Autor a provozovatel</h4>
                <ul>
                  <li>
                    <strong>Jméno:</strong> Jan Procházka
                  </li>
                  <li>
                    <strong>Právní postavení:</strong> fyzická osoba — nepodnikatel (projekt není
                    provozován v rámci podnikání, bez IČO a DIČ)
                  </li>
                  <li>
                    <strong>Kontaktní e-mail:</strong> zatím neuveden (bude doplněn před případným
                    veřejným spuštěním v EU)
                  </li>
                  <li>
                    <strong>Obchodní režim:</strong> aplikace nenabízí placené služby, předplatné,
                    reklamy ani uzavírání spotřebitelských smluv.
                  </li>
                </ul>
              </section>
            )}

            {show('gdpr') && (
              <section className="info-section" id="legal-gdpr">
                <h4>2. GDPR a ochrana osobních údajů</h4>
                <p>
                  Zpracování procvičování a ukládání výsledků běží lokálně v prohlížeči. Aplikace
                  nevyžaduje účet ani registraci, neobsahuje formuláře pro zadávání osobních údajů,
                  nevyužívá analytiku, reklamy ani externí API a neodesílá vaše výsledky na žádný
                  server provozovatele. Je vhodná i pro děti bez nutnosti registrace.
                </p>
                <p>
                  Aplikace nezpracovává fotografie, soubory nahrané uživatelem, metadata EXIF/GPS
                  ani biometrické či jiné zvláštní kategorie údajů (čl. 9 GDPR).
                </p>
                <p>
                  <strong>Požadavky třetích stran při načtení webu:</strong> stránky nepoužívají
                  externí fonty, CDN ani sledovací skripty (všechna písma jsou systémová a ikony
                  jsou emoji nebo vlastní SVG). Jediným externím subjektem při doručení webu může
                  být poskytovatel hostingu <strong>GitHub Pages</strong> (společnost{' '}
                  <strong>GitHub, Inc.</strong>), který při běžném HTTP požadavku zpracovává
                  technické údaje nezbytné pro přenos a zabezpečení (např. IP adresu, čas přístupu
                  a typ prohlížeče). Může přitom docházet k přenosu do USA na základě standardních
                  smluvních doložek či rámce EU–US Data Privacy Framework. Podrobnosti jsou v{' '}
                  <a
                    href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    zásadách ochrany soukromí GitHubu
                  </a>
                  .
                </p>
                <p>
                  <strong>Sdílená zařízení a práva subjektů údajů:</strong> aplikace neumožňuje
                  zakládat uživatelské profily ani vkládat údaje třetích osob (provozovatel k
                  lokálním datům nemá přístup). Podle čl. 15–22 GDPR máte právo na přístup, opravu,
                  výmaz, omezení zpracování, přenositelnost a námitku; lokální data můžete kdykoli
                  okamžitě smazat v sekci{' '}
                  <a
                    href="#cookies"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectTab('cookies');
                    }}
                  >
                    Cookies &amp; data
                  </a>
                  . Dozorovým úřadem v ČR je{' '}
                  <a href="https://www.uoou.cz" target="_blank" rel="noopener noreferrer">
                    Úřad pro ochranu osobních údajů (uoou.cz)
                  </a>
                  .
                </p>
              </section>
            )}

            {show('ai') && (
              <section className="info-section" id="legal-ai">
                <h4>3. Informace o AI (transparentnost dle EU AI Act)</h4>
                <p>
                  Aplikace <strong>za běhu nevyužívá žádné AI modely</strong> — neběží v ní lokální
                  WASM/ML modely, chatboty ani cloudová či placená AI API (žádná placená AI služba
                  není aktivní).
                </p>
                <p>
                  Část zdrojového kódu a textů zadání vznikla během vývoje za pomoci nástrojů umělé
                  inteligence a byla následně upravena a automaticky zkontrolována. Cvičení mají
                  výhradně pomocný vzdělávací charakter, mohou i přes kontroly obsahovat drobné
                  chyby nebo nepřesnosti a u důležitého učiva se doporučuje lidský dohled (rodič
                  nebo učitel).
                </p>
              </section>
            )}

            {show('cookies') && (
              <section className="info-section" id="legal-cookies">
                <h4>4. Cookies a lokální úložiště (ePrivacy)</h4>
                <p>
                  Aplikace <strong>nepoužívá žádné cookies</strong> (<code>document.cookie</code>),{' '}
                  <code>sessionStorage</code> ani databázi <code>IndexedDB</code>. Pro offline režim
                  a rychlejší načítání ukládá PWA Service Worker (Workbox) do mezipaměti prohlížeče
                  pouze statické soubory aplikace (kód, styly, ikony) bez osobních údajů.
                </p>
                <p>
                  Veškeré uživatelské předvolby a výsledky jsou uloženy výhradně v{' '}
                  <code>localStorage</code> pod jediným klíčem{' '}
                  <code>{STORAGE_KEY}</code> (obsahuje velikost písma, barevný motiv, ztlumení
                  zvuku, zvolený předmět/ročník, předvolby cvičení, statistiky, seznam chyb pro
                  Reparát a stav Denní Hry).
                </p>

                <div className="legal-storage-box">
                  <div className="legal-storage-title">
                    Aktuálně uloženo v tomto prohlížeči:{' '}
                    <strong>
                      {summary.hasKey ? `${summary.totalItems} položek (${summary.formattedSize})` : '0 položek'}
                    </strong>
                  </div>
                  <div className="legal-storage-meta">
                    Cvičení se statistikou: {summary.statsAppsCount} · Chyby v Reparátu:{' '}
                    {summary.mistakesCount} · Splněné dny Denní Hry: {summary.completedDaysCount} ·
                    Nastavení cvičení: {summary.appPrefsCount}
                  </div>
                </div>

                {resetDone && (
                  <div className="privacy-done" role="status" aria-live="polite">
                    Všechna uložená data aplikace (<code>{STORAGE_KEY}</code>) byla z tohoto
                    prohlížeče smazána.
                  </div>
                )}

                {confirmReset ? (
                  <div className="privacy-confirm" role="alert">
                    <p>
                      Opravdu chceš smazat všechny statistiky, sérii, rekord a splněné dny Denní
                      Hry, uložené chyby v Reparátu i veškeré nastavení (písmo, motiv, zvuk, filtry
                      a volby cvičení)? Tuto akci nelze vrátit.
                    </p>
                    <div className="privacy-actions">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleConfirmDelete}
                      >
                        Ano, smazat vše
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setConfirmReset(false)}
                      >
                        Zrušit
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="privacy-actions">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setResetDone(false);
                        setConfirmReset(true);
                      }}
                    >
                      Smazat uložená data aplikace
                    </button>
                  </div>
                )}
              </section>
            )}

            {show('podminky') && (
              <section className="info-section" id="legal-podminky">
                <h4>5. Podmínky použití a omezení odpovědnosti</h4>
                <p>
                  Aplikace je poskytována bezplatně ve stavu <strong>„tak jak je“</strong> jako
                  neoficiální vzdělávací pomůcka bez záruky nepřetržité dostupnosti, úplnosti nebo
                  bezchybnosti obsahu.
                </p>
                <p>
                  Provozovatel nenese odpovědnost za škody vzniklé v souvislosti s použitím
                  aplikace, za případnou ztrátu lokálních statistik při vyčištění prohlížeče ani za
                  drobné věcné chyby v zadáních. Aplikace nepracuje s uživatelskými soubory; pro
                  přípravu na zkoušky si látku ověřujte také v oficiálních učebnicích.
                </p>
              </section>
            )}

            {show('licence') && (
              <section className="info-section" id="legal-licence">
                <h4>6. Autorská práva a licence třetích stran</h4>
                <p>
                  © 2026 Jan Procházka. Vlastní obsah, grafika SVG a texty cvičení jsou součástí
                  projektu Školní Portál. Aplikace nepoužívá externí fotografie ani externí fonty
                  (používá systémové fonty a emoji).
                </p>
                <p>Hlavní open-source knihovny a jejich licence (dle <code>package.json</code>):</p>
                <div className="legal-table-wrap">
                  <table className="legal-license-table">
                    <thead>
                      <tr>
                        <th>Knihovna</th>
                        <th>Verze</th>
                        <th>Licence</th>
                        <th>Účel</th>
                      </tr>
                    </thead>
                    <tbody>
                      {OPEN_SOURCE_LICENSES.map((lib) => (
                        <tr key={lib.name}>
                          <td>{lib.name}</td>
                          <td>{lib.version}</td>
                          <td>{lib.license}</td>
                          <td>{lib.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {show('pristupnost') && (
              <section className="info-section" id="legal-pristupnost">
                <h4>7. Přístupnost</h4>
                <ul>
                  <li>
                    <strong>Ovládání klávesnicí:</strong> ve kvízech fungují klávesy{' '}
                    <code>1–4</code> (výběr odpovědi), <code>Enter</code> a <code>Mezerník</code>{' '}
                    (ověřit / další úloha), ve Vyjmenovaných slovech také <code>I / Y / Í / Ý</code>{' '}
                    a v dialozích klávesa <code>Esc</code> (zavřít).
                  </li>
                  <li>
                    <strong>Čitelnost a kontrast:</strong> přepínání velikosti písma{' '}
                    <code>A− / A+</code> (75–120 %) a režimy vzhledu <em>Světlý / Tmavý / Systém</em>.
                  </li>
                  <li>
                    <strong>Asistivní technologie:</strong> dialogy, záložky, chybové hlášky a
                    vyhodnocení využívají sémantické role a ARIA atributy (<code>role="dialog"</code>,{' '}
                    <code>role="tablist"</code>, <code>role="status"</code>,{' '}
                    <code>aria-live="polite"</code>, popisky vstupních polí).
                  </li>
                </ul>
              </section>
            )}

            {show('changelog') && (
              <section className="info-section" id="legal-changelog">
                <h4>8. Changelog</h4>
                <p className="info-meta">
                  Aktuální verze: <strong>{CHANGELOG[0].version}</strong> · Poslední aktualizace
                  právních informací: {LEGAL_UPDATED_DATE}
                </p>

                {showSeparatePageChangelog && pageChangelog && (
                  <div className="legal-subchangelog">
                    <h5>Historie změn — {pageLabel || 'aktuální cvičení'}</h5>
                    {pageChangelog.map((item) => (
                      <div className="changelog-item" key={`page-${item.version}`}>
                        <strong>{item.version}</strong>{' '}
                        <span className="changelog-date">({item.date})</span>
                        <ul>
                          {item.changes.map((c, idx) => (
                            <li key={idx}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {showSeparatePageChangelog && (
                  <h5 className="legal-subchangelog-heading">Historie změn — Školní Portál</h5>
                )}

                {CHANGELOG.map((item) => (
                  <div className="changelog-item" key={item.version}>
                    <strong>{item.version}</strong>{' '}
                    <span className="changelog-date">({item.date})</span>
                    <ul>
                      {item.changes.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            )}
          </div>

          <div className="legal-note">
            Tento přehled má informativní charakter a nenahrazuje individuální právní poradenství.
          </div>
        </div>
      </div>
    </>
  );
}
