/* Preliminary risk class, read off each carrier's underwriting guide.
   Pure rules, no internet: the intake answers go in, a best possible class per carrier comes out.
   Sources (newest public editions, checked 2026-11-29):
     Nationwide Life Underwriting Guide NFM-23661AO, revised 11/24 (build chart, preferred criteria, field underwriting table)
     Transamerica Term and IUL Underwriting Guide 3422452R6, 08/25 (blended BMI chart, rate class criteria, medical impairments)
     Pacific Life Underwriting Guide PLF4249-01, 11/25 (best risk class guidelines, tobacco, impairment guide)
   New edition = update the tables below and the ED dates. Final class is always the underwriter's. */
(function (root) {
  const ED = { nw: '11/24', ta: '08/25', pl: '11/25' };

  /* ---------- ladders, best to worst ---------- */
  const L = {
    nw: ['Preferred Plus', 'Preferred', 'Standard Plus', 'Standard', 'Table B', 'Table C', 'Table D', 'Table E', 'Table F', 'Table H', 'Decline'],
    tt: ['Preferred Plus', 'Preferred', 'Standard Plus', 'Standard', 'Table A', 'Table B', 'Table C', 'Ask underwriter', 'Decline'],
    ti: ['Preferred Elite', 'Preferred Plus', 'Preferred', 'Standard', 'Table A', 'Table B', 'Table C', 'Ask underwriter', 'Decline'],
    pl: ['Super Preferred', 'Preferred', 'Standard Plus', 'Standard', 'Rated', 'Ask underwriter', 'Decline'],
  };
  const DECL = { nw: 10, tt: 8, ti: 8, pl: 6 };
  const ASKU = { tt: 7, ti: 7, pl: 5 };
  // a guide's "best possible class" words, as an index on each ladder
  const LV = {
    nw: { PP: 0, P: 1, SP: 2, S: 3, B: 4, D: 10 },
    tt: { PP: 0, P: 1, SP: 2, S: 3, B: 5, D: 8 },
    ti: { PP: 1, P: 2, SP: 3, S: 3, B: 5, D: 8 },
    pl: { PP: 0, P: 1, SP: 2, S: 3, B: 4, D: 6 },
  };

  /* ---------- Nationwide build chart (all products except Whole Life) ----------
     height in inches: top weight for PP, P, SP, Standard, Table B, C, D, E, F, H. One pound over H = decline. */
  const NW_BUILD = {
    57: [140, 149, 154, 177, 182, 191, 196, 200, 208, 214], 58: [144, 153, 160, 184, 188, 198, 203, 208, 214, 222],
    59: [148, 157, 165, 190, 195, 205, 210, 215, 223, 230], 60: [152, 161, 171, 197, 202, 212, 217, 222, 229, 238],
    61: [156, 165, 177, 203, 209, 219, 224, 230, 237, 246], 62: [161, 170, 183, 210, 215, 226, 232, 237, 245, 254],
    63: [166, 175, 189, 217, 222, 234, 239, 245, 253, 262], 64: [171, 180, 195, 224, 230, 241, 247, 253, 262, 270],
    65: [175, 185, 201, 231, 237, 249, 255, 261, 268, 279], 66: [180, 190, 207, 238, 244, 257, 263, 269, 278, 288],
    67: [185, 195, 213, 245, 252, 264, 271, 277, 287, 296], 68: [190, 200, 220, 253, 259, 272, 279, 286, 295, 305],
    69: [195, 205, 226, 260, 267, 280, 287, 294, 304, 314], 70: [200, 210, 233, 268, 275, 289, 296, 303, 312, 324],
    71: [205, 216, 240, 276, 283, 297, 304, 311, 322, 333], 72: [211, 222, 246, 283, 291, 305, 313, 320, 334, 342],
    73: [218, 229, 253, 291, 299, 314, 322, 329, 340, 352], 74: [224, 236, 260, 299, 307, 323, 330, 338, 350, 362],
    75: [231, 243, 267, 307, 315, 331, 339, 347, 359, 371], 76: [238, 250, 275, 316, 324, 340, 349, 357, 369, 381],
    77: [244, 257, 282, 324, 333, 349, 358, 366, 379, 392], 78: [251, 264, 289, 333, 341, 360, 367, 376, 389, 402],
    79: [258, 272, 297, 341, 350, 368, 377, 386, 398, 412], 80: [266, 280, 304, 350, 359, 377, 386, 395, 409, 423],
    81: [274, 288, 312, 359, 368, 387, 396, 405, 419, 433],
  };
  function nwBuild(h, w, bmi) {
    if (bmi && bmi < 16) return { i: 10, why: 'BMI under 16 is a decline.' };
    const r = NW_BUILD[h];
    if (!r) return { i: null, why: 'Height is off the build chart (4\'9" to 6\'9"). Ask underwriting.' };
    let i = r.findIndex((max) => w <= max); if (i < 0) i = 10;
    const flat = bmi && bmi < 18.5 ? ' BMI under 18.5 adds a flat extra.' : '';
    return { i, why: `Build: ${L.nw[i]} at ${fmtH(h)}, ${w} lbs.${flat}` };
  }

  /* ---------- Transamerica blended BMI chart (Trendsetter term, FFIUL II / FCIUL II) ---------- */
  function taBuild(bmi, age) {
    if (bmi <= 16) return { t: 8, i: 8 };
    if (bmi <= 17 || (age >= 60 && bmi <= 18)) return age >= 60 ? { t: 7, i: 7 } : { t: 3, i: 3 };
    if (bmi <= 28) return { t: 0, i: 0 };
    if (bmi <= 30) return { t: 1, i: 1 };
    if (bmi <= 32) return { t: 2, i: 2 };
    if (bmi <= 35) return { t: 3, i: 3 };
    if (bmi <= 37) return { t: 4, i: 4 };
    if (bmi <= 39) return { t: 5, i: 5 };
    if (bmi <= 41) return { t: 6, i: 6 };
    return { t: 7, i: 7 };
  }
  const TA_EDGE = [28, 30, 32, 35]; // top BMI for term PP, P, SP, Standard

  /* ---------- Pacific Life best risk class guidelines: BMI 18.5 to 30 / 33 / 35 ---------- */
  function plBuild(bmi) {
    if (bmi < 18.5) return { i: 5, why: 'BMI under 18.5: individual consideration.' };
    if (bmi <= 30) return { i: 0 };
    if (bmi <= 33) return { i: 1 };
    if (bmi <= 35) return { i: 2 };
    if (bmi < 40) return { i: 3, why: 'Over BMI 35: the guide lists no preferred class. Standard at best, may be rated.' };
    return { i: 4, why: 'BMI 40 or more: expect a table rating. Ask underwriting.' };
  }
  const PL_EDGE = [30, 33, 35];

  /* ---------- meds and diagnoses ----------
     words to spot -> best possible class per carrier, straight from each guide's impairment table.
     null = that guide's list does not name it (no cap, flagged to confirm). 'V' = guide says it varies (held at Standard). */
  const CONDS = [
    { n: 'Anxiety', re: /anxiety|panic|buspirone|buspar|hydroxyzine/i, nw: 'P', ta: 'P', pl: 'P' },
    { n: 'Depression', re: /depress|sertraline|zoloft|lexapro|escitalopram|citalopram|celexa|prozac|fluoxetine|paxil|paroxetine|wellbutrin|bupropion|trazodone|effexor|venlafaxine|cymbalta|duloxetine|pristiq/i, nw: 'P', ta: 'P', pl: 'P', note: 'Nationwide: mild depression. Hospital stay in 2 years is a decline.' },
    { n: 'Bipolar or psychosis', re: /bipolar|schizo|psychosis|lithium|lamotrigine|lamictal|seroquel|quetiapine|abilify|aripiprazole|risperdal|risperidone|latuda|zyprexa|olanzapine/i, nw: 'B', ta: 'S', pl: 'V' },
    { n: 'ADHD', re: /\badhd\b|adderall|vyvanse|ritalin|concerta|methylphenidate|focalin|strattera/i, nw: null, ta: null, pl: null },
    { n: 'High blood pressure', re: /blood pressure|hypertension|\bhbp\b|lisinopril|amlodipine|norvasc|losartan|valsartan|olmesartan|hctz|hydrochlorothiazide|metoprolol|atenolol|carvedilol|chlorthalidone/i, nw: 'P', ta: 'P', pl: 'PP', note: 'Class depends on the readings. Pacific Life: 135/85 for its best class.' },
    { n: 'Cholesterol', re: /cholesterol|statin|atorvastatin|lipitor|rosuvastatin|crestor|simvastatin|zocor|pravastatin|ezetimibe|zetia/i, nw: 'PP', ta: 'PP', pl: 'PP', note: 'Fine with meds if the numbers are in range.' },
    { n: 'Diabetes', re: /diabet|metformin|glucophage|ozempic|mounjaro|trulicity|jardiance|farxiga|januvia|glipizide|glimepiride|insulin|a1c/i, nw: 'P', ta: 'S', pl: 'V', note: 'Nationwide Preferred only for Type 2, onset after 40, A1C in range. Ozempic or Mounjaro for weight loss: tell the underwriter.' },
    { n: 'Weight loss drug', re: /wegovy|zepbound|saxenda|phentermine/i, nw: null, ta: null, pl: null },
    { n: 'Sleep apnea', re: /sleep apnea|\bapnea\b|cpap/i, nw: 'P', ta: 'P', pl: null, note: 'Needs to be treated and using the machine.' },
    { n: 'Asthma', re: /asthma|albuterol|inhaler|symbicort|advair|singulair|montelukast|breo/i, nw: 'P', ta: 'P', pl: 'P' },
    { n: 'Thyroid', re: /thyroid|levothyroxine|synthroid|armour|hashimoto/i, nw: null, ta: 'P', pl: null },
    { n: 'Acid reflux', re: /\bgerd\b|reflux|omeprazole|prilosec|pantoprazole|protonix|nexium|esomeprazole|famotidine|pepcid/i, nw: null, ta: 'P', pl: null },
    { n: 'Migraines', re: /migraine|sumatriptan|imitrex|rizatriptan|maxalt|nurtec|ubrelvy/i, nw: null, ta: 'P', pl: null },
    { n: 'Arthritis', re: /osteoarthritis|\barthritis\b|meloxicam|celebrex|celecoxib/i, nw: 'PP', ta: 'P', pl: null },
    { n: 'Rheumatoid arthritis', re: /rheumatoid|humira|enbrel|methotrexate|rinvoq|xeljanz/i, nw: null, ta: 'S', pl: null },
    { n: 'Skin cancer (basal or squamous)', re: /basal|squamous/i, nw: 'PP', ta: 'P', pl: 'PP' },
    { n: 'Cancer', re: /cancer|tumor|lymphoma|leukemia|melanoma|chemo|radiation|tamoxifen|letrozole|anastrozole/i, nw: 'S', ta: 'S', pl: 'S', note: 'Standard is the best case. In treatment now or chemo/radiation in the last year is a decline.', skipIf: /basal|squamous/i },
    { n: 'Heart attack or heart disease', re: /heart attack|\bmi\b|stent|bypass|cabg|coronary|angina|plavix|clopidogrel|nitroglycerin/i, nw: 'S', ta: 'S', pl: 'V', note: 'Nationwide Standard is for age 50+. Within 6 months is a decline.' },
    { n: 'AFib or heart rhythm', re: /afib|a-fib|atrial fib|arrhythmia|eliquis|apixaban|xarelto|rivaroxaban/i, nw: null, ta: 'S', pl: 'P' },
    { n: 'Stroke or TIA', re: /stroke|\btia\b|\bcva\b/i, nw: 'B', ta: 'S', pl: 'V', note: 'Within 1 year is a decline at Nationwide.' },
    { n: 'Epilepsy or seizures', re: /epilep|seizure|keppra|levetiracetam|dilantin|phenytoin/i, nw: 'P', ta: 'S', pl: 'S' },
    { n: "Crohn's or colitis", re: /crohn|colitis/i, nw: null, ta: 'S', pl: 'S' },
    { n: 'Hepatitis', re: /hepatitis|hep c|hep b/i, nw: null, ta: 'S', pl: 'S' },
    { n: 'COPD or emphysema', re: /copd|emphysema|chronic bronchitis/i, nw: null, ta: 'S', pl: 'V' },
    { n: 'Lupus or MS', re: /lupus|multiple sclerosis|\bms\b/i, nw: null, ta: 'S', pl: 'V' },
    { n: 'Gastric bypass or sleeve', re: /gastric|bypass surgery|sleeve|lap band/i, nw: null, ta: 'P', pl: 'V' },
    { n: 'Alcohol or drug treatment', re: /alcohol|rehab|sober|recovery|suboxone|methadone|naltrexone/i, nw: 'P', ta: 'D', pl: 'V', note: 'Nationwide: sober under 3 years is a decline. Pacific Life: preferred only if recovered 10+ years.' },
    { n: 'Marijuana', re: /marijuana|cannabis|\bthc\b|\bweed\b/i, nw: 'PP', ta: 'P', pl: 'P', note: 'Nationwide: 2 times a week or less can still be Preferred Plus. Vaping it = tobacco rates.' },
    { n: 'Dementia or Alzheimer\'s', re: /dementia|alzheimer|aricept|donepezil/i, nw: 'D', ta: 'D', pl: 'D' },
  ];

  /* ---------- tobacco: years since last nicotine of any kind ----------
     q: '0' still uses or under 1 year, '1' 1 to 2 years, '2' 2 to 3, '3' 3 to 5, '5' 5 or more */
  const TOB = {
    nw: { 0: 'T', 1: 'SP', 2: 'P', 3: 'P' },
    tt: { 0: 'T', 1: 'SP', 2: 'P', 3: 'P' },
    ti: { 0: 'T', 1: 'T', 2: 'PP', 3: 'PP' },
    pl: { 0: 'T', 1: 'S', 2: 'SP', 3: 'P' },
  };
  const TOB_WHY = {
    0: 'Nicotine in the last year: tobacco rates.',
    1: 'Quit 1 to 2 years: nontobacco, but not the top classes.',
    2: 'Quit 2 to 3 years: one or two steps below the top class.',
    3: 'Quit 3 to 5 years: the top class needs 5 years.',
  };
  function tobName(car, i) {
    if (car === 'nw') return i <= 1 ? 'Preferred Tobacco' : i <= 3 ? 'Standard Tobacco' : L.nw[i] + ' Tobacco';
    if (car === 'tt') return i <= 1 ? 'Preferred Smoker' : i <= 3 ? 'Standard Smoker' : L.tt[i] + ' Smoker';
    if (car === 'ti') return i <= 2 ? 'Preferred Tobacco' : i <= 3 ? 'Tobacco' : L.ti[i] + ' Tobacco';
    return i <= 1 ? 'Preferred Tobacco' : i <= 3 ? 'Standard Tobacco' : L.pl[i] + ' Tobacco';
  }

  /* ---------- helpers ---------- */
  const fmtH = (h) => `${Math.floor(h / 12)}'${h % 12}"`;
  const SHORT = { 'Preferred Plus': 'Pref Plus', 'Preferred Elite': 'Pref Elite', 'Super Preferred': 'Super Pref', 'Standard Plus': 'Std Plus', 'Preferred Tobacco': 'Pref Tobacco', 'Standard Tobacco': 'Std Tobacco', 'Preferred Smoker': 'Pref Smoker', 'Standard Smoker': 'Std Smoker', 'Ask underwriter': 'Ask UW' };
  const short = (s) => SHORT[s] || s;
  function tone(car, i) {
    if (i == null) return 'none';
    if (i >= DECL[car]) return 'bad';
    if (ASKU[car] != null && i === ASKU[car]) return 'none';
    const top = car === 'ti' ? 2 : 1; // IUL ladder has one extra class on top
    return i <= top ? 'top' : i <= top + 2 ? 'mid' : 'bad';
  }
  const bmiOf = (h, w) => (h && w ? (w * 703) / (h * h) : 0);
  const wtFor = (h, bmi) => Math.floor((bmi * h * h) / 703);

  /* ---------- the estimate ---------- */
  function estimate(x) {
    const ft = +x.ft || 0, inch = +x.inch || 0, w = +x.wt || 0, h = ft * 12 + inch, age = +x.age || 0;
    const meds = String(x.meds || '');
    const out = { ready: !!(h && w), h, w, age, bmi: bmiOf(h, w), ask: [], conds: [], carriers: {} };
    if (!out.ready) return out;
    const bmi = out.bmi;
    const nb = nwBuild(h, w, bmi), tb = taBuild(bmi, age), pb = plBuild(bmi);
    const R = {
      nw: { i: nb.i, b: nb.i, why: [nb.why] },
      tt: { i: tb.t, b: tb.t, why: [`BMI ${bmi.toFixed(1)}.`] },
      ti: { i: tb.i, b: tb.i, why: [] },
      pl: { i: pb.i, b: pb.i, why: [`BMI ${bmi.toFixed(1)}.${pb.why ? ' ' + pb.why : ''}`] },
    };
    const cap = (car, lv, why) => { const r = R[car]; if (r.i == null) return; const v = LV[car][lv]; r.f = Math.max(r.f || 0, v); if (v > r.i) r.i = v; if (why) r.why.push(why); };
    const CARS = ['nw', 'tt', 'ti', 'pl'];
    const key = (car) => (car === 'tt' || car === 'ti' ? 'ta' : car);

    // meds and diagnoses
    const hits = CONDS.filter((c) => c.re.test(meds) && !(c.skipIf && c.skipIf.test(meds)));
    out.conds = hits.map((c) => c.n);
    for (const c of hits) {
      for (const car of CARS) {
        const lv = c[key(car)];
        if (lv === null) { if (car !== 'ti') R[car].why.push(`${c.n}: not on this guide's quick list, confirm with underwriting.`); continue; }
        if (lv === 'V') { cap(car, 'S', `${c.n}: guide says it varies by severity. Held at Standard until the underwriter sees it.`); continue; }
        cap(car, lv, car === 'ti' ? '' : `${c.n}: best possible is ${L[car === 'tt' ? 'tt' : car][LV[car][lv]] || 'Decline'}.`);
      }
      if (c.note) out.ask.push(`${c.n}: ${c.note}`);
    }
    // tobacco
    let tob = false;
    if (x.smoke === 'Y') {
      const q = x.quit === '' || x.quit == null ? '0' : String(x.quit);
      if (q !== '5') {
        for (const car of CARS) {
          const lv = TOB[car][q];
          if (lv === 'T') { R[car].tob = true; tob = true; }
          else cap(car, lv);
        }
        for (const car of ['nw', 'tt', 'pl']) R[car].why.push(TOB_WHY[q] + (car === 'tt' && q === '1' ? ' Trendsetter Super only.' : ''));
        if (q === '1') R.ti.tob = true;
      }
      if (!x.quit) out.ask.push('When did they last use any nicotine? Vapes, pouches and gum count.');
    }
    // DUI in the last 5 years
    if (x.dui === 'Y') {
      for (const car of CARS) cap(car, 'S');
      for (const car of ['nw', 'tt', 'pl']) R[car].why.push(car === 'tt' ? 'DUI in 5 years: no preferred class.' : 'DUI in 5 years: Standard, maybe Standard Plus if it was 3+ years ago.');
    }
    // parent or sibling died of heart disease or cancer before 60
    if (x.fam === 'Y') {
      cap('nw', 'SP', 'Family death before 60: Standard Plus at best (one death allowed).');
      cap('tt', 'SP', 'Family death before 60: Standard Plus at best (one death allowed).');
      cap('ti', 'S');
      cap('pl', 'S', 'Family death before 60: preferred classes need no death before 50 and not two before 60. Held at Standard.');
    }
    // ages with extra rules
    if (age >= 71) out.ask.push('Age 71+: Nationwide adds blood albumin, daily living and memory checks.');
    else if (age >= 60) out.ask.push('Age 60+: Transamerica uses its 60+ build chart and can ask for a memory check.');

    // move up a class: only when build is what holds them back, and only as far as the other answers allow
    const up = { nw: [], ta: [], pl: [] };
    const room = (r) => r.i != null && !r.tob && r.b > 0 && r.i === r.b && (r.f || 0) < r.b;
    const steps = (r) => { const out = []; for (let k = r.b - 1; k >= Math.max(r.f || 0, r.b - 2); k--) out.push(k); return out; };
    if (NW_BUILD[h] && R.nw.b <= 9 && room(R.nw)) for (const k of steps(R.nw)) { const t = NW_BUILD[h][k]; up.nw.push(`${t} lbs (lose ${w - t}): ${L.nw[k]}`); }
    if (R.tt.b <= 3 && room(R.tt)) for (const k of steps(R.tt)) { const t = wtFor(h, TA_EDGE[k]); up.ta.push(`${t} lbs (lose ${w - t}): term ${L.tt[k]}${R.ti.tob ? '' : ', IUL ' + L.ti[Math.max(k, R.ti.f || 0)]}`); }
    if (R.pl.b <= 3 && room(R.pl)) for (const k of steps(R.pl)) { const t = wtFor(h, PL_EDGE[k]); up.pl.push(`${t} lbs (lose ${w - t}): ${L.pl[k]}`); }

    const name = (car) => { const r = R[car]; if (r.i == null) return 'Check chart'; const lad = L[car]; return r.tob && r.i < DECL[car] ? tobName(car, r.i) : lad[r.i]; };
    const mk = (car) => ({ cls: name(car), tone: R[car].tob && R[car].i < DECL[car] ? (tone(car, R[car].i) === 'top' ? 'mid' : tone(car, R[car].i)) : tone(car, R[car].i) });
    out.carriers.nw = { name: 'Nationwide', ...mk('nw'), why: R.nw.why.filter(Boolean), up: up.nw, edition: `Guide ${ED.nw}, all products except Whole Life` };
    const tt = mk('tt'), ti = mk('ti');
    out.carriers.ta = { name: 'Transamerica', cls: ti.cls, tone: ti.tone, tag: 'IUL', products: [{ n: 'Term (Trendsetter)', ...tt }, { n: 'IUL (FFIUL II)', ...ti }], why: R.tt.why.filter(Boolean), up: up.ta, edition: `Guide ${ED.ta}, Term and IUL` };
    out.carriers.pl = { name: 'Pacific Life', ...mk('pl'), why: R.pl.why.filter(Boolean), up: up.pl, edition: `Guide ${ED.pl}` };
    for (const c of Object.values(out.carriers)) c.short = (c.tag ? c.tag + ' ' : '') + short(c.cls);

    // still need to ask
    if (!x.smoke) out.ask.unshift('Smoking not asked yet');
    if (!x.dui) out.ask.unshift('DUI not asked yet');
    if (!x.fam) out.ask.unshift('Family history not asked yet');
    if (/surg/i.test(meds)) out.ask.push('What was the surgery, and when?');
    const plain = meds.replace(/\b(none|no|n\/a|nope|nothing|prescriptions?|meds?|medications?|last|surgery|surgeries|in|on|takes?|for|and|the|a|\d{4})\b/gi, '').replace(/[^a-z]/gi, '');
    if (plain.length > 2 && !hits.length) out.ask.push('Meds or diagnosis not on the quick list. Check the guide or call underwriting.');
    return out;
  }

  root.UW = { estimate, ED, CONDS };
})(typeof window !== 'undefined' ? window : globalThis);
