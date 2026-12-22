// Robot d'essai (développement seulement) : joue tout seul pour vérifier qu'un étage se termine.
// Dans la console du navigateur : (await import('/outils/robot.js')).lance({ direct: false })
const touches = new Set();
const appuie = (codes) => { for (const c of [...touches]) if (!codes.includes(c)) { touches.delete(c); window.dispatchEvent(new KeyboardEvent('keyup', { code: c })); } for (const c of codes) if (!touches.has(c)) { touches.add(c); window.dispatchEvent(new KeyboardEvent('keydown', { code: c })); } };
export const etat = { journal: [], coups: 0, actif: false, tours: 0 };
const PAS = 12;
function chemin(j, tx, ty) { // recherche en largeur sur une grille fine
  const s = j.salle, b = s.bornes, l = j.lila, r = 10, C = Math.floor((b.x1 - b.x0) / PAS) + 1, R = Math.floor((b.y1 - b.y0) / PAS) + 1, libre = (i, k) => { if (i < 0 || k < 0 || i >= C || k >= R) return false; const x = b.x0 + i * PAS, y = b.y0 + k * PAS; return !s.solides.some((o) => x > o.x - r && x < o.x + o.l + r && y > o.y - r && y < o.y + o.h + r); };
  const c = (x, y) => [Math.max(0, Math.min(C - 1, Math.round((x - b.x0) / PAS))), Math.max(0, Math.min(R - 1, Math.round((y - b.y0) / PAS)))], [a, d] = c(l.x, l.y), [e, f] = c(tx, ty), de = new Map([[`${a},${d}`, null]]), file = [[a, d]]; let fin = null, mieux = 1e9;
  while (file.length) { const [i, k] = file.shift(), q = Math.hypot(i - e, k - f); if (q < mieux) { mieux = q; fin = [i, k]; } if (q === 0) break; for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = `${i + x},${k + y}`; if (!de.has(n) && libre(i + x, k + y)) { de.set(n, [i, k]); file.push([i + x, k + y]); } } }
  const p = []; for (let n = fin; n; n = de.get(`${n[0]},${n[1]}`)) p.unshift(n); const v = p[Math.min(2, p.length - 1)]; return p.length > 1 ? [b.x0 + v[0] * PAS, b.y0 + v[1] * PAS] : [tx, ty];
}
function versPorte(j, direct) { // la prochaine porte à prendre
  const dep = j.salle.data.id, de = { [dep]: null }, file = [dep]; let but = null; const S = j.salles; while (file.length) { const id = file.shift(), d = S[id]; if (id !== dep && !d.visitee && (d.type !== 'boss' || direct || !S.some((x) => !x.visitee && x.type !== 'boss' && x.type !== 'secret')) && !(direct && d.annexe)) { but = id; break; } for (const [s, p] of Object.entries(d.portes)) if (p.ouverte && !(p.vers in de)) { de[p.vers] = [id, s]; file.push(p.vers); } } if (but === null) return null; while (de[but][0] !== dep) but = de[but][0]; return de[but][1];
}
function pense(o) {
  const { jeu, cmd } = window, j = jeu.scene.getScene('Jeu'); if (!jeu.scene.isActive('Jeu') || !j.lila) { appuie([]); if (jeu.scene.isActive('Fin') && !etat.fin) { etat.fin = true; etat.journal.push(`FIN à ${Math.round((performance.now() - etat.debut) / 1000)} s`); } return; }
  if (j.lila.vie < etat.vie) etat.coups += etat.vie - j.lila.vie; etat.vie = j.lila.vie; const id = `${j.salle.data.id}:${j.salle.data.type}`; if (id !== etat.salle) { etat.salle = id; etat.journal.push(`${Math.round((performance.now() - etat.debut) / 1000)}s ${id} [${(j.salle.data.groupe || []).join(' ')}] vie ${j.lila.vie}/${j.lila.s.vieMax}`); }
  if (j.mode === 'pause') { if (Math.random() < 0.05) cmd.surPause(); return; }
  if (cmd.surTape && j.mode !== 'jeu') { if (Math.random() < (o.lent ? 0.012 : 0.25)) cmd.surTape(); return; } if (j.mode === 'perdu') { if (!etat.mort) { etat.mort = true; etat.journal.push(`PERDU dans ${id}`); } const b = cmd.boutons.at(-1); if (j.ui.menu) { b?.action(); etat.mort = false; } return; } if (j.mode !== 'jeu') { appuie([]); return; }
  const l = j.lila, s = j.salle, t = []; let vise = null; const ens = s.cibles();
  if (ens.length || s.ferme) {
    const e = ens.filter((q) => !q.protege).sort((a, b) => (b.faible ? 1 : 0) - (a.faible ? 1 : 0) || Math.hypot(a.x - l.x, a.y - l.y) - Math.hypot(b.x - l.x, b.y - l.y))[0]; if (e) { const dx = e.x - l.x, dy = e.y - l.y, h = Math.abs(dx) > Math.abs(dy); if ((h ? Math.abs(dy) : Math.abs(dx)) < 24) t.push(h ? (dx > 0 ? 'ArrowRight' : 'ArrowLeft') : dy > 0 ? 'ArrowDown' : 'ArrowUp'); const D = e.pvMax ? 135 : 115; vise = h ? [e.x - Math.sign(dx) * D, e.y] : [e.x, e.y - Math.sign(dy) * Math.min(D, 100)]; const b = s.bornes; if (e !== etat.cible || e.pv !== etat.pv) Object.assign(etat, { cible: e, pv: e.pv, sans: 0 }); if (++etat.sans > 70) { if (etat.sans % 40 === 31) etat.ailleurs = [b.x0 + 20 + Math.random() * (b.x1 - b.x0 - 40), b.y0 + 20 + Math.random() * (b.y1 - b.y0 - 40)]; if (etat.ailleurs) { vise = etat.ailleurs; if (etat.sans > 190) etat.sans = 0; } } if (vise[0] < b.x0 + 12 || vise[0] > b.x1 - 12) vise[0] = e.x + Math.sign(dx) * D; if (vise[1] < b.y0 + 12 || vise[1] > b.y1 - 12) vise[1] = e.y + Math.sign(dy) * 90; }
  } else {
    const r = s.ramassables.find((q) => q.souvenir || q.type === 'doudou' || l.vie < l.s.vieMax); if (s.objet) vise = [s.objet.x, s.objet.y]; else if (r) vise = [r.x, r.y]; else if (s.max && !s.data.fait) vise = [s.max.boite.x, s.oy + 206]; else if (s.rdv && !s.data.fait) vise = [s.rdv.x, s.rdv.y]; else if (s.chats?.length) vise = [s.chats[0].x, s.chats[0].y]; else if (s.page) vise = [s.page.x, s.oy + 248];
    else { const p = versPorte(j, o.direct); if (!p) { appuie([]); return; } const [x, y] = s.lieuPorte(p), h = p === 'haut' || p === 'bas', pres = h ? Math.abs(l.x - x) < 12 : Math.abs(l.y - y) < 12; const b = s.bornes; vise = [h ? x : p === 'gauche' ? b.x0 : b.x1, h ? (p === 'haut' ? b.y0 : b.y1) : y]; if (pres && Math.hypot(vise[0] - l.x, vise[1] - l.y) < 40) { appuie([{ haut: 'KeyW', bas: 'KeyS', gauche: 'KeyA', droite: 'KeyD' }[p]]); return; } }
  }
  const abri = s.boss?.refuge?.(l); if (abri) vise = [abri.x, abri.y];
  if (vise) { let [x, y] = abri ? vise : chemin(j, ...vise), dx = x - l.x, dy = y - l.y; for (const q of [...ens, ...j.tirs.ennemis]) { const a = l.x - q.x, b = l.y - q.y, d = Math.hypot(a, b) || 1; if (d < 62) { dx += (a / d) * (62 - d) * 1.3; dy += (b / d) * (62 - d) * 1.3; } } const g = s.boss?.danger; if (g) { const a = l.x - g.x || 1, b = l.y - g.y; if (Math.hypot(a, b) < g.r) { dx = Math.sign(l.x < s.ox + 257 ? 1 : -1) * 40; dy = 0; } } const z = Math.hypot(dx, dy) < 5 ? 9 : 3; if (dx > z) t.push('KeyD'); if (dx < -z) t.push('KeyA'); if (dy > z) t.push('KeyS'); if (dy < -z) t.push('KeyW'); }
  appuie(t);
}
export function lance(o = {}) { if (etat.actif) clearInterval(etat.actif); Object.assign(etat, { journal: [], coups: 0, debut: performance.now(), salle: null, fin: false, mort: false }); etat.actif = setInterval(() => { try { pense(o); } catch (e) { etat.journal.push(`ERREUR ${e.message}`); clearInterval(etat.actif); } }, 40); return 'parti'; }
export function stop() { clearInterval(etat.actif); etat.actif = false; appuie([]); return etat; }
window.robot = { lance, stop, etat };
// Petites aides pour les essais depuis la console.
window.J = () => window.jeu.scene.getScene('Jeu');
window.attends = async (f, s = 28) => { const t0 = performance.now(), sur = () => { try { return f(); } catch { return false; } }; while (!sur() && performance.now() - t0 < s * 1000) await new Promise((o) => setTimeout(o, 60)); return [sur(), ...etat.journal]; };
// Commence directement un étage, ou va dans la première salle d'un type donné.
window.err = []; { const c = console.error; console.error = (...a) => { window.err.push(a.map((x) => x?.stack || String(x)).join(' ').slice(0, 300)); c(...a); }; }
window.etage = async (n, objets = []) => { const { jeu, partie } = window; Object.assign(partie, { etage: n, objets, max: 0, vus: [], souvenirs: [] }); jeu.scene.getScenes(true).forEach((s) => jeu.scene.stop(s.scene.key)); jeu.scene.start('Jeu'); await new Promise((r) => setTimeout(r, 800)); await window.attends(() => window.J().mode === 'jeu', 12); };
window.vaA = (type) => { const j = window.J(), d = j.salles.find((s) => s.type === type); j.salle.ferme = false; j.passe('haut', d.id); return d.id; };
window.vaAu = (fond) => { const j = window.J(), d = j.salles.find((s) => s.fond === fond); j.salle.ferme = false; j.passe(Object.keys(d.portes).includes('bas') ? 'haut' : 'bas', d.id); return d.id; };
window.tape = async (n, ms = 700) => { for (let i = 0; i < n; i++) { window.cmd.surTape?.(); await new Promise((r) => setTimeout(r, ms)); } };
window.photo = async (f, s = 25) => { const r = await window.attends(f, s); window.jeu.scene.pause('Jeu'); return r[0]; };
