// Range les dessins sur quelques grandes planches : quinze fichiers arrivent bien plus vite sur un téléphone que cinq cents.
// Chaque case est bordée d'un pixel recopié : agrandie à l'écran, elle ne montre jamais un bout de sa voisine.
import { Toile } from './toile.mjs';

const DECOR = 514, LARGE = 1024, HAUT = 4000; // au-delà de 4096 pixels, certains téléphones refusent l'image
// Restent seuls : l'icône du site, et ce qui est très large ou se répète à l'infini (rivières, motif du fond).
const seul = (q) => q.l > DECOR || ['motif', 'icone'].includes(q.nom);

export const enToile = (q) => Object.assign(new Toile(q.l * q.n, q.h), { d: q.d });

// dessins : liste de { nom, l, h, n, d } (n cases de l x h côte à côte, d = leurs pixels), toujours dans le même ordre.
// Renvoie les toiles à enregistrer, et la place de chaque dessin : [l, h, n, planche, x, y, cases par ligne].
export function range(dessins) {
  const toiles = {}, places = {}, lots = { decors: [DECOR + 2, []], details: [LARGE, []] };
  for (const q of dessins) if (seul(q)) toiles[q.nom] = enToile(q); else lots[q.l === DECOR ? 'decors' : 'details'][1].push(q);
  for (const [lot, [large, liste]] of Object.entries(lots)) {
    // Les plus hauts d'abord ; chacun va sur la première étagère où il tient, sinon on ouvre une étagère, sinon une planche.
    const blocs = liste.map((q) => { const c = Math.min(q.n, Math.floor(large / (q.l + 2))); return { q, c, l: c * (q.l + 2), h: Math.ceil(q.n / c) * (q.h + 2) }; }).sort((a, b) => b.h - a.h || (a.q.nom < b.q.nom ? -1 : 1)), planches = [];
    for (const b of blocs) {
      let p = planches.find((v) => (b.sur = v.etageres.find((e) => e.x + b.l <= large && b.h <= e.h)) || v.h + b.h <= HAUT);
      if (!p) planches.push(p = { h: 0, etageres: [], poses: [] });
      if (!b.sur) { p.etageres.push(b.sur = { x: 0, y: p.h, h: b.h }); p.h += b.h; }
      p.poses.push([b, b.sur.x + 1, b.sur.y + 1]); b.sur.x += b.l;
    }
    planches.forEach((p, k) => {
      const nom = `${lot}-${k + 1}`, t = toiles[nom] = new Toile(large, p.h);
      for (const [{ q, c }, x, y] of p.poses) { places[q.nom] = [q.l, q.h, q.n, nom, x, y, c]; for (let i = 0; i < q.n; i++) pose(t, q, i, x + (i % c) * (q.l + 2), y + Math.floor(i / c) * (q.h + 2)); }
    });
  }
  return { toiles, places };
}

// Recopie la case i du dessin q en (X, Y), avec son bord d'un pixel.
function pose(t, q, i, X, Y) {
  for (let y = -1; y <= q.h; y++) {
    const a = (Math.max(0, Math.min(q.h - 1, y)) * q.l * q.n + i * q.l) * 4, b = a + q.l * 4, o = ((Y + y) * t.l + X) * 4;
    t.d.set(q.d.subarray(a, b), o); t.d.set(q.d.subarray(a, a + 4), o - 4); t.d.set(q.d.subarray(b - 4, b), o + q.l * 4);
  }
}
