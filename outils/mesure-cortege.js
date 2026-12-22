// Mesure (développement seulement) : Lila zigzague, on compte ce qui clignote ou se superpose dans le cortège.
// Dans la console : (await import('/outils/mesure-cortege.js')).mesure([['KeyD', 900], ['', 700]])
export async function mesure(suite) {
  const j = window.J(), m = j.cortege.membres, n = m.length, r = { images: 0, ordre: 0, clignoteOrdre: 0, clignoteDir: 0, saccades: 0, surLila: 0, entreEux: 0, maxLoin: 0, sauts: 0 }; let av = null, on = true; const der = {};
  const change = (k, t, c) => { if (t - (der[k] ?? -9999) < 280) r[c]++; der[k] = t; };
  const f = (t) => { if (!on) return; if (j.mode === 'jeu') { r.images++; const l = j.lila, lp = 100 + l.y - j.salle.oy, e = m.map((q) => ({ x: q.x, y: q.y, d: q.dir, a: q.marche, p: q.pantin ? q.pantin.boite.depth : q.im.depth })), o = []; e.forEach((q, i) => { o.push(q.p > lp); for (let k = 0; k < i; k++) o.push(q.p > e[k].p); });
    if (av) { o.forEach((x, i) => { if (x !== av.o[i]) { r.ordre++; change(`o${i}`, t, 'clignoteOrdre'); } }); e.forEach((q, i) => { const b = av.e[i]; if (q.d !== b.d) change(`d${i}`, t, 'clignoteDir'); if (q.a !== b.a) change(`a${i}`, t, 'saccades'); if (Math.hypot(q.x - b.x, q.y - b.y) > 14) r.sauts++; }); }
    e.forEach((q, i) => { if (Math.hypot((q.x - l.x) / 24, (q.y - l.y) / 13) < 1) r.surLila++; r.maxLoin = Math.max(r.maxLoin, Math.hypot(q.x - l.x, q.y - l.y) | 0); for (let k = 0; k < i; k++) if (Math.hypot((q.x - e[k].x) / 20, (q.y - e[k].y) / 11) < 1) r.entreEux++; }); av = { o, e }; } requestAnimationFrame(f); }; requestAnimationFrame(f);
  for (const [k, ms] of suite) { const c = k.split('+').filter(Boolean); c.forEach((q) => window.dispatchEvent(new KeyboardEvent('keydown', { code: q }))); await new Promise((s) => setTimeout(s, ms)); c.forEach((q) => window.dispatchEvent(new KeyboardEvent('keyup', { code: q }))); }
  on = false; r.passages = r.surLila + r.entreEux; r.sur = `${Math.round((r.surLila / (r.images * n)) * 100)} % sur Lila, ${Math.round((r.entreEux / (r.images * n)) * 100)} % entre eux`; return r;
}
export const TRAJETS = { ligne: [['KeyD', 900], ['', 700], ['KeyA', 1500], ['', 700], ['KeyW', 500], ['KeyD', 1200], ['KeyS', 700], ['', 600]], zigzag: [['KeyD', 250], ['KeyA', 250], ['KeyD', 250], ['KeyA', 250], ['KeyW', 250], ['KeyS', 250], ['KeyD', 250], ['KeyA+KeyW', 250], ['KeyD+KeyS', 400], ['KeyA', 300], ['', 900]], pause: [['', 1500]] };
window.compagnons = async () => { await window.etage(2); const libre = () => window.attends(() => window.J().mode === 'jeu' && !window.J().ui.dialogue, 9), j = window.J(); j.gagneMax(2); for (const c of ['minette', 'curry']) { j.prendObjet(c); await new Promise((s) => setTimeout(s, 200)); await libre(); } return j.cortege.membres.length; };
window.mesure = mesure; window.TRAJETS = TRAJETS;
