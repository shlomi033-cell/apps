// בניית שני העולמות. יחידה אחת = אמה אחת.
const T3 = THREE, PI = Math.PI;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- מרקמים מצוירים בקוד ---------- */
const HR = Math.min(innerWidth, innerHeight) < 600 ? 1 : 2; // רזולוציית מרקמים
function tex(w, h, draw, ru = 1, rv = 1) {
  const c = document.createElement('canvas'), k = HR; c.width = w * k; c.height = h * k; const cx = c.getContext('2d'); cx.scale(k, k); draw(cx, w, h);
  const t = new T3.CanvasTexture(c); t.wrapS = t.wrapT = T3.RepeatWrapping; t.repeat.set(ru, rv); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8; return t;
}
function noise(g, w, h, n, a, dark) { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${dark ? '60,45,25' : '255,255,255'},${rnd() * a})`; const s = 1 + rnd() * 3; g.fillRect(rnd() * w, rnd() * h, s, s); } }
function ashlar(base, cols, rows, joint, vary) {
  return (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h); const bw = w / cols, bh = h / rows;
    for (let r = 0; r < rows; r++) for (let c = -1; c <= cols; c++) {
      const x = c * bw + (r % 2 ? bw / 2 : 0), y = r * bh, v = rnd() * vary;
      g.fillStyle = rnd() > .5 ? `rgba(255,250,235,${v})` : `rgba(110,85,45,${v * .7})`; g.fillRect(x, y, bw, bh);
      g.strokeStyle = joint; g.lineWidth = 2; g.strokeRect(x, y, bw, bh);
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.strokeRect(x + 5, y + 5, bw - 10, bh - 10);
    }
    noise(g, w, h, 2500, .16, 1); noise(g, w, h, 1800, .16);
  };
}
function veins(g, w, h, col, n) { g.strokeStyle = col; for (let i = 0; i < n; i++) { g.lineWidth = .5 + rnd() * 1.4; g.beginPath(); let x = rnd() * w, y = rnd() * h, d = rnd() * 6; g.moveTo(x, y); for (let k = 0; k < 40; k++) { d += (rnd() - .5) * .55; x += Math.cos(d) * 7; y += Math.sin(d) * 5; g.lineTo(x, y); } g.stroke(); } }
function brocade(cols, cherub) {
  return (g, w, h) => {
    g.fillStyle = cols[0]; g.fillRect(0, 0, w, h);
    const band = h / 4;
    for (let i = 0; i < 4; i++) {
      g.fillStyle = cols[i % cols.length]; g.fillRect(0, i * band, w, band);
      g.fillStyle = '#e9e2cf'; g.fillRect(0, i * band, w, 5); g.fillStyle = '#d9a93a'; g.fillRect(0, i * band + 7, w, 3);
      for (let k = 0; k < 4; k++) {
        const x = (k + .5) * w / 4, y = i * band + band * .55; g.save(); g.translate(x, y);
        g.strokeStyle = '#e3bb55'; g.fillStyle = '#e3bb55'; g.lineWidth = 3;
        if (cherub && (i + k) % 2 === 0) { // כנפיים פרושות, מופשט
          for (const s of [-1, 1]) for (let f = 0; f < 4; f++) { g.beginPath(); g.moveTo(0, 4); g.quadraticCurveTo(s * 14, -26 + f * 9, s * 27, -14 + f * 9); g.stroke(); }
          g.beginPath(); g.arc(0, -8, 5, 0, 7); g.fill(); g.fillRect(-4, -2, 8, 22);
        } else { g.beginPath(); g.moveTo(0, -20); g.lineTo(15, 0); g.lineTo(0, 20); g.lineTo(-15, 0); g.closePath(); g.stroke(); g.beginPath(); g.arc(0, 0, 5, 0, 7); g.fill(); }
        g.restore();
      }
    }
    g.fillStyle = 'rgba(0,0,0,.07)'; for (let x = 0; x < w; x += 3) g.fillRect(x, 0, 1, h);
  };
}
const TCH = '#1f4f9e', ARG = '#6d1f5e', SHA = '#a81f2b';
const M = {}, HQV = document.querySelector('script[src^="world.js"]')?.src.split('v=')[1] || '';
function makeMats() {
  const S = (o) => new T3.MeshStandardMaterial(o);
  const goldPlate = tex(256, 256, (g, w, h) => { g.fillStyle = '#ffdc86'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = `rgba(${rnd() > .5 ? '255,235,170' : '150,95,20'},${rnd() * .18})`; g.fillRect(i * 64, j * 64, 64, 64); g.strokeStyle = 'rgba(110,65,10,.75)'; g.lineWidth = 2; g.strokeRect(i * 64, j * 64, 64, 64); g.strokeStyle = 'rgba(255,245,200,.7)'; g.strokeRect(i * 64 + 4, j * 64 + 4, 56, 56); g.fillStyle = 'rgba(120,70,10,.7)'; for (const [a, b] of [[8, 8], [56, 8], [8, 56], [56, 56]]) g.fillRect(i * 64 + a - 1, j * 64 + b - 1, 3, 3); } });
  M.stone = S({ map: tex(512, 512, ashlar('#e3d2ac', 4, 8, 'rgba(120,95,55,.55)', .22)), roughness: .92 });
  M.stone.map.repeat.set(1 / 16, 1 / 16);
  M.pave = S({ map: tex(512, 512, ashlar('#d8c9a8', 4, 4, 'rgba(110,90,60,.5)', .22)), roughness: .85 }); M.pave.map.repeat.set(1 / 12, 1 / 12);
  M.floor = S({ map: tex(512, 512, (g, w, h) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#efe9dc' : '#d5cab6'; g.fillRect(i * 128, j * 128, 128, 128); } veins(g, w, h, 'rgba(130,120,110,.3)', 26); g.strokeStyle = 'rgba(100,90,75,.5)'; for (let i = 0; i < 4; i++) { g.strokeRect(i * 128, 0, 128, h); g.strokeRect(0, i * 128, w, 128); } }), roughness: .38 }); M.floor.map.repeat.set(1 / 12, 1 / 12);
  // נדבכי שיש כגלי הים (סוכה נא:)
  M.wave = S({ map: tex(512, 512, (g, w, h) => { const c = ['#f6f2ea', '#dfe7ea', '#f4efe4', '#dbe5de']; for (let r = 0; r < 8; r++) { g.fillStyle = c[r % 4]; g.fillRect(0, r * 64, w, 64); g.fillStyle = 'rgba(90,85,75,.35)'; g.fillRect(0, r * 64, w, 2); g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(0, r * 64 + 3, w, 3); for (let k = 0; k < 4; k++) { g.fillStyle = 'rgba(90,85,75,.3)'; g.fillRect((k + (r % 2) / 2) * 128, r * 64, 2, 64); } } veins(g, w, h, 'rgba(120,130,140,.28)', 30); }), roughness: .5 }); M.wave.map.repeat.set(1 / 16, 1 / 16);
  M.marble = S({ map: tex(256, 256, (g, w, h) => { g.fillStyle = '#f3efe7'; g.fillRect(0, 0, w, h); veins(g, w, h, 'rgba(120,115,110,.4)', 20); }), roughness: .32 }); M.marble.map.repeat.set(1 / 6, 1 / 6);
  M.plate = S({ map: goldPlate, metalness: .8, roughness: .46 }); M.plate.map.repeat.set(1 / 4, 1 / 4);
  M.gold = S({ color: '#ffd271', metalness: 1, roughness: .23 });
  M.silver = S({ color: '#dfe3e8', metalness: 1, roughness: .28 });
  M.copper = S({ map: tex(256, 256, (g, w, h) => { g.fillStyle = '#c98a5a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 420; i++) { const x = i * 97 % w, y = i * 61 % h, q = i % 3; g.fillStyle = ['rgba(255,205,160,.09)', 'rgba(90,40,18,.05)', 'rgba(70,110,90,.03)'][q]; g.beginPath(); g.ellipse(x, y, 9 + i % 11, 7 + i % 8, i, 0, 7); g.fill(); } }), metalness: .92, roughness: .33 }); // נחושת רקועה
  M.iron = S({ color: '#4c4a48', metalness: .8, roughness: .5 });
  M.lime = S({ map: tex(256, 256, (g, w, h) => { g.fillStyle = '#fbf8f1'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = i % 2 ? 'rgba(170,155,125,.055)' : 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 14 + rnd() * 26, 8 + rnd() * 16, rnd(), 0, 7); g.fill(); } noise(g, w, h, 900, .1, 1); }), roughness: .95 }); M.lime.map.repeat.set(1 / 6, 1 / 6);
  M.wood = S({ map: tex(256, 256, (g, w, h) => { g.fillStyle = '#8d5a2f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(${rnd() > .5 ? '60,32,12' : '190,135,80'},${.12 + rnd() * .2})`; g.lineWidth = 1 + rnd() * 3; const y = rnd() * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w / 3, y + 8, w / 1.5, y - 8, w, y); g.stroke(); } }), roughness: .7 }); M.wood.map.repeat.set(1 / 4, 1 / 4);
  M.red = S({ color: '#b3242b', roughness: .8 }); M.linen = S({ color: '#f6f3ea', roughness: .95, side: 2 }); M.skin = S({ color: '#c08a63', roughness: .8 });
  M.beard = S({ color: '#3c2c20', roughness: 1 }); M.sash = S({ map: tex(64, 64, (g) => { [TCH, ARG, SHA, '#f0eadb'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * 16, 0, 16, 64); }); }, 6, 1), roughness: .9 });
  M.blue = S({ color: TCH, roughness: .85 }); M.purple = S({ color: ARG, roughness: .85 });
  M.par = S({ map: tex(512, 512, brocade([TCH, ARG, '#8f2632', ARG], 1)), roughness: .85, side: 2 });
  M.mas = S({ map: tex(512, 512, brocade([TCH, '#8f2632', ARG, '#d9d2bf'], 0)), roughness: .88, side: 2 });
  M.rams = S({ color: '#9c4131', roughness: .95, side: 2 }); M.goats = S({ color: '#4b4038', roughness: 1, side: 2 }); M.tachash = S({ map: tex(256, 256, (g, w, h) => { g.fillStyle = '#5a6d86'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.fillStyle = ['rgba(40,60,100,.25)', 'rgba(170,140,90,.25)', 'rgba(120,70,90,.25)', 'rgba(210,215,220,.2)'][i % 4]; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 9, 4 + rnd() * 5, rnd() * 3, 0, 7); g.fill(); } }), roughness: .8, side: 2 }); M.tachash.map.repeat.set(1 / 5, 1 / 5);
  M.sand = S({ map: tex(512, 512, (g, w, h) => { g.fillStyle = '#d4ac74'; g.fillRect(0, 0, w, h); noise(g, w, h, 6000, .22, 1); noise(g, w, h, 5000, .22); }), roughness: 1 }); M.sand.map.repeat.set(1 / 24, 1 / 24);
  M.hill = S({ color: '#8f8a5c', roughness: 1, flatShading: true }); M.tree = S({ vertexColors: true, roughness: 1 }); M.rock = S({ color: '#a8795a', roughness: 1, flatShading: true });
  M.water = S({ color: '#4d8fa8', roughness: .08, metalness: .2, transparent: true, opacity: .85 }); M.bread = S({ color: '#c98d48', roughness: .9 }); M.loaf = S({ color: '#94714c', roughness: 1 }); M.seam = S({ color: '#a99c84', roughness: 1 });
  M.wool = S({ color: '#efe9dc', roughness: 1 }); M.dark = S({ color: '#2f2a26', roughness: 1 }); M.brown = S({ color: '#7a4a2a', roughness: .95 }); M.ash = S({ color: '#8d8983', roughness: 1 }); M.salt = S({ color: '#ffffff', roughness: 1 }); M.ember = new T3.MeshBasicMaterial({ color: '#ff7a22' });
  M.robe0 = S({ color: '#8b6a48', roughness: .95 }); M.robe1 = S({ color: '#5d7286', roughness: .95 }); M.robe2 = S({ color: '#b59a6c', roughness: .95 }); M.robe3 = S({ color: '#7b4a42', roughness: .95 });
  M.clay = S({ color: '#b5673e', roughness: .9 });
  for (const [n, b] of [['stone', .11], ['pave', .09], ['wave', .06], ['plate', .035], ['wood', .05], ['lime', .06], ['par', .02], ['mas', .02], ['sand', .08]]) { M[n].bumpMap = M[n].map; M[n].bumpScale = b; } // עומק לאבן ולזהב
  const st = ['#b3202c', '#2b8f58', '#d8e6e2', '#c43c2f', '#2348a8', '#e7e7ee', '#7ac0c9', '#8a8f98', '#7c4bb0', '#3fa7b5', '#20242c', '#6fb04a']; st.forEach((c, i) => M['gem' + i] = S({ color: c, roughness: .15, metalness: .1, emissive: c, emissiveIntensity: .25 }));
}

// מרקמים מצילום (Poly Haven, CC0), נטענים ברקע ברמות "רגיל" ו"גבוה". עד אז, וב"חסכוני", נשארים המצוירים
const HQ = { stone: [32, 9, .5, .35], pave: [12, 3.4, .45, .3], lime: [11, 3, .25, .2], sand: [14, 4, .3, .5], wood: [4, 0], rock: [0, 0], hill: [0, 9, .5, .9], plate: [0, 1.7, .1, .16], marble: [0, 2.2, .16, .2], wave: [0, 5, .16, .22], floor: [0, 3, .14, .2] }; // [אמות לתמונה, חזרות פירוט, עוצמה, גיוון רחב]
let hqOn = false;
function hqMats(done) {
  if (hqOn) return; hqOn = true; const L = new T3.TextureLoader(), get = (n, col) => new Promise((ok) => L.load(`tex/${n}.webp?v=${HQV}`, (t) => { t.wrapS = t.wrapT = T3.RepeatWrapping; t.anisotropy = 8; if (col) t.colorSpace = T3.SRGBColorSpace; ok(t); }, null, () => ok(null)));
  get('det').then((det) => Object.entries(HQ).forEach(async ([n, [a, k, f, wide]]) => {
    const m = M[n]; if (a || n === 'rock' || n === 'hill') {
      const [c, b] = await Promise.all([get(n, 1), get(n + '_n')]); if (!c || !b) return; for (const t of [c, b]) n === 'rock' ? t.repeat.set(5, 1.4) : n === 'hill' ? t.repeat.set(24, 24) : t.repeat.set(1 / a, 1 / a);
      m.map = c; m.normalMap = b; m.bumpMap = null; m.color.set('#fff'); m.flatShading = false; }
    if (k && det) m.onBeforeCompile = (s) => { s.uniforms.uDet = { value: det }; s.fragmentShader = 'uniform sampler2D uDet;\n' + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>\nvec4 dt=texture2D(uDet,vMapUv*${k.toFixed(2)});diffuseColor.rgb*=(1.+(dt.r-.5)*${(f * 2).toFixed(2)})*(1.+(texture2D(uDet,vMapUv*.137).g-.5)*${(wide * 2).toFixed(2)});`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*(1.+(dt.g-.5)*.8),.04,1.);'); };
    m.customProgramCacheKey = () => 'hq' + n; m.needsUpdate = true; done?.();
  }));
}

/* ---------- עולם ---------- */
// דופן של כבש: אי אפשר להיכנס אל מתחתיו מן הצד
const rampSide = (w, x, z0, z1, h) => { for (let z = z1; z < z0; z++) w.boxes.push([x - .05, x + .05, 0, (z0 - z - 1) / (z0 - z1) * h - .1, z, z + 1]); };
class World {
  constructor() { this.b = new Map(); this.boxes = []; this.fns = []; this.g = new T3.Group(); this.flames = []; this.zones = []; }
  bucket(m) { if (!this.b.has(m)) this.b.set(m, { p: [], n: [], u: [], i: [] }); return this.b.get(m); }
  box(m, x0, x1, y0, y1, z0, z1, solid = true) {
    if (m) {
      const k = this.bucket(m); const F = [
        [[1, 0, 0], [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], 2], [[-1, 0, 0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], 2],
        [[0, 1, 0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], 1], [[0, -1, 0], [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 1],
        [[0, 0, 1], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], 0], [[0, 0, -1], [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], 0]];
      for (const f of F) { const s = k.p.length / 3; for (let v = 1; v < 5; v++) { const q = f[v]; k.p.push(...q); k.n.push(...f[0]); k.u.push(...(f[5] === 2 ? [q[2], q[1]] : f[5] === 1 ? [q[0], q[2]] : [q[0], q[1]])); } k.i.push(s, s + 1, s + 2, s, s + 2, s + 3); }
    }
    if (solid) this.boxes.push([x0, x1, y0, y1, z0, z1]);
  }
  // קיר לאורך ציר עם פתחים [מרכז, רוחב, ראש הפתח, תחתית?]
  wall(m, ax, a0, a1, y0, y1, c0, c1, ops = []) {
    const put = (p, q, r, s) => q > p && s > r && (ax === 'x' ? this.box(m, p, q, r, s, c0, c1) : this.box(m, c0, c1, r, s, p, q));
    let a = a0; for (const [c, w, h, b] of [...ops].sort((p, q) => p[0] - q[0])) { put(a, c - w / 2, y0, y1); put(c - w / 2, c + w / 2, h, y1); if (b) put(c - w / 2, c + w / 2, y0, b); a = c + w / 2; } put(a, a1, y0, y1);
  }
  geo(m, g, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
    this.mat(m, g, new T3.Matrix4().compose(new T3.Vector3(x, y, z), new T3.Quaternion().setFromEuler(new T3.Euler(rx, ry, rz, 'YXZ')), new T3.Vector3(sx, sy, sz)));
  }
  mat(m, g, mx) {
    const k = this.bucket(m), s = k.p.length / 3, P = g.attributes.position, Nn = g.attributes.normal, Uv = g.attributes.uv, v = new T3.Vector3(), nm = new T3.Matrix3().getNormalMatrix(mx);
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(mx); k.p.push(v.x, v.y, v.z); v.fromBufferAttribute(Nn, i).applyMatrix3(nm).normalize(); k.n.push(v.x, v.y, v.z); k.u.push(Uv ? Uv.getX(i) : 0, Uv ? Uv.getY(i) : 0); }
    if (g.index) for (let i = 0; i < g.index.count; i++) k.i.push(s + g.index.getX(i)); else for (let i = 0; i < P.count; i++) k.i.push(s + i);
  }
  cyl(m, x, y0, y1, z, r0, r1 = r0, n = 14, solid = false) { this.geo(m, new T3.CylinderGeometry(r1, r0, y1 - y0, n), x, (y0 + y1) / 2, z); if (solid) { const r = Math.max(r0, r1) * .8; this.boxes.push([x - r, x + r, y0, y1, z - r, z + r]); } }
  sph(m, x, y, z, r, n = 12) { this.geo(m, new T3.SphereGeometry(r, n, Math.max(4, n * .7 | 0)), x, y, z); }
  rod(m, a, b, r, n = 8) { const A = new T3.Vector3(...a), B = new T3.Vector3(...b), d = B.clone().sub(A); this.mat(m, new T3.CylinderGeometry(r, r, d.length(), n), new T3.Matrix4().compose(A.add(B).multiplyScalar(.5), new T3.Quaternion().setFromUnitVectors(new T3.Vector3(0, 1, 0), d.normalize()), new T3.Vector3(1, 1, 1))); }
  // וילון עם קפלים, לאורך z (ax='z') או x
  cloth(m, ax, a0, a1, y0, y1, c, amp = .25, solid = true) {
    const L = a1 - a0, n = Math.max(8, L * 4 | 0), g = new T3.PlaneGeometry(L, y1 - y0, n, 1), P = g.attributes.position, U2 = g.attributes.uv;
    for (let i = 0; i < P.count; i++) { P.setZ(i, Math.sin(P.getX(i) * 3.1) * amp); U2.setXY(i, U2.getX(i) * L / 10, U2.getY(i) * (y1 - y0) / 10); } g.computeVertexNormals();
    ax === 'z' ? this.geo(m, g, c, (y0 + y1) / 2, (a0 + a1) / 2, PI / 2) : this.geo(m, g, (a0 + a1) / 2, (y0 + y1) / 2, c);
    if (solid) this.boxes.push(ax === 'z' ? [c - .08, c + .08, y0, y1, a0, a1] : [a0, a1, y0, y1, c - .08, c + .08]);
  }
  // וילון חי: קבוע בקצה אחד, נאסף הצידה כשמתקרבים אל צד המעבר
  drape(m, x, zf, dir, L, y0, y1, k, near, east, west) {
    const g = new T3.PlaneGeometry(L, y1 - y0, Math.min(150, L * 8 | 0), 10), P = g.attributes.position, U2 = g.attributes.uv; for (let i = 0; i < P.count; i++) { const a = P.getX(i) + L / 2; U2.setXY(i, a / 10, U2.getY(i) * (y1 - y0) / 10); P.setXYZ(i, a, P.getY(i) + (y1 - y0) / 2, Math.sin(a * 4.2) * .085 + Math.sin(a * 9.1 + 1) * .03); } g.computeVertexNormals();
    const u = { uO: { value: 0 }, uT: null }, c = m.clone(); c.bumpMap = m.bumpMap; c.onBeforeCompile = (s) => { u.uT = FX.t; Object.assign(s.uniforms, u); s.vertexShader = 'uniform float uO,uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\nfloat hh=clamp(1.-position.y/${(y1 - y0).toFixed(1)},0.,1.);transformed.z+=(.035+.16*uO*(1.-uO)*4.)*hh*sin(uT*1.6+position.x*1.3+position.y*.35);`); }; c.customProgramCacheKey = () => 'drape' + (y1 - y0).toFixed(1);
    const q = new T3.Mesh(g, c), p = new T3.Group(), b = [x - .08, x + .08, y0, y1, Math.min(zf, zf + dir * L), Math.max(zf, zf + dir * L)]; q.castShadow = q.receiveShadow = true; p.add(q); p.position.set(x, y0, zf); p.rotation.y = -dir * PI / 2; this.g.add(p);
    const d = { x, near, east, west, o: 0, u, box: b, set(o) { const f = 1 - (1 - k) * o, e = zf + dir * L * f; p.scale.x = f; q.scale.z = 1 + o * 1.8; u.uO.value = o; b[4] = Math.min(zf, e); b[5] = Math.max(zf, e); } }; b.d = d; this.boxes.push(b); (this.dyn ||= []).push(d); return d;
  }
  // מציאת דרך על הרצפה: A* על רשת, כולל מדרגות, ואז יישור הקו
  route(x0, z0, f0, x1, z1, y1) {
    const dy = this.dyn || [], old = dy.map(d => d.o); dy.forEach(d => d.set(1)); const S = .6, B = this.bounds, lim = 160000, key = (i, j) => i * 4096 + j, ox = x0, oz = z0, ti = Math.round((x1 - ox) / S), tj = Math.round((z1 - oz) / S);
    const heap = [], push = (n) => { let i = heap.push(n) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= n[0]) break; heap[i] = heap[p]; i = p; } heap[i] = n; }, pop = () => { const r = heap[0], n = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= n[0]) break; heap[i] = heap[c]; i = c; } heap[i] = n; } return r; };
    const step = (x, z, nx, nz, f) => { const r = this.blocked(x, z, f) ? .02 : .27; if (nx < B[0] || nx > B[1] || nz < B[2] || nz > B[3] || this.blocked(nx, nz, f, r)) return null; const g = this.ground(nx, nz, f); return g < f - 1.05 || g > f + 1.05 ? null : g; };
    const line = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / .2)); let f = a[2], x = a[0], z = a[1]; for (let i = 1; i <= n; i++) { const nx = a[0] + (b[0] - a[0]) * i / n, nz = a[1] + (b[1] - a[1]) * i / n; const g = step(x, z, nx, nz, f); if (g === null || Math.abs(g - f) > .8) return null; f = g; x = nx; z = nz; } return f; };
    let out = null; const direct = line([x0, z0, f0], [x1, z1]);
    if (direct !== null && Math.abs(direct - y1) < 1.6) out = [[x0, z0, f0], [x1, z1, direct]]; else {
      const best = new Map([[key(2048, 2048), [0, null, x0, z0, f0]]]), done = new Set(); push([Math.hypot(ti, tj), 0, 0]); let end = null, n = 0;
      while (heap.length && n++ < lim) { const [, i, j] = pop(), k = key(i + 2048, j + 2048); if (done.has(k)) continue; done.add(k); const c = best.get(k); if (Math.abs(i - ti) < 2 && Math.abs(j - tj) < 2 && Math.abs(c[4] - y1) < 1.7) { end = k; break; }
        for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { if (!a && !b || Math.abs(i + a) > 2000 || Math.abs(j + b) > 2000) continue; const k2 = key(i + a + 2048, j + b + 2048); if (done.has(k2)) continue; const g = c[0] + (a && b ? 1.42 : 1), q = best.get(k2); if (q && q[0] <= g) continue; const nx = ox + (i + a) * S, nz = oz + (j + b) * S, f = step(c[2], c[3], nx, nz, c[4]); if (f === null) continue; if (a && b && (this.blocked(nx, c[3], c[4], .2) || this.blocked(c[2], nz, c[4], .2))) continue; best.set(k2, [g + (Math.abs(f - c[4]) > .8 ? 5 : Math.abs(f - c[4]) * .4), k, nx, nz, f]); push([g + 1.35 * Math.hypot(i + a - ti, j + b - tj), i + a, j + b]); } }
      if (end !== null) { const p = []; for (let k = end; k !== null; k = best.get(k)[1]) { const c = best.get(k); p.push([c[2], c[3], c[4]]); } p.reverse(); const last = p[p.length - 1]; if (line(last, [x1, z1]) !== null) p.push([x1, z1, y1]); out = [p[0]]; let i = 0; while (i < p.length - 1) { let j = Math.min(p.length - 1, i + 90); while (j > i + 1 && line(p[i], p[j]) === null) j = i + 1 + ((j - i - 1) * .7 | 0); out.push(p[j]); i = j; } }
    } dy.forEach((d, i) => d.set(old[i])); return out;
  }
  bake(o) { o.updateMatrixWorld(true); o.traverseVisible(c => { if (c.isMesh) this.mat(c.material, c.geometry, c.matrixWorld); }); }
  finish() {
    for (const [m, k] of this.b) { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(k.p, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(k.n, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(k.u, 2)); g.setIndex(k.i); const q = new T3.Mesh(g, m); q.castShadow = m !== M.water && m !== M.ember; q.receiveShadow = true; this.g.add(q); }
    this.b.clear(); this.big = this.boxes.filter(b => (b[1] - b[0]) * (b[3] - b[2]) * (b[5] - b[4]) > 18 || b.d);
    // ponytail: אינדקס רשת פשוט במקום ספריית פיזיקה
    this.grid = new Map(); for (const b of this.boxes) for (let i = Math.floor((b[0] - 1) / 16); i <= Math.floor((b[1] + 1) / 16); i++) for (let j = Math.floor((b[4] - 1) / 16); j <= Math.floor((b[5] + 1) / 16); j++) { const q = i + ',' + j; if (!this.grid.has(q)) this.grid.set(q, []); this.grid.get(q).push(b); }
  }
  near(x, z) { return this.grid.get(Math.floor(x / 16) + ',' + Math.floor(z / 16)) || []; }
  ground(x, z, feet) { let y = -Infinity; for (const b of this.near(x, z)) if (x >= b[0] && x <= b[1] && z >= b[4] && z <= b[5] && b[3] <= feet + 1.3 && b[3] > y) y = b[3]; for (const f of this.fns) { const h = f(x, z); if (h !== null && h <= feet + 1.6 && h > y) y = h; } return y; }
  blocked(x, z, feet, r = .28) { for (const b of this.near(x, z)) if (b[3] > feet + 1.3 && b[2] < feet + 3.5 && x > b[0] - r && x < b[1] + r && z > b[4] - r && z < b[5] + r) return true; return false; }
  sees(a, b) { // קו ראייה מול קירות גדולים
    const d = [b[0] - a.x, b[1] - a.y, b[2] - a.z], o = [a.x, a.y, a.z];
    for (const q of this.big) { let t0 = 0, t1 = .96; for (let i = 0; i < 3; i++) { const lo = q[i * 2], hi = q[i * 2 + 1]; if (Math.abs(d[i]) < 1e-6) { if (o[i] < lo || o[i] > hi) { t0 = 2; break; } } else { let u = (lo - o[i]) / d[i], v = (hi - o[i]) / d[i]; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) break; } } if (t0 <= t1) return false; } return true;
  }
}

/* ---------- אש, עשן ---------- */
let puffTex;
function smokeCol(n, col = '#d8d6d2', op = .3) {
  if (!puffTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,.9)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = .32; for (let i = 0; i < 13; i++) { const x = 14 + rnd() * 36, y = 14 + rnd() * 36, R = 9 + rnd() * 12, k = g.createRadialGradient(x, y, 0, x, y, R); k.addColorStop(0, 'rgba(255,255,255,.95)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, 64, 64); } puffTex = new T3.CanvasTexture(c); }
  const g = new T3.Group(); for (let i = 0; i < n; i++) { const s = new T3.Sprite(new T3.SpriteMaterial({ map: puffTex, color: col, transparent: true, opacity: op, depthWrite: false })); s.material.rotation = rnd() * 6; s.userData = { o: i / n, op }; g.add(s); } return g;
}

/* ---------- כלים ---------- */
// צורת סיבוב: פרופיל [רדיוס, גובה]
const lathe = (w, m, x, y, z, pts, n = 20, uv = 1) => { const g = new T3.LatheGeometry(pts.map(p => new T3.Vector2(...p)), n), U1 = g.attributes.uv; for (let i = 0; i < U1.count; i++) U1.setXY(i, U1.getX(i) * uv * 2, U1.getY(i) * uv); w.geo(m, g, x, y, z); };
function menorah(w, x, y, z, steps = 0) { // 18 טפחים = 3 אמות. הנרות לרוחב הבית, מצפון לדרום (רמב"ם בית הבחירה ג)
  const t = 1 / 6, at = (d, h) => [x, y + h * t, z - d], G = M.gold, mt = (g) => w.mat(G, g, new T3.Matrix4());
  for (let i = 0; i < 3; i++) { const a = i * 2.094, c = Math.cos(a), s = Math.sin(a); mt(new T3.TubeGeometry(new T3.CatmullRomCurve3([[.1, .5], [.3, .4], [.42, .2], [.52, .08]].map(([q, h]) => new T3.Vector3(x + c * q, y + h, z + s * q))), 10, .07, 8)); w.geo(G, new T3.SphereGeometry(.115, 14, 10), x + c * .55, y + .07, z + s * .55, 0, 0, 0, 1, .62, 1); } // שלוש רגליים
  lathe(w, G, x, y, z, [[.02, .2], [.2, .22], [.33, .3], [.34, .35], [.2, .42], [.13, .52], [.1, .62], [.075, .72]], 28);
  w.cyl(G, x, y + .5, y + 17.9 * t, z, .085, .07, 16);
  const cup = (d, h, k = 1) => { const p = at(d, h); lathe(w, G, ...p, [[.05, -.06], [.075, -.04], [.095, .01], [.118, .045], [.112, .055], [.07, .02]].map(q => [q[0] * k, q[1]]), 16); }, knob = (d, h, r = .105) => { const p = at(d, h); w.geo(G, new T3.SphereGeometry(r, 16, 12), ...p, 0, 0, 0, 1, .8, 1); }, flo = (d, h, k = 1) => { const p = at(d, h), n = 8, g = new T3.SphereGeometry(1, 8, 6); lathe(w, G, ...p, [[.05, -.03], [.09, 0], [.05, .03]], 14); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; w.geo(G, g, p[0] + Math.cos(a) * .105 * k, p[1] + .022, p[2] - Math.sin(a) * .105 * k, a, 0, .45, .06 * k, .016, .034 * k); } };
  flo(0, 3.6, 1.15); cup(0, 5.2, 1.15); knob(0, 5.9, .125); flo(0, 6.7, 1.1);
  [[8.5, 6], [10.5, 4], [12.5, 2]].forEach(([h, rx]) => { knob(0, h, .13); for (const sg of [-1, 1]) { const pts = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * PI / 2; pts.push(new T3.Vector3(...at(sg * rx * t * Math.sin(a), h + (15 - h) * (1 - Math.cos(a))))); } mt(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts), 24, .062, 10)); } });
  const lamps = []; for (let i = -3; i <= 3; i++) { const d = i * 2 * t; w.rod(G, at(d, 14.9), at(d, 18), .055, 10); cup(d, 15.2); cup(d, 15.85); cup(d, 16.5); knob(d, 17); flo(d, 17.5); const p = at(d, 18); lathe(w, G, ...p, [[.03, -.03], [.09, 0], [.135, .06], [.14, .095], [.12, .09], [.05, .05]], 18); if (i) w.rod(G, [p[0], p[1] + .07, p[2]], at(d - Math.sign(i) * .17, 18.55), .03, 8); lamps.push(flame(w, p[0], p[1] + .07, p[2] + Math.sign(i) * .09, .32, 'lamp')); } // פי כל נר אל האמצעי
  if (steps) for (let i = 0; i < 3; i++) w.box(M.marble, x + .75 + .42 * i, x + .75 + .42 * (i + 1), y, y + .28 * (3 - i), z - .8, z + .8); // אבן ובה שלוש מעלות
  w.boxes.push([x - .35, x + .35, y, y + 3, z - 1.05, z + 1.05]); w.lamps = lamps;
}
// חלה בצורת תיבה פרוצה: תחתית ושתי דפנות מקופלות, קצוות מעוגלים
let loafG; const loafGeo = () => { if (loafG) return loafG; const p = new T3.Shape(), a = .47, b = .37, h = .23, f = .075, r = .07; p.moveTo(-a + r, 0); p.lineTo(a - r, 0); p.quadraticCurveTo(a, 0, a, r); p.lineTo(a, h - .03); p.quadraticCurveTo(a - .05, h + .02, b, h - .03); p.lineTo(b, f + .05); p.quadraticCurveTo(b, f, b - .06, f); p.lineTo(-b + .06, f); p.quadraticCurveTo(-b, f, -b, f + .05); p.lineTo(-b, h - .03); p.quadraticCurveTo(-a + .05, h + .02, -a, h - .03); p.lineTo(-a, r); p.quadraticCurveTo(-a, 0, -a + r, 0); loafG = new T3.ExtrudeGeometry(p, { depth: .74, bevelEnabled: true, bevelSize: .015, bevelThickness: .025, bevelSegments: 2, curveSegments: 5 }); loafG.translate(0, .015, -.37); return loafG; };
function shulchan(w, x, y, z) {
  const G = M.gold; w.box(M.plate, x - .94, x + .94, y + 1.38, y + 1.44, z - .44, z + .44); w.box(G, x - 1, x + 1, y + 1.4, y + 1.5, z - .5, z + .5, false); w.box(M.plate, x - .92, x + .92, y + 1.17, y + 1.38, z - .42, z + .42, false); w.box(G, x - .97, x + .97, y + 1.13, y + 1.18, z - .47, z + .47, false);
  for (const a of [-.88, .88]) for (const b of [-.4, .4]) { lathe(w, G, x + a, y, z + b, [[.02, 0], [.1, .01], [.11, .07], [.06, .13], [.05, .2], [.075, .55], [.085, .75], [.06, .95], [.1, 1], [.1, 1.06], [.07, 1.1], [.07, 1.18]], 14); w.geo(G, new T3.TorusGeometry(.085, .026, 8, 16), x + a, y + 1.08, z + b * 1.32, PI / 2); } // רגליים, וטבעות לבדים
  for (const b of [-.53, .53]) { w.rod(G, [x - 1.7, y + 1.08, z + b], [x + 1.7, y + 1.08, z + b], .05, 12); for (const e of [-1.7, 1.7]) w.sph(G, x + e, y + 1.08, z + b, .07, 10); }
  const cr = new T3.ConeGeometry(.032, .1, 6); for (let i = 0; i < 25; i++) for (const b of [-.49, .49]) w.geo(G, cr, x - .98 + i * .0817, y + 1.55, z + b); for (let i = 1; i < 12; i++) for (const a of [-.98, .98]) w.geo(G, cr, x + a, y + 1.55, z - .49 + i * .0817); // זר זהב סביב
  for (const a of [-.48, .48]) for (const b of [-.6, .6]) { w.box(G, x + a - .035, x + a + .035, y, y + 3.38, z + b - .035, z + b + .035, false); w.sph(G, x + a, y + 3.42, z + b, .065, 12); w.box(G, x + a - .07, x + a + .07, y, y + .08, z + b - .06, z + b + .06, false); } // ארבעה סניפים
  for (const a of [-.48, .48]) for (let k = 0; k < 6; k++) { // שש בכל מערכת
    const h = y + 1.52 + k * .3; if (k) for (const q of [-.25, 0, .25]) w.rod(G, [x + a + q, h - .022, z - .6], [x + a + q, h - .022, z + .6], .02, 8);
    w.geo(M.loaf, loafGeo(), x + a, h, z, PI / 2);
  }
  for (const a of [-.48, .48]) { lathe(w, G, x + a, y + 3.3, z, [[.02, 0], [.08, .01], [.16, .09], [.18, .14], [.15, .13], [.02, .1]], 18); w.sph(M.salt, x + a, y + 3.4, z, .12, 10); }
}
function goldAltar(w, x, y, z) { const G = M.gold; w.box(M.plate, x - .5, x + .5, y, y + 1.85, z - .5, z + .5); w.box(G, x - .57, x + .57, y + 1.7, y + 1.8, z - .57, z + .57, false); for (const a of [-.4, .4]) for (const b of [-.4, .4]) w.box(G, x + a - .1, x + a + .1, y + 1.85, y + 2, z + b - .1, z + b + .1, false); w.box(M.dark, x - .3, x + .3, y + 1.85, y + 1.87, z - .3, z + .3, false); for (let i = 0; i < 9; i++) w.sph(M.ember, x - .2 + rnd() * .4, y + 1.88, z - .2 + rnd() * .4, .05, 6); for (const b of [-.62, .62]) w.rod(G, [x - 1.3, y + 1.6, z + b], [x + 1.3, y + 1.6, z + b], .04); }
function ark(w, x, y, z) { // אורך הארון צפון-דרום, הבדים מזרח-מערב כלפי הפרוכת
  const G = M.gold; w.box(M.plate, x - .75, x + .75, y + .12, y + 1.5, z - 1.25, z + 1.25); for (const a of [-.68, .68]) for (const b of [-1.18, 1.18]) w.box(G, x + a - .1, x + a + .1, y, y + .16, z + b - .1, z + b + .1, false);
  w.box(G, x - .8, x + .8, y + 1.5, y + 1.66, z - 1.3, z + 1.3, false); for (let i = 0; i < 22; i++) for (const a of [-.8, .8]) w.sph(G, x + a, y + 1.7, z - 1.27 + i * .121, .045, 6); for (let i = 0; i < 13; i++) for (const b of [-1.3, 1.3]) w.sph(G, x - .75 + i * .125, y + 1.7, z + b, .045, 6);
  for (const b of [-1.42, 1.42]) { w.rod(G, [x - 5, y + .5, z + b], [x + 5, y + .5, z + b], .07, 10); for (const a of [-.6, .6]) w.geo(G, new T3.TorusGeometry(.12, .035, 8, 14), x + a, y + .5, z + b, PI / 2); }
  for (const s of [-1, 1]) { // כרוב: פניו אל אחיו, כנפיו סוככות למעלה
    const zz = z + s * .95; w.cyl(G, x, y + 1.64, y + 2.4, zz, .24, .13, 12); w.sph(G, x, y + 2.55, zz - s * .04, .16, 14); w.sph(G, x, y + 2.62, zz + s * .02, .17, 10);
    for (const a of [-1, 1]) { w.rod(G, [x + a * .12, y + 2.3, zz], [x + a * .2, y + 2.0, zz - s * .3], .045); for (let f = 0; f < 7; f++) { const L = 1.02 - f * .1; w.geo(G, new T3.SphereGeometry(1, 8, 6), x + a * (.2 + f * .035), y + 2.98 - f * .1, zz - s * L * .42, 0, s * (.18 + f * .05), 0, .045, .075, L * .52); } w.rod(G, [x + a * .08, y + 2.3, zz + s * .08], [x + a * .2, y + 2.95, zz + s * .06], .05); }
  }
}
function kiyor(w, x, y, z, taps, r = 1.2) { const C = M.copper, B = y + 1.15, ring = (h, R, k) => w.geo(C, new T3.TorusGeometry(R, k, 10, 48), x, h, z, 0, PI / 2); // כן וקערה, וברזים בגובה הידיים
  lathe(w, C, x, y, z, [[.02, 0], [r * .92, 0], [r * .92, .1], [r * .8, .16], [r * .78, .26], [r * .5, .36], [r * .3, .52], [r * .25, .72], [r * .32, .88], [r * .46, 1.05], [r * .5, 1.2]], 40, r * 2); ring(y + .8, r * .29, .05);
  lathe(w, C, x, B, z, [[r * .3, 0], [r * .62, .07], [r * .88, .28], [r * 1, .62], [r * .99, .95], [r * .92, 1.22], [r * .93, 1.32], [r * 1.05, 1.42], [r * 1.06, 1.47], [r * .97, 1.48], [r * .9, 1.36], [r * .88, 1]], 48, r * 2); ring(B + 1.46, r * 1.03, .05); ring(B + 1.14, r * .95, .035); ring(B + .38, r * .93, .035);
  w.geo(M.water, new T3.CircleGeometry(r * .92, 40), x, B + 1.4, z, 0, -PI / 2); w.boxes.push([x - r * .8, x + r * .8, y, y + 3, z - r * .8, z + r * .8]);
  for (let i = 0; i < taps; i++) { const a = i / taps * 2 * PI + .26, c = Math.cos(a), s = Math.sin(a), p = (q, h) => [x + c * r * q, B + h, z + s * r * q], e = .2 / r; w.sph(C, ...p(.99, .5), .1, 12); w.rod(C, p(.97, .5), p(1 + e, .47), .055, 10); w.sph(C, ...p(1 + e, .47), .062, 10); w.rod(C, p(1 + e, .47), p(1 + e, .28), .045, 10); w.rod(M.gold, p(1 + e * .55, .5), p(1 + e * .55, .66), .02, 6); const h = p(1 + e * .55, .67); w.rod(M.gold, [h[0] - s * .09, h[1], h[2] + c * .09], [h[0] + s * .09, h[1], h[2] - c * .09], .025, 6); } }
function woodpile(w, x, y, z, a, b, h, fl) { for (let i = 0; i < h; i++) for (let k = 0; k < 5; k++) i % 2 ? w.rod(M.wood, [x - a, y + .3 + i * .5, z - b + k * b / 2], [x + a, y + .3 + i * .5, z - b + k * b / 2], .24, 6) : w.rod(M.wood, [x - a + k * a / 2, y + .3 + i * .5, z - b], [x - a + k * a / 2, y + .3 + i * .5, z + b], .24, 6); for (let i = 0; i < fl; i++) flame(w, x + (rnd() - .5) * a * 1.5, y + h * .35, z + (rnd() - .5) * b * 1.5, 1.8 + rnd() * a * .55); if (fl > 3) sparks(w, x, y + h * .4, z, a * .6, 9, fl * 7); for (let i = 0; i < fl * 4; i++) w.sph(M.ember, x + (rnd() - .5) * a * 1.7, y + .25 + rnd() * h * .3, z + (rnd() - .5) * b * 1.7, .07 + rnd() * .09, 6); }

/* ---------- דמויות ובעלי חיים ---------- */
function setHold(k, what) {
  const h = k.userData.hold; if (k.userData.held === what) return; k.userData.held = what; h.clear(); const a = (m, g, x = 0, y = 0, z = 0, r = 0) => { const q = new T3.Mesh(g, m); q.position.set(x, y, z); q.rotation.x = r; q.castShadow = true; h.add(q); return q; }, C = (a1, b, c, n = 12) => new T3.CylinderGeometry(a1, b, c, n), B = (x, y, z) => new T3.BoxGeometry(x, y, z);
  ({ jar() { a(M.gold, new T3.SphereGeometry(.17, 12, 10), 0, .05); a(M.gold, C(.07, .06, .22), 0, .24); a(M.gold, new T3.TorusGeometry(.1, .02, 6, 12), 0, .14, .17); }, pan() { a(M.gold, B(.42, .1, .42), 0, 0, .1); a(M.gold, C(.03, .03, .6), 0, 0, -.35, PI / 2); for (let i = 0; i < 9; i++) a(M.ember, new T3.SphereGeometry(.06, 6, 5), (i % 3 - 1) * .11, .08, (i / 3 | 0) * .11); }, loaf() { a(M.loaf, loafGeo()).rotation.y = PI / 2; }, bowl() { a(M.gold, C(.24, .1, .22, 16)); }, cup() { a(M.gold, C(.14, .08, .28, 14)); }, flask() { a(M.gold, C(.11, .15, .35, 14)); a(M.gold, C(.045, .05, .22), 0, .28); }, torch() { a(M.wood, C(.035, .045, .8), 0, 0, 0); const f = flame({ g: h, flames: [] }, 0, .35, 0, .5); f.userData.free = 1; }, limb() { a(M.brown, C(.12, .17, .75), 0, 0, 0).rotation.z = PI / 2; }, scroll() { for (const s of [-.27, .27]) { a(M.linen, C(.09, .09, .6), s, .05, 0); a(M.wood, C(.03, .03, .85), s, .05, 0); } a(M.linen, B(.5, .55, .02), 0, .05, .02); }, lots() { for (const s of [-.28, .28]) a(M.gold, B(.14, .18, .04), s, .05, 0); }, dove() { const w = M.wool; a(w, new T3.SphereGeometry(.12, 10, 8)).scale.set(.8, .8, 1.5); a(w, new T3.SphereGeometry(.07, 8, 6), 0, .1, .15); }, harp() { const t = a(M.wood, new T3.TorusGeometry(.35, .045, 6, 16, PI * 1.2), 0, .15, 0); t.rotation.z = 2.2; for (let i = -3; i <= 3; i++) a(M.gold, C(.006, .006, .6, 4), i * .07, .1, 0); }, trumpet() { const q = a(M.silver, C(.12, .025, 1.1, 14), 0, .1, .2); q.rotation.x = PI / 2 - .3; } })[what]?.();
}
function animal(kind) {
  figMats(); const [coat, s, wool] = { lamb: [M.fleece, .62, 1], ram: [M.fleece, .85, 1], goat: [M.fur, .8, 0], goat2: [M.fur, .8, 0], bull: [M.furB, 1.5, 0] }[kind], bull = kind === 'bull', g = new T3.Group(), skin = wool ? M.linen : coat;
  const a = (m, ge, x, y, z, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0) => { const q = new T3.Mesh(ge, m); q.position.set(x * s, y * s, z * s); q.scale.set(sx * s, sy * s, sz * s); q.rotation.set(rx, 0, rz); q.castShadow = q.receiveShadow = true; g.add(q); return q; }, B = new T3.SphereGeometry(1, 20, 14);
  const lump = (x, y, z) => wool ? 1 + .06 * Math.sin(x * 13 + z * 5) * Math.sin(y * 14 + x * 3) * Math.sin(z * 15) : 1; // גוף אחד רציף: כתפיים, גב, בטן וירך
  a(coat, shape(40, (x, y, z) => { const f = lump(x, y, z), w = .37 + .05 * gau(z - .55, .4) + .04 * gau(z + .6, .35); return [x * w * f, y * (.4 + (bull ? .06 * sst(.1, .8, z) : 0)) * f + (y > 0 ? -.035 * gau(z, .4) : -.05 * gau(z - .1, .5)), z * .92 * f]; }), 0, 1.18, 0);
  a(coat, new T3.CylinderGeometry(wool ? .22 : .15, bull ? .33 : .27, .75, 18), 0, 1.5, .88, 1, 1, 1, .72); a(coat, B, 0, 1.76, 1.1, wool ? .2 : .16, wool ? .19 : .165, .21); a(skin, new T3.CylinderGeometry(.085, .15, .4, 16), 0, 1.68, 1.33, bull ? 1.25 : 1, 1, 1, 1.95); a(skin, B, 0, 1.615, 1.5, bull ? .125 : .088, .08, .075); for (const x of [-1, 1]) a(M.dark, B, x * .035, 1.63, 1.57, .014, .012, .012);
  for (const x of [-1, 1]) { for (const z of [-.58, .55]) { a(coat, B, x * .2, .95, z, .14, .3, .2); a(skin, new T3.CylinderGeometry(.075, .045, .7, 12), x * .2, .46, z + (z < 0 ? -.03 : .02), 1, 1, 1, z < 0 ? .08 : 0); a(M.dark, new T3.CylinderGeometry(.05, .065, .12, 12), x * .2, .06, z + (z < 0 ? -.05 : .02)); }
    a(skin, B, x * .25, 1.82, 1.02, .15, .035, .075, 0, -x * .45); a(M.dark, B, x * .135, 1.81, 1.23, .028); a(M.linen, B, x * .152, 1.82, 1.245, .007);
    if (kind === 'ram') a(M.bread, new T3.TorusGeometry(.17, .06, 10, 22, 4.7), x * .24, 1.86, 1.02).rotation.y = PI / 2; else if (kind !== 'lamb') { const p = [], e = bull ? [[.12, 1.93, 1.02], [.34, 1.98, 1.04], [.46, 2.16, 1.12]] : [[.07, 1.9, 1.05], [.1, 2.16, .96], [.2, 2.36, .74]]; e.forEach(v => p.push(new T3.Vector3(v[0] * x, v[1], v[2]))); const c = new T3.CatmullRomCurve3(p), t = new T3.TubeGeometry(c, 14, .052, 10), P = t.attributes.position; for (let i = 0; i <= 14; i++) { const o = c.getPointAt(i / 14), k = 1 - i / 14 * .85; for (let j = 0; j <= 10; j++) { const n = i * 11 + j; P.setXYZ(n, o.x + (P.getX(n) - o.x) * k, o.y + (P.getY(n) - o.y) * k, o.z + (P.getZ(n) - o.z) * k); } } t.computeVertexNormals(); a(M.bread, t, 0, 0, 0); } }
  if (!wool && !bull) a(M.hair3, new T3.ConeGeometry(.05, .24, 10), 0, 1.44, 1.42, 1, 1, 1, PI); a(coat, B, 0, bull ? .95 : 1.25, -.95, .05, bull ? .5 : .16, .06); const y = a(M.red, new T3.TorusGeometry(.15, .045, 10, 20), 0, 1.98, 1.02); y.rotation.x = PI / 2; y.visible = false; g.userData.yarn = y; return g;
}

// עצי זית וברוש על ההרים, השלמה. עץ אחד משוכפל, ולכן כמעט בלי עומס
function trees(w) {
  let s = 11; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, hill = w.b.get(M.hill), ray = new T3.Raycaster(), g0 = new T3.BufferGeometry(); g0.setAttribute('position', new T3.Float32BufferAttribute(hill.p, 3)); g0.setIndex(hill.i); const land = new T3.Mesh(g0, new T3.MeshBasicMaterial({ side: 2 }));
  const kind = (parts) => { const P = [], N = [], C = [], c = new T3.Color(); for (const [col, g, x, y, z, a, b, d, rough] of parts) { const q = g.index ? g.toNonIndexed() : g, p = q.attributes.position; for (let i = 0; i < p.count; i++) { const f = 1 + rough * Math.sin(p.getX(i) * 7 + x) * Math.sin(p.getY(i) * 6 + y * 3) * Math.cos(p.getZ(i) * 8), X = p.getX(i) * f, Y = p.getY(i) * f, Z = p.getZ(i) * f, l = Math.hypot(X, Y, Z) || 1; P.push(x + X * a, y + Y * b, z + Z * d); N.push(X / l, Y / l, Z / l); c.set(col).multiplyScalar(rough ? .62 + .5 * (Y + 1) / 2 + .12 * Math.sin(X * 19 + Z * 23) : 1); C.push(c.r, c.g, c.b); } } const g = new T3.BufferGeometry(); for (const [n, v] of [['position', P], ['normal', N], ['color', C]]) g.setAttribute(n, new T3.Float32BufferAttribute(v, 3)); return g; };
  const ball = () => new T3.IcosahedronGeometry(1, 2), trunk = (h) => ['#5b4a36', new T3.CylinderGeometry(.3, .5, h, 6), 0, h / 2 - .8, 0, 1, 1, 1, 0], olive = '#6f7a4e', cyp = '#3d5233';
  for (const [g, n, size] of [[kind([trunk(5), [olive, ball(), 0, 6.2, 0, 3.4, 2.5, 3.2, .3], [olive, ball(), 2.1, 5.2, 1, 2.3, 1.8, 2.2, .3], [olive, ball(), -1.9, 5.4, -1.2, 2.4, 1.9, 2.4, .3]]), 1500, 1], [kind([trunk(3), [cyp, ball(), 0, 9, 0, 1.7, 8, 1.7, .22]]), 260, 1]]) {
    const m = new T3.InstancedMesh(g, M.tree, n), o = new T3.Object3D(); let i = 0; for (let t = 0; i < n && t < n * 6; t++) { const grove = Math.floor(R() * 60) * 2.399, a = grove + (R() + R() - 1) * .28, r = 350 + 560 * R() ** 1.4, x = -5 + Math.cos(a) * r, z = 87 - Math.sin(a) * r; ray.set(new T3.Vector3(x, 500, z), new T3.Vector3(0, -1, 0)); if (Math.abs(x + 5) < 262 && Math.abs(z - 87.5) < 262) continue; const h = ray.intersectObject(land)[0]; if (!h) continue; o.position.set(x, h.point.y - .3, z); o.rotation.y = R() * 6; const k = size * (.75 + R() * .7); o.scale.set(k, k * (.85 + R() * .3), k); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i++, new T3.Color().setHSL(.2 + R() * .06, .12, .78 + R() * .2)); }
    m.count = i; m.frustumCulled = false; w.g.add(m);
  }
}

/* ================= המקדש ================= */
function buildTemple() {
  const w = new World(), { stone, pave, floor, wave, marble, plate, gold, copper, lime, wood, linen } = M;
  const P = [-255, 245], Q = [-162.5, 337.5];
  // סביבה והר הבית
  w.box(pave, P[0], P[1], -30, -16, Q[0], Q[1]);
  for (const [a, h] of [[0, 1]]) { const g = new T3.RingGeometry(330, 1500, 90, 9), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y); p.setZ(i, -42 + Math.min(1, (r - 330) / 300) * (30 + 34 * Math.sin(Math.atan2(y, x) * 5 + 1) + 22 * Math.sin(Math.atan2(y, x) * 11)) + (x > 380 ? 26 : 0)); } g.computeVertexNormals(); w.geo(M.hill, g, -5, 0, 87, 0, -PI / 2); }
  trees(w);
  w.wall(stone, 'x', P[0] - 5, P[1] + 5, -44, 4, Q[0] - 5, Q[0], [[-20, 10, 4, -16]]); w.wall(stone, 'x', P[0] - 5, P[1] + 5, -44, 4, Q[1], Q[1] + 5, [[-40, 10, 4, -16], [40, 10, 4, -16]]);
  w.wall(stone, 'z', Q[0], Q[1], -44, 4, P[0] - 5, P[0], [[0, 10, 4, -16]]); w.wall(stone, 'z', Q[0], Q[1], -44, -6, P[1], P[1] + 5, [[0, 10, -6, -16]]);
  for (const x of [-20]) w.box(wood, x - 5, x + 5, -16, 4, Q[0] - 3, Q[0] - 2); for (const x of [-40, 40]) w.box(plate, x - 5, x + 5, -16, 4, Q[1] + 2, Q[1] + 3); w.box(plate, P[0] - 3, P[0] - 2, -16, 4, -5, 5); w.box(plate, P[1] + 2, P[1] + 3, -16, -6, -5, 5);
  for (let i = 0; i < 90; i++) { const s = i % 4, x = s < 2 ? P[0] + rnd() * 500 : (s === 2 ? P[0] - 2.5 : P[1] + 2.5), z = s < 2 ? (s ? Q[0] - 2.5 : Q[1] + 2.5) : Q[0] + rnd() * 500, y = s === 3 ? -6 : 4; w.box(stone, x - 1.2, x + 1.2, y, y + 2, z - 1.2, z + 1.2, false); }
  // סורג עם פתחים
  const sorg = (ax, a0, a1, c, gaps = []) => { w.wall(null, ax, a0, a1, -16, -14.33, c - .15, c + .15, gaps); for (let a = a0; a <= a1; a += 1) { if (gaps.some(g => Math.abs(a - g[0]) < g[1] / 2)) continue; const q = ax === 'x' ? [a, c] : [c, a]; w.box(marble, q[0] - .13, q[0] + .13, -16, -14.5, q[1] - .13, q[1] + .13, false); } let p = a0; for (const g of [...gaps, [a1, 0]]) { const e = g[0] - g[1] / 2; ax === 'x' ? w.box(marble, p, e, -14.55, -14.33, c - .18, c + .18, false) : w.box(marble, c - .18, c + .18, -14.55, -14.33, p, e, false); p = g[0] + g[1] / 2; } };
  sorg('z', -124, 110, 159, [[0, 12, -14]]); sorg('z', -124, 110, -204); sorg('x', -204, 159, -124, [[-20, 12, -14]]); sorg('x', -204, 159, 110, [[0, 12, -14]]);
  // עזרת נשים
  w.box(pave, 5, 145, -30, -10, -72.5, 72.5); for (let i = 0; i < 12; i++) w.box(marble, 145, 151 - i * .5, -16, -15.5 + i * .5, -10, 10);
  w.wall(stone, 'z', -72.5, 72.5, -10, 14, 140, 145, [[0, 10, 10]]); for (const s of [-1, 1]) { w.box(null, 138, 142.6, -10, 10, s * 5.5 - .3, s * 5.5 + .3); w.wall(stone, 'x', 5, 140, -10, 14, s > 0 ? 67.5 : -72.5, s > 0 ? 72.5 : -67.5); }
  for (const [x0, x1, dx] of [[100, 140, 108], [5, 45, 38]]) for (const s of [-1, 1]) { const zi = s * 27.5, zo = s * 67.5, d = [dx, 10, 8]; // ארבע לשכות קטורות
    w.wall(stone, 'x', x0, x1, -10, 8, s > 0 ? 27.5 : -30, s > 0 ? 30 : -27.5, [[(x0 + x1) / 2, 8, 4]]); const xw = x0 === 5 ? 42.5 : 100; w.box(stone, xw, xw + 2.5, -10, 8, Math.min(zi, zo), Math.max(zi, zo)); }
  // דלתות השער המזרחי על ציר, כדי שייפתחו בתחילת המשחק
  w.gate = [-1, 1].map(s => { const pv = new T3.Group(); pv.position.set(142.6, 0, s * 5); const leaf = (m, x, h, d, y, z) => { const g = new T3.BoxGeometry(x, h, d), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * d, u.getY(i) * h); const q = new T3.Mesh(g, m); q.position.set(0, y, z); q.castShadow = q.receiveShadow = true; pv.add(q); }; leaf(plate, .4, 20, 4.96, 0, -s * 2.5); for (let i = 0; i < 4; i++) leaf(gold, .62, 3.9, 3.8, -7.4 + i * 4.9, -s * 2.5); const r = new T3.Mesh(new T3.TorusGeometry(.55, .11, 8, 20), gold); r.position.set(.5, -5.2, -s * 4.2); r.rotation.y = PI / 2; pv.add(r); pv.userData.s = s; w.g.add(pv); return pv; });
  w.setGate = (f) => w.gate.forEach(p => p.rotation.y = -p.userData.s * f * PI / 2 * .97); w.setGate(1);
  // תכולת הלשכות
  for (const [x, z] of [[115, 48], [122, 55], [128, 45]]) { w.cyl(copper, x, -9.2, -7.4, z, 1.2, 1.4, 18, true); for (let i = 0; i < 3; i++) w.rod(M.iron, [x + Math.cos(i * 2.1), -10, z + Math.sin(i * 2.1)], [x + Math.cos(i * 2.1), -9, z + Math.sin(i * 2.1)], .09); flame(w, x, -10, z, 1); }
  for (let i = 0; i < 60; i++) { const r = i % 3, x = 108 + (i / 3 | 0) % 5 * 5.2, z = -40 - ((i / 15 | 0) * 6); w.rod(wood, [x - 2, -9.7 + r * .55, z + (i % 2) * .6], [x + 2, -9.7 + r * .55, z + (i % 2) * .6], .3, 7); }
  w.box(marble, 18, 32, -10, -9, -56, -44); w.box(M.water, 19, 31, -9, -8.95, -55, -45, false); for (let i = 0; i < 26; i++) w.cyl(M.clay, 14 + i % 9 * 2.6, -10, -7.8, 46 + (i / 9 | 0) * 3.4, .5, .7, 12, true);
  // גזוזטרה
  for (const s of [-1, 1]) { const z = s * 24; w.box(wood, 45, 100, 1, 1.5, s > 0 ? 62 : -67.5, s > 0 ? 67.5 : -62); for (let x = 48; x <= 98; x += 10) { w.rod(wood, [x, -10, s * 62.4], [x, 1, s * 62.4], .4); } w.box(wood, 45, 100, 1.5, 4, s * 62.2 - .15, s * 62.2 + .15); }
  // מנורות הזהב הגבוהות: 50 אמה, 4 ספלים וסולם
  for (const x of [58, 88]) for (const z of [-19, 19]) { w.cyl(gold, x, -10, -8.6, z, 2.2, 1.4, 20, true); w.cyl(gold, x, -8.6, 38, z, .55, .32, 14, true); for (let y = 0; y < 5; y++) w.sph(gold, x, -4 + y * 9, z, .8); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4, c = Math.cos(a) * 2.6, s = Math.sin(a) * 2.6; w.rod(gold, [x, 36.5, z], [x + c, 38.6, z + s], .17); w.cyl(gold, x + c, 38.5, 40, z + s, .4, 1.15, 16); flame(w, x + c, 39.9, z + s, 3, 'big'); } for (const o of [-.5, .5]) w.rod(wood, [x + 5, -10, z + o], [x + .9, 38, z + o], .09, 6); for (let k = 0; k < 46; k++) { const f = k / 46; w.rod(wood, [x + 5 - 4.1 * f, -10 + 48 * f, z - .5], [x + 5 - 4.1 * f, -10 + 48 * f, z + .5], .06, 5); } }
  for (let i = 0; i < 13; i++) { const x = 66 + i * 2.6; w.box(wood, x - .7, x + .7, -10, -8.6, -26.2, -24.8); w.cyl(copper, x, -8.6, -7, -25.5, .55, .16, 14); }
  // ט"ו מעלות כחצי גורן
  for (let i = 0; i < 15; i++) { const r = 16 - i * .5, y1 = -9.5 + i * .5; w.geo(i % 2 ? marble : stone, new T3.CylinderGeometry(r, r, .5, 48, 1, false, 0, PI), 5, y1 - .25, 0); }
  w.fns.push((x, z) => { const d = Math.hypot(x - 5, z); return x >= 4.9 && d < 16 ? Math.min(-2.5, -10 + Math.ceil((16 - d) / .5) * .5) : null; });
  for (const s of [-1, 1]) for (const z of [21, 25]) w.box(wood, 4.8, 5.15, -10, -5, s * z - 1.6, s * z + 1.6, false);
  // במות העזרה
  w.box(pave, -11, 5, -30, -2.5, -72.5, 72.5); w.box(pave, -192, -14, -30, 0, -72.5, 72.5); w.box(marble, -12, -11, -30, -1.5, -67.5, 67.5); w.box(marble, -13, -12, -30, -1, -67.5, 67.5); w.box(marble, -13.6, -13, -30, -.5, -67.5, 67.5); w.box(marble, -14, -13.6, -30, 0, -67.5, 67.5);
  for (let z = -66; z <= 66; z += 3) if (Math.abs(z) > 7) w.box(wood, -11.6, -11.2, -1.5, -.6, z - .2, z + .2, false);
  // קיר ניקנור
  w.wall(stone, 'z', -72.5, 72.5, -2.5, 23, 0, 5, [[0, 10, 17.5], [-10, 3, 4], [10, 3, 4]]); for (const s of [-1, 1]) { w.box(copper, -4.8, .2, -2.5, 17.5, s * 5.4 - .25, s * 5.4 + .25); w.box(copper, 2, 2.4, -2.5, 4, s * 10 - 1.5, s * 10 + 1.5); for (let y = 0; y < 5; y++) for (let k = 0; k < 2; k++) w.box(gold, -4.2 + k * 2.2, -2.6 + k * 2.2, -1 + y * 3.6, 1.6 + y * 3.6, s * 5.4 - .32, s * 5.4 + .32, false); }
  w.box(copper, -.4, 5.3, 17.5, 18.4, -6, 6, false);
  // חומות העזרה ושעריה
  const gN = [-165, -100, -84, -5.6], gS = [-165, -145, -125, -65], dN = [-130, -63, -37, -17.5], dS = [-105, -42, -20], H = 30, op = (a) => a.map(x => [x, 10, 20]);
  w.wall(stone, 'x', -192, 0, -.01, H, -72.5, -67.5, op([...gN, ...dN])); w.wall(stone, 'x', -192, 0, -.01, H, 67.5, 72.5, op([...gS, ...dS])); w.box(stone, -11, 0, -2.5, 0, -72.5, -67.5); w.box(stone, -11, 0, -2.5, 0, 67.5, 72.5);
  w.wall(stone, 'z', -67.5, 67.5, 0, H, -192, -187, [[-30, 10, 20], [30, 10, 20]]); for (const z of [-30, 30]) w.box(plate, -190, -189.6, 0, 20, z - 5, z + 5);
  const doorZ = (x, s) => { const z = s * 70; w.box(plate, x - 5, x + 5, 0, 20, z - .3, z + .3); w.box(M.iron, x - .06, x + .06, 0, 20, z - .36, z + .36, false); for (const d of [-1, 1]) w.geo(gold, new T3.TorusGeometry(.6, .12, 8, 18), x + d * .9, 7, z - s * .4); w.box(gold, x - 6, x + 6, 20, 21, s * 67.3 - .4, s * 67.3 + .4, false); for (let i = 0; i < 16; i++) w.box(marble, x - 5, x + 5, -16, -i, s > 0 ? 72.5 : -(73.5 + i), s > 0 ? 73.5 + i : -72.5); };
  gN.forEach(x => doorZ(x, -1)); gS.forEach(x => doorZ(x, 1)); for (const x of [...dN, ...dS]) w.box(wood, x - 5.6, x + 5.6, 20, 20.8, (dN.includes(x) ? -1 : 1) * 67.4 - .3, (dN.includes(x) ? -1 : 1) * 67.4 + .3, false);
  // לשכות
  const room = (x0, x1, s, dep, h = 24, roof = 1) => { const z0 = 72.5, z1 = 72.5 + dep, zz = (a, b) => s > 0 ? [a, b] : [-b, -a]; w.box(pave, x0 - 2, x1 + 2, -16, 0, ...zz(z0, z1 + 2)); w.box(stone, x0 - 2, x0, 0, h, ...zz(z0, z1)); w.box(stone, x1, x1 + 2, 0, h, ...zz(z0, z1)); w.wall(stone, 'x', x0 - 2, x1 + 2, 0, h, ...zz(z1, z1 + 2), [[(x0 + x1) / 2, 3, 18, 13]]); if (roof) w.box(stone, x0 - 2, x1 + 2, h, h + 2, ...zz(z0, z1 + 2)); for (const x of [x0 + .3, x1 - .3]) { const l = zz(z0 + dep / 2, 0)[s > 0 ? 0 : 1]; w.cyl(M.clay, x, 6, 6.3, l, .1, .28, 10); flame(w, x, 6.2, l, .6); } w.zones.push([x0 - 1, x1 + 1, 0, h, ...zz(z0 - 3, z1), 'room', (x0 + x1) / 2, 9, s * (z0 + dep / 2)]); };
  room(-150, -110, -1, 40, 24, 0); room(-76, -50, -1, 26); room(-46, -28, -1, 22); room(-25, -10, -1, 22); room(-115, -95, 1, 22); room(-52, -32, 1, 22); room(-28, -12, 1, 22);
  { // כיפת בית המוקד
    const sh = new T3.Shape(); sh.moveTo(-22, -21); sh.lineTo(22, -21); sh.lineTo(22, 21); sh.lineTo(-22, 21); const ho = new T3.Path(); ho.absarc(0, 0, 19, 0, 2 * PI); sh.holes.push(ho); w.geo(stone, new T3.ExtrudeGeometry(sh, { depth: 1.5, bevelEnabled: false, curveSegments: 24 }), -130, 25.5, -93.5, 0, PI / 2, 0, 1); const dm = new T3.SphereGeometry(19.2, 40, 16, 0, 2 * PI, 0, PI / 2); w.geo(stone, dm, -130, 25, -93); const di = dm.clone().scale(.97, .97, .97); di.index.array.reverse(); const nn = di.attributes.normal; for (let i = 0; i < nn.count * 3; i++) nn.array[i] *= -1; w.geo(marble, di, -130, 25, -93);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x0 = sx < 0 ? -150 : -119, z0 = sz < 0 ? -112.5 : -83; w.wall(stone, 'x', x0, x0 + 9, 0, 9, sz < 0 ? -103.5 : -84, sz < 0 ? -102.5 : -83, [[x0 + 4.5, 3.5, 6]]); if (sz > 0) { /* קיר דרומי הוא החומה */ } w.box(stone, sx < 0 ? -141 : -120, sx < 0 ? -140 : -119, 0, 9, sz < 0 ? -112.5 : -84, sz < 0 ? -102.5 : -72.5); }
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) w.box(marble, s < 0 ? -150 : -114 + i * 2, s < 0 ? -146 - i * 2 : -110, 0, 1.6 - i * .7 + (i ? .3 : 0), -101, -86); // רובדי אבן
    w.cyl(stone, -130, 0, .8, -93, 3.4, 3.2, 28, true); woodpile(w, -130, .7, -93, 1.8, 1.8, 3, 6); w.box(marble, -130.5, -129.5, 0, .06, -100.5, -99.5, false); w.geo(M.iron, new T3.TorusGeometry(.25, .05, 6, 14), -130, .1, -100, 0, PI / 2); w.box(M.red, -140, -120, 0, .03, -98.6, -98.3, false);
    for (let i = 0; i < 4; i++) { const a = animal('lamb'); a.position.set(-147 + i % 2 * 3.4, 0, -75.5 - (i / 2 | 0) * 4); a.rotation.y = i * 1.4; w.bake(a); } w.box(marble, -118, -112, 0, 1.7, -76, -74); for (let i = 0; i < 4; i++) w.geo(M.loaf, loafGeo(), -116.9 + i * 1.4, 1.7, -75, PI / 2); w.cyl(M.clay, -113, 0, 2.4, -80, 1.3, .9, 16, true); flame(w, -113, 1.9, -80, 1);
    for (let i = 0; i < 14; i++) w.box(lime, -117.5 + i % 4 * 1.7, -116.1 + i % 4 * 1.7, (i / 8 | 0) * 1, .9 + (i / 8 | 0), -111 + (i % 8 / 4 | 0) * 1.8, -109.6 + (i % 8 / 4 | 0) * 1.8, i < 8); for (let i = 0; i < 9; i++) w.box(marble, -149 + i * .9, -148 + i * .9, .01, .02 + (8 - i) * .12, -111, -106, false); w.box(M.dark, -142.5, -141.1, 0, .05, -111, -106, false);
  }
  // הגזית: חצי גורן
  for (let r = 0; r < 3; r++) for (let i = 0; i < 24 - r; i++) { const R = 11 - r * 2.2, a = PI + (i + .5) / (24 - r) * PI, x = -63 + Math.cos(a) * R, z = -85.5 + Math.sin(a) * R; w.geo(marble, new T3.BoxGeometry(1.1, .9 + (2 - r) * .5, 1), x, (.9 + (2 - r) * .5) / 2, z, -a + PI / 2); } w.box(M.red, -76, -50, 0, .03, -85.6, -85.3, false);
  for (let i = 0; i < 7; i++) { const a = PI + (i + 2) / 10 * PI, k = kohen('k', M['robe' + i % 4], { lo: 1 }); k.position.set(-63 + Math.cos(a) * 8.8, .55, -85.5 + Math.sin(a) * 8.8); k.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a)); w.bake(k); }
  // פרהדרין
  w.box(wood, -45, -39, 0, 1.1, -94, -90.5); w.box(linen, -44.8, -39.2, 1.1, 1.4, -93.8, -90.7, false); w.box(wood, -34, -29.5, 1.5, 1.7, -90, -87, false); for (const a of [-33.7, -29.8]) for (const b of [-89.7, -87.3]) w.box(wood, a - .1, a + .1, 0, 1.5, b - .1, b + .1, false); w.boxes.push([-34, -29.5, 0, 1.7, -90, -87]); w.rod(linen, [-32.6, 1.85, -88.5], [-30.8, 1.85, -88.5], .14);
  // גולה
  w.cyl(stone, -17.5, 0, 1.7, -84, 2.6, 2.6, 28, true); w.cyl(M.water, -17.5, 1.68, 1.72, -84, 2.1, 2.1, 24); for (const s of [-1, 1]) w.box(wood, -17.5 + s * 3 - .2, -17.5 + s * 3 + .2, 0, 6.6, -84.2, -83.8); w.rod(wood, [-20.6, 6, -84], [-14.4, 6, -84], .22); w.geo(wood, new T3.TorusGeometry(1.7, .14, 8, 28), -17.5, 6, -84, PI / 2); for (let i = 0; i < 4; i++) w.rod(wood, [-17.5, 6 + Math.sin(i * PI / 4) * 1.7, -84 + Math.cos(i * PI / 4) * 1.7], [-17.5, 6 - Math.sin(i * PI / 4) * 1.7, -84 - Math.cos(i * PI / 4) * 1.7], .07); w.rod(M.wool, [-17.5, 6, -82.3], [-17.5, 1.9, -83], .05); w.cyl(wood, -17.5, 1.6, 2.4, -83, .4, .5, 12); for (let i = 0; i < 6; i++) w.cyl(M.clay, -23.6 + i * 1.6, 0, 1.9, -93, .45, .6, 12, true);
  // מלח, פרווה, מדיחין
  for (const [x, z, r] of [[-110, 88, 3.4], [-100, 90, 2.8], [-105, 91, 2.2]]) { w.geo(M.salt, new T3.ConeGeometry(r, r * .75, 22), x, r * .37, z); w.boxes.push([x - r * .7, x + r * .7, 0, 2, z - r * .7, z + r * .7]); } for (let i = 0; i < 5; i++) { w.box(marble, -51 + i * 3.8, -48.6 + i * 3.8, 0, 1.5, 87, 91); w.box([M.brown, M.wool, M.rams, M.goats, M.wool][i], -50.8 + i * 3.8, -48.8 + i * 3.8, 1.5, 1.62, 86.6, 91.4, false); } for (const x of [-25, -20, -15]) { w.box(marble, x - 1.6, x + 1.6, 0, 1.6, 86, 90); w.box(M.water, x - 1.3, x + 1.3, 1.6, 1.62, 86.3, 89.7, false); }
  // גג הפרווה: מקווה וסדין
  w.box(marble, -48.5, -47.9, 26, 27, 84, 90); w.box(marble, -41.6, -41, 26, 27, 84, 90); w.box(marble, -48.5, -41, 26, 27, 89.4, 90); w.box(marble, -48.5, -41, 26, 26.3, 84, 84.4); w.box(M.water, -48, -41.5, 26, 26.7, 84.4, 89.4, false); for (const x of [-49.5, -40]) w.rod(wood, [x, 26, 82], [x, 31, 82], .12); w.cloth(linen, 'x', -49.4, -46.6, 26.2, 30.8, 82, .2, false); w.box(stone, -54, -30, 26, 28.4, 96, 96.5);
  // בית אבטינס מעל שער המים
  w.box(stone, -73, -57, 20.8, 22, 72.5, 96); w.wall(stone, 'x', -73, -57, 22, 34, 72.5, 73.5, [[-65, 5, 33.5, 30.5]]); w.wall(stone, 'x', -73, -57, 22, 34, 95, 96, [[-65, 5, 30, 26]]); w.box(stone, -73, -72, 22, 34, 73.5, 95); w.box(stone, -58, -57, 22, 34, 73.5, 95); w.box(wood, -73.5, -56.5, 34, 35, 72, 96.5); for (const x of [-72, -58]) w.box(stone, x - 1, x + 1, -16, 20.8, 92, 94);
  w.box(wood, -71, -60, 23.6, 23.8, 85, 88); for (let i = 0; i < 11; i++) { const x = -70.4 + i * .96; w.cyl(M.clay, x, 23.8, 24.3, 86.4, .22, .32, 12); w.sph([M.brown, M.salt, M.bread, M.rams, M.ash, M.goats, M.beard, M.red, M.bread, M.wood, M.brown][i], x, 24.3, 86.4, .25, 8); } w.cyl(copper, -65, 22, 23.4, 81, .9, 1.1, 18, true); w.rod(copper, [-65, 23, 81], [-64.4, 25.4, 81.3], .12); flame(w, -71, 28, 78, .6); flame(w, -59, 28, 78, .6); w.zones.push([-73, -57, 22, 34, 72.5, 96, 'room', -65, 30, 82]);

  /* המזבח */
  const ax0 = -53, ax1 = -23, az0 = -6, az1 = 24; w.box(lime, ax0, ax1, 0, 6, az0, az1); w.box(lime, -54, -22, 0, 1, -7, -6); w.box(lime, -54, -53, 0, 1, -6, 25); w.box(lime, -52, -24, 6, 9, -5, 23); w.box(M.red, ax0 - .05, ax1 + .05, 4.9, 5.1, az0 - .05, az1 + .05, false);
  for (const x of [-51.5, -24.5]) for (const z of [-4.5, 22.5]) w.box(lime, x - .5, x + .5, 9, 10, z - .5, z + .5);
  { // קווי צל דקים במפגשי הסיד, כדי שהיסוד, הסובב והכבשים ייראו נפרדים
    const e = .04, q = M.seam, rim = (x0, x1, y, z0, z1, t = .1) => { w.box(q, x0 - e, x1 + e, y, y + t, z0 - e, z0, false); w.box(q, x0 - e, x1 + e, y, y + t, z1, z1 + e, false); w.box(q, x0 - e, x0, y, y + t, z0, z1, false); w.box(q, x1, x1 + e, y, y + t, z0, z1, false); };
    rim(ax0, ax1, 1, az0, az1); rim(ax0, ax1, 5.82, az0, az1, .09); rim(-52, -24, 6, -5, 23); rim(-52, -24, 8.84, -5, 23, .08); for (const x of [-51.5, -24.5]) for (const z of [-4.5, 22.5]) rim(x - .5, x + .5, 9, z - .5, z + .5, .06);
    for (const x of [-46, -30]) { w.rod(q, [x, .05, 55], [x, 9.03, 23], .06, 6); } for (const x of [-47.5, -28.5]) w.rod(q, [x, .05, 45], [x, 6.03, 24], .05, 6);
  }
  { // הכבש
    const g = new T3.BufferGeometry(), a = -46, b = -30, v = [[a, 0, 55], [b, 0, 55], [b, 9, 23], [a, 9, 23], [a, 0, 23], [b, 0, 23]], tri = [[0, 1, 2], [0, 2, 3], [0, 3, 4], [1, 5, 2]], p = [], uu = []; tri.forEach(t => t.forEach(i => { p.push(...v[i]); uu.push(v[i][0] + v[i][1], v[i][2]); })); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(uu, 2)); g.computeVertexNormals(); w.mat(lime, g, new T3.Matrix4());
    w.fns.push((x, z) => x > a && x < b && z > 22.9 && z < 55 ? (55 - z) / 32 * 9 : null); for (let i = 0; i < 27; i++) for (const s of [a, b]) w.boxes.push([s - .1, s + .1, 0, (55 - (24.5 + i)) / 32 * 9 - .2, 24 + i, 25 + i]);
    for (const x of [-29.5, -28.5, -47.5, -46.5]) rampSide(w, x, 45, 24, 6);
    for (const [x, s] of [[-29, 1], [-47, -1]]) { const q = new T3.BufferGeometry(), c = x - .5, d = x + .5, V = [[c, 0, 45], [d, 0, 45], [d, 6, 24], [c, 6, 24], [c, 0, 24], [d, 0, 24]], pp = [], u2 = []; tri.forEach(t => t.forEach(i => { pp.push(...V[i]); u2.push(V[i][0] + V[i][1], V[i][2]); })); q.setAttribute('position', new T3.Float32BufferAttribute(pp, 3)); q.setAttribute('uv', new T3.Float32BufferAttribute(u2, 2)); q.computeVertexNormals(); w.mat(lime, q, new T3.Matrix4()); w.fns.push((X, Z) => X > c && X < d && Z > 23.9 && Z < 45 ? (45 - Z) / 21 * 6 : null); }
    w.box(M.dark, -46.1, -45.95, 2.2, 3.2, 42, 43, false); w.geo(M.salt, new T3.ConeGeometry(1, .7, 14), -44.6, 4.6, 40);
  }
  w.geo(M.ash, new T3.ConeGeometry(4, 2.6, 26), -38, 10.3, 9); woodpile(w, -30, 9, 16, 3.6, 3.6, 5, 9); woodpile(w, -46, 9, 15.5, 1.8, 1.8, 4, 4); woodpile(w, -44, 9, 1, 1.5, 1.5, 3, 3); for (const x of [-30, -46, -44]) w.boxes.push(x === -30 ? [-33.6, -26.4, 9, 12, 12.4, 19.6] : x === -46 ? [-47.8, -44.2, 9, 11, 13.7, 17.3] : [-45.5, -42.5, 9, 11, -.5, 2.5]); w.boxes.push([-40.5, -35.5, 9, 12, 6.5, 11.5]);
  w.smoke = smokeCol(26); w.smoke.position.set(-32, 11, 13); w.smoke.userData = { h: 70, r: 3.2 }; w.g.add(w.smoke);
  for (const z of [20.4, 21.5]) { w.cyl(M.silver, -51.4, 10, 10.55, z, .16, .42, 16); } w.box(lime, -51.8, -51, 9, 10, 19.9, 22, false); for (const [x, m] of [[-50, marble], [-53.5, M.silver]]) { w.box(m, x - 1.2, x + 1.2, 1.5, 1.7, 33, 36); for (const a of [-1, 1]) for (const b of [33.2, 35.8]) w.box(m, x + a - .1, x + a + .1, 0, 1.5, b - .1, b + .1, false); } w.geo(M.ash, new T3.ConeGeometry(1.1, .7, 14), -28.3, .35, 47); w.box(marble, -57, -56, 0, .05, 24, 25, false); w.geo(gold, new T3.TorusGeometry(.2, .04, 6, 12), -56.5, .08, 24.5, 0, PI / 2);
  // בית המטבחיים: 6 סדרים של 4, 8 שולחנות, 8 עמודים
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const x = -53 + i * 6, z = -36 + j * 6; w.box(marble, x - 1, x + 1, 0, .04, z - 1, z + 1, false); w.geo(M.iron, new T3.TorusGeometry(.55, .09, 8, 20, PI * 1.25), x, .32, z, 0, -.4, -.4); }
  for (let i = 0; i < 8; i++) { const x = -56 + i * 5; w.box(marble, x - 1.4, x + 1.4, 1.5, 1.8, -45, -43); for (const a of [-1.2, 1.2]) for (const b of [-44.8, -43.2]) w.box(marble, x + a - .13, x + a + .13, 0, 1.5, b - .13, b + .13, false); w.cyl(marble, x, 0, 3.4, -53, .7, .55, 16, true); w.cyl(marble, x, 3.4, 3.8, -53, .85, .85, 16); w.box(wood, x - .7, x + .7, 3.8, 5, -53.7, -52.3, false); for (let r = 0; r < 3; r++) for (const s of [-1, 1]) w.geo(M.iron, new T3.TorusGeometry(.17, .035, 6, 10, PI), x + s * .35, 4.05 + r * .35, -52.2, 0, 0, PI); }
  kiyor(w, -66, 0, 29.5, 12, 1.6); for (const s of [-1, 1]) w.box(wood, -66.2, -65.8, 0, 6, 29.5 + s * 2.6 - .2, 29.5 + s * 2.6 + .2); w.rod(wood, [-66, 5.6, 26.6], [-66, 5.6, 32.4], .18); w.geo(wood, new T3.TorusGeometry(1.1, .12, 8, 24), -66, 5.6, 29.5);

  /* הבית: מידות ד,ו-ז */
  { let x = -55; for (const r of [1, 1, 3, 1, 1, 3, 1, 1, 3, 1, 1, 4]) { const i = w._s = (w._s || 0) + 1; w.box(marble, -76, x, (i - 1) * .5, i * .5, -15, 15); x -= r; } }
  w.box(wave, -92, -76, -.02, 6, -50, 50); w.box(wave, -176, -92, -.02, 6, -35, 35);
  w.wall(wave, 'z', -50, 50, 6, 99, -81, -76, [[0, 20, 46]]); for (const s of [-1, 1]) { w.box(wave, -92, -81, 6, 99, s > 0 ? 45 : -50, s > 0 ? 50 : -45); w.wall(wave, 'x', -92, -81, 6, 99, s > 0 ? 25 : -28, s > 0 ? 28 : -25, [[-86.5, 6, 22]]); }
  w.box(wave, -98, -92, 6, 99, -50, -35); w.box(wave, -98, -92, 6, 99, 35, 50); w.wall(wave, 'z', -35, 35, 6, 99, -98, -92, [[0, 10, 26]]);
  for (const s of [-1, 1]) w.box(wave, -176, -98, 6, 99, s > 0 ? 10 : -35, s > 0 ? 35 : -10); w.box(wave, -176, -159, 6, 99, -10, 10); w.box(wave, -159, -98, 46, 99, -10, 10); w.box(wood, -92, -81, 90, 92, -45, 45);
  // חזית האולם. העמודים, הכרכובים ועיטורי הזהב הם השלמה: המשנה מוסרת רק את המידות
  { const fl = (() => { const g = new T3.CylinderGeometry(1, 1.06, 1, 72, 1, true), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getZ(i), P.getX(i)), k = 1 - .055 * Math.abs(Math.cos(a * 9)); P.setX(i, P.getX(i) * k); P.setZ(i, P.getZ(i) * k); } g.computeVertexNormals(); return g; })(), X = -75.4, R = 2.1, leaf = new T3.SphereGeometry(1, 8, 6);
    for (const z of [-42, -21, 21, 42]) { w.box(marble, -76, -72.6, 0, 5, z - 3, z + 3); w.box(marble, -76, -72.2, 5, 5.7, z - 3.3, z + 3.3); w.box(gold, -76, -72.4, 4.7, 5, z - 3.1, z + 3.1, false);
      lathe(w, marble, X, 5.7, z, [[2.9, 0], [2.95, .35], [2.5, .6], [2.45, .8], [2.7, 1], [2.65, 1.35], [2.25, 1.6]], 40, 3); w.geo(marble, fl, X, 41.3, z, 0, 0, 0, R, 68, R); w.geo(gold, new T3.TorusGeometry(R * 1.03, .22, 8, 40), X, 75.3, z, 0, PI / 2);
      lathe(w, marble, X, 75.4, z, [[2, 0], [2.05, 1.5], [2.3, 3], [3, 4.4]], 32, 3); for (let r = 0; r < 2; r++) for (let i = 0; i < 10; i++) { const a = (i + r / 2) / 10 * 2 * PI, q = 2.3 + r * .35; w.geo(gold, leaf, X + Math.cos(a) * q, 76.7 + r * 1.6, z + Math.sin(a) * q, -a, 0, -.28, .22, 1.15, .5); } w.box(marble, -76, -71.9, 79.8, 80.6, z - 3.3, z + 3.3, false); }
    w.box(marble, -76, -72.2, 80.6, 83.2, -50.4, 50.4, false); w.box(gold, -76, -72, 83.2, 83.7, -50.6, 50.6, false); w.box(marble, -76, -71.4, 83.7, 84.6, -51, 51, false); for (let z = -49; z <= 49; z += 2) w.box(marble, -76, -71.7, 82.5, 83.1, z - .5, z + .5, false);
    for (let z = -48; z <= 48; z += 6) { for (let i = -3; i <= 3; i++) w.geo(gold, leaf, -75.85, 87.6 + Math.cos(i * .42) * 1.1, z + Math.sin(i * .42) * 1.5, 0, i * .42, 0, .12, 1.05, .24); w.geo(gold, new T3.TorusGeometry(.6, .13, 8, 20), -75.8, 86.8, z, PI / 2); } // תמרות זהב באפריז
    for (const s of [-1, 1]) for (const [z0, z1] of [[24.5, 38.5], [45, 49]]) { const a = s > 0 ? z0 : -z1, b = s > 0 ? z1 : -z0; for (const [y0, y1] of [[10, 38], [44, 72]]) { w.box(marble, -76, -75.7, y0, y0 + .7, a, b, false); w.box(marble, -76, -75.7, y1 - .7, y1, a, b, false); w.box(marble, -76, -75.7, y0, y1, a, a + .7, false); w.box(marble, -76, -75.7, y0, y1, b - .7, b, false); } }
    for (const s of [-1, 1]) { w.box(gold, -76, -75.5, 6, 46.2, s * 12 - .35, s * 12 + .35, false); } w.box(gold, -76, -75.4, 58.6, 59.4, -17.5, 17.5, false); w.box(marble, -76, -75.2, 59.4, 60.3, -18, 18, false); }
  // כרכוב, מעקה וכלה עורב
  w.box(gold, -76.02, -75.6, 93, 94.4, -50.4, 50.4, false); w.box(marble, -98.5, -75.4, 96, 97, -50.6, 50.6, false); w.box(marble, -176.6, -98, 96, 97, -35.6, 35.6, false); { const spike = new T3.ConeGeometry(.16, 1.2, 6), sp = (x, z) => w.geo(gold, spike, x, 99.6, z); for (let z = -49; z <= 49; z += 2) { sp(-76.6, z); sp(-97.4, z); } for (let x = -96; x < -77; x += 2) { sp(x, -49.4); sp(x, 49.4); } for (let x = -175; x < -98; x += 2) { sp(x, -34.4); sp(x, 34.4); } for (let z = -34; z <= 34; z += 2) sp(-175.4, z); }
  for (const s of [-1, 1]) for (let f = 0; f < 3; f++) for (let i = 0; i < 5; i++) { const y = 14 + f * 16, x = -108 - i * 14; w.box(M.dark, x - .8, x + .8, y, y + 5, s * 35 - .05, s * 35 + .05, false); w.box(marble, x - 1.4, x + 1.4, y + 5, y + 5.7, s * 35 - .3, s * 35 + .3, false); }
  // פתח האולם: מסגרת זהב וחמש מלתראות
  for (const s of [-1, 1]) w.box(plate, -81.1, -75.7, 6, 46, s * 10.4 - .5, s * 10.4 + .5); for (let i = 0; i < 5; i++) w.box(wood, -76.6, -75.2, 46.2 + i * 2.2, 47.3 + i * 2.2, -11 - i, 11 + i, false); for (const s of [-1, 1]) w.cloth(M.mas, 'z', s > 0 ? 7.4 : -9.8, s > 0 ? 9.8 : -7.4, 6.2, 45, -80.6, .3, false);
  w.box(floor, -98, -81, 6, 6.04, -25, 25); w.box(floor, -159, -98, 6, 6.04, -10, 10);
  for (let i = 0; i < 6; i++) w.rod(wood, [-92, 52 + (i % 2) * 8, -20 + i * 8], [-81, 52 + (i % 2) * 8, -20 + i * 8], .35); for (const s of [-1, 1]) w.rod(gold, [-88, 90, s * 7], [-88, 9, s * 7], .09, 6);
  for (const [z, m] of [[-9, marble], [9, gold]]) { w.box(m, -88, -86, 7.4, 7.6, z - 1.3, z + 1.3); for (const a of [-87.8, -86.2]) for (const b of [-1.1, 1.1]) w.box(m, a - .1, a + .1, 6, 7.4, z + b - .1, z + b + .1, false); } for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { w.box(marble, -91.9, -91.4, 8 + (i / 3 | 0) * 3.4, 10.4 + (i / 3 | 0) * 3.4, s * (31 + i % 3 * 3.6) - 1.3, s * (31 + i % 3 * 3.6) + 1.3, false); w.rod(M.iron, [-91.3, 9 + (i / 3 | 0) * 3.4, s * (31 + i % 3 * 3.6) - .8], [-91.3, 9 + (i / 3 | 0) * 3.4, s * (31 + i % 3 * 3.6) + .8], .07); }
  // גפן הזהב, נברשת, דלתות
  w.box(plate, -92.12, -91.95, 6, 34, -13, -5, false); w.box(plate, -92.12, -91.95, 6, 34, 5, 13, false); w.box(plate, -92.12, -91.95, 26, 34, -5, 5, false);
  for (const s of [-1, 1]) w.cyl(gold, -91.2, 6, 27.5, s * 6.8, .35, .3, 14, true); w.rod(gold, [-91.2, 27.5, -10], [-91.2, 27.5, 10], .28); { const leaf = new T3.SphereGeometry(.42, 6, 4); leaf.scale(.9, .16, 1.1); for (const s of [-1, 1]) { const pts = []; for (let i = 0; i <= 40; i++) { const f = i / 40, a = f * 17; pts.push(new T3.Vector3(-91.2 + Math.cos(a) * .55, 6.2 + f * 21, s * (6.8 + Math.sin(a) * .55))); } for (let i = 1; i <= 12; i++) pts.push(new T3.Vector3(-90.8 + Math.sin(i) * .3, 27.6 + Math.sin(i * 1.3) * .5, s * (6.8 - i * .55))); const cv = new T3.CatmullRomCurve3(pts); w.mat(gold, new T3.TubeGeometry(cv, 150, .13, 6), new T3.Matrix4()); for (let i = 0; i < 130; i++) { const p = cv.getPoint(.1 + .9 * i / 130); w.geo(gold, leaf, p.x + .35 + rnd() * .5, p.y + (rnd() - .5) * 1.2, p.z + (rnd() - .5) * 1.7, rnd() * 6, rnd() * 2, rnd() * 2); } for (let i = 0; i < 13; i++) { const p = cv.getPoint(.22 + .76 * i / 13), z = p.z + (rnd() - .5) * 1.2; for (let k = 0; k < 16; k++) { const l = k < 7 ? 0 : k < 12 ? 1 : 2, q = k * 1.3; w.geo(gold, new T3.SphereGeometry(.13, 6, 5), p.x + .6 + Math.cos(q) * (.24 - l * .07), p.y - .5 - l * .23, z + Math.sin(q) * (.24 - l * .07)); } } } }
  for (const z of [-20, -14, 14, 20]) { w.box(M.dark, -92.1, -91.9, 40, 45, z - 1.6, z + 1.6, false); w.box(marble, -92.2, -91.6, 39.4, 40, z - 2.2, z + 2.2, false); w.geo(gold, new T3.TorusGeometry(.85, .13, 10, 28), -91.2, 41, z, 0, PI / 2); for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; w.geo(gold, new T3.ConeGeometry(.14, .75, 8), -91.2 + Math.cos(a) * .85, 41.4, z + Math.sin(a) * .85); } } // העטרות בחלונות ההיכל
  w.rod(gold, [-91, 36, 0], [-91, 32.5, 0], .07); w.mat(gold, new T3.LatheGeometry([[.1, 1.6], [.4, 1.2], [1.4, .5], [1.5, .3], [.9, 0], [.1, -.3]].map(p => new T3.Vector2(...p)), 24), new T3.Matrix4().makeTranslation(-91, 30.8, 0)); for (let i = 0; i < 8; i++) flame(w, -91 + Math.cos(i * PI / 4) * 1.4, 31.4, Math.sin(i * PI / 4) * 1.4, .5);
  const leafDoor = (x0, x1, z) => { w.box(plate, x0, x1, 6, 26, z - .12, z + .12); for (let y = 0; y < 5; y++) w.box(gold, x0 + .5, x1 - .5, 7 + y * 3.8, 10 + y * 3.8, z - .18, z + .18, false); }; for (const s of [-1, 1]) { w.box(plate, -98.05, -91.95, 6, 26, s * 4.98 - .06, s * 4.98 + .06, false); leafDoor(-94.9, -92.2, s * 4.6); leafDoor(-102.8, -98.1, s * 5.6); } w.box(plate, -98.1, -92, 25.9, 26.02, -5, 5, false); for (const s of [-1, 1]) { w.box(gold, -91.94, -91.7, 6, 11, s * 11.4 - 1, s * 11.4 + 1, false); }
  w.box(marble, -99.6, -98.6, 6.04, 6.1, -8.6, -7.6, false); w.geo(gold, new T3.TorusGeometry(.18, .035, 6, 12), -99.1, 6.14, -8.1, 0, PI / 2); // טבלת הסוטה
  // ציפוי הזהב בהיכל ובקודש הקודשים
  for (const s of [-1, 1]) w.box(plate, -159, -98, 6, 46, s > 0 ? 9.86 : -10.1, s > 0 ? 10.1 : -9.86); w.box(plate, -159.1, -158.86, 6, 46, -10, 10); w.wall(plate, 'z', -10, 10, 6, 46, -98.14, -97.95, [[0, 10, 26]]); w.box(plate, -159, -98, 45.86, 46.1, -10, 10, false); for (const s of [-1, 1]) for (const y of [27, 43.6]) w.box(gold, -138, -98, y, y + .7, s * 9.8 - .25, s * 9.8 + .25, false);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = -102 - i * 6.6, z = s * 9.72; w.rod(gold, [x, 12, z], [x, 19, z], .14); for (let k = 0; k < 9; k++) { const a = (k - 4) * .36; w.rod(gold, [x, 19, z], [x + Math.sin(a) * 1.7, 19 + Math.cos(a) * 1.7, z], .055, 5); } for (let k = -1; k < 2; k += 2) w.sph(gold, x + k * .3, 18.8, z, .18, 8); } // תמורות
  menorah(w, -132, 6.04, 5, 1); shulchan(w, -132, 6.04, -5); goldAltar(w, -126, 6.04, 0);
  for (const z of [-7.5, 7.5]) { w.cyl(gold, -135.5, 6, 7.9, z, .32, .1, 14, true); w.cyl(gold, -135.5, 7.9, 8.05, z, .35, .35, 16); }
  // שתי פרוכות: החיצונה פתוחה מדרום, הפנימית מצפון
  w.rod(gold, [-138, 46, -10], [-138, 46, 10], .15); w.drape(M.par, -138, -9.86, 1, 18.06, 6.1, 45.8, .9, [-138.6, 8.7, 4.6], [-130, 1.4, 6], [-142.4, -7.4, 6]); w.drape(M.par, -139.5, 9.86, -1, 18.06, 6.1, 45.8, .9, [-138.9, -8.7, 4.6], [-130, 1.4, 6], [-142.4, -7.4, 6]);
  w.box(stone, -151.5, -146.5, 6, 6.125, -2.5, 2.5); const A = new World(); ark(A, -149, 6.13, 0); A.finish(); w.ark = A.g; w.g.add(A.g); w.arkBox = [-149.75, -148.25, 6.13, 7.8, -1.25, 1.25]; w.boxes.push(w.arkBox);
  w.zones.push([-98, -76, 6, 99, -50, 50, 'ulam', -86, 24, 0], [-138.5, -98, 6, 46, -10, 10, 'heichal', -130, 9.6, 3], [-159, -138.5, 6, 46, -10, 10, 'kodesh', -143, 13, 2]);
  // לויים, כהנים ועם
  const fig = (x, y, z, r, p = 'down', h = '', rb = 0) => { const k = kohen('k', rb, { lo: 1 }); setPose(k, p, 1); if (h) setHold(k, h); k.position.set(x, y, z); k.rotation.y = r; w.bake(k); w.boxes.push([x - .3, x + .3, y, y + 3.2, z - .3, z + .3]); };
  for (let i = 0; i < 12; i++) fig(-12.5, -1, 14 + i * 2.2, -PI / 2, 'offer', i % 4 === 3 ? 'trumpet' : 'harp'); for (const [x, z, r] of [[-44, -30, .5], [-32, -30, -2], [-24, -48, 0], [-71, 24, 1.2], [-60, -57, 2]]) fig(x, 0, z, r); for (const [x, z, r] of [[-7, -30, -1.6], [-6, -34, -1.6], [-8, 34, -1.6], [-6, 38, -1.5]]) fig(x, -2.5, z, r, 'down', '', M['robe' + (Math.abs(x | 0) % 4)]); for (const [x, z, r] of [[72, 6, -1.4], [74, 8, -2], [92, -12, -1.6], [54, -14, .4], [110, 8, -1.6]]) fig(x, -10, z, r, 'down', '', M['robe' + (Math.abs(x | 0) % 4)]); for (const [x, z, r] of [[190, -9, -1.5], [178, 14, -1.7], [204, 16, -1.6]]) fig(x, -16, z, r, 'down', '', M['robe' + (Math.abs(x | 0) % 4)]);
  w.bounds = [P[0] + 1, P[1] - 1, Q[0] + 1, Q[1] - 1]; w.finish(); return w;
}

/* ================= המשכן ================= */
function buildMishkan() {
  const w = new World(), { gold, silver, copper, plate, linen, wood } = M;
  { const g = new T3.PlaneGeometry(1600, 1600, 80, 80), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x + 50, y); p.setZ(i, r < 230 ? -.02 : Math.sin(x * .021) * Math.cos(y * .017) * Math.min(14, (r - 230) * .07) - .02); } g.computeVertexNormals(); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 1600, u.getY(i) * 1600); w.geo(M.sand, g, 0, 0, 0, 0, -PI / 2); w.boxes.push([-260, 200, -5, 0, -230, 230]); }
  for (let i = 0; i < 46; i++) { const a = i / 46 * 2 * PI + rnd() * .1, R = 480 + rnd() * 170, h = 60 + rnd() * 130; const cg = new T3.ConeGeometry(60 + rnd() * 65, h, 14, 7), cp = cg.attributes.position; for (let k = 0; k < cp.count; k++) { const X = cp.getX(k), Y = cp.getY(k), Z = cp.getZ(k), an = Math.atan2(Z, X), f = 1 + .34 * Math.sin(an * 3 + i) + .2 * Math.sin(an * 7 + Y * .06 + i * 2) + .16 * Math.sin(Y * .15 + i); cp.setXYZ(k, X * f, Y * (.82 + .16 * Math.sin(an * 2 + i)) + Math.sin(X * .11 + i) * 9, Z * f); } cg.computeVertexNormals(); w.geo(M.rock, cg, -50 + Math.cos(a) * R, h * .36, Math.sin(a) * R, rnd() * 6); }
  // חצר 100 על 50, קלעים 5 אמות
  const post = (x, z, r = 0) => { w.box(copper, x - .5, x + .5, 0, .4, z - .5, z + .5, false); w.cyl(wood, x, .4, 5.1, z, .17, .17, 10, true); w.cyl(silver, x, 5, 5.3, z, .24, .2, 10); for (const y of [2, 3.8]) w.cyl(silver, x, y, y + .1, z, .19, .19, 10); };
  for (let i = 0; i <= 20; i++) for (const z of [-25, 25]) post(-i * 5, z); for (let i = 1; i < 10; i++) { post(-100, -25 + i * 5); post(0, -25 + i * 5); }
  for (const z of [-25, 25]) w.cloth(linen, 'x', -100, 0, .15, 5, z, .16); w.cloth(linen, 'z', -25, 25, .15, 5, -100, .16); for (const s of [-1, 1]) w.cloth(linen, 'z', s < 0 ? -25 : 10, s < 0 ? -10 : 25, .15, 5, 0, .16); w.drape(M.mas, .28, -10, 1, 20, .1, 5, .38, [0, 2.6, 9], [6, 2.6, 0], [-5, 2.6, 0]); for (let i = 0; i <= 20; i++) for (const s of [-1, 1]) { w.rod(M.wool, [-i * 5, 5, s * 25], [-i * 5, 0, s * 28.4], .03, 5); w.cyl(copper, -i * 5, 0, .5, s * 28.4, .09, .09, 6); }
  // מזבח הנחושת 5x5x3, מכבר, כרכוב, כבש
  w.box(copper, -27.5, -22.5, 0, 3, -2.5, 2.5); for (const x of [-27.2, -22.8]) for (const z of [-2.2, 2.2]) w.box(copper, x - .3, x + .3, 3, 3.6, z - .3, z + .3, false); w.box(copper, -27.7, -22.3, 1.5, 1.75, -2.7, 2.7, false); for (let i = 0; i <= 12; i++) for (const s of [-1, 1]) { const o = -2.55 + i * .425; w.rod(copper, [-25 + o, .1, s * 2.62], [-25 + o, 1.5, s * 2.62], .035, 5); w.rod(copper, [-25 + s * 2.62, .1, o], [-25 + s * 2.62, 1.5, o], .035, 5); } for (const y of [.4, .8, 1.2]) for (const s of [-1, 1]) { w.rod(copper, [-27.6, y, s * 2.62], [-22.4, y, s * 2.62], .035, 5); w.rod(copper, [-25 + s * 2.62, y, -2.6], [-25 + s * 2.62, y, 2.6], .035, 5); } for (const s of [-1, 1]) w.rod(copper, [-29, 1.6, s * 2.95], [-21, 1.6, s * 2.95], .09);
  for (const x of [-26.5, -23.5]) rampSide(w, x, 12, 2.5, 3);
  { const g = new T3.BufferGeometry(), V = [[-26.5, 0, 12], [-23.5, 0, 12], [-23.5, 3, 2.5], [-26.5, 3, 2.5], [-26.5, 0, 2.5], [-23.5, 0, 2.5]], p = [], u = []; [[0, 1, 2], [0, 2, 3], [0, 3, 4], [1, 5, 2]].forEach(t => t.forEach(i => { p.push(...V[i]); u.push(V[i][0] + V[i][1], V[i][2]); })); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); w.mat(M.sand, g, new T3.Matrix4()); w.fns.push((x, z) => x > -26.5 && x < -23.5 && z > 2.4 && z < 12 ? (12 - z) / 9.5 * 3 : null); }
  woodpile(w, -25, 3, 0, 1.6, 1.6, 3, 7); w.boxes.push([-26.6, -23.4, 3, 5, -1.6, 1.6]); w.smoke = smokeCol(16); w.smoke.position.set(-25, 4.4, 0); w.smoke.userData = { h: 32, r: 1.3 }; w.g.add(w.smoke);
  kiyor(w, -42, 0, 9, 2, .95);
  // קרשים: פנים x -50..-80, z ±5
  const beam = (x0, x1, z0, z1) => { w.box(plate, x0 + .015, x1 - .015, 1, 10, z0 + .015, z1 - .015); w.box(silver, x0, x1, 0, 1, z0, z1); }; for (let i = 0; i < 20; i++) for (const s of [-1, 1]) beam(-50 - (i + 1) * 1.5, -50 - i * 1.5, s > 0 ? 5 : -6, s > 0 ? 6 : -5); for (let i = 0; i < 8; i++) beam(-81, -80, -6 + i * 1.5, -4.5 + i * 1.5);
  for (const s of [-1, 1]) for (const y of [2.6, 8.6]) { w.rod(gold, [-80.4, y, s * 6.22], [-50.2, y, s * 6.22], .12); for (let i = 0; i < 20; i++) w.geo(gold, new T3.TorusGeometry(.18, .045, 6, 12), -50.75 - i * 1.5, y, s * 6.2, PI / 2); } for (const y of [2.6, 8.6]) w.rod(gold, [-81.22, y, -5.8], [-81.22, y, 5.8], .12);
  // כיסויים: שכבות מדורגות, חושפות את הקצה
  const cover = (m, y, t, o, dz, xe, dw) => { w.box(m, -81 - o, xe, y, y + t, -6 - o, 6 + o, false); for (const s of [-1, 1]) w.box(m, -81 - o, xe, y - dz, y, s > 0 ? 6 + o - .1 : -6 - o, s > 0 ? 6 + o : -6 - o + .1, false); w.box(m, -81 - o, -81 - o + .1, y - dw, y, -6 - o, 6 + o, false); };
  w.box(M.par, -80, -50, 9.98, 10.04, -5, 5, false); cover(M.blue, 10.04, .06, .3, 8, -50, 8.4); cover(M.goats, 10.12, .08, .44, 9, -49.8, 9.4); cover(M.rams, 10.22, .08, .58, 2.2, -50.6, 2.2); cover(M.tachash, 10.32, .1, .72, 1.4, -51.4, 1.4);
  w.box(M.goats, -50, -49.8, 9, 10.2, -6.4, 6.4, false);
  // מסך הפתח על חמישה עמודים, פרוכת על ארבעה
  for (let i = 0; i < 5; i++) { const z = -4.7 + i * 2.35; w.box(copper, -49.9, -49.1, 0, .6, z - .35, z + .35, false); w.cyl(gold, -49.5, .6, 9.9, z, .2, .2, 12, true); w.cyl(gold, -49.5, 9.3, 9.7, z, .32, .25, 12); } w.drape(M.mas, -49.95, -5, 1, 10, .1, 9.6, .33, [-50, 1.2, 6.5], [-45, 1.4, 0], [-52.6, 1.17, 0]);
  for (let i = 0; i < 4; i++) { const z = -4.4 + i * 2.2; w.box(silver, -70.75, -70.05, 0, .6, z - .3, z + .3, false); w.cyl(gold, -70.4, .6, 9.9, z, .17, .17, 12, true); } w.drape(M.par, -70, -5, 1, 10, .05, 9.9, .7, [-70, 3.5, 4.4], [-67, .9, 0], [-72, 3.3, 0]);
  menorah(w, -64, 0, 2.5); shulchan(w, -64, 0, -2.5); goldAltar(w, -60, 0, 0); const A = new World(); ark(A, -75, 0, 0); A.finish(); w.g.add(A.g); w.boxes.push([-75.75, -74.25, 0, 1.7, -1.25, 1.25]); w.cyl(M.clay, -72.6, 0, .8, -3.6, .2, .3, 12); w.rod(wood, [-73.4, .1, -4.6], [-73.4, 3, -4.75], .05); for (let i = 0; i < 6; i++) w.sph(M.wool, -73.4 + (i % 2 ? .1 : -.1), 1.9 + i * .18, -4.72, .07, 6);
  w.zones.push([-70, -50, 0, 10, -5, 5, 'mkodesh', -62.4, 3.6, 1], [-81, -70, 0, 10, -5, 5, 'mkk', -72, 6, 0]);
  // המחנה
  const tent = (x, z, s, m, r) => { const g = new T3.CylinderGeometry(.05, 1, 1, 4, 1); w.geo(m, g, x, s * .36, z, r + PI / 4, 0, 0, s, s * .72, s * .8); w.rod(wood, [x, 0, z], [x, s * .8, z], .06, 5); }, cloths = [M.goats, M.wool, M.brown, M.rams, M.goats];
  for (let i = 0; i < 430; i++) { const a = rnd() * 2 * PI, L = i < 60, R = L ? 1 : 0; let x, z; const side = i % 4, d = L ? 14 + rnd() * 9 : 46 + rnd() * 95, t = (rnd() - .5) * (L ? 80 : 210); if (side === 0) { x = d + 24; z = t * .7; if (Math.abs(z) < 14 || L) continue; } else if (side === 1) { x = -50 + t; z = 28 + d; } else if (side === 2) { x = -100 - d; z = t * .6; } else { x = -50 + t; z = -28 - d; } const s = 4 + rnd() * 2.2; tent(x, z, s, cloths[i % 5], rnd() * .4); if (d < 60) w.boxes.push([x - s * .5, x + s * .5, 0, s * .6, z - s * .45, z + s * .45]); }
  for (const [x, z] of [[24, 19], [24, -19], [33, 26]]) { tent(x, z, 7.5, M.linen, 0); w.boxes.push([x - 3.6, x + 3.6, 0, 5, z - 3, z + 3]); } [[70, 24, M.blue], [-50, 80, M.red], [-150, 0, M.purple], [-50, -80, M.gem1]].forEach(([x, z, m]) => { w.rod(wood, [x, 0, z], [x, 15, z], .15); w.box(m, x - .05, x + .05, 10, 14.6, z, z + 6, false); });
  // עמוד הענן
  w.cloud = smokeCol(44, '#ffffff', .34); w.cloud.position.set(-65, 16, 0); w.cloud.userData = { h: 170, r: 13, slow: 1 }; w.g.add(w.cloud);
  const fig = (x, z, r, p = 'down', rb = 0) => { const k = kohen('k', rb, { lo: 1 }); setPose(k, p, 1); k.position.set(x, 0, z); k.rotation.y = r; w.bake(k); w.boxes.push([x - .3, x + .3, 0, 3.2, z - .3, z + .3]); }; fig(-33, -9, 1); fig(-18, 13, -2); fig(-38, 15, -1); fig(18, 12, -1.6, 'down', M.robe2); fig(20, -9, -1.4, 'down', M.robe0);
  w.bounds = [-240, 180, -215, 215]; w.finish(); return w;
}
