// Vérifie le contenu : node verifier.js
const fs = require('fs'), p = __dirname + '/src/';
const { CH, BLANCS } = new Function(['lecons-s1.js', 'lecons-s2.js', 'blancs.js', 'pc.js', 'svt.js', 'arabe.js', 'francais.js', 'anglais.js', 'hg.js', 'islam.js'].map(f => fs.readFileSync(p + f, 'utf8')).join('\n') + ';return {CH,BLANCS}')();
const ids = new Set(); let bad = 0, num = 0, alg = 0; const err = (...a) => { bad++; console.log('ERREUR', ...a) };
const scan = (s, w) => { if ((s.split('$').length - 1) % 2) err('$ impair', w, s); let d = 0; for (const c of s) { d += c === '{' ? 1 : c === '}' ? -1 : 0; if (d < 0) break } if (d) err('accolades', w, s) };
// expression -> JS ; null si ce n'est pas une expression calculable
const js = s => { let t = s.replace(/^\$|\$$/g, ''); if (/[$;<>=]|vec|ang/.test(t)) return null;
  t = t.replace(/(\d),(\d)/g, '$1.$2');
  t = t.replace(/(cos|sin|tan)\^2 (\d+)°/g, '(TR("$1",$2)**2)').replace(/(cos|sin|tan) (\d+)°/g, 'TR("$1",$2)');
  for (let i = 0; i < 6; i++) t = t.replace(/frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/sqrt\{([^{}]*)\}/g, 'SQ($1)').replace(/\^\{([^{}]*)\}/g, '**($1)');
  t = t.replace(/\^/g, '**').replace(/([\dx)])(?=SQ|\(|x)/g, (m, a, o, z) => /(TR|SQ|\*\*)$/.test(z.slice(0, o + 1)) ? m : a + '*').replace(/\)(?=[\dx])/g, ')*');
  if (/[a-wyz]/.test(t.replace(/TR\("\w+",\d+\)/g, ''))) return null; return t };
const ev = (s, x) => { const t = js(s); if (t === null) return null; try { const v = new Function('SQ', 'TR', 'x', 'return ' + t)(Math.sqrt, (f, d) => Math[f](d * Math.PI / 180), x); return typeof v === 'number' && isFinite(v) ? v : null } catch { return null } };
const eq = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a));
for (const c of CH) {
  if (c.q.length !== (c.m ? 6 : 8)) err('nombre de questions', c.id); if (ids.has(c.id)) err('id en double', c.id); ids.add(c.id);
  if (![0, 1, 2].includes(c.s) || !c.t || !c.arx || c.pts.length !== 5) err('champs', c.id);
  [c.arx, c.trap, c.ex.q, ...c.pts, ...c.ex.s].forEach(s => scan(s, c.id));
  c.q.forEach((q, i) => { const w = `ch${c.id} q${i + 1}`;
    if (q.length !== 6) err('format', w); q.forEach(s => scan(s, w)); if (new Set(q.slice(1, 5)).size !== 4) err('choix en double', w);
    const m = q[0].match(/^(?:Développer |Factoriser )?(\$[^$]+\$)( est égal à :| :)$/); if (!m) return;
    const xs = [1.37, -2.4, 5.1], L = xs.map(x => ev(m[1], x)); if (L.includes(null)) return;
    const R = q.slice(1, 5).map(o => xs.map(x => ev(o, x)));
    if (R[0].includes(null)) { console.log('à relire', w, q[0], q[1]); return }
    m[1].includes('x') ? alg++ : num++;
    if (!R[0].every((v, k) => eq(v, L[k]))) err('bonne réponse fausse', w, q[0], q[1]);
    R.slice(1).forEach((r, k) => { if (!r.includes(null) && r.every((v, j) => eq(v, L[j]))) err('mauvais choix juste', w, q[k + 2]) }) }) }
for (const b of BLANCS) { const t = b.ex.reduce((a, e) => a + e[1], 0); if (t !== 20) err('total', b.id, t);
  for (const e of b.ex) { [...e[2], ...e[3]].forEach(s => scan(s, b.id));
    const pt = [...e[2].join(' ').matchAll(/\((\d+(?:,\d+)?) ?(?:pts?|ن)\)/g)].reduce((a, m) => a + +m[1].replace(',', '.'), 0); if (pt && pt !== e[1]) err('barème', b.id, e[0], pt, e[1]);
    for (const s of e[3]) for (const m of s.matchAll(/\$([^$]+)\$/g)) { const parts = m[1].split('='); if (parts.length < 2 || /[<>]/.test(m[1])) continue;
      const v = parts.map(x => [1.37, 3.3].map(k => ev(x, k))); for (let i = 1; i < v.length; i++) if (!v[i].includes(null) && !v[i - 1].includes(null)) { num++; if (/x/.test(m[1]) && !/x/.test(parts[i]) !== !/x/.test(parts[i - 1])) continue; if (!v[i].every((a, k) => eq(a, v[i - 1][k]))) console.log('à relire (égalité)', b.id, m[1]) } } } }
console.log(CH.length, 'chapitres,', CH.reduce((a, c) => a + c.q.length, 0), 'questions,', num, 'égalités numériques et', alg, 'littérales contrôlées,', bad, 'erreur(s)');
process.exit(bad ? 1 : 0);
