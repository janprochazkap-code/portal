# Changelog — Školní Portál

Všechny významné změny této aplikace jsou vedeny v souladu s historií verzí v aplikaci (`src/utils/portalCore.ts` a sekce **Changelog** v patičce `LegalFooter`).

Poslední aktualizace právních informací: **31. 12. 2026**

## v1.8.6 — 2027-01-01
- Násobení a dělení: cvičení přesunuto ze 4. ročníku do 3. ročníku.
- Násobení a dělení: v režimu „Vše“ se u násobení generuje malá násobilka včetně nuly (0–10), u dělení se nula nepoužívá ani jako dělenec, ani jako dělitel (1–10). Při částečném výběru jsou oba činitelé i dělitel s výsledkem dělení vždy jen ze zaškrtnutých čísel (+ vždy 1, 2, 3).
- Po dokončení jakéhokoli cvičení (včetně Reparátu) s alespoň jednou chybou zazní místo fanfáry nová jemná melodie značící chybu (respektuje ztlumení zvuku).

## v1.8.5 — 2027-01-01
- Sčítání a odčítání: druhý sčítanec i menšitel se nyní řídí filtrem čísel (při „Vše“ rozsah 0–10, při částečném výběru vybraná čísla včetně 10 + vždy 1, 2, 3). První číslo není filtrem omezeno a výsledek zůstává v rozsahu 0 až zvolené Max.

## v1.8.4 — 2027-01-01
- Vyjmenovaná slova: doplněna chybějící písmena před podtržítkem (`_`) v 21 nápovědných větách po B a L (např. `b_t`, `b_dlí`, `b_tva`, `b_č`, `l_t`, `ul_ce`).
- Vyjmenovaná slova: opravena délka i/í a y/ý u slov `rozbitý`, `neslýchaný`, `kopýtka` a `jazýček`, opravena věta u `hmyzí` a dublety `milion`/`vízum`/`vitamin` nahrazeny jednoznačnými slovy `mince`, `vítr` a `vidlička`.
- Rozšířen automatický audit (`npm run audit`) o kontrolu přítomnosti písmen před podtržítkem ve větě a o zachycení rozporů i/y/í/ý mezi odpovědí a nápovědou.

## v1.8.3 — 2026-12-31
- Přidána jednotná právní patička (`LegalFooter`) se záložkovým oknem (Autor, GDPR, AI, Cookies & data, Podmínky, Licence, Přístupnost, Changelog) napříč všemi obrazovkami, cvičeními i mobilním zobrazením.
- V sekci Cookies & data doplněn přesný přehled položek v `localStorage` (`skolni_portal_data_v1`), jejich velikost a bezpečné dvoukrokové smazání bez `window.alert`.
- Doplněno `<meta name="author" content="Jan Procházka" />` v `index.html`, aktualizován přehled licencí třetích stran dle skutečně nainstalovaných balíčků a založen kořenový soubor `CHANGELOG.md`.
- Z podstránek odstraněny duplicitní patičky a staré modální dialogy; historie změn konkrétního cvičení se nově zobrazuje uvnitř záložky Changelog.

## v1.8.2 — 2026-12-30
- Opraveny překlepy, gramatika, vokalizace předložek a nekonzistence v otázkách a vysvětleních napříč předměty (např. rodištěm, prsty, Fotosyntéza, Na dotek, ke konzumentovi, k východu, rudolfinské, Most Legií, ve 2. punské válce, Athény, Octavianus Augustus, do zlata, Ve městě, klidová tepová frekvence, osobní rychlovlak).
- Upraveny nápovědy a zadání, které mohly prozrazovat správnou odpověď (Bouzov, Pernštejn, Čárka ve větě v Reparátu, písmeno V u Kraje Vysočina), a doplněny chybějící souhlásky ď/ť/ň a n do popisků kategorií.
- V Počítání do 20 má režim „Přes 10“ samostatné příklady s přechodem přes desítku; doplněna validace číselného vstupu v `SessionExerciseApp`, okamžité skrytí chyby při úpravě vstupu ve Zlomcích a sjednoceno zobrazování nápovědy po odpovědi.
- Opraveno skloňování v Denní Hře (všech 5+ úkolů), popisek hmyzu v Poznávačce, závorky ve vysvětlení lineárních rovnic, text pro celou hodinu a responzivní mřížky proti přetečení na úzkých displejích při zvětšení písma.

## v1.8.1 — 2026-12-29
- Opraveno přepínání her uvnitř už splněné Denní Hry při změně ročníku (např. na mobilu): pokud byl den dokončen ještě před zavedením uzamčení sady, nyní se původní hry správně uloží a při přepnutí ročníku se už nevymění.

## v1.8.0 — 2026-12-29
- Přidáno 8 nových cvičení (celkem 54): pro 1. ročník (Sčítání a odčítání do 20, Samohlásky a délka), 2. ročník (Porovnávání čísel do 100, Měkké a tvrdé souhlásky), 9. ročník (Lineární rovnice, Větné členy a souvětí) a kategorii Ostatní (Hrady a zámky ČR, Rekordy a zajímavosti ČR).
- Přidán přepínač ztlumení zvuku (fanfár) a tmavý režim (Světlý / Tmavý / Systém) s ukládáním do prohlížeče.
- Ve Statistikách nově přibyla sekce „Slabá místa“ s tlačítkem Procvičit a sekce „Odznaky a milníky“.
- Sjednoceny klávesové zkratky (1–4, Mezerník, Enter) a nápovědy ovládání napříč kvízy.
- Aplikace je nyní plnohodnotné PWA (instalace na plochu, návod pro iOS, offline režim a indikátor připojení) a náhledový obrázek `og-image.jpg` byl zmenšen z 350 kB na 27 kB.
- Uklizeny zbylé inline styly do CSS tříd pro jednotný vzhled ve světlém i tmavém režimu.

## v1.7.6 — 2026-12-29
- Dokončená Denní Hra se nyní uzamkne až do konce dne – změna ročníku ji už neresetuje a nadále ukazuje splněnou sadu úkolů i aktivní sérii.

## v1.7.5 — 2026-12-29
- Ročník hry se nyní zobrazuje v závorce přímo za jejím názvem (např. „Násobení a dělení (4. roč.)“) na mobilní kartě Denní Hry, na stránce Denní Hry, na kartách úloh i v hlavičce otevřené hry.
- Opraven styl nadpisu předmětu (`.app-card-kicker`) na mobilních zařízeních v přehledu Denní Hry.

## v1.7.4 — 2026-12-29
- Denní Hra se nyní řídí zvoleným ročníkem: při výběru konkrétního ročníku nabízí úkoly výhradně z něj (bez doplňování úloh z jiných ročníků, i když jich je v ročníku méně než 3).
- Vylepšeno rozmanité střídání předmětů pro ročníky bez matematiky či češtiny (např. 6. a 9. ročník) a doplněny správné stavy pro ročníky bez úloh (1. a 2. ročník).

## v1.7.3 — 2026-12-29
- Aktualizovány popisy v `index.html` (`description`, `og:description`, `og:image:alt`) pro všech 10 předmětů a 46 cvičení.
- Nasazení na GitHub Pages nyní automaticky doplňuje plnou `https://` adresu pro `og:image` a `twitter:image` podle skutečné URL webu (`actions/configure-pages`).
- Ve `vite.config.ts` nahrazeno `__dirname` za `import.meta.dirname` a přidáno rozdělení buildu na menší balíčky (`codeSplitting`) – build je bez varování.

## v1.7.2 — 2026-12-29
- Kliknutím na procenta zvětšení písma (např. 110 %) se zobrazení na počítači i na mobilu rovnou vrátí zpět na 100 %.
- Vyjmenovaná slova: opraveno bíč → bič, zímoviště → zimoviště, lipový (i), třpytit se, neexistující tvary (polyknout → polykat, ližička → limonáda, brzyký → získat, ozývěna → vyzývavý) a věta u rozbít.
- Velká a zdvojená písmena: opravena zdvojená předpona nej- u položek nejjasnější, nejjemnější a největší (dříve vznikalo nejjj-/nejj-) a formulace u Karlova mostu.
- Pravopisný trenažér: opravena věta u zapomněl (Zase jsi doma…), stvořit, široko a upřesněna nápověda u z kopce.
- Rozšířen automatický audit o kontrolu shody nápovědy a odpovědi ve Vyjmenovaných slovech i kontrolu zdvojených písmen u předpony nej-.

## v1.7.1 — 2026-12-28
- Opraveno překrývání tlačítka Denní Hra se záložkou Vše v horní liště na počítači (přehledné rozdělení na řádek se značkou a řádek se všemi 11 předměty).
- Opraveno zobrazení nápovědy, zpětné vazby, tlačítek a závěrečné fanfáry u všech 19 nových kvízových cvičení.
- Vylepšen responzivní layout na telefonech (úzké hlavičky, škálování vlajek, zalamování dlouhých zadání a vyvážená mřížka ve filtru).
- Fyzikální převod teploty °C ↔ K používá přesnou hodnotu 273,15 a Jednotky dat rozlišují desítkové SI (1 kB = 1 000 B) i binární IEC (1 KiB = 1 024 B).
- Odstraněn nepoužitý náhledový obrázek z projektu.

## v1.7.0 — 2026-12-28
- Přidáno 23 nových procvičovacích her napříč 7 předměty: Angličtina (4), Zeměpis (4 vč. originálních vektorových SVG vlajek), Dějepis (3), Fyzika (3), Chemie (3), Přírodopis (3) a Informatika (3).
- Všechny nové úlohy mají vlastní původní obsah bez cizích obrázků a textů, fungují zcela offline v `localStorage` (GDPR) a jsou napojeny na Reparát, Statistiky i Denní Hru.
- Rozšířen automatický kontrolní audit o všechna nová data, převody jednotek, vzorečky i číselné soustavy.

## v1.6.7 — 2026-12-28
- Mobilní menu Filtr: uzamčeno rolování stránky na pozadí (včetně všech modálních oken) a omezeno přetečení dotykového rolování.
- Mobilní menu Filtr: hlavička i spodní lišta s tlačítkem „Potvrdit a zavřít“ jsou nyní napevno připnuté, takže jsou vždy viditelné.

## v1.6.6 — 2026-12-28
- Kompletní nastavení aplikace (velikost písma, zvolený předmět, ročník i volby režimů, délek a filtrů u jednotlivých cvičení) se nyní ukládá do `localStorage`.
- Do menu Filtr přidáno tlačítko „Obnovit výchozí nastavení“, které smaže pouze nastavení (statistiky, Reparát i Denní Hra zůstanou zachovány).

## v1.6.5 — 2026-12-28
- Mobilní verze: v tlačítku filtru vpravo nahoře je text „Filtr“ umístěn vlevo od ikonky.

## v1.6.4 — 2026-12-28
- Mobilní verze: odstraněn počet her u ročníků (v pásu filtrů i v nadpisech sekcí).
- Mobilní verze: tlačítko vpravo nahoře nyní zobrazuje text „Filtr“ místo velikosti písma.

## v1.6.3 — 2026-12-28
- Přidána pojistka proti překrytí dvou fanfár: pokud ještě dohrává fanfára ze cvičení, fanfára za splněnou Denní Hru počká na její doznění.
- Denní Hra má novou, delší a slavnostnější fanfáru (bohatší melodie s basem a závěrečným akordem).

## v1.6.2 — 2026-12-28
- Hodiny a čas a Reparát: chyby ze čtení analogového ciferníku se nyní ukládají do Reparátu i s obrázkem hodin; u intervalů se vyžaduje kladný počet minut (> 0).
- Denní Hra: fanfára za splnění celé denní sady se spustí až po návratu na Domů nebo Denní Hru (nepřekrývá se s fanfárou cvičení). Reset statistik nyní smaže i sérii, rekord a splněné dny Denní Hry.
- Český jazyk: v Koncovkách podst. jmen odstraněna neplatná volba „ý“, ve Velkých a zdvojených přidány kontrasty bez zdvojení a upřesněna skupina na švu předpony, v Čárce ve větě odstraněna nápověda v zadání, ve Spodobě znělosti nahrazeno knižní „jež“ slovem „věž“ a zkrácen popis karty.
- Úklid a sjednocení: odstraněn zbytkový náhledový modal, aktualizováno datum a text resetu v Ochraně soukromí, upřesněn limit „do 500“ v početních trenažérech, nápověda „Číslo bez jednotky“ v Obsahu a obvodu, popisek globálních dat Denní Hry ve Statistikách a rozšířen automatický audit o nová data češtiny.

## v1.6.1 — 2026-12-28
- Spodoba znělosti: opraveno 30 nápověd, které předem prozrazovaly odpověď, a upravena věta u slova „les“.
- Ú/Ů a Ě/JE: opraven neexistující tvar „větr“ na „větrný“.
- Reparát: po vymazání seznamu chyb se nyní vyprázdní i aktivní fronta, přidány klávesové zkratky 1–4, dlouhé věty se zobrazují pod sebou a nápověda už neopakuje zadání.
- Hodiny a čas: chybová hláška při neplatném vstupu zmizí hned při úpravě odpovědi.

## v1.6.0 — 2026-12-28
- Přidáno 7 nových cvičení pro Český jazyk: Ú/Ů a Ě/JE (3. roč.), Spodoba znělosti (3. roč.), Slovní druhy (4. roč.), Koncovky podst. jmen (4. roč.), Shoda podmětu (5. roč.), Velká a zdvojená písmena (5. roč.) a Čárka ve větě (7. roč.).
- Všechna nová cvičení využívají jednotný design, délku 5 / 10 / 15, nápovědu, klávesové zkratky, oslavu 100 % i automatické ukládání chyb do Reparátu.

## v1.5.3 — 2026-12-27
- Zkráceny popisky všech úloh na kartách a v seznamech pro přehlednější zobrazení při zachování čitelné velikosti písma.

## v1.5.2 — 2026-12-27
- Přejmenování „Denní úkoly“ na „Denní Hra“ v hlavičce, na úvodní stránce (desktop i mobil), ve Statistikách i v informacích o ochraně soukromí.

## v1.5.1 — 2026-12-27
- Obsah horní lišty i patičky na počítači (včetně podstránek) se nyní na širokých monitorech zarovnává do stejné šířky jako hlavní obsah stránky (82rem na úvodu, 72rem na podstránkách). Pozadí a oddělovací linky zůstávají přes celou šířku okna.

## v1.5.0 — 2026-12-27
- Přidány Denní úkoly (3 krátké úkoly každý den, každý přesně na 5 odpovědí) se zvýrazněným odkazem v horní liště hned vedle názvu Školní Portál.
- Na mobilních telefonech přidána kompaktní karta Dnešní úkoly se 3 klepacími řádky hned nad seznamem úloh.
- Přidáno ukládání série po sobě jdoucích splněných dní, historického rekordu a celkového počtu splněných dní (viditelné i na stránce Statistiky).

## v1.4.0 — 2026-12-26
- Na hlavní stránce přidáno filtrování her a úkolů podle ročníků ZŠ (shodné se Statistikami, včetně synchronizace filtru mezi přehledem a statistikami).
- Vytvořen samostatný layout pro počítače (levý panel s předměty a ročníky, mřížka karet) a pro mobilní telefony (spodní lišta pro palec, posuvné volby ročníku, kompaktní řádkový seznam a spodní vysouvací panel nastavení).
- Vylepšena ergonomie ovládacích prvků na dotykových displejích (větší klepací plochy a bezpečné okraje obrazovky).

## v1.3.7 — 2026-12-26
- Doplněny chybějící styly pro výsledkové tabulky (`.result-table`), barevné zvýraznění správných/chybných hodnot (`.status-ok` / `.status-err`) a vycentrování tlačítka v souhrnu Zlomků (`.summary-actions`).
- Tabulka výsledků ve Zlomcích obalena do posuvného kontejneru pro přehledné zobrazení na mobilních telefonech.

## v1.3.6 — 2026-12-26
- Stránka Statistiky nyní podporuje filtrování podle ročníků (přehledy Dnes / 7 dní / Celkem, graf po dnech a týdnech i tabulka úkolů).
- Tabulka Podle jednotlivých úkolů je rozdělena podle ročníků včetně souhrnných klikacích řádků pro každý ročník.

## v1.3.5 — 2026-12-26
- Všechny úlohy na hlavní stránce jsou nyní v každé kategorii rozděleny podle ročníků ZŠ (3., 4., 5., 7., 8. ročník).
- Úloha Okresní města je zařazena do skupiny Ostatní.
- Poloprázdné řádky se automaticky doplňují hned následujícím ročníkem (úspora místa na obrazovce při zachování pořadí ročníků).

## v1.3.4 — 2026-12-26
- Důkladná kontrola všech her a dat (244 vyjmenovaných slov, 74 pravopisných položek, 14 krajů, 77 okresů a všechny matematické generátory).
- Vyjmenovaná slova: opraveno umývadlo → umyvadlo, nahrazeny chybné/nečeské tvary (bíť, pytlář, proschlý, zaschnout, oschlý, odzývat se, zazývat), opravena nápověda u syrovátky a několik vět.
- Pravopisný trenažér: sjednocen tvar u sklouznout a doplněna nápověda pro předložky s/z.
- Kraje ČR a Okresní města: v režimu město → kraj/okres se už nenabízí matoucí možnost „Hlavní město Praha“ jako chybná odpověď.
- Sčítání/odčítání a Násobení/dělení: čísla 1, 2, 3 jsou nyní při jakémkoli částečném výběru skutečně zahrnuta i v generování příkladů (nejen při 0–1 vybraném čísle), přesně podle popisku pod tlačítkem Ověřit.
- Hodiny a čas: zpřesněno ověření formátu (0:00–23:59, 24:00), kontrola překlepů bez falešného započítání chyby a přesnější popis malé ručičky.
- Zlomky a Zaokrouhlování: vyřazeny triviální úlohy (součet 1/1 a už zaokrouhlená čísla).

## v1.3.3 — 2026-12-26
- Na stránce Statistiky přidáno tlačítko Resetovat statistiky s potvrzením.
- Prázdné ukazatele úspěšnosti ve statistikách se nyní zobrazují neutrálně (—) místo zelených 0 %.
- Sjednoceno a vycentrováno zarovnání lišty s výběrem délky testu, písmen a režimů ve všech hrách (včetně Zlomků).

## v1.3.2 — 2026-12-26
- Opraven pád instalace balíčků při buildu na GitHub Actions (odstraněna konfliktní nepoužívaná závislost `esbuild@^0.25.0`, která kolidovala s Vite 8).
- Relativní cesta `base: "./"` se nyní používá pouze pro produkční build (GitHub Pages), zatímco vývojový náhled používá `"/"`.

## v1.3.1 — 2026-12-26
- Připraveno nasazení na GitHub Pages (relativní cesty ve Vite/HTML a workflow GitHub Actions s automatickým auditem, kontrolou typů a buildem).
- V okně „Ochrana soukromí & informace“ doplněn poskytovatel hostingu GitHub, Inc. (GitHub Pages) včetně odkazu na zásady soukromí a informace o přenosu technických údajů.

## v1.3.0 — 2026-12-26
- Přidána samostatná stránka Statistiky s celkovými přehledy (Dnes, Posledních 7 dní, Celkem), grafem podle dnů a týdnů a podrobnou tabulkou pro jednotlivé úkoly.
- Odkaz Statistiky přesunut vpravo na stejný řádek jako kategorie předmětů.

## v1.2.0 — 2026-12-26
- Sjednocen princip všech cvičení: volba délky testu 5 / 10 / 15, bez živých ukazatelů Správně / Chyby / Série (výsledky až v souhrnu a statistikách).
- Přidáno tlačítko Nápověda ke všem typům úloh (bez prozrazení správného výsledku).
- Zlomky převedeny na testy s vyhodnocením a fanfárou; chyby ze Zlomků se ukládají do Reparátu.
- Přidáno okno „Ochrana soukromí & informace“ (localStorage, vhodnost pro děti, licence, AI poznámka, tlačítko pro smazání dat) a smazány staré přiložené soubory.
- Zlepšena přístupnost (WCAG AA kontrast barev, prefers-reduced-motion, aria-label u vstupů, fokus klávesnice), přidány `favicon.svg` a `og-image.jpg`.
- Opraven počet slov v changelogu Vyjmenovaných slov (244 položek) a odstraněny nepoužívané balíčky z `package.json`.

## v1.1.0 — 2026-12-25
- Přidány nové úlohy: Pořadí operací, Římské číslice, Procenta a zlomky, Hodiny a čas (s ciferníkem) a Pravopisný trenažér (mě/mně, s/z, tvrdé/měkké i/y).
- Do Zlomků přidáno odčítání i smíšená čísla.
- Přidán režim Reparát pro procvičování vlastních posledních chyb.
- Přidán automatický kontrolní skript dat a generátorů (`npm run audit`).
- Opraveny chyby ve Vyjmenovaných slovech, doplněn Okres Třebíč, zpřesněny převody jednotek a dělení.

## v1.0.12 — 2026-12-24
- Přidány nové aplikace ze sekce Matematika (Zaokrouhlování čísel, Jednotky a převody, Porovnávání zlomků, Obsah a obvod, Mocniny a odmocniny).
- Z hlavní stránky odstraněny nepřipravené (neexistující) aplikace.

## v1.0.11 — 2026-12-24
- Na hlavní stránce přidán čistě textový popisek kategorie (varianta 2) nad názvem každé aplikace.

## v1.0.10 — 2026-12-24
- Přidána aplikace Okresní města (duplikát aplikace Kraje ČR pro okresy ČR) v sekci Prvouka.

## v1.0.9 — 2026-12-24
- Aktivována aplikace Kraje ČR (Přiřazování krajských měst) v sekci Prvouka.

## v1.0.8 — 2026-12-23
- Na hlavní stránce nahrazena aplikace Násobilka novou aplikací Násobení a dělení (duplikát Sčítání a odčítání s operacemi × a ÷).

## v1.0.7 — 2026-12-23
- Aplikace Sčítání a odčítání upravena: výběr maximálního výsledku (50, 100, 200, Bez omezení), odstraněny volby operací a čísla 1, 2, 3.

## v1.0.6 — 2026-12-23
- Do sekce Matematika přidána aplikace Sčítání (sčítání a odčítání bez numerické klávesnice).

## v1.0.5 — 2026-12-22
- Opraveno zobrazení aktuální verze v patičce hlavní stránky (`v1.0.5`) a přidán cache-busting parametr u `core.js`.
- U karty Násobilka aktualizován popis na rozsah 1–10.

## v1.0.4 — 2026-12-22
- Do sekce Matematika přidána aplikace Násobilka.

## v1.0.3 — 2026-12-22
- Fanfára v `core.js` rozšířena na delší a intenzivnější verzi (akordy, oktávy, filtr a dozvuk).

## v1.0.2 — 2026-12-22
- Sdílená fanfára (`PortalCore.playFanfare` / `celebratePerfect`) přesunuta do `core.js` pro všechny aplikace.

## v1.0.1 — 2026-12-22
- Z hlavní stránky odstraněn indikátor „👤 Žák“ v horní liště.

## v1.0.0 — 2026-12-21
- Základní rozcestník rozdělený do modulů (HTML / CSS / JS).
- Dvouřádková navigace s předměty přes celou šířku.
- Ovládání velikosti 80 %–120 % s ukládáním do prohlížeče.
- Sdílené statistiky (Dnes a Celkové) pro všechny podaplikace.
