export interface ChangelogEntry {
  version: string;
  date: string;
  changes: string[];
}

export type GradeKey = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'ostatni';

export interface PortalAppItem {
  id: string;
  subject: Exclude<SubjectKey, 'all'>;
  grade: GradeKey;
  title: string;
  desc: string;
  url: string;
  ready: boolean;
}

export type SubjectKey =
  | 'all'
  | 'matematika'
  | 'cestina'
  | 'anglictina'
  | 'prvouka'
  | 'zemepis'
  | 'dejepis'
  | 'fyzika'
  | 'chemie'
  | 'prirodopis'
  | 'informatika';

interface DailyBucket {
  ok: number;
  err: number;
}

interface AppStats {
  total: DailyBucket;
  daily: Record<string, DailyBucket>;
}

export interface PortalMistake {
  id: string;
  appId: string;
  appTitle: string;
  subtitle?: string;
  prompt: string;
  answer: string;
  explain?: string;
  options?: string[];
  compareMode?: 'number' | 'text-ci' | 'choice' | 'fraction' | 'time';
  clock?: { hour: number; minute: number };
  flagCode?: string;
  ts: number;
}

export interface DailyCompletedSnapshot {
  gradeFilter: 'all' | GradeKey;
  taskIds: string[];
}

export interface DailyChallengeRecord {
  completedDays: string[];
  bestStreak: number;
  lastCelebratedDay?: string;
  completedByDay?: Record<string, DailyCompletedSnapshot>;
}

export interface DailyTaskStatus {
  app: PortalAppItem;
  answered: number;
  goal: number;
  done: boolean;
}

export interface DailyChallengeSummary {
  dateKey: string;
  gradeFilter: 'all' | GradeKey;
  tasks: DailyTaskStatus[];
  doneCount: number;
  totalCount: number;
  allDoneToday: boolean;
  currentStreak: number;
  bestStreak: number;
  totalCompletedDays: number;
}

export interface AppPreference {
  mode?: string;
  length?: number;
  consonants?: string[];
  tables?: number[];
  maxResult?: number;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface BadgeItem {
  id: string;
  icon: string;
  title: string;
  desc: string;
  earned: boolean;
  progressText?: string;
}

export interface WeakSpotItem {
  app: PortalAppItem;
  ok: number;
  err: number;
  total: number;
  rate: number;
}

export interface PortalStorageState {
  scale: number;
  profile: string;
  activeSubject?: SubjectKey;
  gradeFilter?: 'all' | GradeKey;
  soundMuted?: boolean;
  theme?: ThemeMode;
  appPrefs?: Record<string, AppPreference>;
  stats: Record<string, Record<string, AppStats>>;
  mistakes: PortalMistake[];
  dailyChallenge: DailyChallengeRecord;
}

export interface SummaryStats {
  today: { ok: number; err: number; rate: number };
  total: { ok: number; err: number; rate: number };
}

export const STORAGE_KEY = 'skolni_portal_data_v1';
export const DAILY_TASK_GOAL = 5;

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: 'v1.8.6',
    date: '2027-01-01',
    changes: [
      'Násobení a dělení: cvičení přesunuto ze 4. ročníku do 3. ročníku.',
      'Násobení a dělení: v režimu „Vše“ se u násobení generuje malá násobilka včetně nuly (0–10), u dělení se nula nepoužívá ani jako dělenec, ani jako dělitel (1–10). Při částečném výběru jsou oba činitelé i dělitel s výsledkem dělení vždy jen ze zaškrtnutých čísel (+ vždy 1, 2, 3).',
      'Po dokončení jakéhokoli cvičení (včetně Reparátu) s alespoň jednou chybou zazní místo fanfáry nová jemná melodie značící chybu (respektuje ztlumení zvuku).',
    ],
  },
  {
    version: 'v1.8.5',
    date: '2027-01-01',
    changes: [
      'Sčítání a odčítání: druhý sčítanec i menšitel se nyní řídí filtrem čísel (při „Vše“ rozsah 0–10, při částečném výběru vybraná čísla včetně 10 + vždy 1, 2, 3). První číslo není filtrem omezeno a výsledek zůstává v rozsahu 0 až zvolené Max.',
    ],
  },
  {
    version: 'v1.8.4',
    date: '2027-01-01',
    changes: [
      'Vyjmenovaná slova: doplněna chybějící písmena před podtržítkem (_) v 21 nápovědných větách po B a L (např. b_t, b_dlí, b_tva, b_č, l_t, ul_ce).',
      'Vyjmenovaná slova: opravena délka i/í a y/ý u slov rozbitý, neslýchaný, kopýtka a jazýček, opravena věta u hmyzí a dublety milion/vízum/vitamin nahrazeny jednoznačnými slovy mince, vítr a vidlička.',
      'Rozšířen automatický audit (npm run audit) o kontrolu přítomnosti písmen před podtržítkem ve větě a o zachycení rozporů i/y/í/ý mezi odpovědí a nápovědou.',
    ],
  },
  {
    version: 'v1.8.3',
    date: '2026-12-31',
    changes: [
      'Přidána jednotná právní patička (LegalFooter) se záložkovým oknem (Autor, GDPR, AI, Cookies & data, Podmínky, Licence, Přístupnost, Changelog) napříč všemi obrazovkami, cvičeními i mobilním zobrazením.',
      'V sekci Cookies & data doplněn přesný přehled položek v localStorage (skolni_portal_data_v1), jejich velikost a bezpečné dvoukrokové smazání bez window.alert.',
      'Doplněno <meta name="author" content="Jan Procházka" /> v index.html, aktualizován přehled licencí třetích stran dle skutečně nainstalovaných balíčků a založen kořenový soubor CHANGELOG.md.',
      'Z podstránek odstraněny duplicitní patičky a staré modální dialogy; historie změn konkrétního cvičení se nově zobrazuje uvnitř záložky Changelog.',
    ],
  },
  {
    version: 'v1.8.2',
    date: '2026-12-30',
    changes: [
      'Opraveny překlepy, gramatika, vokalizace předložek a nekonzistence v otázkách a vysvětleních napříč předměty (např. rodištěm, prsty, Fotosyntéza, Na dotek, ke konzumentovi, k východu, rudolfinské, Most Legií, ve 2. punské válce, Athény, Octavianus Augustus, do zlata, Ve městě, klidová tepová frekvence, osobní rychlovlak).',
      'Upraveny nápovědy a zadání, které mohly prozrazovat správnou odpověď (Bouzov, Pernštejn, Čárka ve větě v Reparátu, písmeno V u Kraje Vysočina), a doplněny chybějící souhlásky ď/ť/ň a n do popisků kategorií.',
      'V Počítání do 20 má režim „Přes 10“ samostatné příklady s přechodem přes desítku; doplněna validace číselného vstupu v SessionExerciseApp, okamžité skrytí chyby při úpravě vstupu ve Zlomcích a sjednoceno zobrazování nápovědy po odpovědi.',
      'Opraveno skloňování v Denní Hře (všech 5+ úkolů), popisek hmyzu v Poznávačce, závorky ve vysvětlení lineárních rovnic, text pro celou hodinu a responzivní mřížky proti přetečení na úzkých displejích při zvětšení písma.',
    ],
  },
  {
    version: 'v1.8.1',
    date: '2026-12-29',
    changes: [
      'Opraveno přepínání her uvnitř už splněné Denní Hry při změně ročníku (např. na mobilu): pokud byl den dokončen ještě před zavedením uzamčení sady, nyní se původní hry správně uloží a při přepnutí ročníku se už nevymění.',
    ],
  },
  {
    version: 'v1.8.0',
    date: '2026-12-29',
    changes: [
      'Přidáno 8 nových cvičení (celkem 54): pro 1. ročník (Sčítání a odčítání do 20, Samohlásky a délka), 2. ročník (Porovnávání čísel do 100, Měkké a tvrdé souhlásky), 9. ročník (Lineární rovnice, Větné členy a souvětí) a kategorii Ostatní (Hrady a zámky ČR, Rekordy a zajímavosti ČR).',
      'Přidán přepínač ztlumení zvuku (fanfár) a tmavý režim (Světlý / Tmavý / Systém) s ukládáním do prohlížeče.',
      'Ve Statistikách nově přibyla sekce „Slabá místa“ s tlačítkem Procvičit a sekce „Odznaky a milníky“.',
      'Sjednoceny klávesové zkratky (1–4, Mezerník, Enter) a nápovědy ovládání napříč kvízy.',
      'Aplikace je nyní plnohodnotné PWA (instalace na plochu, návod pro iOS, offline režim a indikátor připojení) a náhledový obrázek og-image.jpg byl zmenšen z 350 kB na 27 kB.',
      'Uklizeny zbylé inline styly do CSS tříd pro jednotný vzhled ve světlém i tmavém režimu.',
    ],
  },
  {
    version: 'v1.7.6',
    date: '2026-12-29',
    changes: [
      'Dokončená Denní Hra se nyní uzamkne až do konce dne – změna ročníku ji už neresetuje a nadále ukazuje splněnou sadu úkolů i aktivní sérii.',
    ],
  },
  {
    version: 'v1.7.5',
    date: '2026-12-29',
    changes: [
      'Ročník hry se nyní zobrazuje v závorce přímo za jejím názvem (např. „Násobení a dělení (4. roč.)“) na mobilní kartě Denní Hry, na stránce Denní Hry, na kartách úloh i v hlavičce otevřené hry.',
      'Opraven styl nadpisu předmětu (.app-card-kicker) na mobilních zařízeních v přehledu Denní Hry.',
    ],
  },
  {
    version: 'v1.7.4',
    date: '2026-12-29',
    changes: [
      'Denní Hra se nyní řídí zvoleným ročníkem: při výběru konkrétního ročníku nabízí úkoly výhradně z něj (bez doplňování úloh z jiných ročníků, i když jich je v ročníku méně než 3).',
      'Vylepšeno rozmanité střídání předmětů pro ročníky bez matematiky či češtiny (např. 6. a 9. ročník) a doplněny správné stavy pro ročníky bez úloh (1. a 2. ročník).',
    ],
  },
  {
    version: 'v1.7.3',
    date: '2026-12-29',
    changes: [
      'Aktualizovány popisy v index.html (description, og:description, og:image:alt) pro všech 10 předmětů a 46 cvičení.',
      'Nasazení na GitHub Pages nyní automaticky doplňuje plnou https:// adresu pro og:image a twitter:image podle skutečné URL webu (actions/configure-pages).',
      'Ve vite.config.ts nahrazeno __dirname za import.meta.dirname a přidáno rozdělení buildu na menší balíčky (codeSplitting) – build je bez varování.',
    ],
  },
  {
    version: 'v1.7.2',
    date: '2026-12-29',
    changes: [
      'Kliknutím na procenta zvětšení písma (např. 110 %) se zobrazení na počítači i na mobilu rovnou vrátí zpět na 100 %.',
      'Vyjmenovaná slova: opraveno bíč → bič, zímoviště → zimoviště, lipový (i), třpytit se, neexistující tvary (polyknout → polykat, ližička → limonáda, brzyký → získat, ozývěna → vyzývavý) a věta u rozbít.',
      'Velká a zdvojená písmena: opravena zdvojená předpona nej- u položek nejjasnější, nejjemnější a největší (dříve vznikalo nejjj-/nejj-) a formulace u Karlova mostu.',
      'Pravopisný trenažér: opravena věta u zapomněl (Zase jsi doma…), stvořit, široko a upřesněna nápověda u z kopce.',
      'Rozšířen automatický audit o kontrolu shody nápovědy a odpovědi ve Vyjmenovaných slovech i kontrolu zdvojených písmen u předpony nej-.',
    ],
  },
  {
    version: 'v1.7.1',
    date: '2026-12-28',
    changes: [
      'Opraveno překrývání tlačítka Denní Hra se záložkou Vše v horní liště na počítači (přehledné rozdělení na řádek se značkou a řádek se všemi 11 předměty).',
      'Opraveno zobrazení nápovědy, zpětné vazby, tlačítek a závěrečné fanfáry u všech 19 nových kvízových cvičení.',
      'Vylepšen responzivní layout na telefonech (úzké hlavičky, škálování vlajek, zalamování dlouhých zadání a vyvážená mřížka ve filtru).',
      'Fyzikální převod teploty °C ↔ K používá přesnou hodnotu 273,15 a Jednotky dat rozlišují desítkové SI (1 kB = 1 000 B) i binární IEC (1 KiB = 1 024 B).',
      'Odstraněn nepoužitý náhledový obrázek z projektu.',
    ],
  },
  {
    version: 'v1.7.0',
    date: '2026-12-28',
    changes: [
      'Přidáno 23 nových procvičovacích her napříč 7 předměty: Angličtina (4), Zeměpis (4 vč. originálních vektorových SVG vlajek), Dějepis (3), Fyzika (3), Chemie (3), Přírodopis (3) a Informatika (3).',
      'Všechny nové úlohy mají vlastní původní obsah bez cizích obrázků a textů, fungují zcela offline v localStorage (GDPR) a jsou napojeny na Reparát, Statistiky i Denní Hru.',
      'Rozšířen automatický kontrolní audit o všechna nová data, převody jednotek, vzorečky i číselné soustavy.',
    ],
  },
  {
    version: 'v1.6.7',
    date: '2026-12-28',
    changes: [
      'Mobilní menu Filtr: uzamčeno rolování stránky na pozadí (včetně všech modálních oken) a omezeno přetečení dotykového rolování.',
      'Mobilní menu Filtr: hlavička i spodní lišta s tlačítkem „Potvrdit a zavřít“ jsou nyní napevno připnuté, takže jsou vždy viditelné.',
    ],
  },
  {
    version: 'v1.6.6',
    date: '2026-12-28',
    changes: [
      'Kompletní nastavení aplikace (velikost písma, zvolený předmět, ročník i volby režimů, délek a filtrů u jednotlivých cvičení) se nyní ukládá do localStorage.',
      'Do menu Filtr přidáno tlačítko „Obnovit výchozí nastavení“, které smaže pouze nastavení (statistiky, Reparát i Denní Hra zůstanou zachovány).',
    ],
  },
  {
    version: 'v1.6.5',
    date: '2026-12-28',
    changes: [
      'Mobilní verze: v tlačítku filtru vpravo nahoře je text „Filtr“ umístěn vlevo od ikonky.',
    ],
  },
  {
    version: 'v1.6.4',
    date: '2026-12-28',
    changes: [
      'Mobilní verze: odstraněn počet her u ročníků (v pásu filtrů i v nadpisech sekcí).',
      'Mobilní verze: tlačítko vpravo nahoře nyní zobrazuje text „Filtr“ místo velikosti písma.',
    ],
  },
  {
    version: 'v1.6.3',
    date: '2026-12-28',
    changes: [
      'Přidána pojistka proti překrytí dvou fanfár: pokud ještě dohrává fanfára ze cvičení, fanfára za splněnou Denní Hru počká na její doznění.',
      'Denní Hra má novou, delší a slavnostnější fanfáru (bohatší melodie s basem a závěrečným akordem).',
    ],
  },
  {
    version: 'v1.6.2',
    date: '2026-12-28',
    changes: [
      'Hodiny a čas a Reparát: chyby ze čtení analogového ciferníku se nyní ukládají do Reparátu i s obrázkem hodin; u intervalů se vyžaduje kladný počet minut (> 0).',
      'Denní Hra: fanfára za splnění celé denní sady se spustí až po návratu na Domů nebo Denní Hru (nepřekrývá se s fanfárou cvičení). Reset statistik nyní smaže i sérii, rekord a splněné dny Denní Hry.',
      'Český jazyk: v Koncovkách podst. jmen odstraněna neplatná volba „ý“, ve Velkých a zdvojených přidány kontrasty bez zdvojení a upřesněna skupina na švu předpony, v Čárce ve větě odstraněna nápověda v zadání, ve Spodobě znělosti nahrazeno knižní „jež“ slovem „věž“ a zkrácen popis karty.',
      'Úklid a sjednocení: odstraněn zbytkový náhledový modal, aktualizováno datum a text resetu v Ochraně soukromí, upřesněn limit „do 500“ v početních trenažérech, nápověda „Číslo bez jednotky“ v Obsahu a obvodu, popisek globálních dat Denní Hry ve Statistikách a rozšířen automatický audit o nová data češtiny.',
    ],
  },
  {
    version: 'v1.6.1',
    date: '2026-12-28',
    changes: [
      'Spodoba znělosti: opraveno 30 nápověd, které předem prozrazovaly odpověď, a upravena věta u slova „les“.',
      'Ú/Ů a Ě/JE: opraven neexistující tvar „větr“ na „větrný“.',
      'Reparát: po vymazání seznamu chyb se nyní vyprázdní i aktivní fronta, přidány klávesové zkratky 1–4, dlouhé věty se zobrazují pod sebou a nápověda už neopakuje zadání.',
      'Hodiny a čas: chybová hláška při neplatném vstupu zmizí hned při úpravě odpovědi.',
    ],
  },
  {
    version: 'v1.6.0',
    date: '2026-12-28',
    changes: [
      'Přidáno 7 nových cvičení pro Český jazyk: Ú/Ů a Ě/JE (3. roč.), Spodoba znělosti (3. roč.), Slovní druhy (4. roč.), Koncovky podst. jmen (4. roč.), Shoda podmětu (5. roč.), Velká a zdvojená písmena (5. roč.) a Čárka ve větě (7. roč.).',
      'Všechna nová cvičení využívají jednotný design, délku 5 / 10 / 15, nápovědu, klávesové zkratky, oslavu 100 % i automatické ukládání chyb do Reparátu.',
    ],
  },
  {
    version: 'v1.5.3',
    date: '2026-12-27',
    changes: [
      'Zkráceny popisky všech úloh na kartách a v seznamech pro přehlednější zobrazení při zachování čitelné velikosti písma.',
    ],
  },
  {
    version: 'v1.5.2',
    date: '2026-12-27',
    changes: [
      'Přejmenování „Denní úkoly“ na „Denní Hra“ v hlavičce, na úvodní stránce (desktop i mobil), ve Statistikách i v informacích o ochraně soukromí.',
    ],
  },
  {
    version: 'v1.5.1',
    date: '2026-12-27',
    changes: [
      'Obsah horní lišty i patičky na počítači (včetně podstránek) se nyní na širokých monitorech zarovnává do stejné šířky jako hlavní obsah stránky (82rem na úvodu, 72rem na podstránkách). Pozadí a oddělovací linky zůstávají přes celou šířku okna.',
    ],
  },
  {
    version: 'v1.5.0',
    date: '2026-12-27',
    changes: [
      'Přidány Denní úkoly (3 krátké úkoly každý den, každý přesně na 5 odpovědí) se zvýrazněným odkazem v horní liště hned vedle názvu Školní Portál.',
      'Na mobilních telefonech přidána kompaktní karta Dnešní úkoly se 3 klepacími řádky hned nad seznamem úloh.',
      'Přidáno ukládání série po sobě jdoucích splněných dní, historického rekordu a celkového počtu splněných dní (viditelné i na stránce Statistiky).',
    ],
  },
  {
    version: 'v1.4.0',
    date: '2026-12-26',
    changes: [
      'Na hlavní stránce přidáno filtrování her a úkolů podle ročníků ZŠ (shodné se Statistikami, včetně synchronizace filtru mezi přehledem a statistikami).',
      'Vytvořen samostatný layout pro počítače (levý panel s předměty a ročníky, mřížka karet) a pro mobilní telefony (spodní lišta pro palec, posuvné volby ročníku, kompaktní řádkový seznam a spodní vysouvací panel nastavení).',
      'Vylepšena ergonomie ovládacích prvků na dotykových displejích (větší klepací plochy a bezpečné okraje obrazovky).',
    ],
  },
  {
    version: 'v1.3.7',
    date: '2026-12-26',
    changes: [
      'Doplněny chybějící styly pro výsledkové tabulky (.result-table), barevné zvýraznění správných/chybných hodnot (.status-ok / .status-err) a vycentrování tlačítka v souhrnu Zlomků (.summary-actions).',
      'Tabulka výsledků ve Zlomcích obalena do posuvného kontejneru pro přehledné zobrazení na mobilních telefonech.',
    ],
  },
  {
    version: 'v1.3.6',
    date: '2026-12-26',
    changes: [
      'Stránka Statistiky nyní podporuje filtrování podle ročníků (přehledy Dnes / 7 dní / Celkem, graf po dnech a týdnech i tabulka úkolů).',
      'Tabulka Podle jednotlivých úkolů je rozdělena podle ročníků včetně souhrnných klikacích řádků pro každý ročník.',
    ],
  },
  {
    version: 'v1.3.5',
    date: '2026-12-26',
    changes: [
      'Všechny úlohy na hlavní stránce jsou nyní v každé kategorii rozděleny podle ročníků ZŠ (3., 4., 5., 7., 8. ročník).',
      'Úloha Okresní města je zařazena do skupiny Ostatní.',
      'Poloprázdné řádky se automaticky doplňují hned následujícím ročníkem (úspora místa na obrazovce při zachování pořadí ročníků).',
    ],
  },
  {
    version: 'v1.3.4',
    date: '2026-12-26',
    changes: [
      'Důkladná kontrola všech her a dat (244 vyjmenovaných slov, 74 pravopisných položek, 14 krajů, 77 okresů a všechny matematické generátory).',
      'Vyjmenovaná slova: opraveno umývadlo → umyvadlo, nahrazeny chybné/nečeské tvary (bíť, pytlář, proschlý, zaschnout, oschlý, odzývat se, zazývat), opravena nápověda u syrovátky a několik vět.',
      'Pravopisný trenažér: sjednocen tvar u sklouznout a doplněna nápověda pro předložky s/z.',
      'Kraje ČR a Okresní města: v režimu město → kraj/okres se už nenabízí matoucí možnost „Hlavní město Praha“ jako chybná odpověď.',
      'Sčítání/odčítání a Násobení/dělení: čísla 1, 2, 3 jsou nyní při jakémkoli částečném výběru skutečně zahrnuta i v generování příkladů (nejen při 0–1 vybraném čísle), přesně podle popisku pod tlačítkem Ověřit.',
      'Hodiny a čas: zpřesněno ověření formátu (0:00–23:59, 24:00), kontrola překlepů bez falešného započítání chyby a přesnější popis malé ručičky.',
      'Zlomky a Zaokrouhlování: vyřazeny triviální úlohy (součet 1/1 a už zaokrouhlená čísla).',
    ],
  },
  {
    version: 'v1.3.3',
    date: '2026-12-26',
    changes: [
      'Na stránce Statistiky přidáno tlačítko Resetovat statistiky s potvrzením.',
      'Prázdné ukazatele úspěšnosti ve statistikách se nyní zobrazují neutrálně (—) místo zelených 0 %.',
      'Sjednoceno a vycentrováno zarovnání lišty s výběrem délky testu, písmen a režimů ve všech hrách (včetně Zlomků).',
    ],
  },
  {
    version: 'v1.3.2',
    date: '2026-12-26',
    changes: [
      'Opraven pád instalace balíčků při buildu na GitHub Actions (odstraněna konfliktní nepoužívaná závislost esbuild@^0.25.0, která kolidovala s Vite 8).',
      'Relativní cesta base: "./" se nyní používá pouze pro produkční build (GitHub Pages), zatímco vývojový náhled používá "/".',
    ],
  },
  {
    version: 'v1.3.1',
    date: '2026-12-26',
    changes: [
      'Připraveno nasazení na GitHub Pages (relativní cesty ve Vite/HTML a workflow GitHub Actions s automatickým auditem, kontrolou typů a buildem).',
      'V okně „Ochrana soukromí & informace“ doplněn poskytovatel hostingu GitHub, Inc. (GitHub Pages) včetně odkazu na zásady soukromí a informace o přenosu technických údajů.',
    ],
  },
  {
    version: 'v1.3.0',
    date: '2026-12-26',
    changes: [
      'Přidána samostatná stránka Statistiky s celkovými přehledy (Dnes, Posledních 7 dní, Celkem), grafem podle dnů a týdnů a podrobnou tabulkou pro jednotlivé úkoly.',
      'Odkaz Statistiky přesunut vpravo na stejný řádek jako kategorie předmětů.',
    ],
  },
  {
    version: 'v1.2.0',
    date: '2026-12-26',
    changes: [
      'Sjednocen princip všech cvičení: volba délky testu 5 / 10 / 15, bez živých ukazatelů Správně / Chyby / Série (výsledky až v souhrnu a statistikách).',
      'Přidáno tlačítko Nápověda ke všem typům úloh (bez prozrazení správného výsledku).',
      'Zlomky převedeny na testy s vyhodnocením a fanfárou; chyby ze Zlomků se ukládají do Reparátu.',
      'Přidáno okno „Ochrana soukromí & informace“ (localStorage, vhodnost pro děti, licence, AI poznámka, tlačítko pro smazání dat) a smazány staré přiložené soubory.',
      'Zlepšena přístupnost (WCAG AA kontrast barev, prefers-reduced-motion, aria-label u vstupů, fokus klávesnice), přidány favicon.svg a og-image.jpg.',
      'Opraven počet slov v changelogu Vyjmenovaných slov (244 položek) a odstraněny nepoužívané balíčky z package.json.',
    ],
  },
  {
    version: 'v1.1.0',
    date: '2026-12-25',
    changes: [
      'Přidány nové úlohy: Pořadí operací, Římské číslice, Procenta a zlomky, Hodiny a čas (s ciferníkem) a Pravopisný trenažér (mě/mně, s/z, tvrdé/měkké i/y).',
      'Do Zlomků přidáno odčítání i smíšená čísla.',
      'Přidán režim Reparát pro procvičování vlastních posledních chyb.',
      'Přidán automatický kontrolní skript dat a generátorů (npm run audit).',
      'Opraveny chyby ve Vyjmenovaných slovech, doplněn Okres Třebíč, zpřesněny převody jednotek a dělení.',
    ],
  },
  {
    version: 'v1.0.12',
    date: '2026-12-24',
    changes: [
      'Přidány nové aplikace ze sekce Matematika (Zaokrouhlování čísel, Jednotky a převody, Porovnávání zlomků, Obsah a obvod, Mocniny a odmocniny).',
      'Z hlavní stránky odstraněny nepřipravené (neexistující) aplikace.',
    ],
  },
  {
    version: 'v1.0.11',
    date: '2026-12-24',
    changes: [
      'Na hlavní stránce přidán čistě textový popisek kategorie (varianta 2) nad názvem každé aplikace.',
    ],
  },
  {
    version: 'v1.0.10',
    date: '2026-12-24',
    changes: [
      'Přidána aplikace Okresní města (duplikát aplikace Kraje ČR pro okresy ČR) v sekci Prvouka.',
    ],
  },
  {
    version: 'v1.0.9',
    date: '2026-12-24',
    changes: [
      'Aktivována aplikace Kraje ČR (Přiřazování krajských měst) v sekci Prvouka.',
    ],
  },
  {
    version: 'v1.0.8',
    date: '2026-12-23',
    changes: [
      'Na hlavní stránce nahrazena aplikace Násobilka novou aplikací Násobení a dělení (duplikát Sčítání a odčítání s operacemi × a ÷).',
    ],
  },
  {
    version: 'v1.0.7',
    date: '2026-12-23',
    changes: [
      'Aplikace Sčítání a odčítání upravena: výběr maximálního výsledku (50, 100, 200, Bez omezení), odstraněny volby operací a čísla 1, 2, 3.',
    ],
  },
  {
    version: 'v1.0.6',
    date: '2026-12-23',
    changes: [
      'Do sekce Matematika přidána aplikace Sčítání (sčítání a odčítání bez numerické klávesnice).',
    ],
  },
  {
    version: 'v1.0.5',
    date: '2026-12-22',
    changes: [
      'Opraveno zobrazení aktuální verze v patičce hlavní stránky (v1.0.5) a přidán cache-busting parametr u core.js.',
      'U karty Násobilka aktualizován popis na rozsah 1–10.',
    ],
  },
  {
    version: 'v1.0.4',
    date: '2026-12-22',
    changes: [
      'Do sekce Matematika na hlavní stránce přidána aplikace Násobilka.',
    ],
  },
  {
    version: 'v1.0.3',
    date: '2026-12-22',
    changes: [
      'Fanfára v core.js rozšířena na delší a intenzivnější verzi (akordy, oktávy, filtr a dozvuk).',
    ],
  },
  {
    version: 'v1.0.2',
    date: '2026-12-22',
    changes: [
      'Sdílená fanfára (PortalCore.playFanfare / celebratePerfect) přesunuta do core.js pro všechny aplikace.',
    ],
  },
  {
    version: 'v1.0.1',
    date: '2026-12-22',
    changes: [
      'Z hlavní stránky odstraněn indikátor „👤 Žák“ v horní liště.',
    ],
  },
  {
    version: 'v1.0.0',
    date: '2026-12-21',
    changes: [
      'Základní rozcestník rozdělený do modulů (HTML / CSS / JS).',
      'Dvouřádková navigace s předměty přes celou šířku.',
      'Ovládání velikosti 80 %–120 % s ukládáním do prohlížeče.',
      'Sdílené statistiky (Dnes a Celkové) pro všechny podaplikace.',
    ],
  },
];

export const GRADE_GROUPS: { key: GradeKey; label: string }[] = [
  { key: '1', label: '1. ročník' },
  { key: '2', label: '2. ročník' },
  { key: '3', label: '3. ročník' },
  { key: '4', label: '4. ročník' },
  { key: '5', label: '5. ročník' },
  { key: '6', label: '6. ročník' },
  { key: '7', label: '7. ročník' },
  { key: '8', label: '8. ročník' },
  { key: '9', label: '9. ročník' },
  { key: 'ostatni', label: 'Ostatní' },
];

export const GRADE_LABELS: Record<GradeKey, string> = {
  '1': '1. ročník',
  '2': '2. ročník',
  '3': '3. ročník',
  '4': '4. ročník',
  '5': '5. ročník',
  '6': '6. ročník',
  '7': '7. ročník',
  '8': '8. ročník',
  '9': '9. ročník',
  ostatni: 'Ostatní',
};

export const APPS: PortalAppItem[] = [
  // 1. a 2. ročník
  { id: 'math_do_20', subject: 'matematika', grade: '1', title: '🧸 Sčítání a odčítání do 20', desc: 'Základní počítání do 10 i do 20.', url: 'apps/matematika/do-20.html', ready: true },
  { id: 'cz_samohlasky', subject: 'cestina', grade: '1', title: '🔤 Samohlásky a délka', desc: 'Krátké/dlouhé samohlásky a au/ou.', url: 'apps/cestina/samohlasky.html', ready: true },
  { id: 'math_porovnani_2', subject: 'matematika', grade: '2', title: '⚖️ Porovnávání čísel do 100', desc: 'Znaménka <, =, > a desítky.', url: 'apps/matematika/porovnani-2.html', ready: true },
  { id: 'cz_mekke_tvrde', subject: 'cestina', grade: '2', title: '🎯 Měkké a tvrdé souhlásky', desc: 'Doplňování i/í a y/ý.', url: 'apps/cestina/mekke-tvrde.html', ready: true },
  { id: 'math_zlomky', subject: 'matematika', grade: '7', title: '🍕 Zlomky', desc: 'Operace a smíšená čísla.', url: 'apps/matematika/zlomky.html', ready: true },
  { id: 'math_porovnani_zlomku', subject: 'matematika', grade: '7', title: '⚖️ Porovnávání zlomků', desc: 'Znaménka <, >, = a převody.', url: 'apps/matematika/porovnavani-zlomku.html', ready: true },
  { id: 'math_procenta', subject: 'matematika', grade: '7', title: '💯 Procenta a zlomky', desc: 'Procento z čísla a převody.', url: 'apps/matematika/procenta.html', ready: true },
  { id: 'math_nasobeni_deleni', subject: 'matematika', grade: '3', title: '✖️ Násobení a dělení', desc: 'Procvičování × a ÷.', url: 'apps/matematika/nasobeni-deleni.html', ready: true },
  { id: 'math_scitani', subject: 'matematika', grade: '3', title: '➕ Sčítání a odčítání', desc: 'Procvičování + a −.', url: 'apps/matematika/scitani.html', ready: true },
  { id: 'math_poradi_operaci', subject: 'matematika', grade: '4', title: '🧮 Pořadí operací', desc: 'Přednost operací a závorek.', url: 'apps/matematika/poradi-operaci.html', ready: true },
  { id: 'math_zaokrouhlovani', subject: 'matematika', grade: '4', title: '🔢 Zaokrouhlování čísel', desc: 'Celá i desetinná čísla.', url: 'apps/matematika/zaokrouhlovani.html', ready: true },
  { id: 'math_prevody', subject: 'matematika', grade: '5', title: '📏 Jednotky a převody', desc: 'Délka, hmotnost a čas.', url: 'apps/matematika/prevody-jednotek.html', ready: true },
  { id: 'math_hodiny', subject: 'matematika', grade: '4', title: '🕒 Hodiny a čas', desc: 'Ciferník a časové intervaly.', url: 'apps/matematika/hodiny.html', ready: true },
  { id: 'math_obsah_obvod', subject: 'matematika', grade: '5', title: '📐 Obsah a obvod', desc: 'Čtverec a obdélník.', url: 'apps/matematika/obsah-obvod.html', ready: true },
  { id: 'math_mocniny', subject: 'matematika', grade: '8', title: '²√ Mocniny a odmocniny', desc: '2. a 3. mocniny, odmocniny.', url: 'apps/matematika/mocniny-odmocniny.html', ready: true },
  { id: 'math_rimske', subject: 'matematika', grade: '5', title: '🏛️ Římské číslice', desc: 'Převody římských čísel.', url: 'apps/matematika/rimske.html', ready: true },
  { id: 'math_rovnice', subject: 'matematika', grade: '9', title: '🧮 Lineární rovnice', desc: 'Rovnice s jednou neznámou x.', url: 'apps/matematika/rovnice.html', ready: true },
  { id: 'cz_vyjmenovana', subject: 'cestina', grade: '3', title: '📖 Vyjmenovaná slova', desc: 'Po všech souhláskách.', url: 'apps/cestina/vyjmenovana-slova.html', ready: true },
  { id: 'cz_u_je', subject: 'cestina', grade: '3', title: '🔤 Ú/Ů a Ě/JE', desc: 'Ú/ů a bě/bje, vě/vje.', url: 'apps/cestina/u-je.html', ready: true },
  { id: 'cz_spodoba', subject: 'cestina', grade: '3', title: '🔊 Spodoba znělosti', desc: 'Souhlásky b/p, d/t, v/f.', url: 'apps/cestina/spodoba.html', ready: true },
  { id: 'cz_pravopis', subject: 'cestina', grade: '4', title: '✍️ Pravopisný trenažér', desc: 'Mě/mně, s/z a i/y.', url: 'apps/cestina/pravopis.html', ready: true },
  { id: 'cz_slovni_druhy', subject: 'cestina', grade: '4', title: '🏷️ Slovní druhy', desc: 'Určování 10 slovních druhů.', url: 'apps/cestina/slovni-druhy.html', ready: true },
  { id: 'cz_koncovky_pj', subject: 'cestina', grade: '4', title: '🧩 Koncovky podst. jmen', desc: 'Koncovky i/í/y podle vzorů.', url: 'apps/cestina/koncovky-pj.html', ready: true },
  { id: 'cz_shoda', subject: 'cestina', grade: '5', title: '✅ Shoda podmětu', desc: 'Koncovky -i / -y / -a ve větách.', url: 'apps/cestina/shoda.html', ready: true },
  { id: 'cz_velka_zdvojena', subject: 'cestina', grade: '5', title: '🔠 Velká a zdvojená', desc: 'Velká písmena a předpony.', url: 'apps/cestina/velka-zdvojena.html', ready: true },
  { id: 'cz_carka', subject: 'cestina', grade: '7', title: '✏️ Čárka ve větě', desc: 'Čárky v souvětí a oslovení.', url: 'apps/cestina/carka.html', ready: true },
  { id: 'cz_vetne_cleny', subject: 'cestina', grade: '9', title: '🧭 Větné členy a souvětí', desc: 'Rozbor vět, druhy VV a poměry.', url: 'apps/cestina/vetne-cleny.html', ready: true },
  { id: 'prv_map', subject: 'prvouka', grade: '4', title: '🗺️ Kraje ČR', desc: 'Kraje a krajská města.', url: 'apps/prvouka/kraje.html', ready: true },
  { id: 'prv_districts', subject: 'prvouka', grade: 'ostatni', title: '🏙️ Okresní města', desc: 'Okresy a okresní města.', url: 'apps/prvouka/okresy.html', ready: true },
  { id: 'prv_hrady_zamky', subject: 'prvouka', grade: 'ostatni', title: '🏰 Hrady a zámky ČR', desc: 'Nejznámější památky Česka.', url: 'apps/prvouka/hrady-zamky.html', ready: true },
  { id: 'prv_rekordy_cr', subject: 'prvouka', grade: 'ostatni', title: '🏆 Rekordy a zajímavosti ČR', desc: 'Nejvyšší, největší a nej…', url: 'apps/prvouka/rekordy-cr.html', ready: true },
  // Angličtina
  { id: 'en_slovicka', subject: 'anglictina', grade: '5', title: '🗣️ Slovíčka podle témat', desc: 'Barvy, rodina, jídlo a cestování.', url: 'apps/anglictina/slovicka.html', ready: true },
  { id: 'en_predlozky', subject: 'anglictina', grade: '6', title: '📍 Předložky in / on / at', desc: 'Časové i místní předložky ve větách.', url: 'apps/anglictina/predlozky.html', ready: true },
  { id: 'en_casy', subject: 'anglictina', grade: '7', title: '⏳ Anglické časy', desc: 'Present Simple, Continuous a Past.', url: 'apps/anglictina/casy.html', ready: true },
  { id: 'en_nepravidelna', subject: 'anglictina', grade: '8', title: '📝 Nepravidelná slovesa', desc: 'Tvary minulého času a příčestí.', url: 'apps/anglictina/nepravidelna.html', ready: true },
  // Zeměpis
  { id: 'geo_vlajky', subject: 'zemepis', grade: '5', title: '🏳️ Vlajky států', desc: 'Poznávání vlajek Evropy a světa.', url: 'apps/zemepis/vlajky.html', ready: true },
  { id: 'geo_hlavni_mesta', subject: 'zemepis', grade: '6', title: '🌍 Hlavní města', desc: 'Státy Evropy i světa a jejich metropole.', url: 'apps/zemepis/hlavni-mesta.html', ready: true },
  { id: 'geo_priroda', subject: 'zemepis', grade: '6', title: '⛰️ Řeky a pohoří', desc: 'Vodstvo a hory ČR i Evropy.', url: 'apps/zemepis/priroda.html', ready: true },
  { id: 'geo_pasma', subject: 'zemepis', grade: '7', title: '🌐 Časová pásma a strany', desc: 'Časové posuny a světové strany.', url: 'apps/zemepis/pasma.html', ready: true },
  // Dějepis
  { id: 'his_letopocty', subject: 'dejepis', grade: '7', title: '🕰️ Letopočty a osa', desc: 'Klíčové roky a pořadí událostí.', url: 'apps/dejepis/letopocty.html', ready: true },
  { id: 'his_ceske', subject: 'dejepis', grade: '8', title: '🏰 České dějiny', desc: 'Od Přemyslovců po vznik ČSR.', url: 'apps/dejepis/ceske.html', ready: true },
  { id: 'his_svetove', subject: 'dejepis', grade: '9', title: '📜 Světové dějiny', desc: 'Starověk, objevy i moderní dějiny.', url: 'apps/dejepis/svetove.html', ready: true },
  // Fyzika
  { id: 'fyz_jednotky', subject: 'fyzika', grade: '6', title: '📐 Veličina a jednotka', desc: 'Fyzikální veličiny a jednotky SI.', url: 'apps/fyzika/jednotky.html', ready: true },
  { id: 'fyz_prevody', subject: 'fyzika', grade: '7', title: '🔄 Fyzikální převody', desc: 'm/s ↔ km/h, W ↔ kW, °C ↔ K.', url: 'apps/fyzika/prevody.html', ready: true },
  { id: 'fyz_vzorce', subject: 'fyzika', grade: '8', title: '⚡ Vzorečky a výpočty', desc: 'Rychlost, hustota a Ohmův zákon.', url: 'apps/fyzika/vzorce.html', ready: true },
  // Chemie
  { id: 'che_prvky', subject: 'chemie', grade: '8', title: '⚛️ Chemické prvky', desc: 'Značky a názvy prvků PSP.', url: 'apps/chemie/prvky.html', ready: true },
  { id: 'che_ph', subject: 'chemie', grade: '8', title: '🧪 Bezpečnost a pH', desc: 'Kyselost, zásaditost a piktogramy.', url: 'apps/chemie/ph.html', ready: true },
  { id: 'che_nazvoslovi', subject: 'chemie', grade: '9', title: '🧬 Chemické názvosloví', desc: 'Oxidy, kyseliny a jednoduché soli.', url: 'apps/chemie/nazvoslovi.html', ready: true },
  // Přírodopis
  { id: 'bio_poznavacka', subject: 'prirodopis', grade: '6', title: '🌿 Poznávačka přírody', desc: 'Stromy, ptáci, savci a rostliny ČR.', url: 'apps/prirodopis/poznavacka.html', ready: true },
  { id: 'bio_retezec', subject: 'prirodopis', grade: '6', title: '🦊 Potravní řetězec', desc: 'Producenti, konzumenti a vztahy.', url: 'apps/prirodopis/retezec.html', ready: true },
  { id: 'bio_telo', subject: 'prirodopis', grade: '8', title: '🫀 Lidské tělo', desc: 'Soustavy a funkce orgánů.', url: 'apps/prirodopis/telo.html', ready: true },
  // Informatika
  { id: 'inf_bezpecnost', subject: 'informatika', grade: '6', title: '🛡️ Bezpečnost na internetu', desc: 'Phishing, hesla a ochrana soukromí.', url: 'apps/informatika/bezpecnost.html', ready: true },
  { id: 'inf_jednotky', subject: 'informatika', grade: '7', title: '💾 Jednotky dat', desc: 'Převody b, B, kB, MB a GB (SI).', url: 'apps/informatika/jednotky.html', ready: true },
  { id: 'inf_soustavy', subject: 'informatika', grade: '9', title: '💻 Číselné soustavy', desc: 'Převody mezi 2, 10 a 16 soustavou.', url: 'apps/informatika/soustavy.html', ready: true },
];

export const SUBJECT_TABS: { key: SubjectKey; label: string }[] = [
  { key: 'all', label: 'Vše' },
  { key: 'matematika', label: 'Matematika' },
  { key: 'cestina', label: 'Český jazyk' },
  { key: 'anglictina', label: 'Angličtina' },
  { key: 'prvouka', label: 'Prvouka' },
  { key: 'zemepis', label: 'Zeměpis' },
  { key: 'dejepis', label: 'Dějepis' },
  { key: 'fyzika', label: 'Fyzika' },
  { key: 'chemie', label: 'Chemie' },
  { key: 'prirodopis', label: 'Přírodopis' },
  { key: 'informatika', label: 'Informatika' },
];

export const TITLES: Record<SubjectKey, string> = {
  all: 'Všechny předměty',
  matematika: 'Matematika',
  cestina: 'Český jazyk',
  anglictina: 'Angličtina',
  prvouka: 'Prvouka',
  zemepis: 'Zeměpis',
  dejepis: 'Dějepis',
  fyzika: 'Fyzika',
  chemie: 'Chemie',
  prirodopis: 'Přírodopis',
  informatika: 'Informatika',
};

export const GRADE_SHORT_LABELS: Record<GradeKey, string> = {
  '1': '1. roč.',
  '2': '2. roč.',
  '3': '3. roč.',
  '4': '4. roč.',
  '5': '5. roč.',
  '6': '6. roč.',
  '7': '7. roč.',
  '8': '8. roč.',
  '9': '9. roč.',
  ostatni: 'Ostatní',
};

export const ACTIVE_GRADE_GROUPS = GRADE_GROUPS.filter((g) =>
  APPS.some((a) => a.grade === g.key)
);

export const splitAppTitle = (title: string): { icon: string; name: string } => {
  const spaceIdx = title.indexOf(' ');
  if (spaceIdx > 0 && spaceIdx <= 6) {
    return {
      icon: title.slice(0, spaceIdx),
      name: title.slice(spaceIdx + 1).trim(),
    };
  }
  return { icon: '📘', name: title };
};

const formatDateKey = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const getTodayKey = () => formatDateKey(new Date());

const shiftDateKey = (key: string, deltaDays: number) => {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) + deltaDays);
  return formatDateKey(dt);
};

const hashString = (str: string): number => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

export const getDailyTasksForDate = (
  dateKey: string = getTodayKey(),
  gradeFilter: 'all' | GradeKey = 'all'
): PortalAppItem[] => {
  const ready = APPS.filter(
    (a) => a.ready && (gradeFilter === 'all' || a.grade === gradeFilter)
  );
  if (ready.length === 0) return [];

  const targetCount = Math.min(3, ready.length);
  const seedKey =
    gradeFilter === 'all'
      ? `skolni-portal-daily:${dateKey}`
      : `skolni-portal-daily:${dateKey}:${gradeFilter}`;
  const seed = hashString(seedKey);
  const picked: PortalAppItem[] = [];
  const usedIds = new Set<string>();
  const usedSubjects = new Set<string>();

  const mathPool = ready.filter((a) => a.subject === 'matematika');
  const czPool = ready.filter((a) => a.subject === 'cestina');

  if (mathPool.length > 0) {
    const first = mathPool[seed % mathPool.length];
    picked.push(first);
    usedIds.add(first.id);
    usedSubjects.add(first.subject);
  }

  if (czPool.length > 0 && picked.length < targetCount) {
    const second = czPool[(seed >>> 4) % czPool.length];
    if (!usedIds.has(second.id)) {
      picked.push(second);
      usedIds.add(second.id);
      usedSubjects.add(second.subject);
    }
  }

  // Prefer unused subjects first so grades without math/czech still get varied daily tasks
  const remainingDistinctSubjects = Array.from(
    new Set(ready.filter((a) => !usedSubjects.has(a.subject)).map((a) => a.subject))
  );
  let shift = 8;
  while (picked.length < targetCount && remainingDistinctSubjects.length > 0) {
    const sIdx = ((seed >>> shift) + shift) % remainingDistinctSubjects.length;
    const subj = remainingDistinctSubjects.splice(sIdx, 1)[0];
    const pool = ready.filter((a) => a.subject === subj && !usedIds.has(a.id));
    if (pool.length > 0) {
      const choice = pool[(seed >>> (shift + 2)) % pool.length];
      picked.push(choice);
      usedIds.add(choice.id);
      usedSubjects.add(subj);
    }
    shift = (shift + 5) % 24;
  }

  // Fill remaining slots from unused apps within the SAME grade using daily rotation
  const leftovers = ready.filter((a) => !usedIds.has(a.id));
  while (picked.length < targetCount && leftovers.length > 0) {
    const idx = ((seed >>> shift) + picked.length) % leftovers.length;
    const choice = leftovers.splice(idx, 1)[0];
    picked.push(choice);
    usedIds.add(choice.id);
    shift = (shift + 7) % 24;
  }

  return picked;
};

const computeLongestStreak = (days: string[]): number => {
  if (days.length === 0) return 0;
  const sorted = Array.from(new Set(days)).sort();
  let best = 1;
  let run = 1;
  for (let i = 1; i < sorted.length; i += 1) {
    if (shiftDateKey(sorted[i - 1], 1) === sorted[i]) {
      run += 1;
      if (run > best) best = run;
    } else {
      run = 1;
    }
  }
  return best;
};

const computeCurrentStreak = (completedSet: Set<string>, todayKey: string): number => {
  let cursor = completedSet.has(todayKey) ? todayKey : shiftDateKey(todayKey, -1);
  if (!completedSet.has(cursor)) return 0;
  let streak = 0;
  while (completedSet.has(cursor)) {
    streak += 1;
    cursor = shiftDateKey(cursor, -1);
  }
  return streak;
};

const emptyDailyRecord = (): DailyChallengeRecord => ({
  completedDays: [],
  bestStreak: 0,
});

const inferCompletedSnapshot = (
  userStats: Record<string, AppStats>,
  dateKey: string,
  preferredGrade: 'all' | GradeKey
): DailyCompletedSnapshot | null => {
  const isAppDone = (id: string) => {
    const b = userStats[id]?.daily?.[dateKey];
    return Boolean(b && b.ok + b.err >= DAILY_TASK_GOAL);
  };

  const gradeCandidates: ('all' | GradeKey)[] = [
    preferredGrade,
    ...(['all', ...ACTIVE_GRADE_GROUPS.map((g) => g.key)] as ('all' | GradeKey)[]).filter(
      (g) => g !== preferredGrade
    ),
  ];
  for (const g of gradeCandidates) {
    const apps = getDailyTasksForDate(dateKey, g);
    if (apps.length > 0 && apps.every((a) => isAppDone(a.id))) {
      return { gradeFilter: g, taskIds: apps.map((a) => a.id) };
    }
  }

  const completedApps = APPS.filter((a) => isAppDone(a.id));
  if (completedApps.length > 0) {
    const preferredDone =
      preferredGrade !== 'all'
        ? completedApps.filter((a) => a.grade === preferredGrade)
        : [];
    const chosen = preferredDone.length > 0 ? preferredDone : completedApps;
    const uniqueGrades = new Set(chosen.map((a) => a.grade));
    const inferredGrade: 'all' | GradeKey =
      uniqueGrades.size === 1 ? chosen[0].grade : 'all';
    return {
      gradeFilter: inferredGrade,
      taskIds: chosen.slice(0, 3).map((a) => a.id),
    };
  }

  return null;
};

const ensureLockedSnapshotForToday = (
  state: PortalStorageState,
  today: string = getTodayKey()
): boolean => {
  const dc = state.dailyChallenge;
  if (!dc || !(dc.completedDays || []).includes(today)) return false;
  if (dc.completedByDay?.[today]?.taskIds?.length) return false;

  const userStats = state.stats[state.profile || 'Žák'] || {};
  const preferredGrade: 'all' | GradeKey = state.gradeFilter || 'all';
  const inferred =
    inferCompletedSnapshot(userStats, today, preferredGrade) || {
      gradeFilter: preferredGrade,
      taskIds: getDailyTasksForDate(today, preferredGrade).map((a) => a.id),
    };
  if (inferred.taskIds.length === 0) return false;

  const cutoff = shiftDateKey(today, -14);
  const completedByDay: Record<string, DailyCompletedSnapshot> = {};
  Object.entries(dc.completedByDay || {}).forEach(([k, v]) => {
    if (k >= cutoff) completedByDay[k] = v;
  });
  completedByDay[today] = inferred;
  state.dailyChallenge = {
    ...dc,
    completedByDay,
  };
  return true;
};

export const getDailyChallengeSummary = (
  state: PortalStorageState,
  dateKey: string = getTodayKey(),
  gradeFilterOverride?: 'all' | GradeKey
): DailyChallengeSummary => {
  const userStats = state.stats[state.profile || 'Žák'] || {};
  const record = state.dailyChallenge || emptyDailyRecord();
  const completedSet = new Set(record.completedDays || []);
  const isLockedCompleted = completedSet.has(dateKey);
  const snapshot = record.completedByDay?.[dateKey];

  let effectiveGrade: 'all' | GradeKey = gradeFilterOverride ?? state.gradeFilter ?? 'all';
  let dailyApps: PortalAppItem[];
  if (isLockedCompleted) {
    const effectiveSnapshot =
      snapshot ?? inferCompletedSnapshot(userStats, dateKey, state.gradeFilter || 'all');
    if (effectiveSnapshot) {
      const lockedApps = effectiveSnapshot.taskIds
        .map((id) => APPS.find((a) => a.id === id))
        .filter((a): a is PortalAppItem => Boolean(a));
      if (lockedApps.length > 0) {
        effectiveGrade = effectiveSnapshot.gradeFilter;
        dailyApps = lockedApps;
      } else {
        effectiveGrade = state.gradeFilter || 'all';
        dailyApps = getDailyTasksForDate(dateKey, effectiveGrade);
      }
    } else {
      effectiveGrade = state.gradeFilter || 'all';
      dailyApps = getDailyTasksForDate(dateKey, effectiveGrade);
    }
  } else {
    dailyApps = getDailyTasksForDate(dateKey, effectiveGrade);
  }

  const tasks: DailyTaskStatus[] = dailyApps.map((app) => {
    const bucket = userStats[app.id]?.daily?.[dateKey];
    const totalAnswered = bucket ? bucket.ok + bucket.err : 0;
    const answered = Math.min(DAILY_TASK_GOAL, totalAnswered);
    return {
      app,
      answered,
      goal: DAILY_TASK_GOAL,
      done: totalAnswered >= DAILY_TASK_GOAL,
    };
  });

  const doneCount = tasks.filter((t) => t.done).length;
  const allDoneToday = isLockedCompleted || (tasks.length > 0 && doneCount === tasks.length);
  if (allDoneToday && dateKey === getTodayKey()) {
    completedSet.add(dateKey);
  }
  const completedArr = Array.from(completedSet);
  const currentStreak = computeCurrentStreak(completedSet, dateKey);
  const bestStreak = Math.max(
    record.bestStreak || 0,
    computeLongestStreak(completedArr),
    currentStreak
  );

  return {
    dateKey,
    gradeFilter: effectiveGrade,
    tasks,
    doneCount,
    totalCount: tasks.length,
    allDoneToday,
    currentStreak,
    bestStreak,
    totalCompletedDays: completedArr.length,
  };
};

export const markDailyCelebrated = (dateKey: string = getTodayKey()): PortalStorageState => {
  const state = loadPortalState();
  state.dailyChallenge = {
    ...(state.dailyChallenge || emptyDailyRecord()),
    lastCelebratedDay: dateKey,
  };
  savePortalState(state);
  return state;
};

export const formatDaysCs = (n: number): string => {
  if (n === 1) return 'den';
  if (n >= 2 && n <= 4) return 'dny';
  return 'dní';
};

const VALID_SUBJECT_KEYS = new Set<SubjectKey>([
  'all',
  'matematika',
  'cestina',
  'anglictina',
  'prvouka',
  'zemepis',
  'dejepis',
  'fyzika',
  'chemie',
  'prirodopis',
  'informatika',
]);
const VALID_GRADE_KEYS = new Set<'all' | GradeKey>(['all', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'ostatni']);

const sanitizeAppPrefs = (raw: unknown): Record<string, AppPreference> => {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, AppPreference> = {};
  Object.entries(raw as Record<string, unknown>).forEach(([appId, val]) => {
    if (!val || typeof val !== 'object' || Array.isArray(val)) return;
    const obj = val as Record<string, unknown>;
    const pref: AppPreference = {};
    if (typeof obj.mode === 'string') pref.mode = obj.mode;
    if (typeof obj.length === 'number' && Number.isFinite(obj.length)) pref.length = obj.length;
    if (Array.isArray(obj.consonants)) {
      pref.consonants = obj.consonants.filter((c): c is string => typeof c === 'string');
    }
    if (Array.isArray(obj.tables)) {
      pref.tables = obj.tables.filter((t): t is number => typeof t === 'number' && Number.isFinite(t));
    }
    if (typeof obj.maxResult === 'number' && Number.isFinite(obj.maxResult)) {
      pref.maxResult = obj.maxResult;
    }
    result[appId] = pref;
  });
  return result;
};

const sanitizeCompletedByDay = (
  raw: unknown
): Record<string, DailyCompletedSnapshot> | undefined => {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined;
  const result: Record<string, DailyCompletedSnapshot> = {};
  Object.entries(raw as Record<string, unknown>).forEach(([dayKey, val]) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dayKey)) return;
    if (!val || typeof val !== 'object' || Array.isArray(val)) return;
    const obj = val as Record<string, unknown>;
    if (
      typeof obj.gradeFilter === 'string' &&
      VALID_GRADE_KEYS.has(obj.gradeFilter as 'all' | GradeKey) &&
      Array.isArray(obj.taskIds)
    ) {
      const taskIds = obj.taskIds.filter((id): id is string => typeof id === 'string');
      if (taskIds.length > 0) {
        result[dayKey] = {
          gradeFilter: obj.gradeFilter as 'all' | GradeKey,
          taskIds,
        };
      }
    }
  });
  return Object.keys(result).length > 0 ? result : undefined;
};

export const loadPortalState = (): PortalStorageState => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PortalStorageState>;
      const dc = parsed.dailyChallenge;
      const dailyChallenge: DailyChallengeRecord =
        dc && typeof dc === 'object'
          ? {
              completedDays: Array.isArray(dc.completedDays)
                ? dc.completedDays.filter((x): x is string => typeof x === 'string')
                : [],
              bestStreak: typeof dc.bestStreak === 'number' ? dc.bestStreak : 0,
              lastCelebratedDay:
                typeof dc.lastCelebratedDay === 'string' ? dc.lastCelebratedDay : undefined,
              completedByDay: sanitizeCompletedByDay(dc.completedByDay),
            }
          : emptyDailyRecord();

      const activeSubject: SubjectKey =
        typeof parsed.activeSubject === 'string' && VALID_SUBJECT_KEYS.has(parsed.activeSubject as SubjectKey)
          ? (parsed.activeSubject as SubjectKey)
          : 'all';
      const gradeFilter: 'all' | GradeKey =
        typeof parsed.gradeFilter === 'string' && VALID_GRADE_KEYS.has(parsed.gradeFilter as 'all' | GradeKey)
          ? (parsed.gradeFilter as 'all' | GradeKey)
          : 'all';

      const soundMuted = typeof parsed.soundMuted === 'boolean' ? parsed.soundMuted : false;
      const theme: ThemeMode =
        parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system'
          ? parsed.theme
          : 'system';

      const loaded: PortalStorageState = {
        scale: typeof parsed.scale === 'number' ? parsed.scale : 100,
        profile: typeof parsed.profile === 'string' ? parsed.profile : 'Žák',
        activeSubject,
        gradeFilter,
        soundMuted,
        theme,
        appPrefs: sanitizeAppPrefs(parsed.appPrefs),
        stats: parsed.stats && typeof parsed.stats === 'object' ? parsed.stats : {},
        mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
        dailyChallenge,
      };
      if (ensureLockedSnapshotForToday(loaded)) {
        savePortalState(loaded);
      }
      return loaded;
    }
  } catch {
    // ignore storage errors
  }
  return {
    scale: 100,
    profile: 'Žák',
    activeSubject: 'all',
    gradeFilter: 'all',
    soundMuted: false,
    theme: 'system',
    appPrefs: {},
    stats: {},
    mistakes: [],
    dailyChallenge: emptyDailyRecord(),
  };
};

export const savePortalState = (state: PortalStorageState) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
};

export const clampScale = (scale: number) => Math.max(80, Math.min(120, scale));

export const applyDocumentScale = (scale: number) => {
  const clamped = clampScale(scale);
  document.documentElement.style.fontSize = `${(16 * clamped) / 100}px`;
  return clamped;
};

export const recordPortalResult = (appId: string, isCorrect: boolean) => {
  const state = loadPortalState();
  const user = state.profile || 'Žák';
  const today = getTodayKey();

  if (!state.stats[user]) state.stats[user] = {};
  if (!state.stats[user][appId]) {
    state.stats[user][appId] = { total: { ok: 0, err: 0 }, daily: {} };
  }
  if (!state.stats[user][appId].daily[today]) {
    state.stats[user][appId].daily[today] = { ok: 0, err: 0 };
  }

  const field = isCorrect ? 'ok' : 'err';
  state.stats[user][appId].total[field] += 1;
  state.stats[user][appId].daily[today][field] += 1;

  // Automatically award and lock daily challenge point once all daily tasks reach 5 answers today
  const dc = state.dailyChallenge || emptyDailyRecord();
  const alreadyCompletedToday = (dc.completedDays || []).includes(today);
  const summary = getDailyChallengeSummary(state, today);
  if (summary.allDoneToday && !alreadyCompletedToday) {
    const days = new Set(dc.completedDays || []);
    days.add(today);
    const updatedDays = Array.from(days).sort();
    const best = Math.max(dc.bestStreak || 0, computeLongestStreak(updatedDays));

    const cutoff = shiftDateKey(today, -14);
    const completedByDay: Record<string, DailyCompletedSnapshot> = {};
    Object.entries(dc.completedByDay || {}).forEach(([k, v]) => {
      if (k >= cutoff) completedByDay[k] = v;
    });
    completedByDay[today] = {
      gradeFilter: state.gradeFilter || 'all',
      taskIds: summary.tasks.map((t) => t.app.id),
    };

    state.dailyChallenge = {
      ...dc,
      completedDays: updatedDays,
      bestStreak: best,
      completedByDay,
    };
  } else if (alreadyCompletedToday) {
    ensureLockedSnapshotForToday(state, today);
  }

  savePortalState(state);
  return state;
};

export const recordPortalMistake = (
  entry: Omit<PortalMistake, 'id' | 'appTitle' | 'ts'>
) => {
  const state = loadPortalState();
  const appMeta = APPS.find((a) => a.id === entry.appId);
  const id = `${entry.appId}::${entry.prompt}`;
  const mistake: PortalMistake = {
    ...entry,
    id,
    appTitle: appMeta ? appMeta.title : entry.appId,
    ts: Date.now(),
  };
  const rest = (state.mistakes || []).filter((m) => m.id !== id);
  state.mistakes = [mistake, ...rest].slice(0, 50);
  savePortalState(state);
  return state;
};

export const resolvePortalMistake = (id: string) => {
  const state = loadPortalState();
  state.mistakes = (state.mistakes || []).filter((m) => m.id !== id);
  savePortalState(state);
  return state;
};

export const clearPortalMistakes = () => {
  const state = loadPortalState();
  state.mistakes = [];
  savePortalState(state);
  return state;
};

export const resetPortalStats = (): PortalStorageState => {
  const state = loadPortalState();
  state.stats = {};
  state.dailyChallenge = { completedDays: [], bestStreak: 0 };
  savePortalState(state);
  return state;
};

export const getAppPref = (appId: string): AppPreference => {
  const state = loadPortalState();
  return state.appPrefs?.[appId] || {};
};

export const saveAppPref = (
  appId: string,
  patch: Partial<AppPreference>
): PortalStorageState => {
  const state = loadPortalState();
  const prevPrefs = state.appPrefs || {};
  state.appPrefs = {
    ...prevPrefs,
    [appId]: {
      ...(prevPrefs[appId] || {}),
      ...patch,
    },
  };
  savePortalState(state);
  return state;
};

export const savePortalPrefs = (patch: {
  scale?: number;
  activeSubject?: SubjectKey;
  gradeFilter?: 'all' | GradeKey;
  soundMuted?: boolean;
  theme?: ThemeMode;
}): PortalStorageState => {
  const state = loadPortalState();
  if (patch.gradeFilter && VALID_GRADE_KEYS.has(patch.gradeFilter)) {
    // Lock today's completed tasks before updating gradeFilter if snapshot is missing
    ensureLockedSnapshotForToday(state);
    state.gradeFilter = patch.gradeFilter;
  }
  if (typeof patch.scale === 'number') state.scale = clampScale(patch.scale);
  if (patch.activeSubject && VALID_SUBJECT_KEYS.has(patch.activeSubject)) {
    state.activeSubject = patch.activeSubject;
  }
  if (typeof patch.soundMuted === 'boolean') state.soundMuted = patch.soundMuted;
  if (patch.theme === 'light' || patch.theme === 'dark' || patch.theme === 'system') {
    state.theme = patch.theme;
  }
  savePortalState(state);
  return state;
};

export const resolveIsDark = (theme: ThemeMode = 'system'): boolean => {
  if (theme === 'dark') return true;
  if (theme === 'light') return false;
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
};

export const applyDocumentTheme = (theme: ThemeMode = 'system'): boolean => {
  const isDark = resolveIsDark(theme);
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isDark ? '#0F172A' : '#2563EB');
    }
  }
  return isDark;
};

export const resetPortalSettings = (): PortalStorageState => {
  const state = loadPortalState();
  state.scale = 100;
  state.activeSubject = 'all';
  state.gradeFilter = 'all';
  state.soundMuted = false;
  state.theme = 'system';
  state.appPrefs = {};
  savePortalState(state);
  return state;
};

export const resetAllPortalData = (): PortalStorageState => {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  return {
    scale: 100,
    profile: 'Žák',
    activeSubject: 'all',
    gradeFilter: 'all',
    soundMuted: false,
    theme: 'system',
    appPrefs: {},
    stats: {},
    mistakes: [],
    dailyChallenge: emptyDailyRecord(),
  };
};

export const getWeakSpots = (
  state: PortalStorageState,
  gradeFilter: 'all' | GradeKey = 'all',
  limit = 3
): WeakSpotItem[] => {
  const userStats = state.stats[state.profile || 'Žák'] || {};
  const spots: WeakSpotItem[] = [];
  for (const app of APPS) {
    if (!app.ready) continue;
    if (gradeFilter !== 'all' && app.grade !== gradeFilter) continue;
    const s = userStats[app.id];
    if (!s) continue;
    const total = s.total.ok + s.total.err;
    if (total < 3 || s.total.err === 0) continue;
    const rate = Math.round((s.total.ok / total) * 100);
    if (rate >= 90) continue;
    spots.push({ app, ok: s.total.ok, err: s.total.err, total, rate });
  }
  return spots
    .sort((a, b) => a.rate - b.rate || b.err - a.err)
    .slice(0, limit);
};

export const getEarnedBadges = (
  state: PortalStorageState,
  dailySummary: DailyChallengeSummary
): BadgeItem[] => {
  const userStats = state.stats[state.profile || 'Žák'] || {};
  let totalAnswers = 0;
  let perfectApps = 0;
  const practicedSubjects = new Set<string>();
  const practicedApps = new Set<string>();

  for (const app of APPS) {
    const s = userStats[app.id];
    if (!s) continue;
    const tot = s.total.ok + s.total.err;
    if (tot > 0) {
      totalAnswers += tot;
      practicedSubjects.add(app.subject);
      practicedApps.add(app.id);
      if (tot >= 10 && s.total.err === 0) perfectApps += 1;
    }
  }

  const bestStreak = dailySummary.bestStreak;
  const completedDays = dailySummary.totalCompletedDays;

  return [
    {
      id: 'first_step',
      icon: '🌱',
      title: 'První krok',
      desc: 'Odešli první odpověď',
      earned: totalAnswers >= 1,
      progressText: totalAnswers >= 1 ? 'Splněno' : '0 / 1',
    },
    {
      id: 'answers_50',
      icon: '✍️',
      title: 'Pilný žák',
      desc: '50 celkových odpovědí',
      earned: totalAnswers >= 50,
      progressText: `${Math.min(50, totalAnswers)} / 50`,
    },
    {
      id: 'answers_200',
      icon: '🎯',
      title: 'Mistr tréninku',
      desc: '200 celkových odpovědí',
      earned: totalAnswers >= 200,
      progressText: `${Math.min(200, totalAnswers)} / 200`,
    },
    {
      id: 'answers_500',
      icon: '👑',
      title: 'Školní legenda',
      desc: '500 celkových odpovědí',
      earned: totalAnswers >= 500,
      progressText: `${Math.min(500, totalAnswers)} / 500`,
    },
    {
      id: 'daily_1',
      icon: '🔥',
      title: 'Denní start',
      desc: 'Splň 1. Denní Hru',
      earned: completedDays >= 1,
      progressText: `${Math.min(1, completedDays)} / 1`,
    },
    {
      id: 'streak_3',
      icon: '🥉',
      title: 'Série 3 dny',
      desc: '3 dny v řadě bez pauzy',
      earned: bestStreak >= 3,
      progressText: `${Math.min(3, bestStreak)} / 3`,
    },
    {
      id: 'streak_7',
      icon: '🥈',
      title: 'Série 7 dní',
      desc: 'Celý týden v řadě',
      earned: bestStreak >= 7,
      progressText: `${Math.min(7, bestStreak)} / 7`,
    },
    {
      id: 'streak_30',
      icon: '🥇',
      title: 'Série 30 dní',
      desc: 'Měsíc pravidelného učení',
      earned: bestStreak >= 30,
      progressText: `${Math.min(30, bestStreak)} / 30`,
    },
    {
      id: 'polymath_5',
      icon: '📚',
      title: 'Všestranný',
      desc: 'Procvič 5 různých předmětů',
      earned: practicedSubjects.size >= 5,
      progressText: `${Math.min(5, practicedSubjects.size)} / 5`,
    },
    {
      id: 'polymath_10',
      icon: '🌍',
      title: 'Všeználek',
      desc: 'Procvič všech 10 předmětů',
      earned: practicedSubjects.size >= 10,
      progressText: `${Math.min(10, practicedSubjects.size)} / 10`,
    },
    {
      id: 'explorer_10',
      icon: '🧭',
      title: 'Průzkumník',
      desc: 'Vyzkoušej 10 různých her',
      earned: practicedApps.size >= 10,
      progressText: `${Math.min(10, practicedApps.size)} / 10`,
    },
    {
      id: 'flawless',
      icon: '💎',
      title: 'Bez jediné chyby',
      desc: 'Aspoň 10 odpovědí ve hře se 100 %',
      earned: perfectApps >= 1,
      progressText: perfectApps >= 1 ? 'Splněno' : '0 / 1',
    },
  ];
};

export const getSummaryStats = (
  state: PortalStorageState,
  appIds: string[] | null = null
): SummaryStats => {
  const userStats = state.stats[state.profile || 'Žák'] || {};
  const today = getTodayKey();
  const res: SummaryStats = {
    today: { ok: 0, err: 0, rate: 0 },
    total: { ok: 0, err: 0, rate: 0 },
  };

  const keys = appIds || Object.keys(userStats);
  keys.forEach((id) => {
    const s = userStats[id];
    if (!s) return;
    res.total.ok += s.total.ok;
    res.total.err += s.total.err;
    if (s.daily[today]) {
      res.today.ok += s.daily[today].ok;
      res.today.err += s.daily[today].err;
    }
  });

  const tSum = res.today.ok + res.today.err;
  const allSum = res.total.ok + res.total.err;
  res.today.rate = tSum ? Math.round((res.today.ok / tSum) * 100) : 0;
  res.total.rate = allSum ? Math.round((res.total.ok / allSum) * 100) : 0;
  return res;
};

let sharedAudioCtx: AudioContext | null = null;
let fanfareBusyUntil = 0;
let pendingDailyTimer: number | null = null;

interface FanfareNote {
  freq: number;
  start: number;
  dur: number;
  gain: number;
  type: OscillatorType;
}

const playFanfareSequence = (
  notes: FanfareNote[],
  totalDur: number,
  filterStart: number,
  filterPeak: number,
  peakAt: number,
  filterEnd: number,
  masterGain = 0.85
) => {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  try {
    if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    const ctx = sharedAudioCtx;
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(masterGain, now);
    master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterStart, now);
    filter.frequency.exponentialRampToValueAtTime(filterPeak, now + peakAt);
    filter.frequency.exponentialRampToValueAtTime(filterEnd, now + totalDur);
    filter.connect(master);

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = n.type;
      osc.frequency.setValueAtTime(n.freq, now + n.start);
      g.gain.setValueAtTime(0.0001, now + n.start);
      g.gain.exponentialRampToValueAtTime(n.gain, now + n.start + 0.025);
      g.gain.setValueAtTime(n.gain * 0.92, now + n.start + Math.max(0.03, n.dur * 0.55));
      g.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);
      osc.connect(g);
      g.connect(filter);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.05);
    });

    fanfareBusyUntil = Date.now() + Math.ceil(totalDur * 1000) + 100;
  } catch {
    // ignore audio errors
  }
};

export const isSoundMuted = (): boolean => {
  try {
    return Boolean(loadPortalState().soundMuted);
  } catch {
    return false;
  }
};

export const playFanfare = () => {
  if (isSoundMuted()) return;
  if (Date.now() < fanfareBusyUntil) return;
  const notes: FanfareNote[] = [
    { freq: 523.25, start: 0.0, dur: 0.2, gain: 0.16, type: 'sawtooth' },
    { freq: 261.63, start: 0.0, dur: 0.22, gain: 0.14, type: 'triangle' },
    { freq: 659.25, start: 0.16, dur: 0.2, gain: 0.16, type: 'sawtooth' },
    { freq: 783.99, start: 0.32, dur: 0.24, gain: 0.18, type: 'sawtooth' },
    { freq: 523.25, start: 0.52, dur: 0.46, gain: 0.15, type: 'triangle' },
    { freq: 783.99, start: 0.52, dur: 0.46, gain: 0.12, type: 'sawtooth' },
    { freq: 1046.5, start: 0.52, dur: 0.48, gain: 0.18, type: 'sawtooth' },
    { freq: 783.99, start: 0.96, dur: 0.14, gain: 0.14, type: 'triangle' },
    { freq: 880.0, start: 1.09, dur: 0.14, gain: 0.15, type: 'triangle' },
    { freq: 987.77, start: 1.22, dur: 0.16, gain: 0.16, type: 'sawtooth' },
    { freq: 130.81, start: 1.38, dur: 0.95, gain: 0.22, type: 'triangle' },
    { freq: 523.25, start: 1.38, dur: 0.95, gain: 0.16, type: 'triangle' },
    { freq: 1046.5, start: 1.38, dur: 0.98, gain: 0.2, type: 'sawtooth' },
    { freq: 1318.51, start: 1.44, dur: 0.92, gain: 0.14, type: 'sawtooth' },
    { freq: 1567.98, start: 1.5, dur: 0.88, gain: 0.13, type: 'triangle' },
  ];
  playFanfareSequence(notes, 2.35, 1400, 4800, 0.75, 2200, 0.85);
};

export const playMistakeMelody = () => {
  if (isSoundMuted()) return;
  if (Date.now() < fanfareBusyUntil) return;
  // Výraznější sestupný motiv (G4 → F#4 → F4 → E moll) s plným basem a žesťovým témbrem
  const notes: FanfareNote[] = [
    // 1. krok: G4 + G3
    { freq: 392.0, start: 0.0, dur: 0.25, gain: 0.2, type: 'sawtooth' },
    { freq: 196.0, start: 0.0, dur: 0.25, gain: 0.2, type: 'triangle' },
    { freq: 493.88, start: 0.0, dur: 0.22, gain: 0.1, type: 'triangle' },
    // 2. krok: F#4 + F#3
    { freq: 369.99, start: 0.26, dur: 0.25, gain: 0.2, type: 'sawtooth' },
    { freq: 185.0, start: 0.26, dur: 0.25, gain: 0.2, type: 'triangle' },
    // 3. krok: F4 + F3
    { freq: 349.23, start: 0.52, dur: 0.25, gain: 0.2, type: 'sawtooth' },
    { freq: 174.61, start: 0.52, dur: 0.25, gain: 0.2, type: 'triangle' },
    // 4. závěr: plný molový akord E moll (E2 + E3 + G3 + B3 + E4)
    { freq: 82.41, start: 0.78, dur: 0.95, gain: 0.18, type: 'triangle' },
    { freq: 164.81, start: 0.78, dur: 0.95, gain: 0.22, type: 'triangle' },
    { freq: 196.0, start: 0.78, dur: 0.92, gain: 0.13, type: 'triangle' },
    { freq: 246.94, start: 0.78, dur: 0.92, gain: 0.13, type: 'sawtooth' },
    { freq: 329.63, start: 0.78, dur: 0.95, gain: 0.22, type: 'sawtooth' },
  ];
  playFanfareSequence(notes, 1.8, 1500, 2600, 0.45, 950, 0.9);
};

export const playDailyFanfare = () => {
  if (isSoundMuted()) return;
  const trigger = () => {
    pendingDailyTimer = null;
    // Slavnostnější fanfára v D dur s basovým základem, triolovým náběhem a jiskřivým finále
    const notes: FanfareNote[] = [
      // Úvodní slavnostní rozklad D dur
      { freq: 146.83, start: 0.0, dur: 0.42, gain: 0.2, type: 'triangle' },
      { freq: 293.66, start: 0.0, dur: 0.28, gain: 0.15, type: 'triangle' },
      { freq: 587.33, start: 0.0, dur: 0.22, gain: 0.16, type: 'sawtooth' },
      { freq: 739.99, start: 0.18, dur: 0.22, gain: 0.16, type: 'sawtooth' },
      { freq: 880.0, start: 0.36, dur: 0.3, gain: 0.19, type: 'sawtooth' },
      // Mezikrok — slavnostní akord A dur
      { freq: 110.0, start: 0.62, dur: 0.38, gain: 0.19, type: 'triangle' },
      { freq: 440.0, start: 0.62, dur: 0.36, gain: 0.14, type: 'triangle' },
      { freq: 659.25, start: 0.62, dur: 0.36, gain: 0.13, type: 'sawtooth' },
      { freq: 880.0, start: 0.62, dur: 0.38, gain: 0.17, type: 'sawtooth' },
      // Rychlý vzestupný triolový náběh
      { freq: 880.0, start: 1.0, dur: 0.14, gain: 0.14, type: 'triangle' },
      { freq: 987.77, start: 1.12, dur: 0.14, gain: 0.15, type: 'sawtooth' },
      { freq: 1108.73, start: 1.24, dur: 0.16, gain: 0.17, type: 'sawtooth' },
      // Vítězný návrat na vysoké D dur
      { freq: 146.83, start: 1.4, dur: 0.52, gain: 0.22, type: 'triangle' },
      { freq: 587.33, start: 1.4, dur: 0.5, gain: 0.16, type: 'triangle' },
      { freq: 880.0, start: 1.4, dur: 0.5, gain: 0.13, type: 'sawtooth' },
      { freq: 1174.66, start: 1.4, dur: 0.54, gain: 0.2, type: 'sawtooth' },
      // Krátká koruna / příprava finále
      { freq: 1108.73, start: 1.92, dur: 0.14, gain: 0.14, type: 'triangle' },
      { freq: 1174.66, start: 2.04, dur: 0.16, gain: 0.16, type: 'sawtooth' },
      // Velké závěrečné finále D dur + třpytivý rozklad nahoře
      { freq: 73.42, start: 2.2, dur: 1.15, gain: 0.22, type: 'triangle' },
      { freq: 146.83, start: 2.2, dur: 1.15, gain: 0.2, type: 'triangle' },
      { freq: 440.0, start: 2.2, dur: 1.1, gain: 0.14, type: 'triangle' },
      { freq: 587.33, start: 2.2, dur: 1.12, gain: 0.16, type: 'sawtooth' },
      { freq: 739.99, start: 2.24, dur: 1.08, gain: 0.13, type: 'sawtooth' },
      { freq: 880.0, start: 2.28, dur: 1.04, gain: 0.13, type: 'triangle' },
      { freq: 1174.66, start: 2.2, dur: 1.15, gain: 0.2, type: 'sawtooth' },
      { freq: 1479.98, start: 2.32, dur: 1.02, gain: 0.13, type: 'triangle' },
      { freq: 1760.0, start: 2.4, dur: 0.94, gain: 0.12, type: 'triangle' },
      { freq: 2349.32, start: 2.48, dur: 0.86, gain: 0.08, type: 'sine' },
    ];
    playFanfareSequence(notes, 3.35, 1600, 5600, 1.35, 2400, 0.9);
  };

  if (pendingDailyTimer !== null) {
    window.clearTimeout(pendingDailyTimer);
    pendingDailyTimer = null;
  }

  const remainingMs = fanfareBusyUntil - Date.now();
  if (remainingMs > 0) {
    pendingDailyTimer = window.setTimeout(trigger, remainingMs + 350);
  } else {
    trigger();
  }
};

export const showConfettiLayer = () => {
  try {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const colors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    for (let i = 0; i < 48; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--dur', `${1.9 + Math.random() * 1.4}s`);
      piece.style.setProperty('--delay', `${Math.random() * 0.45}s`);
      piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 240}px`);
      piece.style.setProperty('--rot', `${(Math.random() > 0.5 ? 1 : -1) * (540 + Math.random() * 540)}deg`);
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    window.setTimeout(() => layer.remove(), 3800);
  } catch {
    // ignore DOM errors
  }
};
