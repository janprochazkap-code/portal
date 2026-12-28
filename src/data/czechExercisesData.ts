export type CzechQuizItemKind = 'blank' | 'highlight' | 'choice';

export interface CzechQuizItem {
  category: string;
  kind: CzechQuizItemKind;
  subtitle?: string;
  /** For kind === 'blank' */
  before?: string;
  after?: string;
  /** For kind === 'highlight' */
  sentenceBefore?: string;
  highlight?: string;
  sentenceAfter?: string;
  /** For kind === 'choice' */
  prompt?: string;
  /** Context clue shown in parentheses below blank word */
  context?: string;
  ans: string;
  choices: string[];
  /** Hint shown before answering (button Nápověda) */
  hint: string;
  /** Explanation shown in feedback after answering */
  explain: string;
  /** Text shown in summary & Reparát */
  reparatPrompt: string;
}

// ============================================================
// 1. Ú / Ů a Ě / JE (3. ročník)
// ============================================================
export const CZECH_U_JE_CLEAN: CzechQuizItem[] = [
  // ú / ů (20 items)
  { category: 'u_ring', kind: 'blank', before: '', after: 'kol', context: 'Dnes mám těžký _kol z matematiky.', ans: 'ú', choices: ['ú', 'ů'], hint: 'Na začátku slova píšeme „ú“.', explain: 'Na začátku slova píšeme vždy „ú“ (úkol).', reparatPrompt: '_kol' },
  { category: 'u_ring', kind: 'blank', before: '', after: 'směv', context: 'Paní učitelka má milý _směv.', ans: 'ú', choices: ['ú', 'ů'], hint: 'Na začátku slova píšeme „ú“.', explain: 'Na začátku slova píšeme vždy „ú“ (úsměv).', reparatPrompt: '_směv' },
  { category: 'u_ring', kind: 'blank', before: '', after: 'dolí', context: 'Řeka protéká hlubokým _dolím.', ans: 'ú', choices: ['ú', 'ů'], hint: 'Na začátku slova píšeme „ú“.', explain: 'Na začátku slova píšeme vždy „ú“ (údolí).', reparatPrompt: '_dolí' },
  { category: 'u_ring', kind: 'blank', before: '', after: 'hel', context: 'Narýsuj v sešitě pravý _hel.', ans: 'ú', choices: ['ú', 'ů'], hint: 'Na začátku slova píšeme „ú“.', explain: 'Na začátku slova píšeme vždy „ú“ (úhel).', reparatPrompt: '_hel' },
  { category: 'u_ring', kind: 'blank', before: '', after: 'nor', context: 'Nejkratším měsícem v roce je _nor.', ans: 'ú', choices: ['ú', 'ů'], hint: 'Na začátku slova píšeme „ú“.', explain: 'Na začátku slova píšeme vždy „ú“ (únor).', reparatPrompt: '_nor' },
  { category: 'u_ring', kind: 'blank', before: '', after: 'roda', context: 'Letos byla na zahradě bohatá _roda.', ans: 'ú', choices: ['ú', 'ů'], hint: 'Na začátku slova píšeme „ú“.', explain: 'Na začátku slova píšeme vždy „ú“ (úroda).', reparatPrompt: '_roda' },
  { category: 'u_ring', kind: 'blank', before: 'z', after: 'častnit', context: 'Chci se z_častnit běžecké soutěže.', ans: 'ú', choices: ['ú', 'ů'], hint: 'Odděl předponu „z-“: základ je „účast“.', explain: 'Po předponě „z-“ zůstává „ú“ ze slova „účast“.', reparatPrompt: 'z_častnit' },
  { category: 'u_ring', kind: 'blank', before: 'ne', after: 'spěch', context: 'Nenech se odradit malým ne_spěchem.', ans: 'ú', choices: ['ú', 'ů'], hint: 'Odděl předponu „ne-“: základ je „úspěch“.', explain: 'Po předponě „ne-“ zůstává „ú“ ze slova „úspěch“.', reparatPrompt: 'ne_spěch' },
  { category: 'u_ring', kind: 'blank', before: 'ne', after: 'navný', context: 'Byl to ne_navný turista.', ans: 'ú', choices: ['ú', 'ů'], hint: 'Odděl předponu „ne-“: základ je „únava“.', explain: 'Po předponě „ne-“ zůstává „ú“ ze slova „únava“.', reparatPrompt: 'ne_navný' },
  { category: 'u_ring', kind: 'blank', before: 'vy', after: 'stit', context: 'Potok musí někde vy_stit do řeky.', ans: 'ú', choices: ['ú', 'ů'], hint: 'Odděl předponu „vy-“: základ je „ústa / ústí“.', explain: 'Po předponě „vy-“ zůstává „ú“ (vyústit).', reparatPrompt: 'vy_stit' },
  { category: 'u_ring', kind: 'blank', before: 'pr', after: 'běh', context: 'Sledovali jsme pr_běh celého zápasu.', ans: 'ů', choices: ['ú', 'ů'], hint: 'V předponě „prů-“ píšeme „ů“.', explain: 'Uprostřed slova i v předponě „prů-“ píšeme „ů“.', reparatPrompt: 'pr_běh' },
  { category: 'u_ring', kind: 'blank', before: 'd', after: 'm', context: 'Na kopci stojí náš nový d_m.', ans: 'ů', choices: ['ú', 'ů'], hint: 'Uprostřed slova píšeme „ů“ (2. pád „domu“).', explain: 'Uprostřed slova píšeme „ů“ (dům – domu).', reparatPrompt: 'd_m' },
  { category: 'u_ring', kind: 'blank', before: 'k', after: 'ň', context: 'Na zelené louce se pase k_ň.', ans: 'ů', choices: ['ú', 'ů'], hint: 'Uprostřed slova píšeme „ů“ (2. pád „koně“).', explain: 'Uprostřed slova píšeme „ů“ (kůň – koně).', reparatPrompt: 'k_ň' },
  { category: 'u_ring', kind: 'blank', before: 'st', after: 'l', context: 'K večeru jsme prostřeli celý st_l.', ans: 'ů', choices: ['ú', 'ů'], hint: 'Uprostřed slova píšeme „ů“ (2. pád „stolu“).', explain: 'Uprostřed slova píšeme „ů“ (stůl – stolu).', reparatPrompt: 'st_l' },
  { category: 'u_ring', kind: 'blank', before: 'n', after: 'ž', context: 'Ostrý n_ž leží na kuchyňské lince.', ans: 'ů', choices: ['ú', 'ů'], hint: 'Uprostřed slova píšeme „ů“ (2. pád „nože“).', explain: 'Uprostřed slova píšeme „ů“ (nůž – nože).', reparatPrompt: 'n_ž' },
  { category: 'u_ring', kind: 'blank', before: 'dv', after: 'r', context: 'Pes rychle vyběhl na dv_r.', ans: 'ů', choices: ['ú', 'ů'], hint: 'Uprostřed slova píšeme „ů“ (2. pád „dvora“).', explain: 'Uprostřed slova píšeme „ů“ (dvůr – dvora).', reparatPrompt: 'dv_r' },
  { category: 'u_ring', kind: 'blank', before: 'dom', after: '', context: 'Po tréninku jdu rovnou dom_.', ans: 'ů', choices: ['ú', 'ů'], hint: 'Na konci slova píšeme vždy „ů“.', explain: 'Na konci slova píšeme vždy „ů“ (domů).', reparatPrompt: 'dom_' },
  { category: 'u_ring', kind: 'blank', before: 'dol', after: '', context: 'Míč se nám skutálel až dol_.', ans: 'ů', choices: ['ú', 'ů'], hint: 'Na konci slova píšeme vždy „ů“.', explain: 'Na konci slova píšeme vždy „ů“ (dolů).', reparatPrompt: 'dol_' },
  { category: 'u_ring', kind: 'blank', before: 'r', after: 'že', context: 'Ve váze voní červená r_že.', ans: 'ů', choices: ['ú', 'ů'], hint: 'Uprostřed kořene slova píšeme „ů“.', explain: 'Uprostřed slova píšeme „ů“ (růže).', reparatPrompt: 'r_že' },
  { category: 'u_ring', kind: 'blank', before: 'pr', after: 'vodce', context: 'V muzeu nám vyprávěl pan pr_vodce.', ans: 'ů', choices: ['ú', 'ů'], hint: 'V předponě „prů-“ píšeme „ů“.', explain: 'Předpona „prů-“ se píše vždy s „ů“ (průvodce).', reparatPrompt: 'pr_vodce' },

  // bě/bje, vě/vje (17 items)
  { category: 'be_bje', kind: 'blank', before: 'o', after: 'd', context: 'Ve dvanáct hodin máme dobrý o_d.', ans: 'bě', choices: ['bě', 'bje'], hint: 'V kořeni slova (ne na rozhraní předpony „ob-“ a základu) píšeme „bě“.', explain: 'Slovo „oběd“ se píše s „bě“.', reparatPrompt: 'o_d' },
  { category: 'be_bje', kind: 'blank', before: 'o', after: 't', context: 'Musím o_t autem celý rybník.', ans: 'bje', choices: ['bě', 'bje'], hint: 'Rozděl slovo na předponu a základ: „ob-“ + „jet“.', explain: 'Předpona „ob-“ + „jet“ = objet.', reparatPrompt: 'o_t' },
  { category: 'be_bje', kind: 'blank', before: 'o', after: 'vit', context: 'Cestovatel chce o_vit nový ostrov.', ans: 'bje', choices: ['bě', 'bje'], hint: 'Předpona „ob-“ + základ „jevit“.', explain: 'Na rozhraní předpony „ob-“ a kořene „jev-“ píšeme „bje“ (objevit).', reparatPrompt: 'o_vit' },
  { category: 'be_bje', kind: 'blank', before: 'o', after: 'm', context: 'V matematice počítáme o_m krychle.', ans: 'bje', choices: ['bě', 'bje'], hint: 'Předpona „ob-“ + základ „jem“.', explain: 'Na rozhraní předpony „ob-“ a kořene „jem-“ píšeme „bje“ (objem).', reparatPrompt: 'o_m' },
  { category: 'be_bje', kind: 'blank', before: 'o', after: 'zd', context: 'Kvůli opravě silnice je tam o_zd.', ans: 'bje', choices: ['bě', 'bje'], hint: 'Předpona „ob-“ + základ „jezd“.', explain: '„ob-“ + „jezd“ = objezd.', reparatPrompt: 'o_zd' },
  { category: 'be_bje', kind: 'blank', before: 'o', after: 'tí', context: 'Babička mě přivítala vřelým o_tím.', ans: 'bje', choices: ['bě', 'bje'], hint: 'Předpona „ob-“ + základ „jetí“.', explain: '„ob-“ + „jetí“ = objetí.', reparatPrompt: 'o_tí' },
  { category: 'be_bje', kind: 'blank', before: 'o', after: 'hnout', context: 'Závodník musel o_hnout velkou kaluž.', ans: 'bě', choices: ['bě', 'bje'], hint: 'Sloveso „běhat / běžet“ má vždy „bě“.', explain: 'Předpona „o-“ + „běhnout“ = oběhnout.', reparatPrompt: 'o_hnout' },
  { category: 'be_bje', kind: 'blank', before: 'o', after: 'ť', context: 'Přinesli jsme velkou o_ť.', ans: 'bě', choices: ['bě', 'bje'], hint: 'Nejde o předponu „ob-“ před „j-“.', explain: 'Ve slově „oběť“ píšeme „bě“.', reparatPrompt: 'o_ť' },
  { category: 'be_bje', kind: 'blank', before: '', after: 'žet', context: 'Na hřišti začneme rychle _žet.', ans: 'bě', choices: ['bě', 'bje'], hint: 'V kořeni slova píšeme vždy „bě“.', explain: 'Ve slově „běžet“ píšeme „bě“.', reparatPrompt: '_žet' },
  { category: 'be_bje', kind: 'blank', before: 'o', after: 'dvat', context: 'V poledne chodíme společně o_dvat.', ans: 'bě', choices: ['bě', 'bje'], hint: 'Od slova „oběd“.', explain: 'Ve slově „obědvat“ píšeme „bě“.', reparatPrompt: 'o_dvat' },
  { category: 'be_bje', kind: 'blank', before: '', after: 't', context: 'Auto musí _t opatrně do garáže.', ans: 'vje', choices: ['vě', 'vje'], hint: 'Předpona „v-“ + sloveso „jet“.', explain: '„v-“ + „jet“ = vjet.', reparatPrompt: '_t (do garáže)' },
  { category: 'be_bje', kind: 'blank', before: '', after: 'zd', context: 'U branky je zákaz _zdu.', ans: 'vje', choices: ['vě', 'vje'], hint: 'Předpona „v-“ + základ „jezd“.', explain: '„v-“ + „jezd“ = vjezd.', reparatPrompt: '_zd' },
  { category: 'be_bje', kind: 'blank', before: 's', after: 't', context: 'Na jaře rozkvete celý s_t.', ans: 'vě', choices: ['vě', 'vje'], hint: 'V kořeni slova píšeme „vě“.', explain: 'Ve slově „svět“ píšeme „vě“.', reparatPrompt: 's_t' },
  { category: 'be_bje', kind: 'blank', before: 's', after: 'tlo', context: 'Večer rozsvítíme v pokoji s_tlo.', ans: 'vě', choices: ['vě', 'vje'], hint: 'V kořeni slova píšeme „vě“.', explain: 'Ve slově „světlo“ píšeme „vě“.', reparatPrompt: 's_tlo' },
  { category: 'be_bje', kind: 'blank', before: 'k', after: 't', context: 'Na louce voní krásný k_t.', ans: 'vě', choices: ['vě', 'vje'], hint: 'V kořeni slova píšeme „vě“.', explain: 'Ve slově „květ“ píšeme „vě“.', reparatPrompt: 'k_t' },
  { category: 'be_bje', kind: 'blank', before: '', after: 'trný', context: 'Dnes je velmi _trný den.', ans: 'vě', choices: ['vě', 'vje'], hint: 'V kořeni slova píšeme „vě“.', explain: 'Ve slově „větrný“ píšeme „vě“.', reparatPrompt: '_trný' },
  { category: 'be_bje', kind: 'blank', before: '', after: 'řit', context: 'Dá se dobrému kamarádovi _řit?', ans: 'vě', choices: ['vě', 'vje'], hint: 'Od slova „víra“ píšeme „vě“.', explain: 'Ve slově „věřit“ píšeme „vě“.', reparatPrompt: '_řit' },
];

// ============================================================
// 2. Spodoba znělosti (3. ročník)
// ============================================================
export const CZECH_SPODOBA_CLEAN: CzechQuizItem[] = [
  // b/p, d/t, ď/ť (17 items)
  { category: 'bdt', kind: 'blank', before: 'du', after: '', context: 'Pod starým stromem roste mohutný du_.', ans: 'b', choices: ['b', 'p'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez dubu → píšeme „b“ (dub).', reparatPrompt: 'du_' },
  { category: 'bdt', kind: 'blank', before: 'slou', after: '', context: 'Na ulici stojí vysoký slou_.', ans: 'p', choices: ['b', 'p'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez sloupu → píšeme „p“ (sloup).', reparatPrompt: 'slou_' },
  { category: 'bdt', kind: 'blank', before: 'hři', after: '', context: 'V košíku máme zdravý hři_.', ans: 'b', choices: ['b', 'p'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez hřibu → píšeme „b“ (hřib).', reparatPrompt: 'hři_' },
  { category: 'bdt', kind: 'blank', before: 'stro', after: '', context: 'V pokoji máme bílý stro_.', ans: 'p', choices: ['b', 'p'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez stropu → píšeme „p“ (strop).', reparatPrompt: 'stro_' },
  { category: 'bdt', kind: 'blank', before: 'chlé', after: '', context: 'Na prkénku leží křupavý chlé_.', ans: 'b', choices: ['b', 'p'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez chleba → píšeme „b“ (chléb).', reparatPrompt: 'chlé_' },
  { category: 'bdt', kind: 'blank', before: 'zu', after: '', context: 'Dítěti vypadl první mléčný zu_.', ans: 'b', choices: ['b', 'p'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez zubu → píšeme „b“ (zub).', reparatPrompt: 'zu_' },
  { category: 'bdt', kind: 'blank', before: 'čá', after: '', context: 'Na komíně si staví hnízdo čá_.', ans: 'p', choices: ['b', 'p'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez čápa → píšeme „p“ (čáp).', reparatPrompt: 'čá_' },
  { category: 'bdt', kind: 'blank', before: 'le', after: '', context: 'Na rybníku je zatím tenký le_.', ans: 'd', choices: ['d', 't'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez ledu → píšeme „d“ (led).', reparatPrompt: 'le_' },
  { category: 'bdt', kind: 'blank', before: 'plo', after: '', context: 'Kolem zahrady vede dřevěný plo_.', ans: 't', choices: ['d', 't'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez plotu → píšeme „t“ (plot).', reparatPrompt: 'plo_' },
  { category: 'bdt', kind: 'blank', before: 'hra', after: '', context: 'Nad městem se tyčí starý hra_.', ans: 'd', choices: ['d', 't'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez hradu → píšeme „d“ (hrad).', reparatPrompt: 'hra_' },
  { category: 'bdt', kind: 'blank', before: 'drá', after: '', context: 'Na plotě je natažený silný drá_.', ans: 't', choices: ['d', 't'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez drátu → píšeme „t“ (drát).', reparatPrompt: 'drá_' },
  { category: 'bdt', kind: 'blank', before: 'su', after: '', context: 'Na zahradě máme dřevěný su_ na vodu.', ans: 'd', choices: ['d', 't'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez sudu → píšeme „d“ (sud).', reparatPrompt: 'su_' },
  { category: 'bdt', kind: 'blank', before: 'lis', after: '', context: 'Ze stromu spadl první žlutý lis_.', ans: 't', choices: ['d', 't'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez listu → píšeme „t“ (list).', reparatPrompt: 'lis_' },
  { category: 'bdt', kind: 'blank', before: 'lo', after: '', context: 'Po moři pluje velká plachetní lo_.', ans: 'ď', choices: ['ď', 'ť'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez lodi → píšeme „ď“ (loď).', reparatPrompt: 'lo_' },
  { category: 'bdt', kind: 'blank', before: 'ze', after: '', context: 'Okolo hradu vede kamenná ze_.', ans: 'ď', choices: ['ď', 'ť'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez zdi → píšeme „ď“ (zeď).', reparatPrompt: 'ze_' },
  { category: 'bdt', kind: 'blank', before: 'sí', after: '', context: 'V brance je napnutá nová sí_.', ans: 'ť', choices: ['ď', 'ť'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez sítě → píšeme „ť“ (síť).', reparatPrompt: 'sí_' },
  { category: 'bdt', kind: 'blank', before: 'tra', after: '', context: 'Kolem lesa vede vlaková tra_.', ans: 'ť', choices: ['ď', 'ť'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez trati → píšeme „ť“ (trať).', reparatPrompt: 'tra_' },
  // v/f, z/s, ž/š, h/ch (15 items)
  { category: 'vzsh', kind: 'blank', before: 'le', after: '', context: 'V africké savaně žije silný le_.', ans: 'v', choices: ['v', 'f'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez lva → píšeme „v“ (lev).', reparatPrompt: 'le_ (zvíře)' },
  { category: 'vzsh', kind: 'blank', before: 'zpě', after: '', context: 'Z lesa se ozývá krásný ptačí zpě_.', ans: 'v', choices: ['v', 'f'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez zpěvu → píšeme „v“ (zpěv).', reparatPrompt: 'zpě_' },
  { category: 'vzsh', kind: 'blank', before: 'šé', after: '', context: 'Náš šé_ svolal krátkou poradu.', ans: 'f', choices: ['v', 'f'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez šéfa → píšeme „f“ (šéf).', reparatPrompt: 'šé_' },
  { category: 'vzsh', kind: 'blank', before: 'mrá', after: '', context: 'Ráno byl venku pořádný mrá_.', ans: 'z', choices: ['z', 's'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez mrazu → píšeme „z“ (mráz).', reparatPrompt: 'mrá_' },
  { category: 'vzsh', kind: 'blank', before: 'le', after: '', context: 'Za chalupou roste hustý zelený le_.', ans: 's', choices: ['z', 's'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez lesa → píšeme „s“ (les).', reparatPrompt: 'le_ (stromy)' },
  { category: 'vzsh', kind: 'blank', before: 'vů', after: '', context: 'Po silnici jede těžký nákladní vů_.', ans: 'z', choices: ['z', 's'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez vozu → píšeme „z“ (vůz).', reparatPrompt: 'vů_' },
  { category: 'vzsh', kind: 'blank', before: 'pá', after: '', context: 'Na kalhotách mám hnědý kožený pá_.', ans: 's', choices: ['z', 's'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez pásu → píšeme „s“ (pás).', reparatPrompt: 'pá_' },
  { category: 'vzsh', kind: 'blank', before: 'nů', after: '', context: 'Na stole leží ostrý kuchyňský nů_.', ans: 'ž', choices: ['ž', 'š'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez nože → píšeme „ž“ (nůž).', reparatPrompt: 'nů_' },
  { category: 'vzsh', kind: 'blank', before: 'vě', after: '', context: 'Nad městem se tyčí vysoká vě_.', ans: 'ž', choices: ['ž', 'š'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez věže → píšeme „ž“ (věž).', reparatPrompt: 'vě_' },
  { category: 'vzsh', kind: 'blank', before: 'ko', after: '', context: 'Na houby jsme vzali proutěný ko_.', ans: 'š', choices: ['ž', 'š'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez koše → píšeme „š“ (koš).', reparatPrompt: 'ko_' },
  { category: 'vzsh', kind: 'blank', before: 'my', after: '', context: 'Pod podlahou šramotí šedá my_.', ans: 'š', choices: ['ž', 'š'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez myši → píšeme „š“ (myš).', reparatPrompt: 'my_' },
  { category: 'vzsh', kind: 'blank', before: 'sní', after: '', context: 'V zimě napadl čerstvý bílý sní_.', ans: 'h', choices: ['h', 'ch'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez sněhu → píšeme „h“ (sníh).', reparatPrompt: 'sní_' },
  { category: 'vzsh', kind: 'blank', before: 'bře', after: '', context: 'Rybník má pěkný písečný bře_.', ans: 'h', choices: ['h', 'ch'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez břehu → píšeme „h“ (břeh).', reparatPrompt: 'bře_' },
  { category: 'vzsh', kind: 'blank', before: 'me', after: '', context: 'V lese roste měkký zelený me_.', ans: 'ch', choices: ['h', 'ch'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez mechu → píšeme „ch“ (mech).', reparatPrompt: 'me_' },
  { category: 'vzsh', kind: 'blank', before: 'pra', after: '', context: 'Na polici se usadil jemný pra_.', ans: 'ch', choices: ['h', 'ch'], hint: 'Řekni si 2. pád: bez koho/čeho?', explain: 'Bez prachu → píšeme „ch“ (prach).', reparatPrompt: 'pra_' },
];

// ============================================================
// 3. Slovní druhy (4. ročník)
// ============================================================
export const CZECH_SLOVNI_DRUHY_ITEMS: CzechQuizItem[] = [
  // Ohebné / neohebné (12 items)
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: 'Malý ', highlight: 'pes', sentenceAfter: ' vesele štěká.', ans: 'Ohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Zkus slovo vyskloňovat nebo vyčasovat (pes, psa, psovi…).', explain: 'Podstatné jméno „pes“ se skloňuje, je tedy ohebné.', reparatPrompt: 'Ohebné/neohebné: pes' },
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: 'Děti si ', highlight: 'hrají', sentenceAfter: ' na zahradě.', ans: 'Ohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Zkus změnit osobu (hraji, hraješ, hrají…).', explain: 'Sloveso „hrají“ se časuje, je tedy ohebné.', reparatPrompt: 'Ohebné/neohebné: hrají' },
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: 'Mám rád ', highlight: 'zelené', sentenceAfter: ' jablko.', ans: 'Ohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Zkus změnit rod nebo pád (zelený, zelená, zeleného…).', explain: 'Přídavné jméno „zelené“ se skloňuje, je ohebné.', reparatPrompt: 'Ohebné/neohebné: zelené' },
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: 'Na stole leží ', highlight: 'tři', sentenceAfter: ' sešity.', ans: 'Ohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Zkus říct „bez tří, ke třem“.', explain: 'Číslovka „tři“ se skloňuje, je ohebná.', reparatPrompt: 'Ohebné/neohebné: tři' },
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: 'Tato kniha je ', highlight: 'moje', sentenceAfter: '.', ans: 'Ohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Zkus změnit rod (můj, moje, moji…).', explain: 'Zájmeno „moje“ se skloňuje, je ohebné.', reparatPrompt: 'Ohebné/neohebné: moje' },
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: 'Závodník běžel velmi ', highlight: 'rychle', sentenceAfter: '.', ans: 'Neohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Příslovce se neskloňují ani nečasují.', explain: 'Příslovce „rychle“ je neohebné.', reparatPrompt: 'Ohebné/neohebné: rychle' },
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: 'Kniha leží ', highlight: 'pod', sentenceAfter: ' stolem.', ans: 'Neohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Předložky mají pořád stejný tvar.', explain: 'Předložka „pod“ je neohebná.', reparatPrompt: 'Ohebné/neohebné: pod' },
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: 'Koupil jsem jablka ', highlight: 'a', sentenceAfter: ' hrušky.', ans: 'Neohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Spojky nemění svůj tvar.', explain: 'Spojka „a“ je neohebná.', reparatPrompt: 'Ohebné/neohebné: a' },
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: '', highlight: 'Kéž', sentenceAfter: ' by zítra svítilo slunce!', ans: 'Neohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Částice nemění svůj tvar.', explain: 'Částice „kéž“ je neohebná.', reparatPrompt: 'Ohebné/neohebné: kéž' },
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: '', highlight: 'Hurá', sentenceAfter: ', konečně jsme v cíli!', ans: 'Neohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Citoslovce nemění svůj tvar.', explain: 'Citoslovce „hurá“ je neohebné.', reparatPrompt: 'Ohebné/neohebné: hurá' },
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: 'Dnes jsme ', highlight: 'brzy', sentenceAfter: ' vstávali.', ans: 'Neohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Ptáme se otázkou „kdy?“ — jde o příslovce.', explain: 'Příslovce „brzy“ je neohebné.', reparatPrompt: 'Ohebné/neohebné: brzy' },
  { category: 'ohebnost', kind: 'highlight', subtitle: 'Je zvýrazněné slovo ohebné, nebo neohebné?', sentenceBefore: 'Pěšky jsme šli, ', highlight: 'protože', sentenceAfter: ' nám ujel autobus.', ans: 'Neohebné', choices: ['Ohebné', 'Neohebné'], hint: 'Spojky se nikdy neskloňují ani nečasují.', explain: 'Spojka „protože“ je neohebná.', reparatPrompt: 'Ohebné/neohebné: protože' },

  // Určování konkrétního slovního druhu 1–10 (18 items)
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Na stromě zpívá malý ', highlight: 'kos', sentenceAfter: '.', ans: 'Podstatné jméno', choices: ['Podstatné jméno', 'Přídavné jméno', 'Sloveso', 'Příslovce'], hint: 'Názvy osob, zvířat a věcí (ten, ta, to).', explain: '„kos“ je název zvířete — 1. slovní druh, podstatné jméno.', reparatPrompt: 'Slovní druh: kos' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Celý den nás zahřívá ', highlight: 'teplé', sentenceAfter: ' slunce.', ans: 'Přídavné jméno', choices: ['Podstatné jméno', 'Přídavné jméno', 'Zájmeno', 'Příslovce'], hint: 'Ptáme se „jaké?“ slunce.', explain: '„teplé“ vyjadřuje vlastnost — 2. slovní druh, přídavné jméno.', reparatPrompt: 'Slovní druh: teplé' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Ten modrý batoh je ', highlight: 'můj', sentenceAfter: '.', ans: 'Zájmeno', choices: ['Přídavné jméno', 'Zájmeno', 'Číslovka', 'Spojka'], hint: 'Zastupuje osobu nebo ukazuje vlastnictví (já, ty, můj…).', explain: '„můj“ je přivlastňovací zájmeno (3. slovní druh).', reparatPrompt: 'Slovní druh: můj' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Po stole běží ', highlight: 'tento', sentenceAfter: ' brouček.', ans: 'Zájmeno', choices: ['Podstatné jméno', 'Zájmeno', 'Číslovka', 'Předložka'], hint: 'Ukazuje na podstatné jméno.', explain: '„tento“ je ukazovací zájmeno (3. slovní druh).', reparatPrompt: 'Slovní druh: tento' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Na poličce stojí ', highlight: 'pět', sentenceAfter: ' hrníčků.', ans: 'Číslovka', choices: ['Podstatné jméno', 'Zájmeno', 'Číslovka', 'Příslovce'], hint: 'Ptáme se „kolik?“ hrníčků.', explain: '„pět“ vyjadřuje počet — 4. slovní druh, číslovka.', reparatPrompt: 'Slovní druh: pět' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Obsadili jsme ', highlight: 'druhé', sentenceAfter: ' místo v soutěži.', ans: 'Číslovka', choices: ['Přídavné jméno', 'Číslovka', 'Zájmeno', 'Příslovce'], hint: 'Ptáme se „kolikáté?“ místo.', explain: '„druhé“ je řadová číslovka (4. slovní druh).', reparatPrompt: 'Slovní druh: druhé' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Maminka ', highlight: 'peče', sentenceAfter: ' voňavý koláč.', ans: 'Sloveso', choices: ['Podstatné jméno', 'Sloveso', 'Příslovce', 'Předložka'], hint: 'Ptáme se „co dělá?“ maminka.', explain: '„peče“ vyjadřuje činnost — 5. slovní druh, sloveso.', reparatPrompt: 'Slovní druh: peče' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Žáci pozorně ', highlight: 'poslouchali', sentenceAfter: ' výklad.', ans: 'Sloveso', choices: ['Přídavné jméno', 'Sloveso', 'Příslovce', 'Částice'], hint: 'Vyjadřuje činnost v minulém čase.', explain: '„poslouchali“ je sloveso (5. slovní druh).', reparatPrompt: 'Slovní druh: poslouchali' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Zajíc skákal velmi ', highlight: 'rychle', sentenceAfter: '.', ans: 'Příslovce', choices: ['Přídavné jméno', 'Sloveso', 'Příslovce', 'Spojka'], hint: 'Ptáme se „jak?“ skákal.', explain: '„rychle“ je příslovce způsobu (6. slovní druh).', reparatPrompt: 'Slovní druh: rychle' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: '', highlight: 'Včera', sentenceAfter: ' jsme byli na výletě.', ans: 'Příslovce', choices: ['Příslovce', 'Předložka', 'Spojka', 'Částice'], hint: 'Ptáme se „kdy?“ jsme byli na výletě.', explain: '„Včera“ je příslovce času (6. slovní druh).', reparatPrompt: 'Slovní druh: včera' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Kočka spí ', highlight: 'na', sentenceAfter: ' teplém okně.', ans: 'Předložka', choices: ['Příslovce', 'Předložka', 'Spojka', 'Částice'], hint: 'Stojí před podstatným jménem a pojí se s pádem.', explain: '„na“ je předložka (7. slovní druh).', reparatPrompt: 'Slovní druh: na' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Půjdeme ', highlight: 'přes', sentenceAfter: ' dřevěný most.', ans: 'Předložka', choices: ['Příslovce', 'Předložka', 'Spojka', 'Citoslovce'], hint: 'Stojí před jménem (přes koho/co).', explain: '„přes“ je předložka (7. slovní druh).', reparatPrompt: 'Slovní druh: přes' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Pršelo, ', highlight: 'ale', sentenceAfter: ' nám to nevadilo.', ans: 'Spojka', choices: ['Předložka', 'Spojka', 'Částice', 'Příslovce'], hint: 'Spojuje dvě věty nebo slova.', explain: '„ale“ je spojka (8. slovní druh).', reparatPrompt: 'Slovní druh: ale' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: 'Zůstali doma, ', highlight: 'protože', sentenceAfter: ' silně sněžilo.', ans: 'Spojka', choices: ['Předložka', 'Spojka', 'Částice', 'Citoslovce'], hint: 'Spojuje hlavní a vedlejší větu.', explain: '„protože“ je spojka (8. slovní druh).', reparatPrompt: 'Slovní druh: protože' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: '', highlight: 'Ať', sentenceAfter: ' se ti dnešní zkouška podaří!', ans: 'Částice', choices: ['Spojka', 'Předložka', 'Částice', 'Citoslovce'], hint: 'Uvozuje přací větu.', explain: '„Ať“ v přací větě je částice (9. slovní druh).', reparatPrompt: 'Slovní druh: ať (přací věta)' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: '', highlight: 'Asi', sentenceAfter: ' přijdu o chvilku později.', ans: 'Částice', choices: ['Příslovce', 'Spojka', 'Částice', 'Předložka'], hint: 'Vyjadřuje postoj mluvčího (nejistotu).', explain: '„Asi“ je částice (9. slovní druh).', reparatPrompt: 'Slovní druh: asi' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: '', highlight: 'Bum', sentenceAfter: ', spadl z police těžký hrnec!', ans: 'Citoslovce', choices: ['Podstatné jméno', 'Příslovce', 'Částice', 'Citoslovce'], hint: 'Vyjadřuje zvuk.', explain: '„Bum“ napodobuje zvuk — 10. slovní druh, citoslovce.', reparatPrompt: 'Slovní druh: bum' },
  { category: 'druhy', kind: 'highlight', subtitle: 'Urči slovní druh zvýrazněného slova:', sentenceBefore: '', highlight: 'Jé', sentenceAfter: ', to je krásné překvapení!', ans: 'Citoslovce', choices: ['Spojka', 'Předložka', 'Částice', 'Citoslovce'], hint: 'Vyjadřuje cit nebo radost.', explain: '„Jé“ vyjadřuje radost — 10. slovní druh, citoslovce.', reparatPrompt: 'Slovní druh: jé' },
];

// ============================================================
// 4. Koncovky podstatných jmen — vzory (4. ročník)
// ============================================================
export const CZECH_KONCOVKY_PJ_CLEAN: CzechQuizItem[] = [
  // Mužský rod (12 items)
  { category: 'muzsky', kind: 'blank', before: 'pán', after: '', context: 'Do sálu vešli dva mladí pán_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Mužský rod životný, vzor „pán“, 1. pád mn. č.', explain: 'Vzor „pán“ (páni) → krátké měkké „i“.', reparatPrompt: 'dva pán_' },
  { category: 'muzsky', kind: 'blank', before: 'kos', after: '', context: 'Na stromě jsem viděl dva kos_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Mužský rod životný, vzor „pán“, 4. pád mn. č. (viděl pány).', explain: '4. pád mn. č. vzoru „pán“ (pány → kosy) má tvrdé „y“.', reparatPrompt: 'viděl dva kos_' },
  { category: 'muzsky', kind: 'blank', before: 'kamarád', after: '', context: 'Šel jsem ven s dobrými kamarád_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Vzor „pán“, 7. pád mn. č. (s pány).', explain: '7. pád mn. č. vzoru „pán“ (s pány → s kamarády) má tvrdé „y“.', reparatPrompt: 's kamarád_' },
  { category: 'muzsky', kind: 'blank', before: 'ps', after: '', context: 'Kočka utíkala před velkými ps_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Vzor „pán“, 7. pád mn. č. (před pány).', explain: 'Podle vzoru „pán“ (před pány → před psy) píšeme „y“.', reparatPrompt: 'před ps_' },
  { category: 'muzsky', kind: 'blank', before: 'holub', after: '', context: 'Na střeše sedí veselí holub_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Mužský rod životný, vzor „pán“, 1. pád mn. č.', explain: '1. pád mn. č. vzoru „pán“ (páni → holubi) má „i“.', reparatPrompt: 'veselí holub_' },
  { category: 'muzsky', kind: 'blank', before: 'čáp', after: '', context: 'Na louce loví žáby dva čáp_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Mužský rod životný, vzor „pán“, 1. pád mn. č.', explain: 'Podle vzoru „pán“ (páni → čápi) píšeme „i“.', reparatPrompt: 'dva čáp_' },
  { category: 'muzsky', kind: 'blank', before: 'hrad', after: '', context: 'Na kopcích stojí vysoké hrad_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Mužský rod neživotný, vzor „hrad“, 1. pád mn. č.', explain: 'Vzor „hrad“ (hrady) → tvrdé „y“.', reparatPrompt: 'vysoké hrad_' },
  { category: 'muzsky', kind: 'blank', before: 'strom', after: '', context: 'V parku rostou staré strom_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Mužský rod neživotný, vzor „hrad“, 1. pád mn. č.', explain: 'Podle vzoru „hrad“ (hrady → stromy) píšeme „y“.', reparatPrompt: 'staré strom_' },
  { category: 'muzsky', kind: 'blank', before: 'dom', after: '', context: 'Kočka proběhla mezi vysokými dom_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Vzor „hrad“, 7. pád mn. č. (mezi hrady).', explain: 'Podle vzoru „hrad“ (hrady → domy) píšeme „y“.', reparatPrompt: 'mezi dom_' },
  { category: 'muzsky', kind: 'blank', before: 'muž', after: '', context: 'Dědeček mluvil se sousedními muž_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Měkký vzor „muž“, 7. pád mn. č. (s muži).', explain: 'Podle vzoru „muž“ píšeme krátké měkké „i“ (s muži).', reparatPrompt: 's muž_' },
  { category: 'muzsky', kind: 'blank', before: 'rytíř', after: '', context: 'Na turnaji bojovali stateční rytíř_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Měkký vzor „muž“, 1. pád mn. č. (muži).', explain: 'Podle vzoru „muž“ (muži → rytíři) píšeme „i“.', reparatPrompt: 'stateční rytíř_' },
  { category: 'muzsky', kind: 'blank', before: 'soused', after: '', context: 'Před domem se sešli všichni soused_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Mužský rod životný, vzor „pán“, 1. pád mn. č.', explain: 'Podle vzoru „pán“ (páni → sousedi) píšeme „i“.', reparatPrompt: 'všichni soused_' },

  // Ženský rod (10 items)
  { category: 'zensky', kind: 'blank', before: 'žen', after: '', context: 'Bez té milé žen_ by to nešlo.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Vzor „žena“, 2. pád j. č. (bez ženy).', explain: 'Podle vzoru „žena“ (bez ženy) píšeme tvrdé „y“.', reparatPrompt: 'bez žen_' },
  { category: 'zensky', kind: 'blank', before: 'květin', after: '', context: 'Na louce kvetou krásné květin_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Vzor „žena“, 1. pád mn. č. (ženy).', explain: 'Podle vzoru „žena“ (ženy → květiny) píšeme „y“.', reparatPrompt: 'krásné květin_' },
  { category: 'zensky', kind: 'blank', before: 'kočk', after: '', context: 'Na zápraží se vyhřívají dvě kočk_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Vzor „žena“, 1. pád mn. č. (ženy).', explain: 'Podle vzoru „žena“ píšeme „y“ (kočky).', reparatPrompt: 'dvě kočk_' },
  { category: 'zensky', kind: 'blank', before: 'řek', after: '', context: 'Šli jsme pěšky kolem široké řek_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Vzor „žena“, 2. pád j. č. (kolem ženy).', explain: 'Podle vzoru „žena“ (ženy → řeky) píšeme „y“.', reparatPrompt: 'kolem řek_' },
  { category: 'zensky', kind: 'blank', before: 'škol', after: '', context: 'Ráno spěcháme do nové škol_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Vzor „žena“, 2. pád j. č. (do ženy).', explain: 'Podle vzoru „žena“ (ženy → školy) píšeme „y“.', reparatPrompt: 'do škol_' },
  { category: 'zensky', kind: 'blank', before: 'kost', after: '', context: 'Polévka byla vařená bez kost_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Vzor „kost“, 2. pád j. č. (bez kosti).', explain: 'Podle vzoru „kost“ (bez kosti) píšeme krátké „i“.', reparatPrompt: 'bez kost_' },
  { category: 'zensky', kind: 'blank', before: 'radost', after: '', context: 'Dočkali jsme se velké radost_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Vzor „kost“, 2. pád j. č. (bez kosti).', explain: 'Podle vzoru „kost“ (kosti → radosti) píšeme „i“.', reparatPrompt: 'velké radost_' },
  { category: 'zensky', kind: 'blank', before: 'věc', after: '', context: 'Přišel do školy bez důležité věc_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Vzor „kost“, 2. pád j. č. (bez kosti).', explain: 'Podle vzoru „kost“ (kosti → věci) píšeme „i“.', reparatPrompt: 'bez věc_' },
  { category: 'zensky', kind: 'blank', before: 'myš', after: '', context: 'Po poli běhaly malé myš_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Vzor „kost“, 1. pád mn. č. (kosti).', explain: 'Podle vzoru „kost“ (kosti → myši) píšeme „i“.', reparatPrompt: 'malé myš_' },
  { category: 'zensky', kind: 'blank', before: 'písn', after: '', context: 'Na koncertě zaznělo mnoho krásných písn_.', ans: 'í', choices: ['i', 'í', 'y'], hint: 'Vzor „píseň“, 2. pád mn. č. (mnoho písní).', explain: '2. pád mn. č. vzoru „píseň“ má dlouhé „í“ (písní).', reparatPrompt: 'mnoho písn_' },

  // Střední rod (10 items)
  { category: 'stredni', kind: 'blank', before: 'měst', after: '', context: 'Autobus projížděl velkými měst_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Vzor „město“, 7. pád mn. č. (městy).', explain: '7. pád mn. č. vzoru „město“ má tvrdé „y“.', reparatPrompt: 'velkými měst_' },
  { category: 'stredni', kind: 'blank', before: 'aut', after: '', context: 'Děti si hrají s barevnými aut_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Vzor „město“, 7. pád mn. č. (s městy).', explain: 'Podle vzoru „město“ (s městy → s auty) píšeme „y“.', reparatPrompt: 's aut_' },
  { category: 'stredni', kind: 'blank', before: 'okn', after: '', context: 'Obraz visí mezi dvěma okn_.', ans: 'y', choices: ['i', 'í', 'y'], hint: 'Vzor „město“, 7. pád mn. č. (mezi městy).', explain: 'Podle vzoru „město“ (městy → okny) píšeme „y“.', reparatPrompt: 'mezi okn_' },
  { category: 'stredni', kind: 'blank', before: 'staven', after: '', context: 'Silnice vede kolem nového staven_.', ans: 'í', choices: ['i', 'í', 'y'], hint: 'Vzor „stavení“, 2. pád j. č.', explain: 'Vzor „stavení“ má dlouhé „í“.', reparatPrompt: 'kolem staven_' },
  { category: 'stredni', kind: 'blank', before: 'nadšen', after: '', context: 'Nedělej nic bez nadšen_.', ans: 'í', choices: ['i', 'í', 'y'], hint: 'Vzor „stavení“, 2. pád j. č.', explain: 'Podle vzoru „stavení“ píšeme dlouhé „í“.', reparatPrompt: 'bez nadšen_' },
  { category: 'stredni', kind: 'blank', before: 'zdrav', after: '', context: 'Mluvili jsme dlouho o zdrav_.', ans: 'í', choices: ['i', 'í', 'y'], hint: 'Vzor „stavení“, 6. pád j. č.', explain: 'Podle vzoru „stavení“ (o stavení → o zdraví) píšeme „í“.', reparatPrompt: 'o zdrav_' },
  { category: 'stredni', kind: 'blank', before: 'údol', after: '', context: 'Z kopce jsme sešli až do údol_.', ans: 'í', choices: ['i', 'í', 'y'], hint: 'Vzor „stavení“, 2. pád j. č.', explain: 'Podle vzoru „stavení“ (do stavení → do údolí) píšeme „í“.', reparatPrompt: 'do údol_' },
  { category: 'stredni', kind: 'blank', before: 'pol', after: '', context: 'Zajíc se schoval v širokém pol_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Vzor „moře“, 6. pád j. č. (v moři).', explain: 'Podle vzoru „moře“ (v moři → v poli) píšeme krátké „i“.', reparatPrompt: 'v pol_' },
  { category: 'stredni', kind: 'blank', before: 'moř', after: '', context: 'V teplém moř_ plavou pestré ryby.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Vzor „moře“, 6. pád j. č.', explain: 'Podle vzoru „moře“ (v moři) píšeme krátké „i“.', reparatPrompt: 'v moř_' },
  { category: 'stredni', kind: 'blank', before: 'kuřet', after: '', context: 'Na dvoře jsme sypali zrní kuřet_.', ans: 'i', choices: ['i', 'í', 'y'], hint: 'Vzor „kuře“, 3. pád j. č. (kuřeti).', explain: 'Podle vzoru „kuře“ (kuřeti) píšeme krátké „i“.', reparatPrompt: 'zrní kuřet_' },
];

// ============================================================
// 5. Shoda podmětu s přísudkem (5. ročník)
// ============================================================
export const CZECH_SHODA_ITEMS: CzechQuizItem[] = [
  // Základní (14 items)
  { category: 'zakladni', kind: 'blank', before: 'Chlapci běžel', after: '', context: 'Chlapci běžel_ po hřišti.', ans: 'i', choices: ['i', 'y', 'a'], hint: 'Podmět „chlapci“ je mužského rodu životného.', explain: 'Podmět rodu mužského životného → píšeme „-i“.', reparatPrompt: 'Chlapci běžel_' },
  { category: 'zakladni', kind: 'blank', before: 'Psi hlídal', after: '', context: 'Psi hlídal_ celý dům.', ans: 'i', choices: ['i', 'y', 'a'], hint: 'Podmět „psi“ je mužského rodu životného.', explain: 'Mužský rod životný (psi) → píšeme „-i“.', reparatPrompt: 'Psi hlídal_' },
  { category: 'zakladni', kind: 'blank', before: 'Žáci napsal', after: '', context: 'Žáci napsal_ pěkný test.', ans: 'i', choices: ['i', 'y', 'a'], hint: 'Podmět „žáci“ je mužského rodu životného.', explain: 'Mužský rod životný (žáci) → píšeme „-i“.', reparatPrompt: 'Žáci napsal_' },
  { category: 'zakladni', kind: 'blank', before: 'Učitelé pochválil', after: '', context: 'Učitelé pochválil_ celou třídu.', ans: 'i', choices: ['i', 'y', 'a'], hint: 'Podmět „učitelé“ je mužského rodu životného.', explain: 'Mužský rod životný → píšeme „-i“.', reparatPrompt: 'Učitelé pochválil_' },
  { category: 'zakladni', kind: 'blank', before: 'Stromy rozkvetl', after: '', context: 'Na jaře stromy rozkvetl_.', ans: 'y', choices: ['i', 'y', 'a'], hint: 'Podmět „stromy“ je mužského rodu neživotného.', explain: 'Mužský rod neživotný (stromy) → píšeme „-y“.', reparatPrompt: 'Stromy rozkvetl_' },
  { category: 'zakladni', kind: 'blank', before: 'Hrady stál', after: '', context: 'Staré hrady stál_ na kopcích.', ans: 'y', choices: ['i', 'y', 'a'], hint: 'Podmět „hrady“ je mužského rodu neživotného.', explain: 'Mužský rod neživotný (hrady) → píšeme „-y“.', reparatPrompt: 'Hrady stál_' },
  { category: 'zakladni', kind: 'blank', before: 'Vlaky odjel', after: '', context: 'Všechny vlaky odjel_ včas.', ans: 'y', choices: ['i', 'y', 'a'], hint: 'Podmět „vlaky“ je mužského rodu neživotného.', explain: 'Mužský rod neživotný (vlaky) → píšeme „-y“.', reparatPrompt: 'Vlaky odjel_' },
  { category: 'zakladni', kind: 'blank', before: 'Dívky zpíval', after: '', context: 'Dívky zpíval_ veselou písničku.', ans: 'y', choices: ['i', 'y', 'a'], hint: 'Podmět „dívky“ je ženského rodu.', explain: 'Ženský rod (dívky) → píšeme „-y“.', reparatPrompt: 'Dívky zpíval_' },
  { category: 'zakladni', kind: 'blank', before: 'Kočky spinkal', after: '', context: 'Kočky spinkal_ na teplé dece.', ans: 'y', choices: ['i', 'y', 'a'], hint: 'Podmět „kočky“ je ženského rodu.', explain: 'Ženský rod (kočky) → píšeme „-y“.', reparatPrompt: 'Kočky spinkal_' },
  { category: 'zakladni', kind: 'blank', before: 'Ženy nakoupil', after: '', context: 'Ženy nakoupil_ čerstvé ovoce.', ans: 'y', choices: ['i', 'y', 'a'], hint: 'Podmět „ženy“ je ženského rodu.', explain: 'Ženský rod (ženy) → píšeme „-y“.', reparatPrompt: 'Ženy nakoupil_' },
  { category: 'zakladni', kind: 'blank', before: 'Kuřata zobal', after: '', context: 'Kuřata zobal_ zrní na dvorku.', ans: 'a', choices: ['i', 'y', 'a'], hint: 'Podmět „kuřata“ je středního rodu.', explain: 'Střední rod (kuřata) → píšeme „-a“.', reparatPrompt: 'Kuřata zobal_' },
  { category: 'zakladni', kind: 'blank', before: 'Auta projel', after: '', context: 'Auta projel_ širokou ulicí.', ans: 'a', choices: ['i', 'y', 'a'], hint: 'Podmět „auta“ je středního rodu.', explain: 'Střední rod (auta) → píšeme „-a“.', reparatPrompt: 'Auta projel_' },
  { category: 'zakladni', kind: 'blank', before: 'Okna zářil', after: '', context: 'Okna zářil_ čistotou.', ans: 'a', choices: ['i', 'y', 'a'], hint: 'Podmět „okna“ je středního rodu.', explain: 'Střední rod (okna) → píšeme „-a“.', reparatPrompt: 'Okna zářil_' },
  { category: 'zakladni', kind: 'blank', before: 'Města ležel', after: '', context: 'Obě města ležel_ u řeky.', ans: 'a', choices: ['i', 'y', 'a'], hint: 'Podmět „města“ je středního rodu.', explain: 'Střední rod (města) → píšeme „-a“.', reparatPrompt: 'Města ležel_' },

  // Chytáky (14 items)
  { category: 'chytaky', kind: 'blank', before: 'Lidé čekal', after: '', context: 'Lidé čekal_ na zastávce.', ans: 'i', choices: ['i', 'y', 'a'], hint: 'Podstatné jméno „lidé“ je rodu mužského životného.', explain: '„lidé“ → mužský rod životný → píšeme „-i“.', reparatPrompt: 'Lidé čekal_' },
  { category: 'chytaky', kind: 'blank', before: 'Rodiče přišl', after: '', context: 'Rodiče přišl_ na třídní schůzku.', ans: 'i', choices: ['i', 'y', 'a'], hint: '„Rodiče“ je rodu mužského životného.', explain: '„rodiče“ → mužský rod životný → píšeme „-i“.', reparatPrompt: 'Rodiče přišl_' },
  { category: 'chytaky', kind: 'blank', before: 'Děti si hrál', after: '', context: 'Děti si hrál_ na písku.', ans: 'y', choices: ['i', 'y', 'a'], hint: 'Pozor: v množném čísle se „děti“ skloňují podle vzoru „kost“ (ženský rod)!', explain: '„děti“ v mn. č. jsou podle vzoru „kost“ → píšeme „-y“.', reparatPrompt: 'Děti si hrál_' },
  { category: 'chytaky', kind: 'blank', before: 'Dívky a chlapci se smál', after: '', context: 'Dívky a chlapci se smál_.', ans: 'i', choices: ['i', 'y', 'a'], hint: 'Několikanásobný podmět: pokud obsahuje rod mužský životný, vítězí „-i“.', explain: 'V několikanásobném podmětu je rod mužský životný (chlapci) → „-i“.', reparatPrompt: 'Dívky a chlapci se smál_' },
  { category: 'chytaky', kind: 'blank', before: 'Kočky a psi běžel', after: '', context: 'Kočky a psi běžel_ přes louku.', ans: 'i', choices: ['i', 'y', 'a'], hint: 'Obsahuje podmět rod mužský životný?', explain: '„psi“ jsou rodu mužského životného → v přísudku píšeme „-i“.', reparatPrompt: 'Kočky a psi běžel_' },
  { category: 'chytaky', kind: 'blank', before: 'Sněhuláci roztál', after: '', context: 'Na jaře všichni sněhuláci roztál_.', ans: 'i', choices: ['i', 'y', 'a'], hint: 'Slovo „sněhuláci“ se chová jako mužský rod životný.', explain: '„sněhuláci“ (životný tvar v 1. p. mn. č.) → „-i“.', reparatPrompt: 'Sněhuláci roztál_' },
  { category: 'chytaky', kind: 'blank', before: 'Strašáci stál', after: '', context: 'Na poli stál_ dva strašáci.', ans: 'i', choices: ['i', 'y', 'a'], hint: 'Slovo „strašáci“ má koncovku životného rodu.', explain: '„strašáci“ → píšeme „-i“.', reparatPrompt: 'Strašáci stál_' },
  { category: 'chytaky', kind: 'blank', before: 'Ledoborce plul', after: '', context: 'Ledoborce plul_ mrazivým mořem.', ans: 'y', choices: ['i', 'y', 'a'], hint: 'Jde o loď (neživotný rod), i když to zní „mocně“.', explain: '„ledoborce“ jsou rodu mužského neživotného → „-y“.', reparatPrompt: 'Ledoborce plul_' },
  { category: 'chytaky', kind: 'blank', before: 'Vláčky jezdil', after: '', context: 'Malé dřevěné vláčky jezdil_ po koberci.', ans: 'y', choices: ['i', 'y', 'a'], hint: '„Vláčky“ jsou neživotné (stroje/hračky).', explain: 'Mužský rod neživotný (vláčky) → „-y“.', reparatPrompt: 'Vláčky jezdil_' },
  { category: 'chytaky', kind: 'blank', before: 'Oči se jí rozzářil', after: '', context: 'Oči se jí radostí rozzářil_.', ans: 'y', choices: ['i', 'y', 'a'], hint: '„Oči“ jsou v mn. č. ženského rodu (ty oči).', explain: '„oči“ → ženský rod v mn. č. → píšeme „-y“.', reparatPrompt: 'Oči se rozzářil_' },
  { category: 'chytaky', kind: 'blank', before: 'Ruce mě zábl', after: '', context: 'V zimě mě bez rukavic zábl_ ruce.', ans: 'y', choices: ['i', 'y', 'a'], hint: '„Ruce“ jsou rodu ženského (ta ruka).', explain: '„ruce“ → ženský rod → píšeme „-y“.', reparatPrompt: 'zábl_ ruce' },
  { category: 'chytaky', kind: 'blank', before: 'Štěňata a koťata si hrál', after: '', context: 'Štěňata a koťata si hrál_ na trávě.', ans: 'a', choices: ['i', 'y', 'a'], hint: 'Oba podměty jsou rodu středního.', explain: 'Štěňata (stř.) + koťata (stř.) → píšeme „-a“.', reparatPrompt: 'Štěňata a koťata si hrál_' },
  { category: 'chytaky', kind: 'blank', before: 'Sešity a knihy ležel', after: '', context: 'Sešity a knihy ležel_ na lavici.', ans: 'y', choices: ['i', 'y', 'a'], hint: 'Jeden podmět mužský neživotný, druhý ženský → ani jeden není mužský životný.', explain: 'Bez rodu mužského životného píšeme „-y“.', reparatPrompt: 'Sešity a knihy ležel_' },
  { category: 'chytaky', kind: 'blank', before: 'Koně běžel', after: '', context: 'Na pastvině volně běžel_ koně.', ans: 'i', choices: ['i', 'y', 'a'], hint: 'Koně jsou rodu mužského životného.', explain: 'Mužský rod životný (koně) → píšeme „-i“.', reparatPrompt: 'Koně běžel_' },
];

// ============================================================
// 6. Velká a zdvojená písmena (5. ročník)
// ============================================================
export const CZECH_VELKA_ZDVOJENA_ITEMS: CzechQuizItem[] = [
  // Velká písmena (16 items)
  { category: 'velka', kind: 'blank', before: '', after: 'eská republika', context: 'Žijeme v zemi jménem _eská republika.', ans: 'Č', choices: ['Č', 'č'], hint: 'Oficiální název státu začíná velkým písmenem.', explain: 'Vlastní jméno státu → „Česká republika“.', reparatPrompt: '_eská republika' },
  { category: 'velka', kind: 'blank', before: 'Pražský ', after: 'rad', context: 'Navštívili jsme Pražský _rad.', ans: 'h', choices: ['h', 'H'], hint: 'Slovo „hrad“ je obecným jménem (stojí na druhém místě v názvu památky).', explain: 'Ve jméně „Pražský hrad“ se druhé slovo píše s malým „h“.', reparatPrompt: 'Pražský _rad' },
  { category: 'velka', kind: 'blank', before: 'řeka ', after: 'ltava', context: 'Prahou protéká řeka _ltava.', ans: 'V', choices: ['V', 'v'], hint: 'Vlastní název řeky píšeme s velkým písmenem.', explain: '„řeka Vltava“ → velké „V“.', reparatPrompt: 'řeka _ltava' },
  { category: 'velka', kind: 'blank', before: 'Vysoké ', after: 'atry', context: 'O prázdninách pojedeme do pohoří Vysoké _atry.', ans: 'T', choices: ['T', 't'], hint: 'Druhé slovo je vlastním jménem samo o sobě (Tatry).', explain: '„Vysoké Tatry“ → obě slova velkým písmenem.', reparatPrompt: 'Vysoké _atry' },
  { category: 'velka', kind: 'blank', before: 'Orlické ', after: 'ory', context: 'V zimě lyžujeme v pohoří Orlické _ory.', ans: 'h', choices: ['h', 'H'], hint: 'Slovo „hory“ je obecné jméno.', explain: '„Orlické hory“ → „h“ malé.', reparatPrompt: 'Orlické _ory' },
  { category: 'velka', kind: 'blank', before: 'Karlův ', after: 'ost', context: 'Po řece jsme viděli Karlův _ost.', ans: 'm', choices: ['m', 'M'], hint: 'Slovo „most“ je obecné jméno.', explain: '„Karlův most“ → „m“ malé.', reparatPrompt: 'Karlův _ost' },
  { category: 'velka', kind: 'blank', before: '', after: 'ánoce', context: 'Děti se celý rok těší na _ánoce.', ans: 'V', choices: ['V', 'v'], hint: 'Názvy významných svátků píšeme s velkým písmenem.', explain: 'Svátek „Vánoce“ píšeme s velkým „V“.', reparatPrompt: '_ánoce' },
  { category: 'velka', kind: 'blank', before: '', after: 'elikonoce', context: 'Na jaře slavíme _elikonoce.', ans: 'V', choices: ['V', 'v'], hint: 'Názvy svátků píšeme s velkým písmenem.', explain: 'Svátek „Velikonoce“ píšeme s velkým „V“.', reparatPrompt: '_elikonoce' },
  { category: 'velka', kind: 'blank', before: 'ulice ', after: 'a Příkopě', context: 'Obchod najdete v ulici _a Příkopě.', ans: 'N', choices: ['N', 'n'], hint: 'Vlastní název ulice začíná velkým písmenem (včetně předložky).', explain: '„Na Příkopě“ → předložka „Na“ velkým písmenem.', reparatPrompt: 'ulice _a Příkopě' },
  { category: 'velka', kind: 'blank', before: 'Baltské ', after: 'oře', context: 'V létě jsme se koupali v Baltském _oři.', ans: 'm', choices: ['m', 'M'], hint: 'Slovo „moře“ je obecným jménem.', explain: '„Baltské moře“ → malé „m“.', reparatPrompt: 'Baltské _oře' },
  { category: 'velka', kind: 'blank', before: 'Nový ', after: 'ok', context: 'Svátek 1. ledna se jmenuje Nový _ok.', ans: 'r', choices: ['r', 'R'], hint: 'Jde o název svátku (1. ledna), ne o celý příští rok.', explain: 'V názvu svátku „Nový rok“ je „r“ malé.', reparatPrompt: 'Nový _ok' },
  { category: 'velka', kind: 'blank', before: 'Spojené státy ', after: 'merické', context: 'V zeměpise probíráme Spojené státy _merické.', ans: 'a', choices: ['a', 'A'], hint: 'V oficiálním víceslovném názvu státu se velké písmeno píše na začátku.', explain: '„Spojené státy americké“ → malé „a“.', reparatPrompt: 'Spojené státy _merické' },
  { category: 'velka', kind: 'blank', before: '', after: 'rpen', context: 'Měsíc _rpen je uprostřed léta.', ans: 's', choices: ['s', 'S'], hint: 'Názvy měsíců píšeme v češtině s malým písmenem.', explain: 'Měsíc „srpen“ píšeme s malým „s“.', reparatPrompt: 'měsíc _rpen' },
  { category: 'velka', kind: 'blank', before: '', after: 'ondělí', context: 'První den pracovního týdne je _ondělí.', ans: 'p', choices: ['p', 'P'], hint: 'Názvy dnů v týdnu píšeme v češtině s malým písmenem.', explain: 'Den „pondělí“ píšeme s malým „p“.', reparatPrompt: 'den _ondělí' },
  { category: 'velka', kind: 'blank', before: '', after: 'vropa', context: 'Česko leží uprostřed _vropy.', ans: 'E', choices: ['E', 'e'], hint: 'Názvy světadílů píšeme s velkým písmenem.', explain: 'Světadíl „Evropa“ píšeme s velkým „E“.', reparatPrompt: '_vropa' },
  { category: 'velka', kind: 'blank', before: 'Václavské ', after: 'áměstí', context: 'Setkali jsme se na Václavském _áměstí.', ans: 'n', choices: ['n', 'N'], hint: 'Slovo „náměstí“ je obecné jméno.', explain: '„Václavské náměstí“ → malé „n“.', reparatPrompt: 'Václavské _áměstí' },

  // Zdvojené souhlásky (16 items)
  { category: 'zdvojena', kind: 'blank', before: 'de', after: 'í', context: 'Čtu si svůj oblíbený de_í tisk.', ans: 'nn', choices: ['n', 'nn'], hint: 'Slovo je odvozeno od „den“ + přípona „-ní“.', explain: 'den + -ní → denní (zdvojené „nn“).', reparatPrompt: 'de_í' },
  { category: 'zdvojena', kind: 'blank', before: 'ra', after: 'í', context: 'Svěží ra_í rosa se třpytila v trávě.', ans: 'nn', choices: ['n', 'nn'], hint: 'Od slova „ráno“ + přípona „-ní“.', explain: 'ráno + -ní → ranní (zdvojené „nn“).', reparatPrompt: 'ra_í' },
  { category: 'zdvojena', kind: 'blank', before: 'kame', after: 'ý', context: 'Přes potok vede starý kame_ý most.', ans: 'nn', choices: ['n', 'nn'], hint: 'Od slova „kámen“ + přípona „-ný“.', explain: 'kámen + -ný → kamenný (zdvojené „nn“).', reparatPrompt: 'kame_ý' },
  { category: 'zdvojena', kind: 'blank', before: 'ce', after: 'ý', context: 'Našli jsme velmi ce_ý poklad.', ans: 'nn', choices: ['n', 'nn'], hint: 'Od slova „cena“ + přípona „-ný“.', explain: 'cena + -ný → cenný (zdvojené „nn“).', reparatPrompt: 'ce_ý' },
  { category: 'zdvojena', kind: 'blank', before: 'dřevě', after: 'ý', context: 'Na zahradě stojí dřevě_ý stůl.', ans: 'n', choices: ['n', 'nn'], hint: 'Látkové přídavné jméno (přípona „-ěný“).', explain: 'U látkového přídavného jména „dřevěný“ píšeme jedno „n“.', reparatPrompt: 'dřevě_ý' },
  { category: 'zdvojena', kind: 'blank', before: 'skleně', after: 'ý', context: 'Na stole leží skleně_ý džbán.', ans: 'n', choices: ['n', 'nn'], hint: 'Látkové přídavné jméno (vyrobený ze skla).', explain: '„skleněný“ má pouze jedno „n“.', reparatPrompt: 'skleně_ý' },
  { category: 'zdvojena', kind: 'blank', before: 'vlně', after: 'ý', context: 'Babička mi upletla vlně_ý svetr.', ans: 'n', choices: ['n', 'nn'], hint: 'Látkové přídavné jméno (vyrobený z vlny).', explain: '„vlněný“ má pouze jedno „n“.', reparatPrompt: 'vlně_ý' },
  { category: 'zdvojena', kind: 'blank', before: 'vi', after: 'ý', context: 'Byl prohlášen za vi_ého.', ans: 'nn', choices: ['n', 'nn'], hint: 'Od slova „vina“ + přípona „-ný“.', explain: 'vina + -ný → vinný (zdvojené „nn“).', reparatPrompt: 'vi_ý' },
  { category: 'zdvojena', kind: 'blank', before: 'povi', after: 'ý', context: 'Čeká nás povi_ý trénink.', ans: 'nn', choices: ['n', 'nn'], hint: '„povinen“ + „-ný“ → dvě „n“.', explain: '„povinný“ se píše se zdvojeným „nn“.', reparatPrompt: 'povi_ý' },
  { category: 'zdvojena', kind: 'blank', before: 'ro', after: 'vítit', context: 'Začalo se stmívat, musíme ro_vítit.', ans: 'zs', choices: ['s', 'zs'], hint: 'Předpona „roz-“ + základ „svítit“.', explain: 'roz- + svítit → rozsvítit (skupina na švu předpony).', reparatPrompt: 'ro_vítit' },
  { category: 'zdvojena', kind: 'blank', before: 'ro', after: 'lobit', context: 'Nechci nikoho ro_lobit.', ans: 'zz', choices: ['z', 'zz'], hint: 'Předpona „roz-“ + základ „zlobit“.', explain: 'roz- + zlobit → rozzlobit (dvě „z“).', reparatPrompt: 'ro_lobit' },
  { category: 'zdvojena', kind: 'blank', before: 'ro', after: 'dělit', context: 'Musíme úkoly spravedlivě ro_dělit.', ans: 'z', choices: ['z', 'zz'], hint: 'Předpona „roz-“ + základ „dělit“ (nezačíná na z).', explain: 'roz- + dělit → rozdělit (jen jedno „z“).', reparatPrompt: 'ro_dělit' },
  { category: 'zdvojena', kind: 'blank', before: 'be', after: 'tarostný', context: 'Prožili jsme be_tarostný víkend.', ans: 'zs', choices: ['s', 'zs'], hint: 'Předpona „bez-“ + základ „starostný“.', explain: 'bez- + starostný → bezstarostný (skupina na švu předpony).', reparatPrompt: 'be_tarostný' },
  { category: 'zdvojena', kind: 'blank', before: 'be', after: 'ubý', context: 'V pohádce žil be_ubý drak.', ans: 'zz', choices: ['z', 'zz'], hint: 'Předpona „bez-“ + základ „zubý“.', explain: 'bez- + zubý → bezzubý (dvě „z“).', reparatPrompt: 'be_ubý' },
  { category: 'zdvojena', kind: 'blank', before: 'be', after: 'pečný', context: 'Přechod pro chodce je be_pečný.', ans: 'z', choices: ['z', 'zz'], hint: 'Předpona „bez-“ + základ „pečný“ (nezačíná na z).', explain: 'bez- + pečný → bezpečný (jen jedno „z“).', reparatPrompt: 'be_pečný' },
  { category: 'zdvojena', kind: 'blank', before: 'o', after: 'ělit', context: 'Zkusíme ty dvě skupiny o_ělit.', ans: 'dd', choices: ['d', 'dd'], hint: 'Předpona „od-“ + základ „dělit“.', explain: 'od- + dělit → oddělit (dvě „d“).', reparatPrompt: 'o_ělit' },
  { category: 'zdvojena', kind: 'blank', before: 'o', after: 'lomit', context: 'Vítr dokázal o_lomit silnou větev.', ans: 'd', choices: ['d', 'dd'], hint: 'Předpona „od-“ + základ „lomit“ (nezačíná na d).', explain: 'od- + lomit → odlomit (jen jedno „d“).', reparatPrompt: 'o_lomit' },
  { category: 'zdvojena', kind: 'blank', before: 'nej', after: 'asnější', context: 'Na obloze svítila nej_asnější hvězda.', ans: 'jj', choices: ['j', 'jj'], hint: 'Předpona „nej-“ + základ „jasnější“.', explain: 'nej- + jasnější → nejjasnější (dvě „j“).', reparatPrompt: 'nej_asnější' },
  { category: 'zdvojena', kind: 'blank', before: 'nej', after: 'emnější', context: 'Vybrali jsme tu nej_emnější látku.', ans: 'jj', choices: ['j', 'jj'], hint: 'Předpona „nej-“ + základ „jemnější“.', explain: 'nej- + jemnější → nejjemnější (dvě „j“).', reparatPrompt: 'nej_emnější' },
  { category: 'zdvojena', kind: 'blank', before: 'nej', after: 'větší', context: 'V zoo žije nej_větší suchozemské zvíře.', ans: 'j', choices: ['j', 'jj'], hint: 'Předpona „nej-“ + základ „větší“ (nezačíná na j).', explain: 'nej- + větší → největší (jen jedno „j“).', reparatPrompt: 'nej_větší' },
];

// ============================================================
// 7. Čárka ve větě a souvětí (7. ročník)
// ============================================================
export const CZECH_CARKA_ITEMS: CzechQuizItem[] = [
  // Souvětí (12 items)
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Chtěli jsme jít ven, ale začalo pršet.',
    choices: [
      'Chtěli jsme jít ven, ale začalo pršet.',
      'Chtěli jsme jít ven ale začalo pršet.',
    ],
    hint: 'Před odporovací spojkou „ale“ píšeme v souvětí vždy čárku.',
    explain: 'Před spojkou „ale“ vždy oddělujeme věty čárkou.',
    reparatPrompt: 'Chtěli jsme jít ven (ale) začalo pršet.',
  },
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Zůstali jsme doma, protože silně foukalo.',
    choices: [
      'Zůstali jsme doma, protože silně foukalo.',
      'Zůstali jsme doma protože silně foukalo.',
    ],
    hint: 'Před podřadicí spojkou „protože“ píšeme čárku.',
    explain: 'Vedlejší větu příčinnou se spojkou „protože“ vždy oddělujeme čárkou.',
    reparatPrompt: 'Zůstali jsme doma (protože) silně foukalo.',
  },
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Věřím, že se ti test povede.',
    choices: [
      'Věřím, že se ti test povede.',
      'Věřím že se ti test povede.',
    ],
    hint: 'Před spojkou „že“ oddělujeme vedlejší větu čárkou.',
    explain: 'Před spojkou „že“ píšeme vždy čárku.',
    reparatPrompt: 'Věřím (že) se ti test povede.',
  },
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Vstal brzy, aby nepřišel pozdě.',
    choices: [
      'Vstal brzy, aby nepřišel pozdě.',
      'Vstal brzy aby nepřišel pozdě.',
    ],
    hint: 'Před spojkou „aby“ píšeme v souvětí čárku.',
    explain: 'Vedlejší větu účelovou se spojkou „aby“ oddělujeme čárkou.',
    reparatPrompt: 'Vstal brzy (aby) nepřišel pozdě.',
  },
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Když zapadlo slunce, ochladilo se.',
    choices: [
      'Když zapadlo slunce, ochladilo se.',
      'Když zapadlo slunce ochladilo se.',
    ],
    hint: 'Pokud věta začíná vedlejší větou, oddělíme ji čárkou před větou hlavní.',
    explain: 'Vedlejší větu „Když zapadlo slunce“ oddělíme od hlavní věty čárkou.',
    reparatPrompt: 'Když zapadlo slunce ochladilo se.',
  },
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'To je film, který mě moc bavil.',
    choices: [
      'To je film, který mě moc bavil.',
      'To je film který mě moc bavil.',
    ],
    hint: 'Před vztažným zájmenem „který“ začíná vedlejší věta.',
    explain: 'Před zájmenem „který“ uvozujícím vedlejší větu píšeme čárku.',
    reparatPrompt: 'To je film (který) mě moc bavil.',
  },
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Byl jsem v kině a pak jsem šel domů.',
    choices: [
      'Byl jsem v kině a pak jsem šel domů.',
      'Byl jsem v kině, a pak jsem šel domů.',
    ],
    hint: 'Před prostým slučovacím „a“ čárku nepíšeme.',
    explain: 'V běžném slučovacím poměru před spojkou „a“ čárku nepíšeme.',
    reparatPrompt: 'Byl jsem v kině (a) pak jsem šel domů.',
  },
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Snažil se, avšak gól nepadl.',
    choices: [
      'Snažil se, avšak gól nepadl.',
      'Snažil se avšak gól nepadl.',
    ],
    hint: 'Před odporovací spojkou „avšak“ píšeme čárku.',
    explain: 'Spojka „avšak“ vyjadřuje odporovací poměr → čárka před ní.',
    reparatPrompt: 'Snažil se (avšak) gól nepadl.',
  },
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Učil se pečlivě, proto dostal jedničku.',
    choices: [
      'Učil se pečlivě, proto dostal jedničku.',
      'Učil se pečlivě proto dostal jedničku.',
    ],
    hint: 'Před důsledkovou spojkou „proto“ píšeme čárku.',
    explain: 'Před spojkou „proto“ oddělujeme větu v souvětí čárkou.',
    reparatPrompt: 'Učil se pečlivě (proto) dostal jedničku.',
  },
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Pes, kterého jsme našli, byl velmi přátelský.',
    choices: [
      'Pes, kterého jsme našli, byl velmi přátelský.',
      'Pes, kterého jsme našli byl velmi přátelský.',
    ],
    hint: 'Vloženou vedlejší větu musíme oddělit čárkami z obou stran.',
    explain: 'Věta „kterého jsme našli“ je vložená → čárka před ní i za ní.',
    reparatPrompt: 'Pes kterého jsme našli byl velmi přátelský.',
  },
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Přijdeš dnes, nebo až zítra?',
    choices: [
      'Přijdeš dnes, nebo až zítra?',
      'Přijdeš dnes nebo až zítra?',
    ],
    hint: 'Ve vylučovacím poměru (buď–nebo) píšeme před „nebo“ čárku.',
    explain: 'Možnosti se navzájem vylučují → před „nebo“ píšeme čárku.',
    reparatPrompt: 'Přijdeš dnes (nebo) až zítra?',
  },
  {
    category: 'souveti',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Koupil jsem chléb i máslo.',
    choices: [
      'Koupil jsem chléb i máslo.',
      'Koupil jsem chléb, i máslo.',
    ],
    hint: 'Před jednoduchou slučovací spojkou „i“ čárku nepíšeme.',
    explain: 'Mezi členy spojenými spojkou „i“ čárku nepíšeme.',
    reparatPrompt: 'Koupil jsem chléb (i) máslo.',
  },

  // Oslovení a výčet (8 items)
  {
    category: 'osloveni',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Petře, podej mi prosím tu knihu.',
    choices: [
      'Petře, podej mi prosím tu knihu.',
      'Petře podej mi prosím tu knihu.',
    ],
    hint: 'Oslovení (5. pád) oddělujeme od zbytku věty vždy čárkou.',
    explain: 'Oslovení „Petře“ musíme oddělit čárkou.',
    reparatPrompt: 'Petře podej mi prosím tu knihu.',
  },
  {
    category: 'osloveni',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Máš, Evo, chvilku času?',
    choices: [
      'Máš, Evo, chvilku času?',
      'Máš, Evo chvilku času?',
    ],
    hint: 'Oslovení uprostřed věty oddělujeme čárkami z obou stran.',
    explain: 'Oslovení „Evo“ je uprostřed věty → čárka před i za ním.',
    reparatPrompt: 'Máš Evo chvilku času?',
  },
  {
    category: 'osloveni',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Děkuji ti za pomoc, babičko.',
    choices: [
      'Děkuji ti za pomoc, babičko.',
      'Děkuji ti za pomoc babičko.',
    ],
    hint: 'Oslovení na konci věty oddělujeme čárkou před ním.',
    explain: 'Oslovení „babičko“ oddělujeme čárkou.',
    reparatPrompt: 'Děkuji ti za pomoc babičko.',
  },
  {
    category: 'osloveni',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'V batohu mám jablko, rohlík, vodu a mapu.',
    choices: [
      'V batohu mám jablko, rohlík, vodu a mapu.',
      'V batohu mám jablko rohlík vodu a mapu.',
    ],
    hint: 'Položky ve výčtu oddělujeme čárkou, před posledním „a“ čárku nepíšeme.',
    explain: 'Jednotlivé členy výčtu oddělujeme čárkami, před závěrečným „a“ ne.',
    reparatPrompt: 'Výčet: jablko, rohlík, vodu a mapu.',
  },
  {
    category: 'osloveni',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Koupil jsem i sešit, i tužku.',
    choices: [
      'Koupil jsem i sešit, i tužku.',
      'Koupil jsem i sešit i tužku.',
    ],
    hint: 'Opakuje-li se spojka „i“, před druhým „i“ píšeme čárku.',
    explain: 'U opakující se spojky „i“ píšeme čárku před každým dalším „i“.',
    reparatPrompt: 'Koupil jsem i sešit (i) tužku.',
  },
  {
    category: 'osloveni',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Na stole stojí nová modrá váza.',
    choices: [
      'Na stole stojí nová modrá váza.',
      'Na stole stojí nová, modrá váza.',
    ],
    hint: '„nová“ rozvíjí celé spojení „modrá váza“ — nejde o výčet dvou stejných vlastností.',
    explain: 'Přívlastek postupně rozvíjející (nová modrá váza) se čárkou neodděluje.',
    reparatPrompt: 'Na stole stojí nová modrá váza.',
  },
  {
    category: 'osloveni',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Mám rád ovoce, například jahody a maliny.',
    choices: [
      'Mám rád ovoce, například jahody a maliny.',
      'Mám rád ovoce například jahody a maliny.',
    ],
    hint: 'Výraz „například“ uvozuje příklad a odděluje se čárkou před ním.',
    explain: 'Před výrazem „například“ píšeme čárku.',
    reparatPrompt: 'Mám rád ovoce (například) jahody a maliny.',
  },
  {
    category: 'osloveni',
    kind: 'choice',
    subtitle: 'Vyber větu se správně napsanou čárkou:',
    prompt: '',
    ans: 'Hurá, konečně máme prázdniny!',
    choices: [
      'Hurá, konečně máme prázdniny!',
      'Hurá konečně máme prázdniny!',
    ],
    hint: 'Samostatné citoslovce na začátku věty oddělujeme čárkou.',
    explain: 'Samostatné citoslovce „Hurá“ oddělujeme čárkou.',
    reparatPrompt: 'Hurá konečně máme prázdniny!',
  },
];
