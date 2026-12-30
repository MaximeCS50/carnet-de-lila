// Fabrique un étage différent à chaque partie. L'ordre du « chemin » garantit l'histoire : collège, lac, boss.
export const SENS = { haut: [0, -1], bas: [0, 1], gauche: [-1, 0], droite: [1, 0] };
export const INVERSE = { haut: 'bas', bas: 'haut', gauche: 'droite', droite: 'gauche' };
const cle = (x, y) => `${x},${y}`, melange = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Beaucoup de lieux refusent une porte en haut ? Le chemin part alors plus souvent sur les côtés. « zigzag » : au contraire, il monte et descend dès qu'il peut (étage long, la carte reste compacte).
const cotes = (e) => { const o = melange(Object.keys(SENS)), debout = (s) => s === 'haut' || s === 'bas'; if (e.zigzag) return Math.random() < 0.8 ? o.sort((a, b) => debout(b) - debout(a)) : o; return e.sansHaut?.length > 3 && Math.random() < 0.6 ? o.sort((a, b) => debout(a) - debout(b)) : o; };

export function genere(etage) { for (let i = 0; i < 20000; i++) { const s = essai(etage); if (s) return s; } throw new Error('étage impossible à générer'); }
function essai(etage) {
  const salles = [], g = new Map(), sansNord = (t) => etage.lieux[t]?.sansNord;
  const libre = (x, y) => !g.has(cle(x, y)), voisines = (x, y) => Object.values(SENS).filter(([a, b]) => g.has(cle(x + a, y + b))).length;
  const pose = (x, y, type, etape) => { const s = { id: salles.length, gx: x, gy: y, type, etape, portes: {}, nettoyee: false, visitee: false, vue: false, casses: [], ramasse: [] }; salles.push(s); g.set(cle(x, y), s); return s; };
  const relie = (a, b, sens, genre) => { a.portes[sens] = { vers: b.id, genre, ouverte: genre !== 'secrete' }; b.portes[INVERSE[sens]] = { vers: a.id, genre, ouverte: genre !== 'secrete' }; };
  // « sans » : les murs où ce lieu n'accepte pas de porte ; « sansHaut » : les décors (connus d'avance dans un étage à « parcours ») dont le paysage serait caché
  const interdit = (t, sens, fond) => (sens === 'haut' && (sansNord(t) || (fond && etage.sansHaut?.includes(fond)))) || etage.lieux[t]?.sans?.includes(sens);
  const permis = (a, typeB, sens, fondB) => !interdit(a.type, sens, a.fond) && !interdit(typeB, INVERSE[sens], fondB) && !(etage.lieux[typeB]?.boss && sens !== 'haut'); // on entre toujours chez un boss par le bas
  let cur = pose(0, 0, etage.chemin[0], 0), partie = 0, lieux = 0; cur.partie = 0;
  for (let i = 1; i < etage.chemin.length; i++) {
    const type = etage.chemin[i], fond = type === 'combat' ? etage.parcours?.[lieux++] : undefined, opt = cotes(etage).filter((s) => { const x = cur.gx + SENS[s][0], y = cur.gy + SENS[s][1]; return libre(x, y) && voisines(x, y) === 1 && permis(cur, type, s, fond); });
    if (!opt.length) return null; const n = pose(cur.gx + SENS[opt[0]][0], cur.gy + SENS[opt[0]][1], type, i / (etage.chemin.length - 1)); if (fond) n.fond = fond; relie(cur, n, opt[0], type === 'boss' ? 'boss' : 'normale'); cur = n; if (etage.jalons?.includes(type)) partie++; n.partie = partie;
  }
  for (const type of etage.annexes) {
    const lieu = type === 'combat' ? etage.fondAnnexe : undefined;
    const choix = melange(salles.filter((s) => s.type === 'combat')).flatMap((s) => cotes(etage).map((d) => [s, d])).find(([s, d]) => { const x = s.gx + SENS[d][0], y = s.gy + SENS[d][1]; return libre(x, y) && voisines(x, y) === 1 && permis(s, type, d, lieu); });
    if (!choix) return null; const [s, d] = choix, n = pose(s.gx + SENS[d][0], s.gy + SENS[d][1], type, s.etape); n.annexe = true; if (lieu) n.fond = lieu; n.partie = s.partie; relie(s, n, d, type === 'bonus' ? 'bonus' : 'normale');
  }
  // Passage secret : la case libre qui touche le plus de salles ordinaires. Il ne relie jamais deux moments
  // de l'histoire : impossible d'atteindre le lac sans passer par le collège.
  let mieux = null; for (const s of salles) for (const d in SENS) { const x = s.gx + SENS[d][0], y = s.gy + SENS[d][1]; if (!libre(x, y)) continue; const v = Object.keys(SENS).map((k) => [k, g.get(cle(x + SENS[k][0], y + SENS[k][1]))]).filter(([k, a]) => a && ['combat', 'bonus', 'depart'].includes(a.type) && !etage.lieux[a.type]?.sansSecret && permis(a, 'secret', INVERSE[k])); const p0 = v[0]?.[1].partie; for (let i = v.length - 1; i >= 0; i--) if (v[i][1].partie !== p0) v.splice(i, 1); const n = v.length + Math.random() * 0.5; if (v.length && (!mieux || n > mieux.n)) mieux = { x, y, v, n }; }
  if (mieux) { const n = pose(mieux.x, mieux.y, 'secret', 0.5); mieux.v.forEach(([k, a]) => relie(n, a, k, 'secrete')); }
  // Décor, plan et ennemis de chaque salle ordinaire
  const plans = melange(etage.plans), pris = {}; let ip = 0, avant = '';
  if (etage.parcours && !voyage(salles.filter((s) => s.type === 'combat' && !s.annexe), etage)) return null;
  if (etage.dernier) salles.filter((s) => s.type === 'combat' && !s.annexe).at(-1).fond = etage.dernier; // toujours le même lieu juste avant le boss
  if (etage.tour && !visite(salles.filter((s) => !etage.lieux[s.type] && !s.fond), etage)) return null;
  for (const s of salles) {
    const lieu = etage.lieux[s.type]; if (lieu) { s.fond = Array.isArray(lieu.fond) ? lieu.fond[(pris[s.type] = (pris[s.type] ?? -1) + 1) % lieu.fond.length] : lieu.fond; continue; }
    if (!s.fond) { const f = etage.fonds(s.etape, s.annexe).filter((n, _, t) => n !== avant || t.length === 1); s.fond = avant = f[(Math.random() * f.length) | 0]; } s.plan = plans[ip++ % plans.length]; s.groupe = etage.groupe(s.etape, s.fond, s);
  }
  return salles;
}
// Étages où l'on se promène : chaque salle est un lieu différent. « sansHaut » : lieux dont le paysage serait caché par une porte.
function visite(salles, etage) {
  const sur = etage.toujours || [], autres = etage.tour.filter((n) => !sur.includes(n)); // « toujours » : les lieux qu'on veut voir à chaque partie
  for (let i = 0; i < 60; i++) { const f = melange([...sur, ...melange(autres)].slice(0, salles.length)); if (salles.every((s, k) => f[k] && !(s.portes.haut && etage.sansHaut?.includes(f[k])))) { salles.forEach((s, k) => { s.fond = f[k]; }); return true; } }
  return false;
}
// Étage 4 : les villes se suivent toujours dans le même ordre, le long du chemin.
function voyage(salles, etage) { if (salles.length !== etage.parcours.length) throw new Error('« parcours » doit nommer un lieu par salle de combat du chemin'); return salles.every((s, i) => { s.fond = etage.parcours[i]; return !(s.portes.haut && etage.sansHaut?.includes(s.fond)); }); }
