// תנועה, ממשק, תאורה והדגמות
{
const $ = (s) => document.querySelector(s), cv = $('#c'), sheet = $('#sheet'), lerp = T3.MathUtils.lerp;
let warm, R, W = {}, S = {}, cur = null, cam, sun, hemi, sky, fill, pmrem, tips = 1, demo = null, quality = 'רגיל', time = 'בוקר', arkOn = true, zone = '', dirtyShadow = 1;
const pos = new T3.Vector3(), vel = new T3.Vector2(); let yaw = 0, pitch = 0, feet = 0, fly = false; const keys = {}, joy = { x: 0, y: 0 };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const TIMES = { 'בוקר': { sun: [.72, .5, .42], c: '#ffe1b0', i: 3, top: '#3f7fc4', bot: '#f3d9b4', h: .75, e: .75 }, 'צהריים': { sun: [.25, .9, .5], c: '#fff6e4', i: 3.3, top: '#2f74c4', bot: '#d5e6f2', h: .9, e: .85 }, 'ערב': { sun: [-.85, .24, .4], c: '#ff9a52', i: 2.7, top: '#3b4a86', bot: '#f59b62', h: .55, e: .55 }, 'לילה': { sun: [.4, .7, -.5], c: '#8fb0ff', i: .5, top: '#060d22', bot: '#1c2b50', h: .22, e: .16 } };

function boot() {
  try { R = new T3.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); } catch { $('#lt').textContent = 'הדפדפן הזה לא מציג תלת־ממד. נסה דפדפן מעודכן או מכשיר אחר.'; return; }
  R.toneMapping = T3.ACESFilmicToneMapping; R.toneMappingExposure = 1; R.shadowMap.enabled = true; R.shadowMap.type = T3.PCFSoftShadowMap; R.shadowMap.autoUpdate = false; R.autoClear = false;
  cam = new T3.PerspectiveCamera(68, 1, .12, 2600); cam.rotation.order = 'YXZ'; pmrem = new T3.PMREMGenerator(R); makeMats();
  W.t = buildTemple(); W.m = buildMishkan();
  sky = new T3.Mesh(new T3.SphereGeometry(2200, 32, 20), new T3.ShaderMaterial({ side: 1, depthWrite: false, uniforms: { a: { value: new T3.Color() }, b: { value: new T3.Color() }, s: { value: new T3.Vector3() }, g: { value: new T3.Color() } }, vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 v;uniform vec3 a,b,s,g;void main(){vec3 n=normalize(v);float h=clamp(n.y,0.,1.);vec3 c=mix(b,a,pow(h,.5));float d=max(dot(n,normalize(s)),0.);c+=g*(pow(d,700.)*1.6+pow(d,10.)*.22);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' }));
  for (const k of ['t', 'm']) { S[k] = new T3.Scene(); S[k].add(W[k].g); S[k].fog = new T3.Fog('#fff', 420, 1900); }
  sun = new T3.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.bias = -.0006; sun.shadow.normalBias = .12; hemi = new T3.HemisphereLight('#fff4e2', '#c4a878', .8); fill = new T3.PointLight('#ffcf94', 0, 60, 1.4);
  for (const f of [...DEMOS]) { const p = f.at, w = W[f.w]; f.k = kohen(f.id.startsWith('kippur') ? 'g' : 'k'); const g = w.ground(p[0], p[2], p[1] - 2.6); f.k.position.set(p[0], g, p[2]); f.k.visible = false; }
  { // אור נרות מוחזר מקירות זהב, לחללים סגורים
    const e = new T3.Scene(), b = (c, i, x, y, z, s) => { const q = new T3.Mesh(new T3.SphereGeometry(s, 12, 8), new T3.MeshBasicMaterial({ color: new T3.Color(c).multiplyScalar(i) })); q.position.set(x, y, z); e.add(q); };
    e.add(new T3.Mesh(new T3.SphereGeometry(50, 24, 16), new T3.MeshBasicMaterial({ color: '#b89668', side: 1 }))); b('#ffe0a0', 5, 20, 12, 25, 7); b('#ffd894', 5, -24, 8, -18, 7); b('#fff0d0', 3.4, 4, 36, -4, 13); b('#ffc070', 3, -14, -2, 32, 6); warm = pmrem.fromScene(e, .03).texture;
  }
  setTime(time); size(); addEventListener('resize', size); bind(); $('#load').remove(); route(); addEventListener('hashchange', route); requestAnimationFrame(tick);
}
function lights(k) { S[k].add(sun, sun.target, hemi, fill, sky); }
function setTime(t) {
  time = t; const q = TIMES[t]; sun.color.set(q.c); sun.intensity = q.i; const u = sky.material.uniforms; u.a.value.set(q.top); u.b.value.set(q.bot); u.s.value.set(...q.sun); u.g.value.set(q.c);
  const e = new T3.Scene(), o = sky.parent; e.add(sky); const gr = new T3.Mesh(new T3.CircleGeometry(900, 24), new T3.MeshBasicMaterial({ color: t === 'לילה' ? '#1b1a1c' : '#b99d70' })); gr.rotation.x = -PI / 2; gr.position.y = -60; e.add(gr); const rt = pmrem.fromScene(e, 0, 1, 3000); for (const k in S) { S[k].userData.env = rt.texture; S[k].fog.color.set(q.bot); } if (o) o.add(sky);
  applyZone(true);
}
function applyZone(force) {
  const w = W[cur || 't'], p = cam.position; let z = null; if (cur) for (const q of w.zones) if (p.x > q[0] && p.x < q[1] && p.y > q[2] && p.y < q[3] && p.z > q[4] && p.z < q[5]) z = q;
  const n = z ? z[6] + z[7] : ''; if (n === zone && !force) return; zone = n; const q = TIMES[time], inn = z && z[6] !== 'ulam', f = inn ? .5 : z ? .7 : 1, nt = time === 'לילה';
  hemi.intensity = inn ? .55 : q.h * f; for (const k in S) S[k].environment = inn ? warm : S[k].userData.env; const e = inn ? .62 : q.e * f; for (const k in M) if ('envMapIntensity' in M[k]) { M[k].envMapIntensity = e; }
  if (z) { fill.position.set(z[7], z[8], z[9]); fill.intensity = { heichal: 34, kodesh: 34, room: 75, mkodesh: 16, mkk: 14, ulam: 60 }[z[6]]; fill.distance = 90; } else if (nt && cur === 't') { fill.position.set(73, 34, 0); fill.intensity = 620; fill.distance = 230; } else fill.intensity = 0;
  fill.userData.b = fill.intensity; for (const f2 of w.flames) if (f2.userData.tag === 'big') f2.visible = nt;
}
function size() { const w = innerWidth, h = innerHeight, p = { 'חסכוני': 1, 'רגיל': 1.6, 'גבוה': 2.5 }[quality]; R.setPixelRatio(Math.min(devicePixelRatio, p)); R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 76 : 64; cam.updateProjectionMatrix(); sun.shadow.mapSize.setScalar(quality === 'חסכוני' ? 1024 : 2048); sun.shadow.map?.dispose(); sun.shadow.map = null; dirtyShadow = 1; }

/* ---- ניווט ---- */
function goTo(x, z, h, y) { gl = null; pos.set(x, 0, z); vel.set(0, 0); const g = W[cur].ground(x, z, h); feet = g > -1e3 ? g : h; if (y != null) yaw = y; pitch = 0; fly = false; dirtyShadow = 1; cam.position.set(x, feet + 3.3, z); }
function enter(p) {
  gl = null; stopDemo(); cur = p[1]; $('#home').hidden = $('#mode').hidden = true; $('#hud').hidden = false; fly = !!p[8]; pos.set(p[3], 0, p[4]); feet = p[5]; if (!fly) { const g = W[cur].ground(p[3], p[4], p[5]); if (g > -1e3) feet = g; } yaw = p[6] * PI / 180; pitch = fly ? -.5 : { ulam: .3, heichal: .05, 'kodesh-m': .02, kodesh: -.14, 'kodashim-m': -.16 }[p[0]] || 0; $('#where').textContent = p[2]; lights(cur); close_(); dirtyShadow = 1; zone = '?'; cam.position.set(pos.x, feet + 3.3, pos.z); applyZone(true); mkSpots(); lampState(7);
  if (tips) { $('#tip').textContent = matchMedia('(pointer:coarse)').matches ? 'לחיצה כפולה מקדמת לנקודה שלחצתם. צד שמאל להליכה, צד ימין להסתכלות. חץ מוביל למקום אחר.' : 'לחיצה כפולה מקדמת לנקודה שלחצתם, גרירה להסתכלות. חץ מוביל למקום אחר, ועיגול i פותח הסבר.'; $('#tip').hidden = false; setTimeout(() => $('#tip').hidden = true, 6500); tips = 0; } else $('#tip').hidden = true;
  cv.focus({ preventScroll: true });
}
const go = (id) => { if (location.hash === '#' + id) route(); else location.hash = id; };
function route() { const p = PLACES.find(q => q[0] === location.hash.slice(1)); if (p) enter(p); else home(); }
let split = false;
function home() { window.Game?.stop(); stopDemo(); cur = null; close_(); split = false; $('#hud').hidden = true; $('#home').hidden = true; $('#mode').hidden = false; zone = '?'; applyZone(true); dirtyShadow = 1; }

/* ---- חלוניות: כל הטקסט מקובץ התוכן שלנו ---- */
function open_(html) { sheet.innerHTML = html; sheet.hidden = false; sheet.scrollTop = 0; }
function close_() { sheet.hidden = true; }
const head = (t) => `<header><h2>${t}</h2><button class="x" data-x aria-label="סגירה">×</button></header>`;
const LV = { m: 'מפורש במקורות', d: 'יש מחלוקת או ספק', s: 'השלמה' };
function placesSheet(w) { open_(head(w === 't' ? 'לאן נכנסים במקדש?' : 'לאן נכנסים במשכן?') + `<div class="list">${PLACES.filter(p => p[1] === w).map(p => `<button data-go="${p[0]}"><b>${p[2]}</b><span>${p[7]}</span></button>`).join('')}</div>`); }
function demosSheet() { open_(head('מפגש עם כהן') + `<p>בחר עבודה, והכהן ידגים אותה שלב אחר שלב.</p><div class="list">${DEMOS.filter(d => d.w === cur).map(d => `<button data-demo="${d.id}"><b>${d.name}</b><span>${d.steps.length} שלבים</span></button>`).join('')}</div>`); }
function spotSheet(s) { const q = s[7]; open_(head(s[1]) + `<span class="lv ${s[5]}">${LV[s[5]]}</span><p>${q.w}</p>${q.r ? `<h3>מה עשו כאן</h3><p>${q.r}</p>` : ''}${q.s ? `<h3>מידות</h3><p>${q.s}</p>` : ''}${q.d ? `<h3>מחלוקות והערות</h3><p>${q.d}</p>` : ''}<p class="src">${q.src}<br><a href="${q.url}" target="_blank" rel="noopener">לעמוד הנושא באתר מכון המקדש (אנגלית)</a></p>`); }
function setSheet() {
  const seg = (k, v, o) => `<div class="seg" role="group">${o.map(x => `<button data-set="${k}" data-v="${x}" aria-pressed="${x === v}">${x}</button>`).join('')}</div>`;
  open_(head('הגדרות') + `<h3>שעה ביום</h3>${seg('time', time, Object.keys(TIMES))}<h3>איכות תצוגה</h3>${seg('q', quality, ['חסכוני', 'רגיל', 'גבוה'])}${cur === 't' ? `<h3>קודש הקודשים במקדש</h3>${seg('ark', arkOn ? 'עם הארון' : 'כמו בבית שני', ['עם הארון', 'כמו בבית שני'])}` : ''}
  <h3>על המקורות</h3><p>מידות המקדש הן לפי מסכת מידות והרמב״ם, ובמחלוקת הכרענו לפי מה שמוצג באתר מכון המקדש. המשכן הוא לפי ספר שמות, רש״י וחז״ל.</p><p>מה שאין לו מקור מפורש, כמו גודל הלשכות, הריהוט, מראה האנשים ומרחקים בין השערים, הוא השלמה. זהו מודל לימודי ולא פסק הלכה. האתר אינו של מכון המקדש ואינו מטעמו.</p><p class="src"><a href="${U.all}" target="_blank" rel="noopener">הסיור המאויר של מכון המקדש</a></p>`);
}

/* ---- נקודות מידע ---- */
let spots = [];
function mkSpots() { const box = $('#spots'); box.textContent = ''; spots = []; if (window.Game?.on) { for (const d of DEMOS) d.k.visible = false; return; } const add = (t, p, r, cls, fn, q) => { const b = document.createElement('button'); b.className = cls; const i = document.createElement('i'), s = document.createElement('span'); i.textContent = { k: 'כ', g: '➜' }[cls] || 'i'; s.textContent = t; b.append(i, s); b.onclick = fn; b.hidden = true; box.append(b); spots.push({ b, p, r, s, t, q }); };
  for (const q of GATES) if (q[0] === cur) add(q[4], [q[1], q[2], q[3]], q[5], 'g', () => through(q), q); for (const s of SPOTS) if (s[0] === cur) add(s[1], [s[2], s[3], s[4]], s[6], '', () => spotSheet(s)); for (const d of DEMOS) if (d.w === cur) { W[cur].g.add(d.k); d.k.visible = true; add('הדגמה: ' + d.name, [d.at[0], d.k.position.y + 4, d.at[2]], 26, 'k', () => startDemo(d)); } }
let spotT = 0; const v3 = new T3.Vector3();
function updSpots(now) {
  const chk = now - spotT > 220; if (chk) { spotT = now; const here = inArea(pos.x, pos.z); for (const s of spots) { s.d = Math.hypot(s.p[0] - cam.position.x, s.p[1] - cam.position.y, s.p[2] - cam.position.z); s.on = !fly && s.d < s.r && !(cur === 't' && !arkOn && s.t === 'ארון הברית') && (s.p[1] < 60) && !(s.q && inArea(s.q[6], s.q[7]) === here && Math.abs(s.q[8] - feet) < 5) && W[cur].sees(cam.position, s.p); } [...spots].filter(s => s.on).sort((a, b) => a.d - b.d).forEach((s, i) => { if (i > 9) s.on = false; }); }
  const used = []; for (const s of [...spots].sort((a, b) => a.d - b.d)) { let vis = s.on; if (vis) { v3.set(...s.p).project(cam); vis = v3.z < 1 && Math.abs(v3.x) < .93 && Math.abs(v3.y) < .86; } if (vis) { const x = (v3.x + 1) / 2 * innerWidth - 22; let y = (1 - v3.y) / 2 * innerHeight - 22; if (y < 62) y = 62; for (const u of used) if (Math.abs(u[0] - x) < 150 && Math.abs(u[1] - y) < 40) y = u[1] + 42; used.push([x, y]); s.b.style.transform = `translate(${x | 0}px,${y | 0}px)`; const t = used.length <= 5; if (s.s.hidden === t) s.s.hidden = !t; } if (s.b.hidden === vis) s.b.hidden = !vis; }
}

/* ---- הדגמות ---- */
const cast = {}, herd = {}; let puff;
function lampState(n, seq) { const L = W[cur].lamps; L.forEach((f, i) => { const o = [3, 2, 4, 1, 5, 0, 6].indexOf(i); f.userData.on = o < n; f.userData.t0 = seq ? performance.now() + o * 600 : 0; }); }
function startDemo(d) { stopDemo(); demo = { d, i: 0, back: time }; document.body.classList.add('demo'); for (const q of DEMOS) q.k.visible = false; step(0, 1); }
function stopDemo() { if (!demo) return; const last = demo, d = demo.d; demo = null; document.body.classList.remove('demo'); for (const o of [cast, herd]) for (const k in o) o[k].visible = false; if (puff) puff.visible = false; for (const q of DEMOS) q.k.visible = q.w === cur && !window.Game?.on; if (time !== last.back) setTime(last.back); lampState(7); const p = PLACES.find(q => q[0] === d.place); if (p && cur) { pos.set(p[3], 0, p[4]); feet = W[cur].ground(p[3], p[4], p[5]); yaw = p[6] * PI / 180; pitch = 0; fly = false; $('#where').textContent = p[2]; } dirtyShadow = 1; }
function step(i, jump) {
  const { d } = demo, s = d.steps[i], w = W[cur], n = d.steps.length; demo.i = i; demo.s = s; const nt = s.night ? 'לילה' : demo.back; if (nt !== time) setTime(nt);
  const place = (o, k, mk, x, z, rot, y) => { const nw = !o[k]; if (nw) o[k] = mk(); const f = o[k]; if (f.parent !== w.g) w.g.add(f); const gy = Math.max(w.ground(x, z, y || 0), -16), far = !f.visible || jump || Math.hypot(f.position.x - x, f.position.z - z) > 14; f.userData.to = [x, gy, z, rot * PI / 180]; if (far) { f.position.set(x, gy, z); f.rotation.y = f.userData.to[3]; } f.visible = true; return f; };
  for (const k in cast) if (!s.a?.[k]) cast[k].visible = false; for (const k in herd) if (!s.p?.[k]) herd[k].visible = false;
  for (const k in s.a || {}) { const [x, z, r, p, h, g, y] = s.a[k], f = place(cast, k, () => kohen(), x, z, r, y); setGarb(f, g); setHold(f, h); f.userData.want = p; }
  for (const k in s.p || {}) { const [x, z, r, y, yarn] = s.p[k]; place(herd, k, () => animal(k), x, z, r, y).userData.yarn.visible = !!yarn; }
  if (s.smoke) { if (!puff) { puff = smokeCol(26, '#ffffff', .8); puff.userData = { h: 7, r: .8 }; } w.g.add(puff); puff.position.set(...s.smoke); } if (puff) puff.visible = !!s.smoke; lampState(s.lit ?? 7, s.seq);
  demo.cam = s.cam; if (jump || Math.hypot(cam.position.x - s.cam[0], cam.position.z - s.cam[2]) > 40 || calm) demo.snap = 1; dirtyShadow = 1; $('#where').textContent = d.name;
  open_(head(d.name) + `<div class="dots"><i style="width:${(i + 1) / n * 100}%"></i></div><p>${s.t}</p><p class="src">שלב ${i + 1} מתוך ${n} · ${s.s}</p><div class="row">${i ? '<button data-st="-1">הקודם</button>' : ''}<button class="go" data-st="${i + 1 < n ? 1 : 0}">${i + 1 < n ? 'הבא' : 'סיום וחזרה לסיור'}</button></div>`);
}
const cPos = new T3.Vector3(), cTo = new T3.Vector3(), look = new T3.Vector3(), m4 = new T3.Matrix4(), qt = new T3.Quaternion();
function demoTick(dt, now) {
  const c = demo.cam, f = demo.snap ? 1 : 1 - Math.exp(-dt * 2.2); demo.snap = 0; const tall = innerHeight > innerWidth; cTo.set(c[0], c[1], c[2]); look.set(c[3], c[4], c[5]);
  cam.position.lerp(cTo, f); m4.lookAt(cam.position, look, cam.up); qt.setFromRotationMatrix(m4); cam.quaternion.slerp(qt, f); // החלונית מכסה את התחתית, לכן מזיזים את מרכז התמונה
  if (tall) cam.setViewOffset(innerWidth, innerHeight, 0, innerHeight * .19, innerWidth, innerHeight);
  let mv = 0; for (const o of [cast, herd]) for (const k in o) { const g = o[k]; if (!g.visible) continue; const [x, y, z, r] = g.userData.to, dx = x - g.position.x, dz = z - g.position.z, D = Math.hypot(dx, dz), v = Math.min(D, dt * 5); if (D > .02) { g.position.x += dx / D * v; g.position.z += dz / D * v; g.position.y = lerp(g.position.y, y, Math.min(1, v / D)); g.rotation.y = Math.atan2(dx, dz); mv = 1; } else { g.position.y = y; let a = r - g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); g.rotation.y += a * Math.min(1, dt * 6); }
    if (o === cast) { setPose(g, g.userData.want, Math.min(1, dt * 5)); g.userData.body.rotation.z = D > .02 ? Math.sin(now * .009) * .035 : 0; if (demo.s.dance && !calm) { const t = now * .0016 + k.charCodeAt(1) || 0; g.position.y = y + Math.abs(Math.sin(now * .006 + k.length + (k.charCodeAt(1) || 0))) * .5; g.rotation.y += dt * 1.6; } } }
  if (mv || demo.s.dance) dirtyShadow = 1;
}

/* ---- קלט ---- */
function bind() {
  $('#mtour').onclick = () => { split = true; $('#mode').hidden = true; $('#home').hidden = false; }; $('#mgame').onclick = () => Game.start(); document.querySelectorAll('#home button').forEach(b => b.onclick = () => b.dataset.w ? placesSheet(b.dataset.w) : home()); $('#bhome').onclick = () => { history.pushState(null, '', location.pathname + location.search); home(); }; $('#bset').onclick = () => { if (demo) stopDemo(); setSheet(); }; $('#bplaces').onclick = () => placesSheet(cur); $('#bkohen').onclick = demosSheet;
  sheet.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if ('x' in d) { if (demo) stopDemo(); close_(); } else if (d.go) go(d.go); else if (d.demo) startDemo(DEMOS.find(q => q.id === d.demo)); else if (d.st) { +d.st ? step(demo.i + +d.st) : (stopDemo(), close_()); } else if (d.set) { if (d.set === 'time') setTime(d.v); if (d.set === 'q') { quality = d.v; size(); } if (d.set === 'ark') { arkOn = d.v === 'עם הארון'; W.t.ark.visible = arkOn; W.t.arkBox[3] = arkOn ? 7.8 : 6.13; } dirtyShadow = 1; setSheet(); } };
  addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey) return; keys[e.code] = 1; if (e.code === 'Escape' && !window.Game?.lock) { if (demo) stopDemo(); close_(); } if (demo && !window.Game?.on && e.code === 'ArrowLeft' && demo.i + 1 < demo.d.steps.length) step(demo.i + 1); if (demo && !window.Game?.on && e.code === 'ArrowRight' && demo.i) step(demo.i - 1); if (e.code.startsWith('Arrow') && cur && document.activeElement === cv) e.preventDefault(); }); addEventListener('keyup', e => keys[e.code] = 0); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
  const P = new Map(), knob = $('#stick i'), touch = matchMedia('(pointer:coarse)').matches; $('#stick').hidden = !touch;
  cv.addEventListener('pointerdown', e => { if (!cur || demo || window.Game?.lock) return; cv.setPointerCapture(e.pointerId); P.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, mv: e.pointerType !== 'mouse' && e.clientX < innerWidth * .45 }); $('#tip').hidden = true; cv.focus({ preventScroll: true }); });
  cv.addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; if (p.mv) { const dx = e.clientX - p.x0, dy = e.clientY - p.y0, L = Math.max(1, Math.hypot(dx, dy) / 52); joy.x = dx / 52 / L; joy.y = dy / 52 / L; knob.style.transform = `translate(${joy.x * 34}px,${joy.y * 34}px)`; } else { const k = .0042; yaw += (e.clientX - p.x) * k; pitch = Math.max(-1.45, Math.min(1.45, pitch + (e.clientY - p.y) * k)); p.x = e.clientX; p.y = e.clientY; } });
  let tap = null; cv.addEventListener('pointermove', e => { hov = e.pointerType === 'mouse' && cur && !P.size ? [e.clientX, e.clientY] : null; }); cv.addEventListener('pointerleave', () => hov = null);
  cv.addEventListener('pointerup', e => { const p = P.get(e.pointerId); if (!p || Math.hypot(e.clientX - p.x0, e.clientY - p.y0) > 10) { tap = null; return; } const n = performance.now(); if (tap && n - tap.t < 380 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 30) { tap = null; glide(aim(e.clientX, e.clientY)); } else tap = { t: n, x: e.clientX, y: e.clientY }; });
  const up = e => { const p = P.get(e.pointerId); if (p?.mv) { joy.x = joy.y = 0; knob.style.transform = ''; } P.delete(e.pointerId); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
}
let back = 0;
/* ---- לחיצה כפולה: התקדמות לנקודה, כמו במפות גוגל ---- */
let gl = null, ring = null, hov = null, hovT = 0; const ray = new T3.Raycaster();
function aim(cx, cy) { // קרן מול תיבות המבנה, בלי לעבור על כל המשולשים
  const w = W[cur]; cam.updateMatrixWorld(); ray.setFromCamera({ x: cx / innerWidth * 2 - 1, y: 1 - cy / innerHeight * 2 }, cam); const o = ray.ray.origin, d = ray.ray.direction, O = [o.x, o.y, o.z], D = [d.x, d.y, d.z]; let T = 420, ax = -1;
  for (const b of w.boxes) { let t0 = 0, t1 = T, k = -1; for (let i = 0; i < 3; i++) { if (Math.abs(D[i]) < 1e-7) { if (O[i] < b[i * 2] || O[i] > b[i * 2 + 1]) { t1 = -1; break; } continue; } let u = (b[i * 2] - O[i]) / D[i], v = (b[i * 2 + 1] - O[i]) / D[i]; if (u > v) [u, v] = [v, u]; if (u > t0) { t0 = u; k = i; } t1 = Math.min(t1, v); if (t0 > t1) break; } if (t0 <= t1 && k >= 0 && t0 < T) { T = t0; ax = k; } }
  if (w.fns.length) for (let t = 1; t < Math.min(T, 160); t += .5) if (w.fns.some(f => { const h = f(O[0] + D[0] * t, O[2] + D[2] * t); return h !== null && O[1] + D[1] * t < h && O[1] + D[1] * t > h - 1.2; })) { T = t; ax = 1; break; }
  const L = Math.hypot(D[0], D[2]) || 1, floor = ax === 1 && D[1] < 0; if (ax < 0) T = 22 / L; const back = floor ? 0 : 1.3; let x, z, y0 = floor ? O[1] + D[1] * T : Math.min(O[1] + D[1] * T, fly ? 1e3 : feet + 3.3);
  for (let s = back; s < T * L; s += .5) { x = O[0] + D[0] * T - D[0] / L * s; z = O[2] + D[2] * T - D[2] / L * s; const g = w.ground(x, z, y0 + .2), B = w.bounds; if (g > -1e3 && x > B[0] && x < B[1] && z > B[2] && z < B[3] && !w.blocked(x, z, g)) return { x, z, y: g, floor }; } return null;
}
function glide(p) { if (!p) return; const d = Math.hypot(p.x - pos.x, p.z - pos.z, p.y - feet); if (d < .6) return; if (fly) { fly = false; feet -= 3.3; } gl = { a: [pos.x, feet, pos.z], b: [p.x, p.y, p.z], t: 0, T: calm ? .01 : Math.min(2.4, .45 + d * .035) }; vel.set(0, 0); }
// שם המקום לפי המיקום
const AREAS = [['t', -159, -138.4, -10, 10, 'קודש הקודשים'], ['t', -138.4, -98, -10, 10, 'ההיכל'], ['t', -98, -76, -50, 50, 'האולם'], ['t', -152, -108, -115, -70, 'בית המוקד'], ['t', -78, -48, -101, -70, 'לשכת הגזית'], ['t', -48, -26, -97, -70, 'לשכת פרהדרין'], ['t', -26, -8, -97, -70, 'לשכת הגולה'], ['t', -117, -93, 70, 97, 'לשכת המלח'], ['t', -73, -57, 72, 97, 'בית אבטינס'], ['t', -54, -30, 70, 97, 'לשכת הפרווה'], ['t', -30, -10, 70, 97, 'לשכת המדיחין'], ['t', -62, -20, -67, -14, 'בית המטבחיים'], ['t', -56, -20, -14, 60, 'המזבח'], ['t', -11, 5, -68, 68, 'עזרת ישראל'], ['t', -192, -11, -68, 68, 'עזרת הכהנים'], ['t', 5, 145, -73, 73, 'עזרת נשים'], ['t', -400, 400, -400, 400, 'הר הבית'], ['m', -80, -70, -5, 5, 'קודש הקודשים'], ['m', -70, -50, -5, 5, 'הקודש'], ['m', -100, 0, -25, 25, 'חצר המשכן'], ['m', -400, 400, -400, 400, 'מחנה ישראל']];
// חצי מעבר בפתחים: [עולם, x,y,z, כיתוב, רדיוס, יעד x,z,גובה,כיוון]
const GATES = [['t', 146, -8, 0, 'לעזרת הנשים', 90, 134, 0, -10, 90], ['t', 141, -8, 0, 'להר הבית', 50, 172, 0, -16, -90], ['t', 9, -1, 0, 'לעזרת ישראל', 70, -4, 0, -2.5, 90], ['t', 1, -.5, 0, 'לעזרת הנשים', 20, 24, 0, -10, -90], ['t', -14, 2, -9, 'אל המזבח', 16, -17, -13, 0, 90], ['t', -13, 2, -3, 'לעזרת ישראל', 24, -4, -6, -2.5, -90], ['t', -74, 9, 0, 'לאולם', 60, -84, 0, 6, 90], ['t', -72, 8, 0, 'אל המזבח', 30, -58, -13, 0, -90], ['t', -95, 8.5, 0, 'להיכל', 16, -102, 0, 6, 90], ['t', -98.6, 8.5, 0, 'לאולם', 26, -88, 0, 6, -90], ['t', -137.4, 8.6, 9, 'לקודש הקודשים', 34, -141.5, -8.6, 6, 125], ['t', -140.2, 9, -5.5, 'להיכל', 22, -130, 0, 6, -90],
  ...[[-130, -1, 'בית המוקד', -80], [-63, -1, 'לשכת הגזית', -77], [-37, -1, 'לשכת פרהדרין', -76], [-17.5, -1, 'לשכת הגולה', -76], [-105, 1, 'לשכת המלח', 76], [-42, 1, 'לשכת הפרווה', 76], [-20, 1, 'לשכת המדיחין', 76]].flatMap(([x, s, n, z]) => [['t', x, 2.4, s * 67, 'אל ' + n, 46, x, z, 0, s < 0 ? 0 : 180], ['t', x, 2.4, s * 72.2, 'לעזרה', 34, x, s * 62, 0, s < 0 ? 180 : 0]]),
  ['t', -65, 4, 66.5, 'למעלה, לבית אבטינס', 40, -69, 75.5, 22, 205], ['t', -70.6, 24, 74.6, 'למטה, לעזרה', 26, -65, 60, 0, 0], ['t', -49, 3, 92, 'לגג, למקום הטבילה', 24, -38, 80, 26, 110], ['t', -33, 28, 78, 'למטה, ללשכה', 26, -42, 76, 0, 180],
  ['m', 1.5, 2.4, 2.5, 'לחצר המשכן', 50, -7, 5, 0, 80], ['m', -1.5, 2.4, -2.5, 'למחנה', 34, 14, 0, 0, -90], ['m', -48.6, 2.4, 1.2, 'לקודש', 40, -52.5, 1.17, 0, 90], ['m', -50.8, 2.4, -1.2, 'לחצר', 22, -44, 0, 0, -90], ['m', -69, 2.6, 3.6, 'לקודש הקודשים', 18, -71.4, 3.4, 0, 60], ['m', -70.8, 2.6, 4.2, 'לקודש', 12, -66, 1, 0, -90]];
function through(q) { const f = $('#fade'), go_ = () => { goTo(q[6], q[7], q[8], q[9] * PI / 180); gl = null; zone = '?'; applyZone(true); }; if (calm) return go_(); f.className = 'on'; setTimeout(() => { go_(); f.className = ''; }, 230); }
function hover(now) { if (!ring) { ring = new T3.Mesh(new T3.RingGeometry(.55, .8, 36), new T3.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, toneMapped: false })); ring.rotation.x = -PI / 2; } if (ring.parent !== W[cur].g) W[cur].g.add(ring); if (!hov || gl || demo || window.Game?.lock) { ring.visible = false; return; } if (now - hovT < 70) return; hovT = now; const p = aim(hov[0], hov[1]); ring.visible = !!p; if (p) { ring.position.set(p.x, p.y + .07, p.z); ring.scale.setScalar(1 + Math.hypot(p.x - pos.x, p.z - pos.z) * .02); } }
const inArea = (x, z) => AREAS.find(q => q[0] === cur && x > q[1] && x < q[2] && z > q[3] && z < q[4]); let areaT = 0; function area(now) { if (now - areaT < 400 || fly) return; areaT = now; const a = inArea(pos.x, pos.z); if (a && $('#where').textContent !== a[5]) $('#where').textContent = a[5]; }
function move(dt) {
  const w = W[cur], f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - joy.y, s = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + joy.x, inn = zone && zone !== '?', lk = window.Game?.lock; const sp = (fly ? 32 : inn ? 5.5 : 9.5) * (keys.ShiftLeft || keys.ShiftRight || window.Game?.run ? 2 : 1), l = Math.max(1, Math.hypot(f, s)), k = 1 - Math.exp(-dt * 9), sn = Math.sin(yaw), cs = Math.cos(yaw);
  vel.x = lerp(vel.x, lk ? 0 : (-sn * f + cs * s) / l * sp, k); vel.y = lerp(vel.y, lk ? 0 : (-cs * f - sn * s) / l * sp, k); if (gl && (f || s || lk)) gl = null;
  if (gl) { gl.t = Math.min(1, gl.t + dt / gl.T); const e = gl.t * gl.t * (3 - 2 * gl.t), { a, b } = gl; pos.x = lerp(a[0], b[0], e); pos.z = lerp(a[2], b[2], e); feet = lerp(a[1], b[1], e); if (gl.t === 1) gl = null; }
  const n = gl ? 0 : Math.max(1, Math.ceil(vel.length() * dt / .25)), B = w.bounds;
  for (let i = 0; i < n; i++) { let x = pos.x + vel.x * dt / n, z = pos.z + vel.y * dt / n; if (fly) { pos.x = Math.max(-300, Math.min(320, x)); pos.z = Math.max(-300, Math.min(380, z)); continue; } const r = w.blocked(pos.x, pos.z, feet) ? .02 : .28, ok = (a, b) => a > B[0] && a < B[1] && b > B[2] && b < B[3] && !w.blocked(a, b, feet, r) && w.ground(a, b, feet) > feet - 3.2; if (ok(x, pos.z)) pos.x = x; if (ok(pos.x, z)) pos.z = z; const g = w.ground(pos.x, pos.z, feet); if (g > -1e3) feet = Math.abs(g - feet) < 1.7 ? lerp(feet, g, Math.min(1, dt / n * 14)) : Math.max(g, feet - 22 * dt / n); }
  const bob = calm || fly ? 0 : Math.sin(performance.now() * .009) * .045 * Math.min(1, vel.length() / 6); lk && innerHeight > innerWidth ? cam.setViewOffset(innerWidth, innerHeight, 0, innerHeight * .2, innerWidth, innerHeight) : lk && innerWidth >= 760 ? cam.setViewOffset(innerWidth, innerHeight, 215, 0, innerWidth, innerHeight) : cam.clearViewOffset(); cam.position.set(pos.x, feet + (fly ? 0 : 3.3) + bob, pos.z); cam.rotation.set(pitch, yaw, 0);
  if (window.Game?.third && !lk) { // מבט מאחורי הדמות, מתקרב כשיש קיר מאחור
    let d = 0; while (d < 6.4 && !w.blocked(pos.x + sn * (d + .4), pos.z + cs * (d + .4), feet + .6, .25)) d += .2; back = lerp(back, d, 1 - Math.exp(-dt * 6)); cam.position.set(pos.x + sn * back, feet + 3.1 + back * .22 - Math.min(0, pitch) * 1.5, pos.z + cs * back); } else back = 0;
}

/* ---- לולאה ---- */
function smokeTick(g, t) { const u = g.userData; for (const s of g.children) { const q = (s.userData.o + t * (u.slow ? .008 : .05)) % 1, a = s.userData.o * 40; s.position.set(Math.cos(a + q * 2) * u.r * (.25 + q * .5), q * u.h, Math.sin(a + q * 2) * u.r * (.25 + q * .5)); s.scale.setScalar(u.r * (1.1 + q * 1.7)); s.material.opacity = s.userData.op * Math.sin(Math.min(1, q * 5) * PI / 2) * (1 - q * (u.slow ? .4 : 1)); } }
let liveT = 0;
function animate(w, now) { const t = now / 1000; FX.t.value = calm ? 3 : t % 3600; live(t, Math.min(.1, t - liveT), calm); liveT = t; if (cur && fill.intensity) { fill.userData.b ??= fill.intensity; if (!calm) fill.intensity = fill.userData.b * (1 + Math.sin(t * 11) * .035 + Math.sin(t * 27 + 1) * .03); } for (const f of w.flames) { const u = f.userData, k = calm ? 1 : 1 + Math.sin(t * 9 + u.ph) * .1 + Math.sin(t * 23 + u.ph * 3) * .06; if (u.tag === 'lamp') f.visible = u.on !== false && now > (u.t0 || 0); f.scale.set(u.s * .62, u.s * k, f.scale.z); f.position.y = u.y + u.s * k * .42; } if (!calm || !w._sm) { if (w.smoke) smokeTick(w.smoke, t); if (w.cloud) { smokeTick(w.cloud, t); const nt = time === 'לילה'; for (const s of w.cloud.children) s.material.color.set(nt ? '#ff9a4a' : '#ffffff'); } w._sm = 1; } if (puff?.visible) smokeTick(puff, t * 3); }
const lastSh = new T3.Vector3(1e9, 0, 0);
function shadow(p, r) { if (!dirtyShadow && lastSh.distanceTo(p) < r * .16) return; const q = TIMES[time].sun; sun.target.position.copy(p); sun.position.set(p.x + q[0] * 260, p.y + q[1] * 260, p.z + q[2] * 260); const c = sun.shadow.camera; c.left = c.bottom = -r; c.right = c.top = r; c.near = 10; c.far = 560; c.updateProjectionMatrix(); sun.target.updateMatrixWorld(); R.shadowMap.needsUpdate = true; lastSh.copy(p); dirtyShadow = 0; }
let homeT = 0, last = 0, slow = 0, frames = 0;
function tick(now) {
  requestAnimationFrame(tick); const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now; if (document.hidden) return;
  R.setScissorTest(false);
  if (!cur) { // מסך פתיחה: שני העולמות חיים זה לצד זה
    if (now - homeT < 66) return; homeT = now; // התנועה איטית, 15 תמונות בשנייה מספיקות וחוסכות סוללה
    const w = innerWidth, h = innerHeight, side = split && w >= 760, full = [0, 0, w, h], a = calm ? .5 : now * .00005; R.setScissorTest(true); cam.clearViewOffset();
    [['t', !split ? full : side ? [w / 2, 0, w / 2, h] : [0, h / 2, w, h / 2], [-60, 14, 0], 255, 92], ['m', side ? [0, 0, w / 2, h] : [0, 0, w, h / 2], [-50, 3, 0], 92, 34]].slice(0, split ? 2 : 1).forEach(([k, v, c, r, y]) => { lights(k); animate(W[k], now); R.setViewport(...v); R.setScissor(...v); cam.aspect = v[2] / v[3]; cam.updateProjectionMatrix(); const q = .62 + Math.sin(a * 3) * .4, rr = r * (cam.aspect < 1 ? 1.25 : 1); cam.position.set(c[0] + Math.cos(q) * rr, y, c[2] + Math.sin(q) * rr); cam.lookAt(...c); dirtyShadow = 1; shadow(new T3.Vector3(...c), k === 't' ? 190 : 80); R.clear(); R.render(S[k], cam); });
    cam.aspect = w / h; cam.updateProjectionMatrix(); dirtyShadow = 1; return;
  }
  R.setViewport(0, 0, innerWidth, innerHeight); if (window.Game?.cut) { cam.clearViewOffset(); Game.cut(cam, now); } else if (demo) demoTick(dt, now); else move(dt); window.Game?.tick(dt, now); applyZone(); if (!demo) { hover(now); area(now); } else if (ring) ring.visible = false; animate(W[cur], now); shadow(cam.position, fly ? 190 : 62); sky.position.copy(cam.position); R.clear(); R.render(S[cur], cam); if (!demo) updSpots(now);
  // ponytail: הורדת איכות אוטומטית חד־פעמית במכשיר איטי
  if (frames++ > 60 && quality === 'רגיל' && raw < 1) { slow = raw > .045 ? slow + 1 : Math.max(0, slow - 1); if (slow > 70) { quality = 'חסכוני'; size(); } }
}
window.__t = { aim, glide, GATES, enter: (id) => enter(PLACES.find(p => p[0] === id)), demo: (id, i) => { const d = DEMOS.find(q => q.id === id); cur !== d.w && enter(PLACES.find(p => p[0] === d.place)); if (!demo || demo.d !== d) startDemo(d); step(i, 1); }, W, state: () => ({ x: pos.x, z: pos.z, feet, info: R.info.render }), time: setTime, look: (y, p) => { yaw = y; pitch = p; }, put: (x, z, f) => { pos.x = x; pos.z = z; feet = f; } };
window.Game?.init({ W, calm, open: open_, close: close_, enter: (id) => enter(PLACES.find(p => p[0] === id)), home, go: goTo, lamps: (n) => cur && lampState(n), dirty: () => dirtyShadow = 1,
  pos: () => ({ x: pos.x, z: pos.z, y: feet + 3.3, yaw }), cam: () => cam, speed: () => vel.length(), put: (x, z) => { if (!W[cur].blocked(x, z, feet)) { pos.x = x; pos.z = z; } }, gliding: () => !!gl, where: () => [+pos.x.toFixed(1), +pos.z.toFixed(1), +feet.toFixed(1), +yaw.toFixed(2)], lookAt: (x, z) => { yaw = Math.atan2(pos.x - x, pos.z - z); pitch = -.06; },
  ark: (v) => { arkOn = v; W.t.ark.visible = v; W.t.arkBox[3] = v ? 7.8 : 6.13; }, party: (id, i) => { startDemo(DEMOS.find(d => d.id === id)); step(i, 1); }, stopParty: stopDemo });
setTimeout(boot, 30);
}
