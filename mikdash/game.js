// המשחק: מסע של עשר תחנות. הכול נשמר רק בדפדפן הזה, בלי שרת.
{
// q לפי רמה: [שאלה, [נכונה, שגויה, שגויה], הסבר הכהן]
const ST = [
{ n: 'הר הבית', box: [166, 0, -16], from: [178, 0, -16], v: 'שָׂמַחְתִּי בְּאֹמְרִים לִי, בֵּית ה׳ נֵלֵךְ', vs: 'תהילים קכב,א',
  t: 'הגענו להר הבית! שלוש פעמים בשנה עלו לכאן מכל הארץ: בפסח, בשבועות ובסוכות. נכנסו בכבוד, בלי נעליים ובלי מקל.',
  q: [['באיזו עיר עמד בית המקדש?', ['ירושלים', 'אילת', 'חיפה'], 'בית המקדש עמד בירושלים, על הר הבית.'],
      ['באילו חגים עלו לרגל לבית המקדש?', ['פסח, שבועות וסוכות', 'חנוכה, פורים ול״ג בעומר', 'ראש השנה ויום הכיפורים'], 'שלושת הרגלים הם פסח, שבועות וסוכות.'],
      ['מה היה אסור לקחת להר הבית לפי המשנה?', ['מקל ונעליים', 'קרבן', 'ביכורים'], 'לא נכנסו להר הבית במקל ובמנעל, מתוך כבוד למקום הקדוש.']] },
{ n: 'עזרת הנשים', box: [79, 0, -10], from: [104, 3, -10], v: 'וְשָׂמַחְתָּ בְּחַגֶּךָ', vs: 'דברים טז,יד',
  t: 'רואים את מנורות הזהב הענקיות? בסוכות, בשמחת בית השואבה, הדליקו אותן בלילה. האור היה כל כך חזק, שהאיר את כל החצרות בירושלים!',
  q: [['מתי הדליקו את מנורות הזהב הענקיות?', ['בסוכות', 'בפורים', 'בתשעה באב'], 'את המנורות הגבוהות הדליקו בשמחת בית השואבה, בסוכות.'],
      ['איך טיפסו להדליק את המנורות הגבוהות?', ['בסולמות', 'במעלית', 'על גב גמל'], 'ארבעה כהנים צעירים טיפסו בסולמות, ובידיהם כדי שמן.'],
      ['ממה הכינו את הפתילות למנורות האלה?', ['מבגדי כהנים שהתבלו', 'מצמר גפן חדש', 'מענפי זית'], 'לא זרקו את הבגדים הישנים של הכהנים. קרעו אותם והכינו מהם פתילות.']] },
{ n: 'חמש עשרה המעלות', box: [25, 0, -10], from: [38, 0, -10], play: 'harp', v: 'שִׁיר לַמַּעֲלוֹת, אֶשָּׂא עֵינַי אֶל הֶהָרִים', vs: 'תהילים קכא,א',
  t: 'לפנינו חמש עשרה מעלות עגולות. כאן עמדו הלויים בחג הסוכות, ניגנו בכינורות ובנבלים ושרו. גם בספר תהילים יש חמישה עשר שירי מעלות!',
  q: [['מי שר וניגן בבית המקדש?', ['הלויים', 'הנביאים', 'החיילים'], 'הלויים היו השרים והנגנים של בית המקדש.'],
      ['כמה מעלות יש כאן?', ['חמש עשרה', 'שלוש', 'מאה'], 'יש כאן חמש עשרה מעלות, כמספר שירי המעלות בתהילים.'],
      ['לאן מובילות המעלות האלה?', ['לשער ניקנור ולעזרת ישראל', 'לבריכת השילוח', 'למרתף הארמון'], 'עולים בהן מעזרת הנשים אל שער ניקנור, ומשם לעזרת ישראל.']] },
{ n: 'המזבח', box: [-17, -12, 0], from: [-7.5, -9, -2.5], via: [[8, 0], [-3, 0], [-7.5, -8]], v: 'אֵשׁ תָּמִיד תּוּקַד עַל הַמִּזְבֵּחַ, לֹא תִכְבֶּה', vs: 'ויקרא ו,ו',
  t: 'זהו המזבח הגדול. האש בערה עליו ביום ובלילה. הכהנים עלו אליו בכבש, שהוא רמפה ולא מדרגות. את האבנים שלו לא חתכו בברזל.',
  q: [['מה בער על המזבח כל הזמן?', ['אש', 'קרח', 'מים'], 'על המזבח בערה אש תמיד, והיה אסור לכבות אותה.'],
      ['איך עלו הכהנים למזבח?', ['בכבש, שהוא רמפה', 'במדרגות', 'בחבל'], 'התורה אמרה לא לעלות למזבח במעלות, ולכן בנו כבש.'],
      ['למה לא חתכו את אבני המזבח בברזל?', ['הברזל מקצר חיים, והמזבח מאריך חיים', 'לא היה אז ברזל', 'הברזל היה יקר מדי'], 'חכמים הסבירו: המזבח מביא שלום וחיים, ומברזל עושים חרבות. לכן לא מניפים ברזל על המזבח.']] },
{ n: 'הכיור', box: [-61, 27.5, 0], from: [-58.5, 18.5, 0], via: [[-57, -14], [-58, 13]], v: 'וְרָחֲצוּ אַהֲרֹן וּבָנָיו מִמֶּנּוּ אֶת יְדֵיהֶם וְאֶת רַגְלֵיהֶם', vs: 'שמות ל,יט',
  t: 'זה הכיור, כלי נחושת מלא מים. לפני כל עבודה הכהנים רחצו בו ידיים ורגליים. כהן בשם בן קטין הוסיף לו ברזים, עד שהיו שנים עשר.',
  q: [['מה היה בתוך הכיור?', ['מים', 'דבש', 'חול'], 'הכיור היה מלא מים, לרחיצה.'],
      ['מה רחצו הכהנים בכיור?', ['ידיים ורגליים', 'בגדים', 'כלי אוכל'], 'הם רחצו ידיים ורגליים, וזה נקרא קידוש ידיים ורגליים.'],
      ['כמה ברזים היו לכיור אחרי שבן קטין שיפר אותו?', ['שנים עשר', 'שניים', 'ארבעים'], 'בהתחלה היו שניים. בן קטין עשה שנים עשר, כדי שכהנים רבים ירחצו יחד.']] },
{ n: 'גפן הזהב', box: [-86, 0, 6], from: [-78.5, 0, 6], via: [[-55.8, 18, 1.2], [-55.8, 11, 1.2], [-71, 2]], v: 'גֶּפֶן מִמִּצְרַיִם תַּסִּיעַ', vs: 'תהילים פ,ט',
  t: 'תסתכלו למעלה! מעל פתח ההיכל יש גפן שלמה מזהב. מי שרצה לתרום הביא עלה, ענב או אשכול מזהב, ותלו אותם על הגפן.',
  q: [['ממה הייתה עשויה הגפן?', ['מזהב', 'מפלסטיק', 'מעץ'], 'הגפן הייתה כולה זהב נוצץ.'],
      ['איך גדלה גפן הזהב?', ['אנשים תרמו עלים ואשכולות מזהב', 'השקו אותה במים', 'היא צמחה באדמה'], 'כל תורם הוסיף עלה, ענב או אשכול מזהב.'],
      ['איך נקרא החדר הגבוה שבו אנחנו עומדים, לפני ההיכל?', ['האולם', 'לשכת הגזית', 'בית המוקד'], 'זהו האולם. ממנו נכנסים להיכל.']] },
{ n: 'מזבח הזהב', box: [-122, 0, 6], from: [-108, 0, 6], v: 'וְהִקְטִיר עָלָיו אַהֲרֹן קְטֹרֶת סַמִּים, בַּבֹּקֶר בַּבֹּקֶר', vs: 'שמות ל,ז',
  t: 'נכנסנו להיכל! כאן עומד מזבח קטן מזהב. עליו שמו קטורת, תערובת של אחד עשר בשמים וסממנים עם ריח נפלא, בבוקר ולפנות ערב.',
  q: [['מה עלה ממזבח הזהב?', ['ריח טוב של קטורת', 'גשם', 'פרחים'], 'על מזבח הזהב הקטירו קטורת, וריחה היה נפלא.'],
      ['כמה פעמים ביום הקטירו קטורת?', ['פעמיים', 'פעם בשבוע', 'עשר פעמים'], 'פעמיים ביום: בבוקר ובין הערביים.'],
      ['כמה סממנים היו בקטורת לפי חכמים?', ['אחד עשר', 'ארבעה', 'עשרים ושישה'], 'חכמים מנו אחד עשר סממנים, ובהם לבונה, מור וקינמון.']] },
{ n: 'המנורה', box: [-128.4, 4, 6], from: [-117, 2, 6], play: 'lamps', v: 'וְעָשִׂיתָ מְנֹרַת זָהָב טָהוֹר', vs: 'שמות כה,לא',
  t: 'הנה המנורה! היא עשויה מגוש אחד של זהב טהור, ויש לה שבעה קנים. הדליקו אותה בשמן זית זך. קרה לה גם נס, ואותו אנחנו זוכרים בחנוכה.',
  q: [['כמה קנים יש למנורה של המקדש?', ['שבעה', 'שניים', 'עשרה'], 'למנורת המקדש שבעה קנים. בחנוכייה יש שמונה נרות ושמש.'],
      ['במה הדליקו את המנורה?', ['בשמן זית', 'בשעווה', 'בחשמל'], 'הדליקו אותה בשמן זית זך, שמן נקי במיוחד.'],
      ['מה פירוש ״מקשה אחת״?', ['נעשתה מגוש זהב אחד', 'היה קשה להרים אותה', 'היא נקנתה פעם אחת'], 'לא הדביקו חלקים. את כל המנורה עשו מגוש זהב אחד.']] },
{ n: 'שולחן לחם הפנים', box: [-128.4, -4, 6], from: [-117, -2, 6], v: 'וְנָתַתָּ עַל הַשֻּׁלְחָן לֶחֶם פָּנִים לְפָנַי תָּמִיד', vs: 'שמות כה,ל',
  t: 'על שולחן הזהב מונחים שנים עשר לחמים, בשתי ערמות של שישה. בכל שבת החליפו אותם, ונעשה נס: הלחם נשאר טרי וחם שבוע שלם!',
  q: [['מה היה מונח על שולחן הזהב?', ['לחמים', 'ספרים', 'צעצועים'], 'על השולחן היה מונח לחם הפנים.'],
      ['כמה לחמים היו על השולחן?', ['שנים עשר', 'חמישה', 'מאה'], 'שנים עשר לחמים, שישה בכל ערמה, כמספר השבטים.'],
      ['מתי החליפו את לחם הפנים?', ['בכל שבת', 'בכל שעה', 'פעם בשנה'], 'בכל שבת הניחו לחם חדש, באותו רגע שבו לקחו את הישן.']] },
{ n: 'ארון הברית', box: [-143, -4.5, 6], from: [-140.9, -9, 6], via: [[-129, 0, 1.2], [-134, 1, 1.2], [-136.8, 8.7, .9], [-138.75, 8.8, .5], [-138.75, -8.9, .5]], v: 'וְנָתַתָּ אֶל הָאָרֹן אֵת הָעֵדֻת', vs: 'שמות כה,טז',
  t: 'הגענו לקודש הקודשים, המקום הקדוש ביותר. רק הכהן הגדול נכנס לכאן, וביום הכיפורים בלבד. הארון עמד כאן בבית הראשון. בבית השני הוא כבר היה גנוז.',
  q: [['מה היה בתוך ארון הברית?', ['לוחות הברית', 'בגדים', 'תפוחים'], 'בארון היו לוחות הברית שמשה רבנו קיבל בהר סיני.'],
      ['מי נכנס לקודש הקודשים?', ['הכהן הגדול', 'כל מי שרצה', 'המלך'], 'רק הכהן הגדול נכנס, ורק ביום הכיפורים.'],
      ['מה עמד על הכפורת, מעל הארון?', ['שני כרובים מזהב', 'שני אריות מאבן', 'כתר של מלך'], 'שני כרובי זהב, פורשי כנפיים, ופניהם איש אל אחיו.']] }
];
// רימוני זהב לאיסוף בדרך
const RIM = [[186, 4, -16], [181, -4, -16], [174, 5, -16], [161, -3, -16], [131, -4, -10], [119, 5, -10], [96, -5, -10], [90, 6, -10], [68, -6, -10], [57, 5, -10], [44, -6, -10], [32, 6, -10], [-7, 7, -2.5], [-7, -9, -2.5], [-17, -21, 0], [-30, -13, 0], [-45, -14, 0], [-58, -19, 0], [-60, 19, 0], [-79, 6, 6], [-88, -5, 6], [-104, 4, 6], [-111, -5, 6], [-117, 5, 6]];
const LV = ['א׳-ב׳', 'ג׳-ד׳', 'ה׳-ו׳'], KEY = 'mikdash-game', $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), pick = (a) => a[Math.random() * a.length | 0];
let arm, hero, press = 0, near = false, born = 0, step = 0, saying = false, A, db = { last: '', p: {} }, me = null, box, gk, rims = [], tried = [], order = [], n0 = 0, saveT = 0, ac, mute = false, cheer = 0, lit = 0, zoneMsg = 0;
try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && typeof d.p === 'object') db = d; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };

/* צלילים, בלי קבצים */
function tone(f, at = 0, d = .25, type = 'triangle', v = .16) { if (mute) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .05); } catch {} }
const SND = { ok: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .1, .4)), no: () => [330, 294].forEach((f, i) => tone(f, i * .16, .3, 'sine')), get: () => [1175, 1568].forEach((f, i) => tone(f, i * .07, .2, 'sine', .12)), box: () => [392, 587, 784].forEach((f, i) => tone(f, i * .08, .3)), end: () => [392, 392, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * .2, .5, 'sawtooth', .07)) };
// קול הכהן: קול גבר עברי אם יש במכשיר, מונמך. איכותו תלויה במכשיר.
const heV = () => { try { const v = speechSynthesis.getVoices().filter(v => /^(he|iw)/i.test(v.lang)); return v.find(x => /avri|asaf|guy|male|גבר/i.test(x.name) && !/female/i.test(x.name)) || v[0]; } catch { return null; } };
function say(t) { if (mute) return; try { speechSynthesis.cancel(); const v = heV(); if (!v) return; const u = new SpeechSynthesisUtterance(t.replace(/[\u0591-\u05c7]/g, '').replace(/ה׳/g, 'השם').replace(/׳/g, '')); u.voice = v; u.lang = v.lang; u.rate = .88; u.pitch = /avri|asaf|male/i.test(v.name) ? .7 : .45; u.onstart = () => saying = true; u.onend = u.onerror = () => saying = false; speechSynthesis.speak(u); } catch {} }
const hush = () => { saying = false; try { speechSynthesis.cancel(); } catch {} };
const hasHe = () => !!heV();
const boom = () => { tone(68, 0, 1.4, 'sine', .4); tone(102, .03, 1.1, 'sine', .22); tone(136, .06, .9, 'triangle', .1); }, creak = () => { for (let i = 0; i < 26; i++) tone(52 + Math.random() * 26, i * .11, .22, 'sawtooth', .035); boom(); [392, 523, 659, 784].forEach((f, i) => tone(f, 2.3 + i * .22, .7, 'sawtooth', .06)); };
function confetti(n = 70) { if (A.calm) return; const w = document.createElement('div'); w.className = 'conf'; w.innerHTML = Array.from({ length: n }, () => `<i style="left:${Math.random() * 100}%;background:${pick(['#ffd77a', '#ad1f2d', '#2f6fd0', '#fff', '#6d1f5e'])};animation-delay:${Math.random() * .7}s;animation-duration:${1.6 + Math.random() * 1.6}s"></i>`).join(''); document.body.append(w); setTimeout(() => w.remove(), 4200); }

/* מסכים */
const sheet = (h) => { A.open(h); G.lock = true; }, btn = (g, t, c = '') => `<button class="${c}" data-g="${g}">${t}</button>`;
let lvPick = 0, avPick = 0, spoken = '';
const hear = () => hasHe() ? btn('hear', 'להקשיב שוב', 'hear') : '';
function start() {
  const names = Object.keys(db.p); lvPick = db.p[db.last]?.lv ?? 0;
  sheet(`<header><h2>המסע אל המקדש</h2><button class="x" data-g="quit" aria-label="סגירה">×</button></header><p>עשר תחנות, קופסאות שאלה ורימוני זהב. מי יגיע עד ארון הברית?</p>
  ${names.length ? `<h3>ממשיכים מאיפה שעצרנו</h3><div class="list">${names.slice(-6).reverse().map(n => `<button data-g="resume" data-n="${esc(n)}"><b>${esc(n)}</b><span>${db.p[n].st >= ST.length ? 'סיום המסע' : 'תחנה ' + (db.p[n].st + 1) + ' מתוך ' + ST.length} · ${db.p[n].pts} נקודות</span></button>`).join('')}</div><h3>שחקן חדש</h3>` : ''}
  <form id="gf"><label for="gname">מה השם הפרטי שלך?</label><input id="gname" maxlength="16" autocomplete="off" placeholder="הכהן יקרא לך בשם הזה"><p id="gerr" role="alert"></p>
  <b>באיזו כיתה?</b><div class="seg" role="group" aria-label="כיתה">${LV.map((l, i) => `<button type="button" data-g="lv" data-i="${i}" aria-pressed="${i === lvPick}">${l}</button>`).join('')}</div><div class="seg" role="group" aria-label="דמות">${['ילד', 'ילדה'].map((l, i) => `<button type="button" data-g="av" data-i="${i}" aria-pressed="${i === avPick}">${l}</button>`).join('')}</div><div class="row"><button class="go" type="submit">יוצאים לדרך!</button></div></form><p class="src">ההתקדמות נשמרת רק במחשב הזה.</p>`);
  $('#gf').onsubmit = (e) => { e.preventDefault(); const n = $('#gname').value.trim().replace(/\s+/g, ' '); if (!n) { $('#gerr').textContent = 'כתבו שם כדי להתחיל.'; $('#gname').focus(); return; } if (Object.hasOwn(db.p, n)) { $('#gerr').textContent = 'השם הזה כבר משחק כאן. אפשר ללחוץ עליו למעלה כדי להמשיך, או לבחור כינוי אחר.'; return; } Object.defineProperty(db.p, n, { value: { lv: lvPick, av: avPick, st: 0, pts: 0, first: 0, rim: [] }, enumerable: true, writable: true, configurable: true }); play(n); };
}
function build() {
  if (box) return; const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#ffd050'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#ad1f2d'; g.lineWidth = 12; g.strokeRect(6, 6, 116, 116); g.fillStyle = '#123c78'; g.font = '900 96px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 64, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; box = new THREE.Group(); const cube = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, 1.3), new THREE.MeshBasicMaterial({ map: t })); cube.position.y = 2.3; const beam = new THREE.Mesh(new THREE.CylinderGeometry(.55, .9, 60, 20, 1, true), new THREE.MeshBasicMaterial({ color: '#ffd860', transparent: true, opacity: .13, blending: THREE.AdditiveBlending, depthWrite: false, side: 2, fog: false })); beam.position.y = 30; const ring = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.6, 32), new THREE.MeshBasicMaterial({ color: '#ffd860', transparent: true, opacity: .8, side: 2 })); ring.rotation.x = -Math.PI / 2; ring.position.y = .08; box.add(cube, beam, ring); box.cube = cube; box.beam = beam;
  gk = kohen('k'); const S = new THREE.SphereGeometry(.42, 16, 12), K = new THREE.CylinderGeometry(.22, .1, .28, 6);
  rims = RIM.map((r, i) => { const m = new THREE.Group(), a = new THREE.Mesh(S, M.gold), b = new THREE.Mesh(K, M.gold); b.position.y = .48; m.add(a, b); m.position.set(r[0], A.W.t.ground(r[0], r[1], r[2]) + 1.7, r[1]); A.W.t.g.add(m); m.i = i; return m; }); A.W.t.g.add(box, gk);
  // זרוע השחקן בגוף ראשון, האצבע פונה אל -z
  arm = new THREE.Group(); const am = (m, ge, x, y, z, rx = 0, s = [1, 1, 1]) => { const q = new THREE.Mesh(ge, m); q.position.set(x, y, z); q.rotation.x = rx; q.scale.set(...s); arm.add(q); return q; }, Cy = (a, b, h) => new THREE.CylinderGeometry(a, b, h, 14), H = -Math.PI / 2, Sp = new THREE.SphereGeometry(1, 14, 10);
  arm.sleeve = am(M.blue, Cy(.1, .16, .85), 0, 0, .42, H); arm.trim = am(M.gold, Cy(.104, .108, .05), 0, 0, .01, H); am(M.skin, Cy(.052, .06, .2), 0, 0, -.07, H); am(M.skin, Sp, 0, 0, -.2, 0, [.075, .05, .1]); am(M.skin, Cy(.018, .022, .2), -.03, .012, -.37, H); am(M.skin, Sp, -.03, .012, -.47, 0, [.018, .018, .02]);
  for (let i = 0; i < 3; i++) { am(M.skin, Sp, i * .032, -.006, -.29, 0, [.02, .024, .04]); am(M.skin, Sp, i * .032, -.035, -.27, 0, [.018, .02, .032]); } am(M.skin, Cy(.017, .021, .12), -.075, -.005, -.24, H - .1).rotation.z = .5; A.W.t.g.add(arm);
}
function play(n) {
  db.last = n; me = db.p[n]; save(); G.on = true; document.body.classList.add('game'); A.ark(true); A.enter('har'); build(); rims.forEach(r => r.visible = !me.rim.includes(r.i)); gk.visible = false; A.close(); G.lock = false; $('#gname2').textContent = n; tried = []; if (hero) hero.removeFromParent(); hero = child(me.av); A.W.t.g.add(hero); arm.sleeve.material = me.av ? M.purple : M.blue; press = 0; near = false; G.cut = null; A.W.t.setGate(1);
  if (me.st >= ST.length) return finish(true);
  if (me.pos) A.go(...me.pos); const fresh = !me.pos; station(); if (fresh && !me.st) intro();
}
// פתיחה: הדמות עומדת מול השער, הדלתות נפתחות, והמצלמה נכנסת אל תוך העיניים
function intro() {
  const X = 190, y = A.W.t.ground(X, 0, -16), eye = [X, y + 3.3, 0], sm = (a, b, t) => { t = Math.max(0, Math.min(1, (t - a) / (b - a))); return t * t * (3 - 2 * t); }, end = () => { if (!G.cut) return; G.cut = null; G.lock = false; A.W.t.setGate(1); A.dirty(); $('#gskip').hidden = true; document.body.classList.remove('cine'); toast('לכו אל הקופסה הזוהרת. החץ יראה את הדרך.'); };
  A.go(X, 0, -16, Math.PI / 2); if (A.calm) { G.cut = () => {}; return end(); }
  G.lock = true; document.body.classList.add('cine'); $('#gskip').hidden = false; $('#gskip').onclick = end; A.W.t.setGate(0); setTimeout(() => G.cut && creak(), 900); say('שלום ' + db.last + '! ברוכים הבאים אל בית המקדש. השערים נפתחים!'); $('#gtitle').textContent = db.last + ', השערים נפתחים!';
  let t = 0, lt = 0; G.cut = (cam, now) => { t += lt ? Math.min(.1, (now - lt) / 1000) : 0; lt = now; const k = sm(4.6, 7, t), p = sm(0, 5, t); hero.visible = k < .72; hero.position.set(X, y, 0); hero.rotation.y = -Math.PI / 2; setPose(hero, t > 2.4 && t < 4.4 ? 'raise' : 'down', .08);
    const L = THREE.MathUtils.lerp, tall = innerHeight > innerWidth ? 1.35 : 1, a = [X + (11 - p * 3.4) * tall, y + 3.4 - p * .3, 2.4 - p]; cam.position.set(L(a[0], eye[0], k), L(a[1], eye[1], k), L(a[2], eye[2], k)); cam.lookAt(L(150, 142, k), L(-6, eye[1] - .5, k), 0); const g = sm(1.1, 4.4, t); if (g < 1 || t < 4.6) { A.W.t.setGate(g); A.dirty(); } if (t > 7) end(); };
}
function doPress() { if (!near || G.lock) return; G.lock = true; near = false; $('#gpress').hidden = true; const p = A.pos(), b = box.position, d = Math.hypot(p.x - b.x, p.z - b.z) || 1, to = [b.x + (p.x - b.x) / d * 2.05, b.z + (p.z - b.z) / d * 2.05]; press = performance.now(); arm.from = [p.x, p.z]; arm.to = to; arm.hit = false; A.lookAt(b.x, b.z); }
function station() { const s = ST[me.st], b = s.box; box.visible = box.cube.visible = true; box.cube.scale.setScalar(1); box.position.set(b[0], A.W.t.ground(b[0], b[1], b[2]), b[1]); order = [0, 1, 2].sort(() => Math.random() - .5); tried = []; me.vi ||= 0; lit = s.play === 'lamps' ? 0 : 7; A.lamps(lit); hud(); }
function hud() { $('#gpts').textContent = me.pts; $('#gdots').innerHTML = ST.map((s, i) => `<i class="${i < me.st ? 'on' : i === me.st ? 'now' : ''}"></i>`).join(''); $('#gdots').setAttribute('aria-label', `הושלמו ${me.st} תחנות מתוך ${ST.length}`); }
function toast(t) { const e = $('#gtoast'); e.textContent = t; e.hidden = false; clearTimeout(zoneMsg); zoneMsg = setTimeout(() => e.hidden = true, 4500); }
function face(pose) { const c = A.pos(), b = box.position; const D = Math.hypot(b.x - c.x, b.z - c.z) || 1, q = [b.x + (b.x - c.x) / D * 1.3, b.z + (b.z - c.z) / D * 1.3], ok = !A.W.t.blocked(q[0], q[1], b.y) && Math.abs(A.W.t.ground(q[0], q[1], b.y) - b.y) < .3; if (!gk.visible) { gk.position.set(ok ? q[0] : b.x, b.y, ok ? q[1] : b.z); born = performance.now(); } gk.rotation.y = Math.atan2(c.x - gk.position.x, c.z - gk.position.z); gk.visible = true; box.cube.visible = false; setPose(gk, pose, 1); gk.want = pose; A.lookAt(b.x, b.z); A.dirty(); }
// פנייה אישית של הכהן, אחת לכל תחנה: [לילד, לילדה]
const HI = [['שלום NAME! אני הכהן, ואני אלווה אותך במסע.'], ['בוא תראה, NAME!', 'בואי תראי, NAME!'], ['NAME, אתה שומע את השירה?', 'NAME, את שומעת את השירה?'], ['NAME, אתה מרגיש את החום?', 'NAME, את מרגישה את החום?'], ['NAME, הגעת בדיוק בזמן!'], ['NAME, תרים את הראש!', 'NAME, תרימי את הראש!'], ['ברוך הבא להיכל, NAME!', 'ברוכה הבאה להיכל, NAME!'], ['NAME, חיכיתי להראות לך את זה!'], ['NAME, אתה מריח לחם טרי?', 'NAME, את מריחה לחם טרי?'], ['NAME, הגעת לתחנה האחרונה!']];
const hi = () => { const h = HI[me.st]; return (h[me.av ? 1 : 0] || h[0]).replace('NAME', () => db.last); };
function card() { const s = ST[me.st]; face('offer'); spoken = hi() + ' ' + s.t; say(spoken); sheet(`<h2>${s.n}</h2><p class="big"><b>${esc(hi())}</b> ${s.t}</p><blockquote>${s.v}<cite>${s.vs}</cite></blockquote><div class="row">${hear()}${btn('ask', 'קראתי, אפשר לשאול!', 'go')}</div>`); }
function ask() { const s = ST[me.st], q = s.q[me.lv]; face('offer'); spoken = db.last + ', ' + q[0] + ' ' + order.map(i => q[1][i]).join('. '); say(spoken); sheet(`<h3>${esc(db.last)}, שאלה בשבילך:</h3><h2>${q[0]}</h2><div class="ans">${order.map(i => `<button data-g="ans" data-i="${i}" ${tried.includes(i) ? 'disabled' : ''}>${q[1][i]}</button>`).join('')}</div><div class="row">${hear()}${btn('card', 'לקרוא שוב')}</div>`); }
function answer(i) {
  const s = ST[me.st], q = s.q[me.lv], n = esc(db.last);
  if (i) { tried.push(i); SND.no(); face('offer'); spoken = 'כמעט, ' + db.last + '! ' + q[2]; say(spoken); sheet(`<h2>כמעט, ${n}!</h2><p class="big">הכהן מסביר: ${q[2]}</p><div class="row">${hear()}${btn('ask', 'ננסה שוב', 'go')}</div>`); return; }
  const p = tried.length ? 5 : 10; me.pts += p; if (!tried.length) me.first++; me.st++; me.vi = 0; me.pos = null; save(); hud(); SND.ok(); confetti(); face('raise'); cheer = 1; spoken = 'יישר כוח, ' + db.last + '! ' + q[2]; say(spoken);
  sheet(`<h2>${pick(['יישר כוח', 'כל הכבוד', 'מצוין'])}, ${n}!</h2><p class="pts">+${p} נקודות</p><p class="big">${q[2]}</p><div class="row">${hear()}${s.play ? btn(s.play, s.play === 'lamps' ? 'עכשיו תורך: להדליק את המנורה' : 'עכשיו תורך: לנגן כמו הלויים', 'go') : btn('next', me.st < ST.length ? 'לתחנה הבאה' : 'לסיום החגיגי!', 'go')}</div>`);
}
const HARP = [392, 440, 494, 587, 659, 784, 880];
function harp() { cheer = 0; setHold(gk, 'harp'); setPose(gk, 'offer', 1); sheet(`<h2>כינור של לויים</h2><p>לחצו על המיתרים והמציאו מנגינה.</p><div class="harp">${HARP.map((f, i) => `<button data-g="note" data-i="${i}" aria-label="מיתר ${i + 1}"></button>`).join('')}</div><div class="row">${btn('next', 'לתחנה הבאה', 'go')}</div>`); }
function lamps() { cheer = 0; gk.visible = false; A.dirty(); A.go(-128.6, 1.6, 6, null); A.lookAt(-132, 5); sheet(`<h2>${lit < 7 ? 'להדליק שבעה נרות' : 'המנורה מאירה!'}</h2><p class="big">${lit < 7 ? `דולקים ${lit} מתוך 7` : 'שבעה נרות דולקים לכבוד ה׳.'}</p><div class="row">${lit < 7 ? btn('light', 'הדלקת נר', 'go') : btn('next', 'לתחנה הבאה', 'go')}</div>`); }
function next() { cheer = 0; setHold(gk, ''); gk.visible = false; A.dirty(); A.close(); G.lock = false; near = false; if (me.st >= ST.length) return finish(); station(); toast('התחנה הבאה: ' + ST[me.st].n); }
function finish(again) {
  box.visible = false; const r = me.first >= 9 ? 'מומחי המקדש' : me.first >= 6 ? 'מגלי הסודות' : 'חוקרים צעירים', n = esc(db.last); A.party(); if (!again) { SND.end(); confetti(150); } spoken = `כל הכבוד, ${db.last}! המסע הושלם עם ${me.pts} נקודות`;
  sheet(`<h2>${n}, השלמת את המסע!</h2><div class="cert"><span>תעודה</span><b>${n}</b><em>במועדון ${r}</em><p>${me.pts} נקודות · ${me.first} תשובות נכונות בניסיון ראשון · ${me.rim.length} רימונים מתוך ${RIM.length}</p></div><p>בירושלים חוגגים את שמחת בית השואבה, והמנורות הגדולות דולקות לכבודך.</p><div class="row">${me.lv < 2 ? btn('up', 'לשחק ברמה הבאה', 'go') : ''}${btn('again', 'לשחק שוב')}${btn('quit', 'למסך הראשי')}</div>`);
}
function restart(l) { Object.assign(me, { lv: l, st: 0, pts: 0, first: 0, rim: [], vi: 0, pos: null }); save(); A.stopParty(); play(db.last); }

const G = window.Game = { on: false, lock: false, start,
  init(api) { A = api; try { speechSynthesis.getVoices(); } catch {} $('#gtake').onclick = () => { if (G.lock) return; const s = ST[me.st]; me.vi = 99; A.go(...s.from, null); A.lookAt(s.box[0], s.box[1]); }; $('#gpress').onclick = doPress; $('#grun').onclick = (e) => { G.run = !G.run; e.currentTarget.setAttribute('aria-pressed', G.run); e.currentTarget.textContent = G.run ? 'ללכת לאט' : 'לרוץ'; }; $('#gview').onclick = (e) => { G.third = !G.third; e.currentTarget.textContent = G.third ? 'מתוך העיניים' : 'לראות אותי'; };
    let dn = 0; $('#c').addEventListener('pointerdown', (e) => dn = [e.clientX, e.clientY]); $('#c').addEventListener('click', (e) => { if (near && dn && Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) < 9) doPress(); }); addEventListener('keydown', (e) => { if (/^(KeyE|Space|Enter)$/.test(e.code) && near && !/BUTTON|INPUT/.test(document.activeElement?.tagName)) { e.preventDefault(); doPress(); } });
    $('#gmute').onclick = (e) => { mute = !mute; e.currentTarget.textContent = mute ? 'צליל כבוי' : 'צליל פועל'; e.currentTarget.setAttribute('aria-pressed', !mute); if (mute) hush(); };
    $('#sheet').addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (!b || b.disabled) return; const g = b.dataset.g, i = +b.dataset.i; if (g === 'hear') return say(spoken); if (g !== 'note' && g !== 'lv' && g !== 'av') hush();
      ({ quit: () => A.home(), resume: () => play(b.dataset.n), lv: () => { lvPick = i; b.parentNode.querySelectorAll('button').forEach((x, k) => x.setAttribute('aria-pressed', k === i)); }, av: () => { avPick = i; b.parentNode.querySelectorAll('button').forEach((x, k) => x.setAttribute('aria-pressed', k === i)); }, card, ask, ans: () => answer(i), harp, lamps, note: () => tone(HARP[i], 0, 1.1, 'triangle', .22), light: () => { A.lamps(++lit); tone(523 * 2 ** ([0, 2, 4, 5, 7, 9, 11][lit - 1] / 12), 0, .5); if (lit === 7) { SND.ok(); confetti(50); } lamps(); }, next, up: () => restart(me.lv + 1), again: () => restart(me.lv) })[g]?.(); }); },
  stop() { if (me && G.on && !G.lock) { me.pos = A.where(); } save(); hush(); G.on = G.lock = G.third = false; G.cut = null; near = false; press = 0; A.W.t.setGate(1); $('#gskip').hidden = $('#gpress').hidden = true; $('#gview').textContent = 'לראות אותי'; document.body.classList.remove('game', 'cine'); if (hero) hero.visible = false; if (arm) arm.visible = false; if (box) { box.visible = gk.visible = false; rims.forEach(r => r.visible = false); } me = null; },
  tick(dt, now) {
    if (!me || !box) return; $('#gnav').hidden = $('#gside').hidden = G.lock; const p = A.pos(), t = now / 1000, cam = A.cam(), v0 = G.lock ? 0 : A.speed(), run = v0 > 10.5;
    // יד, צעדים ודמות
    arm.visible = !G.cut && !(G.third && !press) && !gk.visible && me.st < ST.length; arm.position.copy(cam.position); arm.quaternion.copy(cam.quaternion); { const w = Math.min(1, cam.aspect * .8), sw = A.calm ? 0 : Math.sin(t * (run ? 13 : 8)) * Math.min(1, v0 / 9), u = press ? (performance.now() - press) / 1000 : 0, e = press ? Math.sin(Math.min(1, u / .95) * Math.PI) : 0; arm.translateX(.42 * w * (1 - e * .8)); arm.translateY(-.5 + e * .27 + Math.abs(sw) * .03); arm.translateZ(-.62 - e * .72 - sw * .09); arm.rotateX(.18 - e * .22); arm.rotateY(.12 - e * .1);
      if (press) { const f = Math.min(1, u / .4); A.put(arm.from[0] + (arm.to[0] - arm.from[0]) * f, arm.from[1] + (arm.to[1] - arm.from[1]) * f); if (u > .45) { if (!arm.hit) { arm.hit = true; SND.box(); boom(); } const q = Math.max(.01, 1 - (u - .45) / .5); box.cube.scale.set(1.25 * q, .8 * q, 1.25 * q); } if (u > .95) { press = 0; card(); } } }
    if (!G.cut) hero.visible = G.third && !G.lock; if (hero.visible && !G.cut) { hero.position.set(p.x, p.y - 3.3 + (A.calm ? 0 : Math.abs(Math.sin(t * (run ? 13 : 8))) * Math.min(1, v0 / 9) * .12), p.z); hero.rotation.y = p.yaw + Math.PI; const s = Math.sin(t * (run ? 13 : 8)) * Math.min(1, v0 / 8) * .8, a = hero.userData.arms; a[0].rotation.x = s; a[1].rotation.x = -s; if (v0 > 1) A.dirty(); }
    if (v0 > 2 && now - step > (run ? 240 : 400)) { step = now; tone(85 + Math.random() * 25, 0, .07, 'sine', .09); }
    if (gk.visible) { const u = Math.min(1, (performance.now() - born) / 520); gk.scale.setScalar(A.calm ? 1 : Math.max(.02, u < 1 ? u * (1 + Math.sin(u * Math.PI) * .25) : 1)); if (u < 1) A.dirty(); if (saying && gk.want === 'offer' && !A.calm) { gk.userData.arms[1].rotation.x = -1.25 + Math.sin(t * 2.7) * .4; gk.userData.arms[0].rotation.x = -.6 + Math.sin(t * 1.9 + 1) * .25; gk.userData.head.rotation.set(Math.sin(t * 4.2) * .07, Math.sin(t * 1.3) * .12, 0); } } box.cube.rotation.y = t * 1.3; box.cube.position.y = 2.3 + (A.calm ? 0 : Math.sin(t * 2.4) * .25);
    for (const r of rims) if (r.visible) { r.rotation.y = t * 2; if (!G.lock && Math.hypot(r.position.x - p.x, r.position.z - p.z) < 1.9 && Math.abs(r.position.y - p.y) < 4) { r.visible = false; me.rim.push(r.i); me.pts += 2; save(); hud(); SND.get(); toast('רימון זהב! +2'); } }
    if (cheer && gk.visible) { gk.want = 'raise'; setPose(gk, 'raise', .2); const y = box.position.y; if (!A.calm) gk.position.y = y + Math.abs(Math.sin(t * 6)) * .6; }
    if (G.lock || me.st >= ST.length) return; const d = Math.hypot(box.position.x - p.x, box.position.z - p.z), v = ST[me.st].via?.[me.vi]; if (v && Math.hypot(v[0] - p.x, v[1] - p.z) < (v[2] || 3)) me.vi++; const dx = (v ? v[0] : box.position.x) - p.x, dz = (v ? v[1] : box.position.z) - p.z;
    $('#garrow').style.transform = `rotate(${Math.atan2(dx, -dz) + p.yaw}rad)`; const l = `${ST[me.st].n} · ${Math.round(d)} אמות`; if (l !== n0) $('#gto').textContent = n0 = l;
    if (now - saveT > 2500) { saveT = now; me.pos = A.where(); save(); } if (d < 2.7) { const q = d || 1; A.put(box.position.x - (box.position.x - p.x) / q * 2.75, box.position.z - (box.position.z - p.z) / q * 2.75); } box.beam.material.opacity = .13 * Math.max(0, Math.min(1, (d - 4) / 12)); const nr = d < 4.6 && Math.abs(box.position.y - (p.y - 3.3)) < 2.5; if (nr !== near) { near = nr; $('#gpress').hidden = !nr; }
  } };
}
