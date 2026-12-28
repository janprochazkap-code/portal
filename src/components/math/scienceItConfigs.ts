import { GeneratedSessionItem, SessionExerciseConfig, randInt } from './mathConfigs';

const fmtNum = (n: number) => String(Number(n.toFixed(4))).replace('.', ',');

function generatePhysicsConversion(mode: string): GeneratedSessionItem {
  const kind =
    mode === 'all'
      ? (['speed', 'power', 'temp'][randInt(0, 2)] as 'speed' | 'power' | 'temp')
      : (mode as 'speed' | 'power' | 'temp');

  if (kind === 'speed') {
    const msToKmh = randInt(0, 1) === 0;
    if (msToKmh) {
      const ms = randInt(1, 35);
      const kmh = Number((ms * 3.6).toFixed(2));
      return {
        subtitle: 'Převeď rychlost (násob 3,6):',
        prompt: `${ms} m/s = ? km/h`,
        answer: String(kmh),
        placeholder: 'Číslo bez jednotky',
        hint: 'Z m/s na km/h násobíme koeficientem 3,6.',
        explain: `${ms} × 3,6 = ${fmtNum(kmh)} km/h.`,
      };
    }
    const ms = randInt(2, 35);
    const kmh = Number((ms * 3.6).toFixed(1));
    return {
      subtitle: 'Převeď rychlost (děl 3,6):',
      prompt: `${fmtNum(kmh)} km/h = ? m/s`,
      answer: String(ms),
      placeholder: 'Číslo bez jednotky',
      hint: 'Z km/h na m/s dělíme koeficientem 3,6.',
      explain: `${fmtNum(kmh)} ÷ 3,6 = ${ms} m/s.`,
    };
  }

  if (kind === 'power') {
    const wToKw = randInt(0, 1) === 0;
    if (wToKw) {
      const kw = randInt(1, 50) / 2; // 0.5–25
      const w = Math.round(kw * 1000);
      return {
        subtitle: 'Převeď výkon (1 kW = 1 000 W):',
        prompt: `${w} W = ? kW`,
        answer: String(kw),
        placeholder: 'Číslo bez jednotky',
        hint: 'Z wattů na kilowatty dělíme 1 000.',
        explain: `${w} ÷ 1 000 = ${fmtNum(kw)} kW.`,
      };
    }
    const kw = randInt(1, 40) / 4; // 0.25–10
    const w = Math.round(kw * 1000);
    return {
      subtitle: 'Převeď výkon (1 kW = 1 000 W):',
      prompt: `${fmtNum(kw)} kW = ? W`,
      answer: String(w),
      placeholder: 'Číslo bez jednotky',
      hint: 'Z kilowattů na watty násobíme 1 000.',
      explain: `${fmtNum(kw)} × 1 000 = ${w} W.`,
    };
  }

  // temperature (exact SI thermodynamic conversion 273.15)
  const cToK = randInt(0, 1) === 0;
  if (cToK) {
    const c = randInt(-30, 120);
    const k = Number((c + 273.15).toFixed(2));
    return {
      subtitle: 'Převeď teplotu (přesný vztah T = t + 273,15):',
      prompt: `${c} °C = ? K`,
      answer: String(k),
      placeholder: 'Např. 293,15 (bez jednotky)',
      hint: 'Přičti 273,15 ke stupňům Celsia (lze zapsat s čárkou i tečkou).',
      explain: `${c} + 273,15 = ${fmtNum(k)} K.`,
    };
  }
  const cRef = randInt(-30, 120);
  const k = Number((cRef + 273.15).toFixed(2));
  return {
    subtitle: 'Převeď teplotu (přesný vztah t = T − 273,15):',
    prompt: `${fmtNum(k)} K = ? °C`,
    answer: String(cRef),
    placeholder: 'Celé číslo bez jednotky',
    hint: 'Odečti 273,15 od kelvinů.',
    explain: `${fmtNum(k)} − 273,15 = ${cRef} °C.`,
  };
}

function generatePhysicsFormula(mode: string): GeneratedSessionItem {
  const kind =
    mode === 'all'
      ? (['speed', 'density', 'ohm'][randInt(0, 2)] as 'speed' | 'density' | 'ohm')
      : (mode as 'speed' | 'density' | 'ohm');

  if (kind === 'speed') {
    const ask = randInt(0, 2);
    const v = randInt(2, 25); // m/s
    const t = randInt(2, 15); // s
    const s = v * t; // m
    if (ask === 0) {
      return {
        subtitle: 'Rychlost (v = s / t):',
        prompt: `s = ${s} m, t = ${t} s → v = ? m/s`,
        answer: String(v),
        placeholder: 'Číslo bez jednotky',
        hint: 'Dráhu vyděl časem.',
        explain: `v = s / t = ${s} / ${t} = ${v} m/s.`,
      };
    }
    if (ask === 1) {
      return {
        subtitle: 'Dráha (s = v · t):',
        prompt: `v = ${v} m/s, t = ${t} s → s = ? m`,
        answer: String(s),
        placeholder: 'Číslo bez jednotky',
        hint: 'Rychlost vynásob časem.',
        explain: `s = v · t = ${v} × ${t} = ${s} m.`,
      };
    }
    return {
      subtitle: 'Čas (t = s / v):',
      prompt: `s = ${s} m, v = ${v} m/s → t = ? s`,
      answer: String(t),
      placeholder: 'Číslo bez jednotky',
      hint: 'Dráhu vyděl rychlostí.',
      explain: `t = s / v = ${s} / ${v} = ${t} s.`,
    };
  }

  if (kind === 'density') {
    const rho = randInt(2, 12); // kg/dm³ (g/cm³)
    const V = randInt(2, 10); // dm³
    const m = rho * V; // kg
    const ask = randInt(0, 1);
    if (ask === 0) {
      return {
        subtitle: 'Hustota (ρ = m / V):',
        prompt: `m = ${m} kg, V = ${V} dm³ → ρ = ? kg/dm³`,
        answer: String(rho),
        placeholder: 'Číslo bez jednotky',
        hint: 'Hmotnost vyděl objemem.',
        explain: `ρ = m / V = ${m} / ${V} = ${rho} kg/dm³.`,
      };
    }
    return {
      subtitle: 'Hmotnost (m = ρ · V):',
      prompt: `ρ = ${rho} kg/dm³, V = ${V} dm³ → m = ? kg`,
      answer: String(m),
      placeholder: 'Číslo bez jednotky',
      hint: 'Hustotu vynásob objemem.',
      explain: `m = ρ · V = ${rho} × ${V} = ${m} kg.`,
    };
  }

  // Ohm's law: U = R * I
  const I = randInt(1, 10); // A
  const R = randInt(2, 20); // Ω
  const U = I * R; // V
  const ask = randInt(0, 2);
  if (ask === 0) {
    return {
      subtitle: 'Ohmův zákon (U = R · I):',
      prompt: `R = ${R} Ω, I = ${I} A → U = ? V`,
      answer: String(U),
      placeholder: 'Číslo bez jednotky',
      hint: 'Napětí je součin odporu a proudu.',
      explain: `U = R · I = ${R} × ${I} = ${U} V.`,
    };
  }
  if (ask === 1) {
    return {
      subtitle: 'Ohmův zákon (I = U / R):',
      prompt: `U = ${U} V, R = ${R} Ω → I = ? A`,
      answer: String(I),
      placeholder: 'Číslo bez jednotky',
      hint: 'Napětí vyděl odporem.',
      explain: `I = U / R = ${U} / ${R} = ${I} A.`,
    };
  }
  return {
    subtitle: 'Ohmův zákon (R = U / I):',
    prompt: `U = ${U} V, I = ${I} A → R = ? Ω`,
    answer: String(R),
    placeholder: 'Číslo bez jednotky',
    hint: 'Napětí vyděl proudem.',
    explain: `R = U / I = ${U} / ${I} = ${R} Ω.`,
  };
}

function generateDataUnits(mode: string): GeneratedSessionItem {
  const kind =
    mode === 'all'
      ? (['bits', 'si', 'iec'][randInt(0, 2)] as 'bits' | 'si' | 'iec')
      : (mode as 'bits' | 'si' | 'iec');
  if (kind === 'bits') {
    const bToB = randInt(0, 1) === 0;
    const bytes = randInt(1, 16);
    const bits = bytes * 8;
    if (bToB) {
      return {
        subtitle: 'Jednotky dat (1 B = 8 b):',
        prompt: `${bytes} B = ? b (bitů)`,
        answer: String(bits),
        placeholder: 'Číslo bez jednotky',
        hint: 'Jeden bajt (B) má 8 bitů (b).',
        explain: `${bytes} × 8 = ${bits} b.`,
      };
    }
    return {
      subtitle: 'Jednotky dat (1 B = 8 b):',
      prompt: `${bits} b = ? B (bajtů)`,
      answer: String(bytes),
      placeholder: 'Číslo bez jednotky',
      hint: 'Počet bitů vyděl osmi.',
      explain: `${bits} ÷ 8 = ${bytes} B.`,
    };
  }

  if (kind === 'iec') {
    // Binary IEC prefixes (1 Ki = 1 024)
    const pairs: [string, string][] = [
      ['B', 'KiB'],
      ['KiB', 'MiB'],
      ['MiB', 'GiB'],
    ];
    const [small, big] = pairs[randInt(0, pairs.length - 1)];
    const toSmall = randInt(0, 1) === 0;
    if (toSmall) {
      const val = randInt(1, 10);
      return {
        subtitle: 'Jednotky dat (binární IEC: 1 Ki = 1 024):',
        prompt: `${val} ${big} = ? ${small}`,
        answer: String(val * 1024),
        placeholder: 'Číslo bez mezer a jednotky',
        hint: 'V binární soustavě IEC násobíme 1 024.',
        explain: `${val} × 1 024 = ${val * 1024} ${small}.`,
      };
    }
    const bigVal = randInt(1, 10);
    const smallVal = bigVal * 1024;
    return {
      subtitle: 'Jednotky dat (binární IEC: 1 Ki = 1 024):',
      prompt: `${smallVal} ${small} = ? ${big}`,
      answer: String(bigVal),
      placeholder: 'Číslo bez jednotky',
      hint: 'V binární soustavě IEC dělíme 1 024.',
      explain: `${smallVal} ÷ 1 024 = ${bigVal} ${big}.`,
    };
  }

  // Decimal SI prefixes (1 k = 1 000)
  const pairs: [string, string][] = [
    ['B', 'kB'],
    ['kB', 'MB'],
    ['MB', 'GB'],
  ];
  const [small, big] = pairs[randInt(0, pairs.length - 1)];
  const toSmall = randInt(0, 1) === 0;
  if (toSmall) {
    const val = randInt(1, 25);
    return {
      subtitle: 'Jednotky dat (desítkové SI: 1 k = 1 000):',
      prompt: `${val} ${big} = ? ${small}`,
      answer: String(val * 1000),
      placeholder: 'Číslo bez mezer a jednotky',
      hint: 'V desítkové soustavě SI násobíme 1 000.',
      explain: `${val} × 1 000 = ${val * 1000} ${small}.`,
    };
  }
  const bigVal = randInt(1, 20) / 2; // 0.5–10
  const smallVal = Math.round(bigVal * 1000);
  return {
    subtitle: 'Jednotky dat (desítkové SI: 1 k = 1 000):',
    prompt: `${smallVal} ${small} = ? ${big}`,
    answer: String(bigVal),
    placeholder: 'Číslo bez jednotky',
    hint: 'V desítkové soustavě SI dělíme 1 000.',
    explain: `${smallVal} ÷ 1 000 = ${fmtNum(bigVal)} ${big}.`,
  };
}

function generateNumberBase(mode: string): GeneratedSessionItem {
  const kind =
    mode === 'all'
      ? (['bin', 'hex'][randInt(0, 1)] as 'bin' | 'hex')
      : (mode as 'bin' | 'hex');

  if (kind === 'bin') {
    const toBin = randInt(0, 1) === 0;
    const dec = randInt(2, 63);
    const bin = dec.toString(2);
    if (toBin) {
      return {
        subtitle: 'Převod z desítkové do dvojkové soustavy:',
        prompt: `${dec}₁₀ = ?₂`,
        answer: bin,
        compareMode: 'text-ci',
        placeholder: 'Např. 10110',
        hint: 'Postupně děl 2 a zapisuj zbytky odzadu (nebo skládej mocniny dvojky: 32, 16, 8, 4, 2, 1).',
        explain: `${dec}₁₀ = ${bin}₂.`,
      };
    }
    return {
      subtitle: 'Převod z dvojkové do desítkové soustavy:',
      prompt: `${bin}₂ = ?₁₀`,
      answer: String(dec),
      placeholder: 'Desítkové číslo',
      hint: 'Sečti mocniny dvojky na pozicích, kde je jednička (zprava: 1, 2, 4, 8, 16, 32).',
      explain: `${bin}₂ = ${dec}₁₀.`,
    };
  }

  // Hexadecimal
  const toHex = randInt(0, 1) === 0;
  const dec = randInt(10, 255);
  const hex = dec.toString(16).toUpperCase();
  if (toHex) {
    return {
      subtitle: 'Převod z desítkové do šestnáctkové soustavy (A=10…F=15):',
      prompt: `${dec}₁₀ = ?₁₆`,
      answer: hex,
      compareMode: 'text-ci',
      placeholder: 'Např. 1F nebo A0',
      hint: 'Vyděl 16: podíl je první číslice, zbytek je druhá číslice (10=A, 11=B, 12=C, 13=D, 14=E, 15=F).',
      explain: `${dec}₁₀ = ${Math.floor(dec / 16)}×16 + ${dec % 16} = ${hex}₁₆.`,
    };
  }
  return {
    subtitle: 'Převod ze šestnáctkové do desítkové soustavy (A=10…F=15):',
    prompt: `${hex}₁₆ = ?₁₀`,
    answer: String(dec),
    placeholder: 'Desítkové číslo',
    hint: 'První číslici vynásob 16 a přičti druhou číslici (A=10, B=11, C=12, D=13, E=14, F=15).',
    explain: `${hex}₁₆ = ${dec}₁₀.`,
  };
}

export const SCIENCE_IT_SESSION_CONFIGS: Record<string, SessionExerciseConfig> = {
  fyz_prevody: {
    appId: 'fyz_prevody',
    title: '🔄 Fyzikální převody',
    modes: [
      { value: 'all', label: 'Vše' },
      { value: 'speed', label: 'm/s ↔ km/h' },
      { value: 'power', label: 'W ↔ kW' },
      { value: 'temp', label: '°C ↔ K' },
    ],
    lengths: [5, 10, 15],
    kbTip: 'Enter = zkontrolovat / další úloha',
    placeholder: 'Číslo bez jednotky',
    generateItem: generatePhysicsConversion,
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026-12-28',
        changes: [
          'Převod teploty °C ↔ K změněn na přesný fyzikální vztah s hodnotou 273,15.',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-28',
        changes: [
          'Nový trenažér pro převody rychlosti (m/s ↔ km/h), výkonu (W ↔ kW) a teploty (°C ↔ K).',
        ],
      },
    ],
  },
  fyz_vzorce: {
    appId: 'fyz_vzorce',
    title: '⚡ Vzorečky a výpočty',
    modes: [
      { value: 'all', label: 'Vše' },
      { value: 'speed', label: 'Rychlost (s, v, t)' },
      { value: 'density', label: 'Hustota (m, V, ρ)' },
      { value: 'ohm', label: 'Ohmův zákon' },
    ],
    lengths: [5, 10, 15],
    kbTip: 'Enter = zkontrolovat / další úloha',
    placeholder: 'Číslo bez jednotky',
    generateItem: generatePhysicsFormula,
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-28',
        changes: [
          'Nový výpočetní trenažér pro rychlost (v = s/t), hustotu (ρ = m/V) a Ohmův zákon (U = R·I).',
        ],
      },
    ],
  },
  inf_jednotky: {
    appId: 'inf_jednotky',
    title: '💾 Jednotky dat',
    modes: [
      { value: 'all', label: 'Vše' },
      { value: 'bits', label: 'b ↔ B' },
      { value: 'si', label: 'SI (kB / MB / GB)' },
      { value: 'iec', label: 'IEC (KiB / MiB / GiB)' },
    ],
    lengths: [5, 10, 15],
    kbTip: 'Enter = zkontrolovat / další úloha',
    placeholder: 'Číslo bez jednotky',
    generateItem: generateDataUnits,
    changelog: [
      {
        version: 'v1.1.0',
        date: '2026-12-28',
        changes: [
          'Přidán režim binárních předpon IEC (1 KiB = 1 024 B) vedle desítkových předpon SI (1 kB = 1 000 B).',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-28',
        changes: [
          'Nový trenažér jednotek dat (1 B = 8 b a předpony SI: 1 kB = 1 000 B).',
        ],
      },
    ],
  },
  inf_soustavy: {
    appId: 'inf_soustavy',
    title: '💻 Číselné soustavy',
    modes: [
      { value: 'all', label: 'Vše' },
      { value: 'bin', label: '2 ↔ 10' },
      { value: 'hex', label: '16 ↔ 10' },
    ],
    lengths: [5, 10, 15],
    kbTip: 'Enter = zkontrolovat / další úloha',
    placeholder: 'Např. 10110 nebo 1F',
    generateItem: generateNumberBase,
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-28',
        changes: [
          'Nový trenažér převodů mezi dvojkovou (2), desítkovou (10) a šestnáctkovou (16) číselnou soustavou.',
        ],
      },
    ],
  },
};
