import {
  CZECH_CARKA_ITEMS,
  CZECH_KONCOVKY_PJ_CLEAN,
  CZECH_SHODA_ITEMS,
  CZECH_SLOVNI_DRUHY_ITEMS,
  CZECH_SPODOBA_CLEAN,
  CZECH_U_JE_CLEAN,
  CZECH_VELKA_ZDVOJENA_ITEMS,
  CzechQuizItem,
} from '../../data/czechExercisesData';
import {
  CZECH_MEKKETVRDE_ITEMS,
  CZECH_SAMOHLASKY_CLEAN,
  CZECH_VETNE_CLENY_ITEMS,
} from '../../data/extraGradesData';
import { ChangelogEntry } from '../../utils/portalCore';

export interface CzechCategoryOption {
  key: string;
  label: string;
}

export interface CzechQuizConfig {
  appId: string;
  title: string;
  unitLabel: string;
  itemNoun: string;
  nextLabel: string;
  ariaCategoryLabel: string;
  categories: CzechCategoryOption[];
  items: CzechQuizItem[];
  choiceLayout: 'row' | 'grid' | 'stack';
  perfectMsg: string;
  changelog: ChangelogEntry[];
}

export const CZECH_QUIZ_CONFIGS: Record<string, CzechQuizConfig> = {
  cz_u_je: {
    appId: 'cz_u_je',
    title: '🔤 Ú/Ů a Ě/JE',
    unitLabel: 'slov',
    itemNoun: 'Slovo',
    nextLabel: 'Další slovo',
    ariaCategoryLabel: 'Výběr pravopisného jevu',
    categories: [
      { key: 'all', label: 'Vše' },
      { key: 'u_ring', label: 'ú / ů' },
      { key: 'be_bje', label: 'bě / bje, vě / vje' },
    ],
    items: CZECH_U_JE_CLEAN,
    choiceLayout: 'row',
    perfectMsg: 'Výborně! Všechna slova s ú/ů a ě/je máš bez chyby.',
    changelog: [
      {
        version: 'v1.0.1',
        date: '2026-12-28',
        changes: ['Opraven neexistující tvar „větr“ na „větrný“ („Dnes je velmi _trný den.“).'],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-28',
        changes: [
          'Nová aplikace Ú/Ů a Ě/JE pro procvičování ú/ů (na začátku, po předponě, uprostřed, na konci slova) a bě/bje, vě/vje.',
          'Volba délky testu (5 / 10 / 15), nápověda, klávesové zkratky 1–4 a Enter i napojení na Reparát.',
        ],
      },
    ],
  },
  cz_spodoba: {
    appId: 'cz_spodoba',
    title: '🔊 Spodoba znělosti',
    unitLabel: 'slov',
    itemNoun: 'Slovo',
    nextLabel: 'Další slovo',
    ariaCategoryLabel: 'Výběr skupiny souhlásek',
    categories: [
      { key: 'all', label: 'Vše' },
      { key: 'bdt', label: 'b/p, d/t, ď/ť' },
      { key: 'vzsh', label: 'v/f, z/s, ž/š, h/ch' },
    ],
    items: CZECH_SPODOBA_CLEAN,
    choiceLayout: 'row',
    perfectMsg: 'Výborně! Všechny párové souhlásky máš bez chyby.',
    changelog: [
      {
        version: 'v1.0.2',
        date: '2026-12-28',
        changes: ['Nahrazeno knižní slovo „jež“ běžnějším slovem „věž“.'],
      },
      {
        version: 'v1.0.1',
        date: '2026-12-28',
        changes: [
          'Opraveny nápovědy u 30 slov, které předem prozrazovaly správný tvar ve 2. pádě.',
          'Opravena věta u slova „les“ („Za chalupou roste hustý zelený le_.“).',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-28',
        changes: [
          'Nová aplikace Spodoba znělosti pro párové souhlásky na konci slov (b/p, d/t, ď/ť, v/f, z/s, ž/š, h/ch).',
          'Nápověda s pomocí 2. pádu, volba délky 5 / 10 / 15 i napojení na Reparát.',
        ],
      },
    ],
  },
  cz_slovni_druhy: {
    appId: 'cz_slovni_druhy',
    title: '🏷️ Slovní druhy',
    unitLabel: 'úloh',
    itemNoun: 'Úloha',
    nextLabel: 'Další úloha',
    ariaCategoryLabel: 'Výběr režimu',
    categories: [
      { key: 'all', label: 'Vše' },
      { key: 'ohebnost', label: 'Ohebné / neohebné' },
      { key: 'druhy', label: '1–10' },
    ],
    items: CZECH_SLOVNI_DRUHY_ITEMS,
    choiceLayout: 'grid',
    perfectMsg: 'Výborně! Všechny slovní druhy jsi určil bez chyby.',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-28',
        changes: [
          'Nová aplikace Slovní druhy se zvýrazněným slovem ve větě.',
          'Dva režimy: Ohebné / neohebné a určování konkrétního slovního druhu (1–10).',
        ],
      },
    ],
  },
  cz_koncovky_pj: {
    appId: 'cz_koncovky_pj',
    title: '🧩 Koncovky podst. jmen',
    unitLabel: 'úloh',
    itemNoun: 'Úloha',
    nextLabel: 'Další úloha',
    ariaCategoryLabel: 'Výběr rodu',
    categories: [
      { key: 'all', label: 'Vše' },
      { key: 'muzsky', label: 'Mužský' },
      { key: 'zensky', label: 'Ženský' },
      { key: 'stredni', label: 'Střední' },
    ],
    items: CZECH_KONCOVKY_PJ_CLEAN,
    choiceLayout: 'row',
    perfectMsg: 'Výborně! Koncovky podle vzorů máš bez jediné chyby.',
    changelog: [
      {
        version: 'v1.0.1',
        date: '2026-12-28',
        changes: [
          'Odstraněna neplatná volba „ý“ (běžná podstatná jména podle vzorů koncovku -ý nemají).',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-28',
        changes: [
          'Nová aplikace Koncovky podstatných jmen pro procvičování i/í/y podle vzorů mužského, ženského a středního rodu.',
          'Nápověda s uvedením vzoru a pádu, napojení na Reparát.',
        ],
      },
    ],
  },
  cz_shoda: {
    appId: 'cz_shoda',
    title: '✅ Shoda podmětu',
    unitLabel: 'vět',
    itemNoun: 'Věta',
    nextLabel: 'Další věta',
    ariaCategoryLabel: 'Výběr obtížnosti',
    categories: [
      { key: 'all', label: 'Vše' },
      { key: 'zakladni', label: 'Základní' },
      { key: 'chytaky', label: 'Chytáky' },
    ],
    items: CZECH_SHODA_ITEMS,
    choiceLayout: 'row',
    perfectMsg: 'Výborně! Shodu podmětu s přísudkem máš bez chyby.',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-28',
        changes: [
          'Nová aplikace Shoda podmětu s přísudkem (koncovky -i / -y / -a).',
          'Režimy Základní a Chytáky (lidé, rodiče, děti, několikanásobný podmět, sněhuláci, oči, ruce).',
        ],
      },
    ],
  },
  cz_velka_zdvojena: {
    appId: 'cz_velka_zdvojena',
    title: '🔠 Velká a zdvojená',
    unitLabel: 'slov',
    itemNoun: 'Slovo',
    nextLabel: 'Další slovo',
    ariaCategoryLabel: 'Výběr pravopisného jevu',
    categories: [
      { key: 'all', label: 'Vše' },
      { key: 'velka', label: 'Velká písmena' },
      { key: 'zdvojena', label: 'Zdvojené a předpony' },
    ],
    items: CZECH_VELKA_ZDVOJENA_ITEMS,
    choiceLayout: 'row',
    perfectMsg: 'Výborně! Velká písmena i zdvojené souhlásky máš bez chyby.',
    changelog: [
      {
        version: 'v1.0.2',
        date: '2026-12-29',
        changes: [
          'Opravena zdvojená předpona nej- u položek nejjasnější, nejjemnější a největší (dříve vznikalo nejjjasnější, nejjjemnější, nejjvětší).',
          'Upravena věta u položky Karlův most („Z řeky jsme viděli Karlův _ost.“).',
        ],
      },
      {
        version: 'v1.0.1',
        date: '2026-12-28',
        changes: [
          'Přidány kontrastní příklady bez zdvojení (rozdělit, bezpečný, odlomit, největší).',
          'Upřesněno vysvětlení u slov rozsvítit a bezstarostný (skupina na švu předpony).',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-28',
        changes: [
          'Nová aplikace Velká a zdvojená písmena (státy, řeky, pohoří, svátky, ulice i nn/ss/zz/dd/jj).',
          'Délka 5 / 10 / 15, nápověda s pravidlem i napojení na Reparát.',
        ],
      },
    ],
  },
  cz_carka: {
    appId: 'cz_carka',
    title: '✏️ Čárka ve větě',
    unitLabel: 'vět',
    itemNoun: 'Věta',
    nextLabel: 'Další věta',
    ariaCategoryLabel: 'Výběr typu vět',
    categories: [
      { key: 'all', label: 'Vše' },
      { key: 'souveti', label: 'Souvětí' },
      { key: 'osloveni', label: 'Oslovení a výčet' },
    ],
    items: CZECH_CARKA_ITEMS,
    choiceLayout: 'stack',
    perfectMsg: 'Výborně! Všechny čárky ve větách jsi určil bez chyby.',
    changelog: [
      {
        version: 'v1.0.1',
        date: '2026-12-28',
        changes: [
          'Odstraněn popisek s názvem pravidla nad větami, aby předem neprozrazoval řešení.',
        ],
      },
      {
        version: 'v1.0.0',
        date: '2026-12-28',
        changes: [
          'Nová aplikace Čárka ve větě a souvětí (ale, protože, že, aby, když, který, vložená věta, oslovení a výčet).',
          'Délka 5 / 10 / 15, nápověda i napojení na Reparát.',
        ],
      },
    ],
  },
  cz_samohlasky: {
    appId: 'cz_samohlasky',
    title: '🔤 Samohlásky a délka',
    unitLabel: 'slov',
    itemNoun: 'Slovo',
    nextLabel: 'Další slovo',
    ariaCategoryLabel: 'Typ úlohy',
    categories: [
      { key: 'all', label: 'Vše' },
      { key: 'kratka_dlouha', label: 'Krátké a dlouhé' },
      { key: 'dvojhlasky', label: 'Dvojhlásky (au/ou)' },
    ],
    items: CZECH_SAMOHLASKY_CLEAN,
    choiceLayout: 'row',
    perfectMsg: 'Skvělá práce! Všechny samohlásky a dvojhlásky máš správně.',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-29',
        changes: ['Nové cvičení pro 1. ročník: krátké/dlouhé samohlásky, ú/ů a dvojhlásky au/ou.'],
      },
    ],
  },
  cz_mekke_tvrde: {
    appId: 'cz_mekke_tvrde',
    title: '🎯 Měkké a tvrdé souhlásky',
    unitLabel: 'slov',
    itemNoun: 'Slovo',
    nextLabel: 'Další slovo',
    ariaCategoryLabel: 'Typ souhlásek',
    categories: [
      { key: 'all', label: 'Vše' },
      { key: 'mekke', label: 'Měkké (ž, š, č, ř, c, j, ď, ť, ň)' },
      { key: 'tvrde', label: 'Tvrdé (h, ch, k, r, d, t, n)' },
    ],
    items: CZECH_MEKKETVRDE_ITEMS,
    choiceLayout: 'row',
    perfectMsg: 'Výborně! Všechna slova po měkkých a tvrdých souhláskách máš bez chyby.',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-29',
        changes: ['Nové cvičení pro 2. ročník: doplňování i/í a y/ý po měkkých a tvrdých souhláskách.'],
      },
    ],
  },
  cz_vetne_cleny: {
    appId: 'cz_vetne_cleny',
    title: '🧭 Větné členy a souvětí',
    unitLabel: 'otázek',
    itemNoun: 'Věta',
    nextLabel: 'Další věta',
    ariaCategoryLabel: 'Téma',
    categories: [
      { key: 'all', label: 'Vše' },
      { key: 'cleny', label: 'Větné členy' },
      { key: 'souveti', label: 'Souvětí a vedlejší věty' },
    ],
    items: CZECH_VETNE_CLENY_ITEMS,
    choiceLayout: 'grid',
    perfectMsg: 'Paráda! Větný rozbor i druhy vět máš na jedničku.',
    changelog: [
      {
        version: 'v1.0.0',
        date: '2026-12-29',
        changes: ['Nové cvičení pro 9. ročník: větné členy, druhy vedlejších vět a poměry vět hlavních.'],
      },
    ],
  },
};
