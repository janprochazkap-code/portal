---
name: legal-footer
description: Audit a web app's real behavior and add a reusable LegalFooter component (GDPR, EU AI Act transparency, ePrivacy/localStorage manager with delete button, Terms, actual OSS licenses from package.json, Accessibility, and Changelog), <meta name="author">, and root CHANGELOG.md. Use when adding or updating legal/privacy footers, GDPR notices, AI Act disclosures, or changelogs in React/Vite/Next.js web apps.
---

# Automatická právní patička, GDPR, AI Act a Changelog

> Použití: Přilož nebo zkopíruj obsah tohoto skillu v jiné webové aplikaci (React/Vite/Next.js apod.). Volitelně připiš název aplikace, cílovou verzi, jazyk rozhraní (CZ/EN) nebo kontaktní e-mail.

## Úkol

Nejprve proveď důkladný technický audit skutečného kódu cílové aplikace a poté do jejího hlavního layoutu přidej znovupoužitelnou komponentu `LegalFooter` s přístupným modálním dialogem, značku `<meta name="author">` a soubor `CHANGELOG.md`.

**Zásada pravdivosti:** Všechna právní a technická tvrzení musí přesně odpovídat skutečnému chování kódu — nic si nevymýšlej a nekopíruj naslepo věty z jiné aplikace (např. nezmiňuj uživatelské profily, EXIF/GPS ani nahrávání souborů, pokud je aplikace vůbec nepoužívá).

## Výchozí údaje o autorovi

- **Jméno:** Jan Procházka
- **Právní postavení:** fyzická osoba — nepodnikatel (projekt není provozován v rámci podnikání, bez IČO a DIČ)
- **Kontaktní e-mail:** zatím neuveden *(nikdy nevkládej osobní e-mail do kódu, UI, dokumentace ani `CHANGELOG.md`, pokud ho uživatel v zadání výslovně neuvede)*
- **Copyright:** `© 2026 Jan Procházka` *(uprav rok podle aktuálního data)*
- **Obchodní údaje:** pokud aplikace neobsahuje platby, předplatné ani reklamy, uveď výslovně, že nenabízí placené služby, předplatné ani uzavírání spotřebitelských smluv.

---

## Krok 1: Technický audit kódu cílové aplikace

Prohledej repozitář (mimo `node_modules`, `dist`, `.git`) a zaznamenej skutečná fakta:

1. **Síťové požadavky třetích stran:** externí fonty (`fonts.googleapis.com`, `fonts.gstatic.com`), CDN (`jsdelivr`, `unpkg`, `gstatic`, `storage.googleapis.com`), externí API, `fetch` / `XMLHttpRequest` / `WebSocket`, analytika (`gtag`, `plausible`, `sentry`, `posthog`, pixel apod.), mapy, OAuth, databáze a hosting (např. GitHub Pages, Cloudflare Pages, Netlify, Vercel).
2. **Úložiště prohlížeče a cookies:** všechna použití `localStorage`, `sessionStorage`, `IndexedDB`, `document.cookie` a Service Worker / Workbox cache (PWA). Ověř, zda klíče nebo hodnoty neukládají osobní údaje či čitelné názvy souborů/složek.
3. **Osobní a citlivá data:** zda aplikace zpracovává formuláře, účty, e-maily, fotografie, nahrané soubory, metadata EXIF/GPS nebo obličeje/biometrii (čl. 9 GDPR).
4. **AI / ML funkce:** jaké modely se skutečně používají za běhu (lokální WASM/ML v prohlížeči vs. cloudová placená API vs. žádné AI za běhu), zda jsou opt-in a zda je placená AI vypnutá ve veřejném vydání. Odděl **AI použitou při vývoji** od **AI běžící v aplikaci**.
5. **Knihovny a licence:** z `package.json` a skutečně nainstalovaných balíčků (`node_modules/<balíček>/package.json`) vypiš hlavní závislosti, jejich reálné verze a licence (`MIT`, `Apache-2.0`, `ISC`, `BSD` apod.).
6. **Rozporná tvrzení v UI:** zkontroluj existující texty typu „100 % lokální“, „nic se nikam neodesílá“, „bez cookies“ a ověř je proti bodům 1–4.
7. **Duplicitní patičky a staré modály:** najdi všechny existující `<footer>`, stará okna typu „Ochrana soukromí“, „Changelog“ a jejich propisy (`onOpenPrivacy`, `onOpenChangelog`), aby bylo možné je bezpečně sjednotit do jediné globální patičky.

---

## Krok 2: Návrh/provedení GDPR zpevnění (pokud audit najde problém)

- **Externí Google Fonts:** nahraď systémovými fonty nebo lokálně hostovanými soubory, aby při běžném načtení nevznikaly zbytečné přenosy IP adresy třetím stranám.
- **Externí AI/WASM modely z CDN:** pokud se stahují automaticky, přepni je na **opt-in** (výchozí vypnuté) a uveď konkrétní domény.
- **Osobní údaje v klíčích `localStorage`:** pokud klíč obsahuje čitelné jméno, název složky nebo souboru, nahraď ho deterministickým hashem.
- **Nepřesné marketingové formulace:** zpřesni např. na *„Zpracování běží lokálně v prohlížeči“* a pravdivě uveď případné požadavky na hosting (např. logování IP adresy GitHub Pages).
- **Placené AI API ve veřejném vydání:** pokud nemá být veřejně dostupné, zablokuj ho v klientovi i na serveru (HTTP `403`).

---

## Krok 3: Implementace `LegalFooter`, metadat a `CHANGELOG.md`

1. **Komponenta `LegalFooter`** (např. `src/components/LegalFooter.tsx`):
   - Připoj ji do **hlavního layoutu aplikace**, aby byla přítomná **na každé obrazovce, podstránce i v mobilním zobrazení** (případně s rezervou pro spodní mobilní navigaci).
   - Odstraň duplicitní patičky a staré modály z podstránek.
   - Modální dialog musí podporovat:
     - zavření klávesou `Esc` a kliknutím na pozadí,
     - přesun fokusu na tlačítko zavření a pozastavení klávesových zkratek okolní aplikace při otevření dialogu,
     - ARIA atributy (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`),
     - světlý i tmavý režim (pomocí CSS proměnných / tříd aplikace) a jazyk aplikace (CZ/EN u vícejazyčných aplikací),
     - filtr záložek **`Vše` + 8 sekcí** a odrolování obsahu dialogu nahoru při změně záložky.
   - Pokud mají podstránky vlastní historii změn, předej ji volitelnou prop `pageChangelog` / `pageLabel` a zobraz ji v záložce **Changelog** nad hlavní historií aplikace.

2. **Povinných 8 sekcí (odkazy v patičce i sekce/záložky v modálu):**
   1. **Autor a provozovatel** — jméno, právní postavení (fyzická osoba — nepodnikatel, bez IČO/DIČ), stav kontaktního e-mailu, případná absence placených služeb/předplatného/reklam.
   2. **GDPR a ochrana osobních údajů** — skutečné místo zpracování, přesný seznam požadavků třetích stran včetně hostingu (např. `GitHub Pages` / `GitHub, Inc.` a odkaz na zásady soukromí), pravdivá informace o citlivých/biometrických datech a EXIF/GPS (jen co odpovídá realitě), případná odpovědnost uživatele na sdílených zařízeních, práva subjektů údajů (čl. 15–22 GDPR) a odkaz na ÚOOÚ (`https://www.uoou.cz`).
   3. **Informace o AI (transparentnost dle EU AI Act)** — jaké modely běží za běhu (nebo výslovně žádné), stav případného placeného AI API, odlišení AI použité při vývoji, upozornění na pomocný charakter, možnou chybovost a lidský dohled.
   4. **Cookies a lokální úložiště (ePrivacy)** — pravdivé info o `document.cookie`, `sessionStorage`, `IndexedDB`, Service Worker cache a přesný seznam klíčů `localStorage` + živý souhrn (počet položek, velikost, rozpad) a **funkční tlačítko pro smazání uložených dat této aplikace s dvoukrokovým potvrzením přímo v dialogu (nikdy `window.alert`/`window.confirm`)**.
   5. **Podmínky použití a omezení odpovědnosti** — poskytováno „tak jak je“, omezení odpovědnosti, doporučení zálohovat soubory (jen pokud aplikace se soubory pracuje, jinak upřesnit) či ověřovat důležité informace z oficiálních zdrojů.
   6. **Autorská práva a licence třetích stran** — copyright `© 2026 Jan Procházka` a tabulka skutečných hlavních open-source knihoven, jejich reálných verzí a licencí z `package.json` / `node_modules`.
   7. **Přístupnost** — reálně implementované klávesové zkratky, úprava písma / kontrastní a barevné režimy, ARIA popisky.
   8. **Changelog** — aktuální verze aplikace, datum poslední aktualizace právních informací a strukturovaná historie verzí (včetně volitelného pod-changelogu aktuální podstránky).

3. **Právní poznámka v dialogu:** na konec modálního okna uveď informaci, že přehled má informativní charakter a nenahrazuje individuální právní poradenství.
4. **HTML metadata:** do `<head>` v `index.html` (nebo hlavního layoutu) přidej `<meta name="author" content="Jan Procházka" />`.
5. **Kořenový `CHANGELOG.md`:** vytvoř nebo aktualizuj `CHANGELOG.md` v kořeni repozitáře v přesném souladu s `CHANGELOG[0].version` v aplikaci.

---

## Krok 4: Závěrečná kontrola

1. **Únik citlivých údajů:** ověř vyhledáváním napříč kódem, HTML, dokumentací i `CHANGELOG.md`, že nebyl omylem vložen osobní e-mail, API klíč ani privátní token.
2. **Shoda se skutečným kódem:** ověř, že:
   - existuje jen jedna globální patička (žádné zapomenuté duplicity na podstránkách),
   - seznam `localStorage` klíčů, externích domén a verzí/licencí knihoven přesně odpovídá kódu,
   - `CHANGELOG[0].version` v aplikaci odpovídá nejnovější verzi v `CHANGELOG.md`,
   - texty nezmiňují neexistující funkce (např. profily, upload souborů, EXIF),
   - v aplikaci není `window.alert`, `window.confirm` ani `window.open`.
3. **Build a testy:** spusť kontrolu typů/lint, případný vlastní audit skript (`npm run audit`) a produkční build (`npm run build`). (Pokud build nástroj sdílí zámek, spouštěj produkční build až po skončení předchozí kompilace.)
4. **Krátké závěrečné shrnutí uživateli:**
   - co bylo zjištěno auditem, přidáno nebo opraveno,
   - jaká omezení zůstávají (např. chybějící kontaktní e-mail před veřejným spuštěním v EU).
