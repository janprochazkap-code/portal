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
  hint?: string;
  options?: string[];
  placeholder?: string;
  compareMode?: 'number' | 'text-ci';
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

const ROMAN_PAIRS: [number, string][] = [
  [1000, 'M'],
  [900, 'CM'],
  [500, 'D'],
  [400, 'CD'],
  [100, 'C'],
  [90, 'XC'],
  [50, 'L'],
  [40, 'XL'],
  [10, 'X'],
  [9, 'IX'],
  [5, 'V'],
  [4, 'IV'],
  [1, 'I'],
];

export const toRoman = (num: number): string => {
  let rem = num;
  let out = '';
  for (const [val, sym] of ROMAN_PAIRS) {
    while (rem >= val) {
      out += sym;
      rem -= val;
    }
  }
  return out;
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
    lengths: [5, 10, 15],
    kbTip: 'Enter = ověřit / další úloha.',
    placeholder: 'Výsledek',
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 úloh (výchozí 5).',
          'Přidáno tlačítko Nápověda pro mocniny i odmocniny.',
        ],
      },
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
          hint: `Hledáš kladné číslo, které vynásobené samo sebou dá ${n * n}.`,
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
        hint: exp === 3 ? `${n}³ znamená ${n} × ${n} × ${n}.` : `${n}² znamená ${n} × ${n}.`,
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
    lengths: [5, 10, 15],
    kbTip: 'Enter = ověřit / další úloha.',
    placeholder: 'Číslo bez jednotky',
    changelog: [
      {
        version: 'v1.1.1',
        date: '2026-12-28',
        changes: ['Upřesněn popisek vstupního pole na „Číslo bez jednotky“.'],
      },
      {
        version: 'v1.1.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 úloh (výchozí 5).',
          'Přidáno tlačítko Nápověda se vzorci pro čtverec i obdélník.',
        ],
      },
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
          hint: isArea
            ? 'Vzorec pro obsah čtverce: S = a × a (výsledek je v cm²).'
            : 'Vzorec pro obvod čtverce: o = 4 × a (součet všech 4 stejných stran).',
        };
      }
      const a = randInt(2, 12);
      let b = randInt(2, 12);
      while (b === a) b = randInt(2, 12);
      const isArea = randInt(0, 1) === 0;
      const ans = isArea ? a * b : 2 * (a + b);
      return {
        subtitle: isArea ? 'Vypočítej obsah obdélníku:' : 'Vypočítej obvod obdélníku:',
        prompt: `a = ${a} cm, b = ${b} cm → ${isArea ? 'S' : 'o'} = ?`,
        answer: String(ans),
        explain: `${isArea ? 'S = a·b' : 'o = 2·(a+b)'} = ${ans} cm${isArea ? '²' : ''}.`,
        hint: isArea
          ? 'Vzorec pro obsah obdélníku: S = a × b (výsledek je v cm²).'
          : 'Vzorec pro obvod obdélníku: o = 2 × (a + b).',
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
    lengths: [5, 10, 15],
    kbTip: 'Klávesy 1–3 nebo Enter pro další úlohu.',
    placeholder: 'Desetinné číslo',
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 úloh (výchozí 5).',
          'Přidáno tlačítko Nápověda pro porovnání i převod na desetinné číslo.',
        ],
      },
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
          hint: `Vyděl čitatele (${n}) jmenovatelem (${d}), nebo rozšiř zlomek na desetiny či setiny.`,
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
        hint: `Převeď na společného jmenovatele pomocí křížového násobení: porovnej ${a} × ${d} a ${c} × ${b}.`,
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
    lengths: [5, 10, 15],
    kbTip: 'Enter = ověřit / další úloha.',
    placeholder: 'Hodnota',
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 úloh (výchozí 5).',
          'Přidáno tlačítko Nápověda s převodním poměrem jednotek.',
        ],
      },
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
      let a = list[0];
      let b = list[1];
      let val = 1;

      if (cat === 'time') {
        const iA = randInt(0, list.length - 1);
        let iB = randInt(0, list.length - 1);
        while (iB === iA) iB = randInt(0, list.length - 1);
        a = list[iA];
        b = list[iB];
        if (a.f < b.f) {
          // Exact integer conversion when going from smaller to larger time unit
          const ratio = b.f / a.f;
          val = randInt(1, 10) * ratio;
        } else {
          val = randInt(1, 12);
        }
      } else {
        // Pick pairs with ratio <= 1000 so results are clean school-level decimals (never 0)
        let iA = 0;
        let iB = 0;
        do {
          iA = randInt(0, list.length - 1);
          iB = randInt(0, list.length - 1);
        } while (
          iA === iB ||
          Math.max(list[iA].f / list[iB].f, list[iB].f / list[iA].f) > 1000
        );
        a = list[iA];
        b = list[iB];
        if (a.f < b.f) {
          const ratio = b.f / a.f;
          // At most 3 clean decimal places (and strictly > 0)
          const minStep = ratio >= 1000 ? 10 : 1;
          const mult = randInt(1, 50) * minStep;
          val = mult;
        } else {
          val = randInt(1, 50);
        }
      }

      const exact = (val * a.f) / b.f;
      const ans = Number(exact.toFixed(6));
      const formatted = String(ans).replace('.', ',');
      const factor = a.f > b.f ? a.f / b.f : b.f / a.f;
      const hint =
        a.f > b.f
          ? `1 ${a.u} = ${factor} ${b.u}. Převádíš z větší jednotky na menší → násob ${factor}.`
          : `1 ${b.u} = ${factor} ${a.u}. Převádíš z menší jednotky na větší → děl ${factor}.`;
      return {
        subtitle: 'Převeď jednotku:',
        prompt: `${val} ${a.u} = ? ${b.u}`,
        answer: formatted,
        explain: `${val} ${a.u} = ${formatted} ${b.u}.`,
        hint,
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
    lengths: [5, 10, 15],
    kbTip: 'Enter = ověřit / další úloha.',
    placeholder: 'Výsledek',
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 úloh (výchozí 5).',
          'Přidáno tlačítko Nápověda s pravidlem zaokrouhlování.',
        ],
      },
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
        let raw = randInt(10, 999);
        while (raw % 10 === 0) raw = randInt(10, 999);
        const n = raw / 100;
        const ans = Math.round(n * 10) / 10;
        const formatted = String(ans).replace('.', ',');
        return {
          subtitle: 'Zaokrouhli na jedno desetinné místo:',
          prompt: String(n).replace('.', ','),
          answer: formatted,
          explain: `Na 1 desetinné místo je to ${formatted}.`,
          hint: 'Podívej se na druhou číslici za desetinnou čárkou: 0–4 zaokrouhluj dolů, 5–9 nahoru.',
        };
      }
      const step = Number(m);
      let n = randInt(step, step * 25);
      while (n % step === 0) n = randInt(step, step * 25);
      const ans = Math.round(n / step) * step;
      const label = m === '10' ? 'desítky' : m === '100' ? 'stovky' : 'tisíce';
      const lookAt =
        m === '10'
          ? 'jednotky (poslední číslici)'
          : m === '100'
            ? 'desítky (druhou číslici zprava)'
            : 'stovky (třetí číslici zprava)';
      return {
        subtitle: `Zaokrouhli na ${label}:`,
        prompt: String(n),
        answer: String(ans),
        explain: `Na ${label} je to ${ans}.`,
        hint: `Podívej se na ${lookAt}: 0–4 zaokrouhluj dolů, 5–9 nahoru.`,
      };
    },
  },

  math_poradi_operaci: {
    appId: 'math_poradi_operaci',
    title: '🧮 Pořadí operací',
    modes: [
      { value: 'all', label: 'Vše' },
      { value: 'no-paren', label: 'Bez závorek' },
      { value: 'paren', label: 'Se závorkami' },
    ],
    lengths: [5, 10, 15],
    kbTip: 'Enter = ověřit / další úloha.',
    placeholder: 'Výsledek',
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 úloh (výchozí 5).',
          'Přidáno tlačítko Nápověda s pravidlem přednosti operací.',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-25',
        changes: [
          'Nová aplikace Pořadí operací (závorky, násobení, dělení, sčítání a odčítání).',
          'Vysvětlení postupu krok za krokem po každé odpovědi.',
        ],
      },
    ],
    generateItem: (mode) => {
      const useParen = mode === 'paren' || (mode === 'all' && randInt(0, 1) === 1);
      if (useParen) {
        const type = randInt(0, 2);
        if (type === 0) {
          // (a + b) * c
          const a = randInt(2, 12);
          const b = randInt(2, 12);
          const c = randInt(2, 9);
          const sum = a + b;
          const ans = sum * c;
          return {
            subtitle: 'Vypočítej (nejdřív závorka):',
            prompt: `(${a} + ${b}) × ${c} = ?`,
            answer: String(ans),
            explain: `Nejdřív závorka: ${a} + ${b} = ${sum}, pak ${sum} × ${c} = ${ans}.`,
            hint: 'Závorka má vždy absolutní přednost. Nejdřív spočítej součet v závorce, pak vynásob.',
          };
        }
        if (type === 1) {
          // (a - b) ÷ c with exact integer quotient
          const c = randInt(2, 9);
          const q = randInt(2, 12);
          const diff = c * q;
          const b = randInt(2, 15);
          const a = diff + b;
          return {
            subtitle: 'Vypočítej (nejdřív závorka):',
            prompt: `(${a} − ${b}) ÷ ${c} = ?`,
            answer: String(q),
            explain: `Nejdřív závorka: ${a} − ${b} = ${diff}, pak ${diff} ÷ ${c} = ${q}.`,
            hint: 'Závorka má vždy přednost. Nejdřív odečti čísla v závorce, pak vyděl.',
          };
        }
        // a × (b − c)
        const a = randInt(2, 9);
        const c = randInt(2, 10);
        const diff = randInt(1, 10);
        const b = c + diff;
        const ans = a * diff;
        return {
          subtitle: 'Vypočítej (nejdřív závorka):',
          prompt: `${a} × (${b} − ${c}) = ?`,
          answer: String(ans),
          explain: `Nejdřív závorka: ${b} − ${c} = ${diff}, pak ${a} × ${diff} = ${ans}.`,
          hint: 'Nejdřív vypočítej rozdíl v závorce, pak výsledek vynásob číslem před ní.',
        };
      }

      const type = randInt(0, 3);
      if (type === 0) {
        // a + b × c
        const a = randInt(2, 25);
        const b = randInt(2, 10);
        const c = randInt(2, 10);
        const prod = b * c;
        const ans = a + prod;
        return {
          subtitle: 'Pozor na přednost násobení:',
          prompt: `${a} + ${b} × ${c} = ?`,
          answer: String(ans),
          explain: `Nejdřív násobení: ${b} × ${c} = ${prod}, pak ${a} + ${prod} = ${ans}.`,
          hint: `Násobení má přednost před sčítáním! Nejdřív spočítej ${b} × ${c}, pak přičti ${a}.`,
        };
      }
      if (type === 1) {
        // a − b × c >= 0
        const b = randInt(2, 9);
        const c = randInt(2, 9);
        const prod = b * c;
        const ans = randInt(1, 25);
        const a = prod + ans;
        return {
          subtitle: 'Pozor na přednost násobení:',
          prompt: `${a} − ${b} × ${c} = ?`,
          answer: String(ans),
          explain: `Nejdřív násobení: ${b} × ${c} = ${prod}, pak ${a} − ${prod} = ${ans}.`,
          hint: `Násobení má přednost před odčítáním! Nejdřív spočítej ${b} × ${c} a teprve pak odečti od ${a}.`,
        };
      }
      if (type === 2) {
        // a + b ÷ c
        const c = randInt(2, 9);
        const q = randInt(2, 10);
        const b = c * q;
        const a = randInt(2, 25);
        const ans = a + q;
        return {
          subtitle: 'Pozor na přednost dělení:',
          prompt: `${a} + ${b} ÷ ${c} = ?`,
          answer: String(ans),
          explain: `Nejdřív dělení: ${b} ÷ ${c} = ${q}, pak ${a} + ${q} = ${ans}.`,
          hint: `Dělení má přednost před sčítáním! Nejdřív spočítej ${b} ÷ ${c}, pak přičti ${a}.`,
        };
      }
      // a − b + c >= 0 (left-to-right trap!)
      const b = randInt(3, 18);
      const a = b + randInt(1, 25);
      const c = randInt(2, 15);
      const step = a - b;
      const ans = step + c;
      return {
        subtitle: 'Počítej zleva doprava:',
        prompt: `${a} − ${b} + ${c} = ?`,
        answer: String(ans),
        explain: `Zleva doprava: ${a} − ${b} = ${step}, pak ${step} + ${c} = ${ans}.`,
        hint: `Sčítání a odčítání jsou stejně silné – počítej přesně zleva doprava: nejdřív ${a} − ${b}, pak přičti ${c}.`,
      };
    },
  },

  math_rimske: {
    appId: 'math_rimske',
    title: '🏛️ Římské číslice',
    modes: [
      { value: 'all', label: 'Vše' },
      { value: 'to-arabic', label: 'Římské → číslo' },
      { value: 'to-roman', label: 'Číslo → římské' },
    ],
    lengths: [5, 10, 15],
    kbTip: 'Enter = ověřit / další úloha. Velká i malá písmena se uznávají.',
    placeholder: 'Odpověď',
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 úloh (výchozí 5).',
          'Přidáno tlačítko Nápověda s přehledem znaků I, V, X, L, C, D, M.',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-25',
        changes: [
          'Nová aplikace Římské číslice (převody tam i zpět v rozsahu 1–100 a vybrané letopočty).',
        ],
      },
    ],
    generateItem: (mode) => {
      const toArabic = mode === 'to-arabic' || (mode === 'all' && randInt(0, 1) === 1);
      // 70% numbers 1–99, 30% classic years/hundreds (100–2026)
      const isBig = randInt(1, 10) > 7;
      const n = isBig
        ? [100, 150, 200, 250, 400, 500, 750, 900, 1000, 1348, 1415, 1620, 1918, 1989, 2000, 2024, 2026][randInt(0, 16)]
        : randInt(1, 99);
      const rom = toRoman(n);
      const romanHint =
        'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Menší znak před větším se odečítá (IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900).';
      if (toArabic) {
        return {
          subtitle: 'Převeď římské číslo na arabské:',
          prompt: rom,
          answer: String(n),
          explain: `${rom} = ${n}.`,
          hint: romanHint,
          compareMode: 'number',
        };
      }
      return {
        subtitle: 'Zapiš římskými číslicemi:',
        prompt: String(n),
        answer: rom,
        explain: `${n} = ${rom}.`,
        hint: romanHint,
        placeholder: 'např. XIV',
        compareMode: 'text-ci',
      };
    },
  },

  math_procenta: {
    appId: 'math_procenta',
    title: '💯 Procenta a zlomky',
    modes: [
      { value: 'all', label: 'Vše' },
      { value: 'pct-of-num', label: 'Procento z čísla' },
      { value: 'frac-to-pct', label: 'Zlomek → %' },
    ],
    lengths: [5, 10, 15],
    kbTip: 'Enter = ověřit / další úloha. Piš pouze číslo bez znaku %.',
    placeholder: 'Číslo',
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 úloh (výchozí 5).',
          'Přidáno tlačítko Nápověda pro výpočet procent i převod zlomku na %.',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-25',
        changes: [
          'Nová aplikace Procenta a zlomky (procento z čísla a převody zlomků na procenta).',
        ],
      },
    ],
    generateItem: (mode) => {
      const isFrac = mode === 'frac-to-pct' || (mode === 'all' && randInt(0, 1) === 1);
      if (isFrac) {
        const pairs: [number, number, number][] = [
          [1, 2, 50],
          [1, 4, 25],
          [3, 4, 75],
          [1, 5, 20],
          [2, 5, 40],
          [3, 5, 60],
          [4, 5, 80],
          [1, 10, 10],
          [3, 10, 30],
          [7, 10, 70],
          [9, 10, 90],
          [1, 20, 5],
          [3, 20, 15],
          [1, 25, 4],
          [3, 25, 12],
        ];
        const [n, d, pct] = pairs[randInt(0, pairs.length - 1)];
        return {
          subtitle: 'Kolik procent je tento zlomek? (napiš číslo bez %)',
          prompt: `${n} / ${d} = ? %`,
          answer: String(pct),
          explain: `${n}/${d} = ${pct} %.`,
          hint: `Rozšiř zlomek na jmenovatel 100 (např. 1/2 = 50/100 = 50 %), nebo vypočítej ${n} ÷ ${d} × 100.`,
        };
      }
      const pctChoices = [10, 20, 25, 50, 75, 100];
      const pct = pctChoices[randInt(0, pctChoices.length - 1)];
      const step = pct === 25 || pct === 75 ? 4 : pct === 50 ? 2 : pct === 20 ? 5 : 10;
      const base = randInt(1, 20) * step;
      const ans = (base * pct) / 100;
      const pctHint: Record<number, string> = {
        10: '10 % je desetina – vyděl číslo 10.',
        20: '20 % je pětina – vyděl číslo 5 (nebo vynásob 10 % dvěma).',
        25: '25 % je čtvrtina – vyděl číslo 4.',
        50: '50 % je polovina – vyděl číslo 2.',
        75: '75 % jsou tři čtvrtiny – vyděl 4 a vynásob 3.',
        100: '100 % je celý základ – zůstává stejné číslo.',
      };
      return {
        subtitle: 'Vypočítej procento z čísla:',
        prompt: `${pct} % z ${base} = ?`,
        answer: String(ans),
        hint: pctHint[pct],
        explain: `${pct} % z ${base} je ${ans}.`,
      };
    },
  },

  math_do_20: {
    appId: 'math_do_20',
    title: '🧸 Sčítání a odčítání do 20',
    modes: [
      { value: 'mix', label: 'Mix (+ i −)' },
      { value: 'do10', label: 'Do 10' },
      { value: 'do20', label: 'Přes 10' },
    ],
    lengths: [5, 10, 15],
    kbTip: 'Napiš výsledek a stiskni Enter.',
    placeholder: 'Výsledek',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-29',
        changes: ['Nové cvičení pro 1. ročník: sčítání a odčítání do 10 a do 20.'],
      },
    ],
    generateItem: (mode) => {
      const isAdd = randInt(0, 1) === 0;
      if (mode === 'do20') {
        if (isAdd) {
          const a = randInt(2, 9);
          const b = randInt(11 - a, 9);
          const ans = a + b;
          return {
            subtitle: 'Vypočítej součet přes desítku:',
            prompt: `${a} + ${b} = ?`,
            answer: String(ans),
            hint: 'Doplň nejdřív do 10 a pak přičti zbytek.',
            explain: `${a} + ${b} = ${ans}.`,
          };
        }
        const a = randInt(11, 18);
        const b = randInt(a - 9, 9);
        const ans = a - b;
        return {
          subtitle: 'Vypočítej rozdíl přes desítku:',
          prompt: `${a} − ${b} = ?`,
          answer: String(ans),
          hint: 'Odečti nejdřív do 10 a pak zbytek.',
          explain: `${a} − ${b} = ${ans}.`,
        };
      }
      const maxVal = mode === 'do10' ? 10 : 20;
      if (isAdd) {
        const a = randInt(1, maxVal - 1);
        const b = randInt(1, maxVal - a);
        const ans = a + b;
        return {
          subtitle: 'Vypočítej součet:',
          prompt: `${a} + ${b} = ?`,
          answer: String(ans),
          hint: 'Začni u většího čísla a postupně připočítej menší.',
          explain: `${a} + ${b} = ${ans}.`,
        };
      }
      const a = randInt(2, maxVal);
      const b = randInt(1, a - 1);
      const ans = a - b;
      return {
        subtitle: 'Vypočítej rozdíl:',
        prompt: `${a} − ${b} = ?`,
        answer: String(ans),
        hint: 'Zkus si dopočítat od menšího čísla k většímu.',
        explain: `${a} − ${b} = ${ans}.`,
      };
    },
  },

  math_porovnani_2: {
    appId: 'math_porovnani_2',
    title: '⚖️ Porovnávání čísel do 100',
    modes: [
      { value: 'mix', label: 'Do 100' },
      { value: 'do20', label: 'Do 20' },
      { value: 'do100', label: 'Desítky a jednotky' },
    ],
    lengths: [5, 10, 15],
    kbTip: 'Vyber znaménko (<, =, >) myší nebo klávesami 1–3.',
    placeholder: '',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-29',
        changes: ['Nové cvičení pro 2. ročník: porovnávání čísel do 20 a do 100 pomocí <, =, >.'],
      },
    ],
    generateItem: (mode) => {
      const maxVal = mode === 'do20' ? 20 : 99;
      let a = randInt(1, maxVal);
      let b = randInt(1, maxVal);
      if (mode === 'do100' && randInt(0, 2) === 0) {
        const tens = randInt(1, 9);
        const ones = randInt(0, 9);
        a = tens * 10 + ones;
        b = ones * 10 + tens;
      } else if (randInt(0, 6) === 0) {
        b = a;
      }
      const ans = a < b ? '<' : a > b ? '>' : '=';
      return {
        subtitle: 'Vyber správné znaménko:',
        prompt: `${a}  ☐  ${b}`,
        answer: ans,
        options: ['<', '=', '>'],
        compareMode: 'text-ci',
        hint: 'Nejdřív porovnej počet desítek; pokud je stejný, porovnej jednotky.',
        explain:
          ans === '='
            ? `Obě čísla jsou stejná: ${a} = ${b}.`
            : `${a} ${ans} ${b}, protože ${a < b ? `${a} je menší než ${b}` : `${a} je větší než ${b}`}.`,
      };
    },
  },

  math_rovnice: {
    appId: 'math_rovnice',
    title: '🧮 Lineární rovnice',
    modes: [
      { value: 'mix', label: 'Mix' },
      { value: 'zaklad', label: 'Základní (ax + b = c)' },
      { value: 'obe_strany', label: 'Neznámá na obou stranách' },
    ],
    lengths: [5, 10, 15],
    kbTip: 'Napiš hodnotu x (i zápornou) a stiskni Enter.',
    placeholder: 'x = ?',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-29',
        changes: ['Nové cvičení pro 9. ročník: lineární rovnice s jednou neznámou s celočíselným řešením.'],
      },
    ],
    generateItem: (mode) => {
      const useBoth = mode === 'obe_strany' || (mode === 'mix' && randInt(0, 1) === 1);
      const x = randInt(-8, 10);
      if (!useBoth) {
        const a = randInt(2, 7) * (randInt(0, 3) === 0 ? -1 : 1);
        const b = randInt(-15, 15);
        const c = a * x + b;
        const bStr = b === 0 ? '' : b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`;
        return {
          subtitle: 'Vyřeš rovnici pro x:',
          prompt: `${a}x${bStr} = ${c}`,
          answer: String(x),
          hint: 'Převeď číslo bez x na pravou stranu (s opačným znaménkem) a potom vyděl koeficientem u x.',
          explain: `${a}x = ${c - b}, tedy x = ${c - b} / ${a < 0 ? `(${a})` : a} = ${x}.`,
        };
      }
      const a = randInt(3, 8);
      const d = randInt(1, a - 1);
      const b = randInt(-10, 10);
      const e = (a - d) * x + b;
      const bStr = b === 0 ? '' : b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`;
      const eStr = e === 0 ? '' : e > 0 ? ` + ${e}` : ` − ${Math.abs(e)}`;
      return {
        subtitle: 'Vyřeš rovnici pro x:',
        prompt: `${a}x${bStr} = ${d === 1 ? 'x' : `${d}x`}${eStr}`,
        answer: String(x),
        hint: 'Převeď členy s x na levou stranu a ostatní čísla na pravou stranu.',
        explain: `(${a} − ${d})x = ${e - b} ⇒ ${a - d}x = ${e - b} ⇒ x = ${x}.`,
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
        version: 'v1.3.0',
        date: '2027-01-01',
        changes: [
          'Druhý sčítanec i menšitel jsou nyní vždy z výběru čísel (při volbě „Vše“ z rozsahu 0–10; při částečném výběru z vybraných tlačítek včetně 10 a vždy s čísly 1, 2, 3).',
          'První sčítanec i menšenec se neomezují filtrem čísel a generují se v celém rozsahu do zvoleného maxima (výsledek zůstává 0 až Max).',
          'Doplněna srozumitelnější nápověda pro přičítání/odečítání nuly a přechod přes desítku při odečítání.',
        ],
      },
      {
        version: 'v1.2.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 příkladů.',
          'Přidáno tlačítko Nápověda pro sčítání i odčítání.',
        ],
      },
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
          'Odstraněno tlačítko výběru operací – vždy se kombinuje sčítání i odčítání.',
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
        version: 'v1.2.0',
        date: '2027-01-01',
        changes: [
          'Cvičení přesunuto ze 4. ročníku do 3. ročníku.',
          'V režimu „Vše“ se u násobení generuje malá násobilka včetně 0 (0–10); u dělení jsou dělitel i výsledek (a tím i dělenec) vždy z 1–10 bez nuly. Při částečném výběru se používají pouze vybraná čísla (+ vždy 1, 2, 3) pro oba činitele i pro dělitele a výsledek dělení.',
          'Doplněna nápověda pro násobení nulou a závěrečná melodie značící chybu, pokud test není bez chyby.',
        ],
      },
      {
        version: 'v1.1.0',
        date: '2026-12-26',
        changes: [
          'Sjednocena volba délky testu na 5 / 10 / 15 příkladů.',
          'Přidáno tlačítko Nápověda pro násobení i dělení.',
        ],
      },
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
    version: 'v1.2.0',
    date: '2026-12-26',
    changes: [
      'Převedeno na test s volbou délky 5 / 10 / 15, závěrečným vyhodnocením a fanfárou při 100 %.',
      'Odstraněny živé ukazatele Správně, Chyby a Série.',
      'Chybné odpovědi se ukládají do Reparátu; upraveny nápovědy tak, aby neprozrazovaly výsledek.',
      'Doplněno odčítání, smíšená čísla a popisky aria-label u všech vstupů.',
    ],
  },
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
