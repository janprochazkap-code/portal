export type SpellingCategory = 'me_mne' | 's_z' | 'iy';

export interface SpellingWord {
  category: SpellingCategory;
  before: string;
  after: string;
  ans: string;
  choices: string[];
  sentence: string;
  hint: string;
}

export const CZECH_SPELLING_WORDS: SpellingWord[] = [
  // === MĚ / MNĚ (24 ověřených položek) ===
  { category: 'me_mne', before: 'z', after: 'nit', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Musíme z_nit náš plán.', hint: 'V kořeni slova „měnit“ není žádné „n“.' },
  { category: 'me_mne', before: 'u', after: 'ní', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Výtvarné u_ní nás moc baví.', hint: 'Od slova „umět“ → píšeme „mě“.' },
  { category: 'me_mne', before: 'rozu', after: 't', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Snažím se tomu dobře rozu_t.', hint: 'Sloveso „rozumět“ → píšeme „mě“.' },
  { category: 'me_mne', before: 'od', after: 'na', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Sladká od_na potěší každého.', hint: 'Kořen „měn-“ (měna, odměna) → „mě“.' },
  { category: 'me_mne', before: 'ná', after: 'stí', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Sejdeme se na hlavním ná_stí.', hint: 'Podle slova „město“ → píšeme „mě“.' },
  { category: 'me_mne', before: '', after: 'síc', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Na noční obloze září _síc.', hint: 'V kořeni slova „měsíc“ píšeme vždy „mě“.' },
  { category: 'me_mne', before: '', after: 'kký', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Polštář je příjemně _kký.', hint: 'Slovo „měkký“ nemá v základu „n“.' },
  { category: 'me_mne', before: 'na', after: 'řit', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Musím na_řit délku stolu.', hint: 'Podle slova „měřit / míra“ → „mě“.' },
  { category: 'me_mne', before: 'rozu', after: 'l', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Dobře jsi vysvětlení rozu_l.', hint: 'Sloveso „rozumět“ → vždy „mě“.' },
  { category: 'me_mne', before: 'za', after: 'stnat', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Firma plánuje za_stnat nové lidi.', hint: 'Od slova „město / místo“ → „mě“.' },
  { category: 'me_mne', before: 'zřej', after: '', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Zřej_ to nestihl včas.', hint: 'Od přídavného jména „zřejmý“ (bez „n“) → píšeme „mě“.' },
  { category: 'me_mne', before: 'soukro', after: '', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Řekl mi to jen soukro_.', hint: 'Od přídavného jména „soukromý“ (bez „n“) → píšeme „mě“.' },
  { category: 'me_mne', before: 'taje', after: '', ans: 'mně', choices: ['mě', 'mně'], sentence: 'V noci se les tvářil taje_.', hint: 'Od přídavného jména „tajemný“ (s „n“) → píšeme „mně“.' },
  { category: 'me_mne', before: 'rozu', after: '', ans: 'mně', choices: ['mě', 'mně'], sentence: 'Rozhodl ses velmi rozu_.', hint: 'Od přídavného jména „rozumný“ (s „n“) → píšeme „mně“.' },
  { category: 'me_mne', before: 'upří', after: '', ans: 'mně', choices: ['mě', 'mně'], sentence: 'Poděkoval mi úplně upří_.', hint: 'Od přídavného jména „upřímný“ (s „n“) → píšeme „mně“.' },
  { category: 'me_mne', before: 'příje', after: '', ans: 'mně', choices: ['mě', 'mně'], sentence: 'Venku dnes bylo příje_ teplo.', hint: 'Od přídavného jména „příjemný“ (s „n“) → píšeme „mně“.' },
  { category: 'me_mne', before: 'skro', after: '', ans: 'mně', choices: ['mě', 'mně'], sentence: 'Choval se tiše a skro_.', hint: 'Od přídavného jména „skromný“ (s „n“) → píšeme „mně“.' },
  { category: 'me_mne', before: 'do', after: 'nka', ans: 'mně', choices: ['mě', 'mně'], sentence: 'Byla to jen mylná do_nka.', hint: 'Od „domnívat se“ → píšeme „mně“.' },
  { category: 'me_mne', before: 'po', after: 'nka', ans: 'mně', choices: ['mě', 'mně'], sentence: 'U potoka kvete modrá po_nka.', hint: 'Podle slova „pomněnka / vzpomenout“ (s „n“) → „mně“.' },
  { category: 'me_mne', before: 'zapo', after: 'l', ans: 'mně', choices: ['mě', 'mně'], sentence: 'Zase jsi doma zapo_l svačinu.', hint: 'Od „zapomenout“ (obsahuje „n“) → píšeme „mně“.' },
  { category: 'me_mne', before: 'ke ', after: '', ans: 'mně', choices: ['mě', 'mně'], sentence: 'Pojď prosím ke _.', hint: '3. pád (ke komu, k tobě → ke mně).' },
  { category: 'me_mne', before: 'beze ', after: '', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Odešli na hřiště beze _.', hint: '2. pád (bez koho, bez tebe → beze mě).' },
  { category: 'me_mne', before: 'pro ', after: '', ans: 'mě', choices: ['mě', 'mně'], sentence: 'Ten dárek je pro _.', hint: '4. pád (pro koho, pro tebe → pro mě).' },
  { category: 'me_mne', before: 'o ', after: '', ans: 'mně', choices: ['mě', 'mně'], sentence: 'Mluvili včera o _.', hint: '6. pád (o kom, o tobě → o mně).' },

  // === S / Z (26 ověřených položek) ===
  { category: 's_z', before: '', after: 'balit', ans: 's', choices: ['s', 'z'], sentence: 'Musím si _balit batoh na výlet.', hint: 'Předpona „s-“ znamená dohromady (dát věci k sobě).' },
  { category: 's_z', before: '', after: 'tratit', ans: 'z', choices: ['s', 'z'], sentence: 'Dávej pozor, ať ne_tratíš klíče.', hint: 'Předpona „z-“ vyjadřuje změnu stavu nebo dokončení děje.' },
  { category: 's_z', before: '', after: 'bourat', ans: 'z', choices: ['s', 'z'], sentence: 'Starý dům museli _bourat.', hint: 'Dokončení děje → předpona „z-“.' },
  { category: 's_z', before: '', after: 'klouznout', ans: 's', choices: ['s', 'z'], sentence: 'Sníh může _klouznout ze střechy.', hint: 'Pohyb shora dolů → předpona „s-“.' },
  { category: 's_z', before: '', after: 'lézt', ans: 's', choices: ['s', 'z'], sentence: 'Kočka pomalu _lezla ze stromu.', hint: 'Pohyb shora dolů → předpona „s-“.' },
  { category: 's_z', before: '', after: 'jednotit', ans: 's', choices: ['s', 'z'], sentence: 'Chceme _jednotit pravidla hry.', hint: 'Směrem dohromady → předpona „s-“.' },
  { category: 's_z', before: '', after: 'pomalit', ans: 'z', choices: ['s', 'z'], sentence: 'Před zatáčkou musíme _pomalit.', hint: 'Změna stavu (stát se pomalejším) → předpona „z-“.' },
  { category: 's_z', before: '', after: 'červenat', ans: 'z', choices: ['s', 'z'], sentence: 'Jablka už začínají _červenat.', hint: 'Změna barvy/stavu → předpona „z-“.' },
  { category: 's_z', before: '', after: 'končit', ans: 's', choices: ['s', 'z'], sentence: 'Trénink má _končit v pět hodin.', hint: 'Ustálené slovo „skončit“ se píše se „s-“.' },
  { category: 's_z', before: '', after: 'pěv', ans: 'z', choices: ['s', 'z'], sentence: 'V lese je slyšet ptačí _pěv.', hint: 'Ustálené slovo „zpěv“ se píše se „z-“.' },
  { category: 's_z', before: '', after: 'práva', ans: 'z', choices: ['s', 'z'], sentence: 'Přišla mi krátká _práva od kamaráda.', hint: '„Zpráva“ (informace) → „z-“ (správa = úřad/řízení).' },
  { category: 's_z', before: '', after: 'koušet', ans: 'z', choices: ['s', 'z'], sentence: 'Dnes budeme _koušet novou hru.', hint: 'Ustálené slovo „zkoušet“ → „z-“.' },
  { category: 's_z', before: '', after: 'bírat', ans: 's', choices: ['s', 'z'], sentence: 'Na podzim chodíme _bírat houby.', hint: 'Dávat dohromady → předpona „s-“.' },
  { category: 's_z', before: '', after: 'hasnout', ans: 'z', choices: ['s', 'z'], sentence: 'Nezapomeň v pokoji _hasnout světlo.', hint: 'Změna stavu (přestat svítit) → předpona „z-“.' },
  { category: 's_z', before: '', after: 'hustit', ans: 'z', choices: ['s', 'z'], sentence: 'Kuchař musí omáčku _hustit.', hint: 'Změna stavu (stát se hustším) → předpona „z-“.' },
  { category: 's_z', before: '', after: 'tvořit', ans: 's', choices: ['s', 'z'], sentence: 'V pohádce čaroděj dokázal _tvořit celý nový svět.', hint: 'Ustálené slovo „stvořit“ → „s-“.' },
  { category: 's_z', before: '', after: 'běhnout', ans: 's', choices: ['s', 'z'], sentence: 'Rychle _běhl ze schodů dolů.', hint: 'Pohyb shora dolů → předpona „s-“.' },
  { category: 's_z', before: '', after: 'hořet', ans: 's', choices: ['s', 'z'], sentence: 'Papír rychle _hořel.', hint: 'Ustálené slovo „shořet“ → předpona „s-“.' },
  { category: 's_z', before: '', after: 'pívat', ans: 'z', choices: ['s', 'z'], sentence: 'Rádi chodíme _pívat do sboru.', hint: 'Ustálené slovo „zpívat“ → „z-“.' },
  { category: 's_z', before: '', after: 'ničit', ans: 'z', choices: ['s', 'z'], sentence: 'Déšť může _ničit zahradní nábytek.', hint: 'Dokončení děje / změna stavu → předpona „z-“.' },
  { category: 's_z', before: '', after: 'kamarádem', ans: 's', choices: ['s', 'z'], sentence: 'Šel jsem ven _ kamarádem.', hint: 'Předložka se 7. pádem (s kým, s čím) → „s“.' },
  { category: 's_z', before: '', after: 'lesa', ans: 'z', choices: ['s', 'z'], sentence: 'Vyběhl _ lesa rovnou na louku.', hint: 'Předložka se 2. pádem (odkud, z čeho) → „z“.' },
  { category: 's_z', before: '', after: 'mlékem', ans: 's', choices: ['s', 'z'], sentence: 'Dám si kávu _ mlékem.', hint: 'Předložka se 7. pádem (s čím) → „s“.' },
  { category: 's_z', before: '', after: 'krabice', ans: 'z', choices: ['s', 'z'], sentence: 'Vyndal hračku _ krabice.', hint: 'Předložka se 2. pádem (z čeho) → „z“.' },
  { category: 's_z', before: '', after: 'maminkou', ans: 's', choices: ['s', 'z'], sentence: 'Byl jsem nakupovat _ maminkou.', hint: 'Předložka se 7. pádem (s kým) → „s“.' },
  { category: 's_z', before: '', after: 'kopce', ans: 'z', choices: ['s', 'z'], sentence: 'Rozjeli jsme se na kole _ kopce.', hint: '2. pád (směr dolů z vyvýšeniny → přednostně „z“).' },

  // === TVRDÉ / MĚKKÉ I/Y (24 ověřených položek) ===
  { category: 'iy', before: 'h', after: 'bat se', ans: 'ý', choices: ['i', 'y', 'í', 'ý'], sentence: 'Všechno se začíná h_bat.', hint: 'Po tvrdé souhlásce „h“ píšeme „y/ý“.' },
  { category: 'iy', before: 'ch', after: 'ba', ans: 'y', choices: ['i', 'y', 'í', 'ý'], sentence: 'V úkolu nebyla žádná ch_ba.', hint: 'Po tvrdé souhlásce „ch“ píšeme „y“.' },
  { category: 'iy', before: 'k', after: 'tka', ans: 'y', choices: ['i', 'y', 'í', 'ý'], sentence: 'Na louce roste žlutá k_tka.', hint: 'Po tvrdé souhlásce „k“ píšeme „y“.' },
  { category: 'iy', before: 'r', after: 'ba', ans: 'y', choices: ['i', 'y', 'í', 'ý'], sentence: 'V rybníku plave velká r_ba.', hint: 'Po tvrdé souhlásce „r“ píšeme „y“.' },
  { category: 'iy', before: 'd', after: 'm', ans: 'ý', choices: ['i', 'y', 'í', 'ý'], sentence: 'Z komína stoupá bílý d_m.', hint: 'Po tvrdé souhlásce „d“ píšeme „y/ý“.' },
  { category: 'iy', before: 't', after: 'gr', ans: 'y', choices: ['i', 'y', 'í', 'ý'], sentence: 'V zoo jsme viděli pruhovaného t_gra.', hint: 'Po tvrdé souhlásce „t“ píšeme „y“.' },
  { category: 'iy', before: 'n', after: 'ní', ans: 'y', choices: ['i', 'y', 'í', 'ý'], sentence: 'N_ní už začíná pršet.', hint: 'Po tvrdé souhlásce „n“ píšeme „y“.' },
  { category: 'iy', before: 'ž', after: 'rafa', ans: 'i', choices: ['i', 'y', 'í', 'ý'], sentence: 'Ž_rafa má dlouhý krk.', hint: 'Po měkké souhlásce „ž“ píšeme „i/í“.' },
  { category: 'iy', before: 'š', after: 'ška', ans: 'i', choices: ['i', 'y', 'í', 'ý'], sentence: 'Pod borovicí leží š_ška.', hint: 'Po měkké souhlásce „š“ píšeme „i/í“.' },
  { category: 'iy', before: 'č', after: 'stý', ans: 'i', choices: ['i', 'y', 'í', 'ý'], sentence: 'Po úklidu je pokoj č_stý.', hint: 'Po měkké souhlásce „č“ píšeme „i/í“.' },
  { category: 'iy', before: 'ř', after: 'kat', ans: 'í', choices: ['i', 'y', 'í', 'ý'], sentence: 'Učitel nám vždy něco nového ř_ká.', hint: 'Po měkké souhlásce „ř“ píšeme „i/í“.' },
  { category: 'iy', before: 'c', after: 'tron', ans: 'i', choices: ['i', 'y', 'í', 'ý'], sentence: 'Do čaje vymačkáme c_tron.', hint: 'Po měkké souhlásce „c“ píšeme „i/í“.' },
  { category: 'iy', before: 'j', after: 'dlo', ans: 'í', choices: ['i', 'y', 'í', 'ý'], sentence: 'Na stole je připravené j_dlo.', hint: 'Po měkké souhlásce „j“ píšeme „i/í“.' },
  { category: 'iy', before: 'd', after: 'vadlo', ans: 'i', choices: ['i', 'y', 'í', 'ý'], sentence: 'Večer půjdeme do d_vadla.', hint: 'Slabika „di“ změkčuje „d“ na „ď“ → píšeme „i“.' },
  { category: 'iy', before: 't', after: 'cho', ans: 'i', choices: ['i', 'y', 'í', 'ý'], sentence: 'V knihovně má být t_cho.', hint: 'Slabika „ti“ změkčuje „t“ na „ť“ → píšeme „i“.' },
  { category: 'iy', before: 'n', after: 'ť', ans: 'i', choices: ['i', 'y', 'í', 'ý'], sentence: 'K šití potřebujeme jehlu a n_ť.', hint: 'Slabika „ni“ změkčuje „n“ na „ň“ → píšeme „i“.' },
  { category: 'iy', before: 'h', after: 'mna', ans: 'y', choices: ['i', 'y', 'í', 'ý'], sentence: 'Před zápasem zazněla státní h_mna.', hint: 'Po tvrdé souhlásce „h“ píšeme „y“.' },
  { category: 'iy', before: 'ch', after: 'trý', ans: 'y', choices: ['i', 'y', 'í', 'ý'], sentence: 'Liška je ch_tré zvíře.', hint: 'Po tvrdé souhlásce „ch“ píšeme „y“.' },
  { category: 'iy', before: 'k', after: 'selý', ans: 'y', choices: ['i', 'y', 'í', 'ý'], sentence: 'K_selé okurky máme rádi.', hint: 'Po tvrdé souhlásce „k“ píšeme „y“.' },
  { category: 'iy', before: 'r', after: 'tíř', ans: 'y', choices: ['i', 'y', 'í', 'ý'], sentence: 'V pohádce bojoval statečný r_tíř.', hint: 'Po tvrdé souhlásce „r“ píšeme „y“.' },
  { category: 'iy', before: 'ž', after: 'vot', ans: 'i', choices: ['i', 'y', 'í', 'ý'], sentence: 'V lese je pestrý ž_vot.', hint: 'Po měkké souhlásce „ž“ píšeme „i/í“.' },
  { category: 'iy', before: 'č', after: 'slo', ans: 'í', choices: ['i', 'y', 'í', 'ý'], sentence: 'Napiš do sešitu správné č_slo.', hint: 'Po měkké souhlásce „č“ píšeme „i/í“.' },
  { category: 'iy', before: 'š', after: 'roko', ans: 'i', choices: ['i', 'y', 'í', 'ý'], sentence: 'Rozhledna je vidět š_roko daleko.', hint: 'Po měkké souhlásce „š“ píšeme „i/í“.' },
  { category: 'iy', before: 'ř', after: 'zek', ans: 'í', choices: ['i', 'y', 'í', 'ý'], sentence: 'K obědu jsme měli kuřecí ř_zek.', hint: 'Po měkké souhlásce „ř“ píšeme „i/í“.' },
];
