import { ChangelogEntry } from '../../utils/portalCore';

export interface SessionModeOption {
  value: string;
  label: string;
}

export interface GeneratedSessionItem {
  subtitle: string;
  prompt: string;
  answer: string;
  explain: string;
  options?: string[];
  placeholder?: string;
}

export interface SessionExerciseConfig {
  appId: string;
  title: string;
  modes: SessionModeOption[];
  lengths: number[];
  kbTip: string;
  placeholder: string;
  changelog: ChangelogEntry[];
  generateItem: (mode: string) => GeneratedSessionItem;
}

export interface ArithmeticDrillConfig {
  appId: string;
  title: string;
  kind: 'add_sub' | 'mul_div';
  changelog: ChangelogEntry[];
}

export const randInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const shuffle = <T,>(arr: T[]): T[] => {
  const c = arr.slice();
  for (let i = c.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
};

const UNITS: Record<'length' | 'mass' | 'time', { u: string; f: number }[]> = {
  length: [
    { u: 'mm', f: 1 },
    { u: 'cm', f: 10 },
    { u: 'dm', f: 100 },
    { u: 'm', f: 1000 },
    { u: 'km', f: 1000000 },
  ],
  mass: [
    { u: 'g', f: 1 },
    { u: 'kg', f: 1000 },
    { u: 't', f: 1000000 },
  ],
  time: [
    { u: 's', f: 1 },
    { u: 'min', f: 60 },
    { u: 'h', f: 3600 },
  ],
};

export const SESSION_MATH_CONFIGS: Record<string, SessionExerciseConfig> = {
  math_mocniny: {
    appId: 'math_mocniny',
    title: '²√ Mocniny a odmocniny',
    modes: [
      { value: 'all', label: 'Vše' },
      { value: 'pow', label: 'Mocniny' },
      { value: 'sqrt', label: 'Odmocniny' },
    ],
    lengths: [10, 20],
    kbTip: 'Enter = ověřit / další úloha.',
    placeholder: 'Výsledek',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-24',
        changes: [
          'Nová aplikace Mocniny a odmocniny.',
          'Jednotné dvoustupňové ovládání přes Enter (Ověřit → Další / Vyhodnotit).',
        ],
      },
    ],
    generateItem: (mode) => {
      const isSqrt = mode === 'sqrt' || (mode === 'all' && randInt(0, 1) === 1);
      if (isSqrt) {
        const n = randInt(2, 15);
        return {
          subtitle: 'Vypočítej druhou odmocninu:',
          prompt: `√${n * n} = ?`,
          answer: String(n),
          explain: `${n}² = ${n * n}.`,
        };
      }
      const n = randInt(2, 12);
      const exp = n <= 5 ? randInt(2, 3) : 2;
      const ans = Math.pow(n, exp);
      const sup = exp === 3 ? '³' : '²';
      return {
        subtitle: 'Vypočítej mocninu:',
        prompt: `${n}${sup} = ?`,
        answer: String(ans),
        explain: `${n}${sup} = ${ans}.`,
      };
    },
  },

  math_obsah_obvod: {
    appId: 'math_obsah_obvod',
    title: '📐 Obsah a obvod',
    modes: [
      { value: 'all', label: 'Vše' },
      { value: 'sq', label: 'Čtverec' },
      { value: 'rect', label: 'Obdélník' },
    ],
    lengths: [10, 20],
    kbTip: 'Enter = ověřit / další úloha.',
    placeholder: 'Výsledek',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-24',
        changes: [
          'Nová aplikace Obsah a obvod.',
          'Jednotné dvoustupňové ovládání přes Enter (Ověřit → Další / Vyhodnotit).',
        ],
      },
    ],
    generateItem: (mode) => {
      const s = mode === 'all' ? (['sq', 'rect'] as const)[randInt(0, 1)] : mode;
      if (s === 'sq') {
        const a = randInt(2, 15);
        const isArea = randInt(0, 1) === 0;
        const ans = isArea ? a * a : 4 * a;
        return {
          subtitle: isArea ? 'Vypočítej obsah čtverce:' : 'Vypočítej obvod čtverce:',
          prompt: `a = ${a} cm → ${isArea ? 'S' : 'o'} = ?`,
          answer: String(ans),
          explain: `${isArea ? 'S = a·a' : 'o = 4·a'} = ${ans} cm${isArea ? '²' : ''}.`,
        };
      }
      const a = randInt(2, 12);
      const b = randInt(2, 12);
      const isArea = randInt(0, 1) === 0;
      const ans = isArea ? a * b : 2 * (a + b);
      return {
        subtitle: isArea ? 'Vypočítej obsah obdélníku:' : 'Vypočítej obvod obdélníku:',
        prompt: `a = ${a} cm, b = ${b} cm → ${isArea ? 'S' : 'o'} = ?`,
        answer: String(ans),
        explain: `${isArea ? 'S = a·b' : 'o = 2·(a+b)'} = ${ans} cm${isArea ? '²' : ''}.`,
      };
    },
  },

  math_porovnani_zlomku: {
    appId: 'math_porovnani_zlomku',
    title: '⚖️ Porovnávání zlomků',
    modes: [
      { value: 'all', label: 'Porovnání' },
      { value: 'to-dec', label: 'Na desetinné' },
    ],
    lengths: [10, 20],
    kbTip: 'Klávesy 1–3 nebo Enter pro další úlohu.',
    placeholder: 'Desetinné číslo',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-24',
        changes: [
          'Nová aplikace Porovnávání zlomků.',
          'Jednotné dvoustupňové ovládání přes Enter (Ověřit → Další / Vyhodnotit).',
        ],
      },
    ],
    generateItem: (mode) => {
      if (mode === 'to-dec') {
        const denoms = [2, 4, 5, 10, 20, 25];
        const d = denoms[randInt(0, denoms.length - 1)];
        const n = randInt(1, d - 1);
        const ans = Number((n / d).toFixed(3));
        const formatted = String(ans).replace('.', ',');
        return {
          subtitle: 'Převeď zlomek na desetinné číslo:',
          prompt: `${n} / ${d}`,
          answer: formatted,
          explain: `${n}/${d} = ${formatted}.`,
        };
      }
      const a = randInt(1, 7);
      const b = randInt(a + 1, 9);
      const c = randInt(1, 7);
      const d = randInt(c + 1, 9);
      const left = a * d;
      const right = c * b;
      const ans = left > right ? '>' : left < right ? '<' : '=';
      return {
        subtitle: 'Vyber správné znaménko:',
        prompt: `${a}/${b}  ___  ${c}/${d}`,
        answer: ans,
        options: shuffle(['<', '>', '=']),
        explain: `${a}/${b} ${ans} ${c}/${d}.`,
      };
    },
  },

  math_prevody: {
    appId: 'math_prevody',
    title: '📏 Jednotky a převody',
    modes: [
      { value: 'all', label: 'Vše' },
      { value: 'length', label: 'Délka' },
      { value: 'mass', label: 'Hmotnost' },
      { value: 'time', label: 'Čas' },
    ],
    lengths: [10, 20],
    kbTip: 'Enter = ověřit / další úloha.',
    placeholder: 'Hodnota',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-24',
        changes: [
          'Nová aplikace Jednotky a převody.',
          'Jednotné dvoustupňové ovládání přes Enter (Ověřit → Další / Vyhodnotit).',
        ],
      },
    ],
    generateItem: (mode) => {
      const cats: ('length' | 'mass' | 'time')[] = ['length', 'mass', 'time'];
      const cat =
        mode === 'all' ? cats[randInt(0, cats.length - 1)] : (mode as 'length' | 'mass' | 'time');
      const list = UNITS[cat];
      const iA = randInt(0, list.length - 1);
      let iB = randInt(0, list.length - 1);
      if (iB === iA) iB = (iA + 1) % list.length;
      const a = list[iA];
      const b = list[iB];
      const val = cat === 'time' ? randInt(1, 12) * (a.f < b.f ? 5 : 1) : randInt(1, 50);
      const ans = Number(((val * a.f) / b.f).toFixed(4));
      const formatted = String(ans).replace('.', ',');
      return {
        subtitle: 'Převeď jednotku:',
        prompt: `${val} ${a.u} = ? ${b.u}`,
        answer: formatted,
        explain: `${val} ${a.u} = ${formatted} ${b.u}.`,
      };
    },
  },

  math_zaokrouhlovani: {
    appId: 'math_zaokrouhlovani',
    title: '🔢 Zaokrouhlování čísel',
    modes: [
      { value: 'all', label: 'Vše' },
      { value: '10', label: 'Desítky' },
      { value: '100', label: 'Stovky' },
      { value: '1000', label: 'Tisíce' },
      { value: 'dec1', label: 'Des. místa' },
    ],
    lengths: [10, 20],
    kbTip: 'Enter = ověřit / další úloha.',
    placeholder: 'Výsledek',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-24',
        changes: [
          'Nová aplikace Zaokrouhlování čísel.',
          'Jednotné dvoustupňové ovládání přes Enter (Ověřit → Další / Vyhodnotit).',
        ],
      },
    ],
    generateItem: (mode) => {
      const modes = ['10', '100', '1000', 'dec1'];
      const m = mode === 'all' ? modes[randInt(0, modes.length - 1)] : mode;
      if (m === 'dec1') {
        const n = Number((randInt(10, 999) / 100 + randInt(0, 9) * 0.001).toFixed(2));
        const ans = Math.round(n * 10) / 10;
        const formatted = String(ans).replace('.', ',');
        return {
          subtitle: 'Zaokrouhli na jedno desetinné místo:',
          prompt: String(n).replace('.', ','),
          answer: formatted,
          explain: `Na 1 desetinné místo je to ${formatted}.`,
        };
      }
      const step = Number(m);
      const n = randInt(step, step * 25);
      const ans = Math.round(n / step) * step;
      const label = m === '10' ? 'desítky' : m === '100' ? 'stovky' : 'tisíce';
      return {
        subtitle: `Zaokrouhli na ${label}:`,
        prompt: String(n),
        answer: String(ans),
        explain: `Na ${label} je to ${ans}.`,
      };
    },
  },
};

export const ARITHMETIC_DRILL_CONFIGS: Record<string, ArithmeticDrillConfig> = {
  math_scitani: {
    appId: 'math_scitani',
    title: '➕ Sčítání a odčítání',
    kind: 'add_sub',
    changelog: [
      {
        version: 'v1.1.6',
        date: '2026-12-23',
        changes: [
          'Opraveno dvojí spuštění při stisku Enter: první Enter zobrazí zpětnou vazbu (správně/chyba), teprve druhý Enter přepne na další příklad nebo vyhodnocení.',
        ],
      },
      {
        version: 'v1.1.5',
        date: '2026-12-23',
        changes: [
          'Opraveno ovládání klávesou Enter: první Enter potvrdí odpověď, další Enter přeskočí na další příklad (nebo vyhodnocení).',
        ],
      },
      {
        version: 'v1.1.4',
        date: '2026-12-23',
        changes: [
          'Pod tlačítko Ověřit přidána informace v závorce o vybraných číslech (včetně vždy aktivních 1, 2, 3 při částečném výběru).',
        ],
      },
      {
        version: 'v1.1.3',
        date: '2026-12-23',
        changes: [
          'Pokud je vybráno pouze jedno číslo (nebo žádné), čísla 1, 2, 3 zůstávají v poolu pro sčítání a odčítání (s ohledem na max. výsledek).',
        ],
      },
      {
        version: 'v1.1.2',
        date: '2026-12-23',
        changes: [
          'Upraveno generování příkladů tak, aby výsledek (součet i rozdíl) nebyl nikdy menší než 0.',
        ],
      },
      {
        version: 'v1.1.1',
        date: '2026-12-23',
        changes: [
          'Délka 5 a 10 přesunuta do samostatného panelu s popiskem „Délka:“.',
          'Pokud jsou zaškrtnuta pouze některá čísla (nebo žádné -> 1, 2, 3), oba členy příkladu jsou vybírány pouze z těchto čísel.',
          'Pokud je zaškrtnuto „Vše“, příklady se generují primárně podle zvolené maximální hodnoty součtu/rozdílu.',
        ],
      },
      {
        version: 'v1.1.0',
        date: '2026-12-23',
        changes: [
          'Nadpis změněn na „Sčítání a odčítání“.',
          'Odstraněno tlačítko výběru operací – vždy se kombinuje sčítání i odečítání.',
          'Z výběru čísel odstraněna 1, 2, 3; pokud není nic zaškrtnuto, počítá se s čísly 1, 2, 3.',
          'Přidán výběr maximálního výsledku: 50, 100, 200 a Bez omezení.',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-23',
        changes: [
          'Nová aplikace Sčítání vytvořená jako klon Násobilky (pouze sčítání + a odčítání −).',
        ],
      },
    ],
  },

  math_nasobeni_deleni: {
    appId: 'math_nasobeni_deleni',
    title: '✖️ Násobení a dělení',
    kind: 'mul_div',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-23',
        changes: [
          'Nová aplikace Násobení a dělení vytvořená jako duplikát Sčítání a odčítání (operace × a ÷, stejné chování, Enter a výběr čísel).',
        ],
      },
    ],
  },
};

export const FRACTIONS_CHANGELOG: ChangelogEntry[] = [
  {
    version: 'v1.1.0',
    date: '2026-12-21',
    changes: [
      'Odstraněno ovládání velikosti písma z hlavičky podstránky (řídí ho hlavní portál).',
      'Přidán vlastní changelog podstránky Zlomky.',
    ],
  },
  {
    version: 'v1.0.0',
    date: '2026-12-21',
    changes: [
      'Sčítání zlomků a krácení na základní tvar (včetně režimu Mix).',
      'Nápověda, kontrola ekvivalentních zlomků a ukládání statistik do PortalCore.',
    ],
  },
];
