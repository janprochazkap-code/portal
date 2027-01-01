import fs from 'node:fs';
import path from 'node:path';

let failures = 0;

const assert = (cond, msg) => {
  if (!cond) {
    failures += 1;
    console.error(`FAIL: ${msg}`);
  }
};

const read = (rel) => fs.readFileSync(path.resolve(rel), 'utf8');

// 1. Audit Vyjmenovaná slova
const vwText = read('src/data/vyjmenovanaWords.ts');
const vwLines = vwText.split('\n').filter((l) => l.trim().startsWith('{ cons:'));
const vwWords = vwLines.map((l) => {
  const m = l.match(
    /cons:\s*'([^']+)',\s*before:\s*'([^']*)',\s*after:\s*'([^']*)',\s*ans:\s*'([^']+)',\s*sentence:\s*'([^']*)',\s*hint:\s*'([^']*)'/
  );
  assert(Boolean(m), `Cannot parse line in vyjmenovanaWords.ts: ${l}`);
  return m
    ? { cons: m[1], before: m[2], after: m[3], ans: m[4], sentence: m[5], hint: m[6] }
    : null;
}).filter(Boolean);

assert(vwWords.length >= 200, `Expected >= 200 vyjmenovaná slova, got ${vwWords.length}`);
const vwFullSet = new Set();
for (const w of vwWords) {
  const full = `${w.before}${w.ans}${w.after}`;
  assert(
    !/[iyíý]$/i.test(w.before) && !/^[iyíý]/i.test(w.after),
    `Doubled i/y/í/ý in vyjmenovanaWords: ${w.before}[${w.ans}]${w.after}`
  );
  const blanks = (w.sentence.match(/_/g) || []).length;
  assert(blanks === 1, `Expected 1 blank in sentence "${w.sentence}" (${full}), got ${blanks}`);
  if (w.before.length > 0) {
    const escapedBefore = w.before.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    assert(
      new RegExp(`${escapedBefore}_`, 'i').test(w.sentence),
      `Missing prefix "${w.before}" before "_" in vyjmenovanaWords sentence: "${w.sentence}" (${full})`
    );
  }
  if (full.length >= 3) {
    assert(
      !w.sentence.toLowerCase().includes(full.toLowerCase()),
      `Sentence leaks full word "${full}": ${w.sentence}`
    );
  }
  const key = full.toLowerCase();
  assert(!vwFullSet.has(key), `Duplicate full word in vyjmenovanaWords: ${full}`);
  vwFullSet.add(key);
  const notMatch = w.hint.match(/Není vyjmenované slovo:\s*„([^“]+)“/);
  if (notMatch && !w.hint.includes('(od ')) {
    assert(
      notMatch[1].toLowerCase() === full.toLowerCase(),
      `Hint word "${notMatch[1]}" != full word "${full}" in vyjmenovanaWords`
    );
  }
  const quotedWords = [...w.hint.matchAll(/„([^“]+)“/g)].map((qm) => qm[1].toLowerCase());
  const stripIY = (x) =>
    x
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[iy]/g, '?');
  const fullKey = stripIY(full.toLowerCase());
  for (const qw of quotedWords) {
    if (qw.length === full.length && stripIY(qw) === fullKey && qw !== full.toLowerCase()) {
      assert(
        quotedWords.includes(full.toLowerCase()),
        `Hint quotes "${qw}" conflicting with answer "${full}" in vyjmenovanaWords: ${w.hint}`
      );
    }
  }
}
console.log(`OK: vyjmenovanaWords.ts (${vwWords.length} položek)`);

// 1b. Audit triple letters & doubled nej- in czechExercisesData.ts
const exText = read('src/data/czechExercisesData.ts');
for (const m of exText.matchAll(/before:\s*'([^']*)',\s*after:\s*'([^']*)',[^}]*?ans:\s*'([^']+)'/g)) {
  const full = `${m[1]}${m[3]}${m[2]}`;
  assert(!/(.)\1\1/i.test(full), `Triple letter in czechExercisesData.ts: ${m[1]}[${m[3]}]${m[2]} => ${full}`);
  assert(!(m[1] === 'nej' && m[3].startsWith('j')), `Doubled 'j' after prefix 'nej' in czechExercisesData.ts: ${full}`);
}

// 2. Audit Pravopisný trenažér
const spText = read('src/data/czechSpellingWords.ts');
const spLines = spText.split('\n').filter((l) => l.trim().startsWith('{ category:'));
const spWords = spLines.map((l) => {
  const m = l.match(
    /category:\s*'([^']+)',\s*before:\s*'([^']*)',\s*after:\s*'([^']*)',\s*ans:\s*'([^']+)',\s*choices:\s*\[([^\]]+)\],\s*sentence:\s*'([^']*)',\s*hint:\s*'([^']*)'/
  );
  assert(Boolean(m), `Cannot parse line in czechSpellingWords.ts: ${l}`);
  return m
    ? {
        category: m[1],
        before: m[2],
        after: m[3],
        ans: m[4],
        choices: m[5].split(',').map((s) => s.trim().replace(/^'|'$/g, '')),
        sentence: m[6],
        hint: m[7],
      }
    : null;
}).filter(Boolean);

assert(spWords.length >= 60, `Expected >= 60 spelling words, got ${spWords.length}`);
const spKeySet = new Set();
for (const w of spWords) {
  const full = `${w.before}${w.ans}${w.after}`;
  assert(w.choices.includes(w.ans), `Answer "${w.ans}" not in choices for ${full}`);
  const blanks = (w.sentence.match(/_/g) || []).length;
  assert(blanks === 1, `Expected 1 blank in spelling sentence "${w.sentence}" (${full}), got ${blanks}`);
  if (w.category === 'iy') {
    assert(
      !/[iyíý]$/i.test(w.before) && !/^[iyíý]/i.test(w.after),
      `Doubled i/y/í/ý in czechSpellingWords: ${w.before}[${w.ans}]${w.after}`
    );
  }
  if (w.category === 'me_mne') {
    assert(
      !/(mě|mně)$/i.test(w.before) && !/^(mě|mně)/i.test(w.after),
      `Doubled mě/mně in czechSpellingWords: ${w.before}[${w.ans}]${w.after}`
    );
    assert(
      !/(m)$/i.test(w.before) || w.ans !== 'mně',
      `Potential doubled 'm' in czechSpellingWords: ${w.before}[${w.ans}]${w.after}`
    );
  }
  const key = `${w.category}::${full}`.toLowerCase();
  assert(!spKeySet.has(key), `Duplicate word in czechSpellingWords: ${key}`);
  spKeySet.add(key);
}
console.log(`OK: czechSpellingWords.ts (${spWords.length} položek)`);

// 3. Audit Kraje a Okresy
const geoText = read('src/data/geoData.ts');
const parseGeo = (b) =>
  [...b.matchAll(/region:\s*'([^']+)',\s*city:\s*'([^']+)'/g)].map((m) => ({
    region: m[1],
    city: m[2],
  }));
const kraje = parseGeo(geoText.match(/KRAJE_DATA[\s\S]*?\[([\s\S]*?)\];/)[1]);
const okresy = parseGeo(geoText.match(/OKRESY_DATA[\s\S]*?\[([\s\S]*?)\];/)[1]);

assert(kraje.length === 14, `Expected 14 kraje, got ${kraje.length}`);
assert(okresy.length === 77, `Expected 77 okresy (incl. Praha), got ${okresy.length}`);
assert(
  okresy.some((o) => o.region === 'Okres Třebíč' && o.city === 'Třebíč'),
  'Missing Okres Třebíč in OKRESY_DATA'
);
const cityCounts = new Map();
okresy.forEach((r) => cityCounts.set(r.city, (cityCounts.get(r.city) || 0) + 1));
const uniqueOkresy = okresy.filter(
  (r) => r.region !== 'Hlavní město Praha' && cityCounts.get(r.city) === 1
);
assert(uniqueOkresy.length === 69, `Expected 69 unique city-to-region okresy, got ${uniqueOkresy.length}`);
console.log(`OK: geoData.ts (${kraje.length} krajů, ${okresy.length} okresů, ${uniqueOkresy.length} jednoznačných měst)`);

// 4. Audit Roman numeral conversions
const ROMAN_PAIRS = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
  [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
  [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
];
const toRoman = (num) => {
  let rem = num, out = '';
  for (const [val, sym] of ROMAN_PAIRS) {
    while (rem >= val) { out += sym; rem -= val; }
  }
  return out;
};
const fromRoman = (str) => {
  const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < str.length; i += 1) {
    const cur = map[str[i]];
    const next = map[str[i + 1]] || 0;
    total += cur < next ? -cur : cur;
  }
  return total;
};
for (let n = 1; n <= 2026; n += 1) {
  assert(fromRoman(toRoman(n)) === n, `Roman round-trip failed for ${n}`);
}
console.log('OK: Římské číslice (round-trip 1–2026)');

// 5. Audit Unit Conversion exactness (10,000 samples)
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const UNITS = {
  length: [{ u: 'mm', f: 1 }, { u: 'cm', f: 10 }, { u: 'dm', f: 100 }, { u: 'm', f: 1000 }, { u: 'km', f: 1000000 }],
  mass: [{ u: 'g', f: 1 }, { u: 'kg', f: 1000 }, { u: 't', f: 1000000 }],
  time: [{ u: 's', f: 1 }, { u: 'min', f: 60 }, { u: 'h', f: 3600 }],
};
for (let k = 0; k < 10000; k += 1) {
  const cat = ['length', 'mass', 'time'][randInt(0, 2)];
  const list = UNITS[cat];
  let a, b, val;
  if (cat === 'time') {
    const iA = randInt(0, list.length - 1);
    let iB = randInt(0, list.length - 1);
    while (iB === iA) iB = randInt(0, list.length - 1);
    a = list[iA]; b = list[iB];
    val = a.f < b.f ? randInt(1, 10) * (b.f / a.f) : randInt(1, 12);
  } else {
    let iA = 0, iB = 0;
    do {
      iA = randInt(0, list.length - 1);
      iB = randInt(0, list.length - 1);
    } while (iA === iB || Math.max(list[iA].f / list[iB].f, list[iB].f / list[iA].f) > 1000);
    a = list[iA]; b = list[iB];
    if (a.f < b.f) {
      const ratio = b.f / a.f;
      val = randInt(1, 50) * (ratio >= 1000 ? 10 : 1);
    } else {
      val = randInt(1, 50);
    }
  }
  const exact = (val * a.f) / b.f;
  const rounded = Number(exact.toFixed(6));
  assert(rounded > 0, `Conversion rounded to 0: ${val} ${a.u} -> ${b.u}`);
  assert(Math.abs(rounded - exact) < 1e-12, `Imprecise conversion: ${val} ${a.u} -> ${b.u}`);
}
console.log('OK: Jednotky a převody (10 000 náhodných vzorků)');

// 6. Audit extraGradesData.ts (v1.8.0 new exercises)
const extraText = read('src/data/extraGradesData.ts');
assert(!extraText.includes('**'), 'Markdown ** found in extraGradesData.ts');
for (const m of extraText.matchAll(/before:\s*'([^']*)',\s*after:\s*'([^']*)',[^}]*?ans:\s*'([^']+)'/g)) {
  const full = `${m[1]}${m[3]}${m[2]}`;
  assert(!/(.)\1\1/i.test(full), `Triple letter in extraGradesData.ts: ${m[1]}[${m[3]}]${m[2]} => ${full}`);
}
const extraCount = (extraText.match(/reparatPrompt:/g) || []).length;
assert(extraCount >= 90, `Expected >= 90 items in extraGradesData.ts, got ${extraCount}`);
console.log(`OK: extraGradesData.ts (${extraCount} položek)`);

if (failures > 0) {
  console.error(`\nAudit failed with ${failures} error(s).`);
  process.exit(1);
}
console.log('\nVšechny automatické kontroly prošly bez jediné chyby.');
