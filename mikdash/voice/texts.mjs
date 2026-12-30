// כל מה שנאמר באתר, מתוך קובצי האתר עצמם: מפתח ← הטקסט להקראה
import fs from 'node:fs'; import vm from 'node:vm';
const src = ['voice', 'content', 'journeys'].map(f => fs.readFileSync(new URL(`../${f}.js`, import.meta.url), 'utf8')).join('\n');
const el = { addEventListener() {}, querySelectorAll: () => [] };
const { VO, SPOTS, DEMOS, JOURNEYS, GLOSS, KIDS, PAIRS } = vm.runInNewContext(src + '\n;({ VO, SPOTS, DEMOS, JOURNEYS, GLOSS, KIDS, PAIRS })', { document: el, navigator: { userAgent: '' }, window: {}, console });
const all = [SPOTS.map(VO.spot), DEMOS.flatMap(d => d.steps.map(s => s.t)), VO.fixed, GLOSS.map(g => g[1]), Object.values(KIDS), PAIRS.map(p => p[2]), JOURNEYS.flatMap(j => [j.title, j.bye, ...j.st.flatMap(s => [...s.hi, s.t, ...s.q.flat().flatMap(q => [q[0], ...q[1], q[2]])])])].flat();
const out = {}; for (const t of all) if (t) out[VO.key(t)] = VO.clean(t); process.stdout.write(JSON.stringify(out, null, 1));
