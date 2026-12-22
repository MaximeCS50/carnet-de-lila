// Fabrique un étage différent à chaque partie. L'ordre du « chemin » garantit l'histoire : collège, lac, boss.
export const SENS = { haut: [0, -1], bas: [0, 1], gauche: [-1, 0], droite: [1, 0] };
export const INVERSE = { haut: 'bas', bas: 'haut', gauche: 'droite', droite: 'gauche' };
const cle = (x, y) => `${x},${y}`, melange = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function genere(etage) { for (let i = 0; i < 3000; i++) { const s = essai(etage); if (s) return s; } throw new Error('étage impossible à générer'); }
function essai(etage) {
  const salles = [], g = new Map(), sansNord = (t) => etage.lieux[t]?.sansNord;
  const libre = (x, y) => !g.has(cle(x, y)), voisines = (x, y) => Object.values(SENS).filter(([a, b]) => g.has(cle(x + a, y + b))).length;
  const pose = (x, y, type, etape) => { const s = { id: salles.length, gx: x, gy: y, type, etape, portes: {}, nettoyee: false, visitee: false, vue: false, casses: [], ramasse: [] }; salles.push(s); g.set(cle(x, y), s); return s; };
  const relie = (a, b, sens, genre) => { a.portes[sens] = { vers: b.id, genre, ouverte: genre !== 'secrete' }; b.portes[INVERSE[sens]] = { vers: a.id, genre, ouverte: genre !== 'secrete' }; };
  const permis = (a, typeB, sens) => !(sens === 'haut' && sansNord(a.type)) && !(sens === 'bas' && sansNord(typeB)) && !(etage.lieux[typeB]?.boss && sens !== 'haut'); // on entre toujours chez un boss par le bas
  let cur = pose(0, 0, etage.chemin[0], 0), partie = 0; cur.partie = 0;
  for (let i = 1; i < etage.chemin.length; i++) {
    const type = etage.chemin[i], opt = melange(Object.keys(SENS)).filter((s) => { const x = cur.gx + SENS[s][0], y = cur.gy + SENS[s][1]; return libre(x, y) && voisines(x, y) === 1 && permis(cur, type, s); });
    if (!opt.length) return null; const n = pose(cur.gx + SENS[opt[0]][0], cur.gy + SENS[opt[0]][1], type, i / (etage.chemin.length - 1)); relie(cur, n, opt[0], type === 'boss' ? 'boss' : 'normale'); cur = n; if (etage.jalons?.includes(type)) partie++; n.partie = partie;
  }
  for (const type of etage.annexes) {
    const choix = melange(salles.filter((s) => s.type === 'combat')).flatMap((s) => melange(Object.keys(SENS)).map((d) => [s, d])).find(([s, d]) => { const x = s.gx + SENS[d][0], y = s.gy + SENS[d][1]; return libre(x, y) && voisines(x, y) === 1 && permis(s, type, d); });
    if (!choix) return null; const [s, d] = choix, n = pose(s.gx + SENS[d][0], s.gy + SENS[d][1], type, s.etape); n.annexe = true; n.partie = s.partie; relie(s, n, d, type === 'bonus' ? 'bonus' : 'normale');
  }
  // Passage secret : la case libre qui touche le plus de salles ordinaires. Il ne relie jamais deux moments
  // de l'histoire : impossible d'atteindre le lac sans passer par le collège.
  let mieux = null; for (const s of salles) for (const d in SENS) { const x = s.gx + SENS[d][0], y = s.gy + SENS[d][1]; if (!libre(x, y)) continue; const v = Object.keys(SENS).map((k) => [k, g.get(cle(x + SENS[k][0], y + SENS[k][1]))]).filter(([k, a]) => a && ['combat', 'bonus', 'depart'].includes(a.type) && permis(a, 'secret', INVERSE[k])); const p0 = v[0]?.[1].partie; for (let i = v.length - 1; i >= 0; i--) if (v[i][1].partie !== p0) v.splice(i, 1); const n = v.length + Math.random() * 0.5; if (v.length && (!mieux || n > mieux.n)) mieux = { x, y, v, n }; }
  if (mieux) { const n = pose(mieux.x, mieux.y, 'secret', 0.5); mieux.v.forEach(([k, a]) => relie(n, a, k, 'secrete')); }
  // Décor, plan et ennemis de chaque salle ordinaire
  const plans = melange(etage.plans); let ip = 0, avant = '';
  for (const s of salles) {
    const lieu = etage.lieux[s.type]; if (lieu) { s.fond = lieu.fond; continue; }
    const f = etage.fonds(s.etape, s.annexe).filter((n, _, t) => n !== avant || t.length === 1); s.fond = avant = f[(Math.random() * f.length) | 0]; s.plan = plans[ip++ % plans.length]; s.groupe = etage.groupe(s.etape, s.fond);
  }
  return salles;
}
