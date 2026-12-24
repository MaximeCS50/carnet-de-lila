// La tête de Max adulte, choisie par Maxime le 24/12 : 48 x 46, trois directions, cinq expressions. Le corps est dans personnages.mjs.
// De profil, le visage et le chignon restent au-dessus du corps (32 pixels de large, comme Lila) : sinon la tête paraît longue.
import { Toile } from './toile.mjs';
import { C } from './couleurs.mjs';
const CH = ['#2c1a16', '#5b3a28', '#8f6240'], POIL = ['#7a4630', '#955a3c', '#ae7450', '#c8956f', '#e2b394'], N = '#15121a', IRIS = { K: '#1d1418', W: '#ffffff', D: '#17402a', G: '#2b683a', g: '#5fa862' };
const OEIL = ['.KKKK.', 'KWWDDK', 'KWDKGK', 'KWGKgK', '.WGgg.'], BARBE = 3, FRONT = 12.6, VERRE = 5; // épaisseur de la barbe, haut du front, demi-hauteur d'un verre
// visage et crâne : [centre x, centre y, rayon x, rayon y, carrure] ; chignon : [x, y, rx, ry] ; yeux : [centre x, demi-largeur du verre]
const FORMES = {
  bas: { crane: [24, 20.8, 15.4, 13, 2.2], visage: [24, 25, 14, 13.2, 2.1], chignon: [27, 7.4, 4.8, 4.2], yeux: [[17.6, 5.6], [31.4, 5.6]] },
  cote: { crane: [22.8, 20.6, 14.2, 13, 2.2], visage: [27, 25.2, 11.4, 12.9, 2.2], chignon: [17.4, 7.2, 4.8, 4.2], yeux: [[23.6, 5.2], [33.6, 3.8]] },
  haut: { crane: [24, 20.8, 15.4, 13, 2.2], chignon: [25.5, 10.4, 5.4, 4.8] },
};

// Barbe : plus on est près du bord de la mâchoire, plus elle est foncée.
function barbe(t, v, cx, cote) {
  const dist = (x, y) => { for (let r = 1; r <= BARBE; r++) for (const [a, b] of [[-r, 0], [r, 0], [0, r], [-r * 0.7, r * 0.7], [r * 0.7, r * 0.7]]) if (!v.a(Math.round(x + a), Math.round(y + b))) return r; return 9; };
  t.peint(t.forme().si((x, y) => v.a(x, y) && y > (cote && x > cx + 3 ? 31 : 28) && dist(x, y) <= Math.min(BARBE, 1 + (y - 28) / 1.6)), (x, y) => { const k = (dist(x, y) - 1) / BARBE; return POIL[k < 0.3 ? 1 : k < 0.62 ? 2 : (x + y) % 2 ? 3 : 4]; });
}
const lignes = (t, f, c, l) => l.forEach(([a, b, x, y]) => t.peint(t.forme().trait(a, b, x, y).dans(f), c));

export function teteAdulte(dir = 'bas', e = 'normal') {
  const t = new Toile(48, 46), cote = dir === 'cote', k = FORMES[dir], P = C.peau, crane = t.forme().ovale(...k.crane), [cx, , rx] = k.crane, q = k.chignon;
  const chignon = () => { t.ombre(t.forme().ovale(...q), CH, { bas: 2, droite: 2, haut: 1 }); t.peint(t.forme().trait(q[0] - q[2] * 0.4, q[1] + 1, q[0] + q[2] * 0.3, q[1] - q[3] * 0.4), CH[2]); };
  if (dir !== 'haut') chignon(); t.ombre(crane, CH, { bas: 2, droite: 2, haut: 1 });
  if (!cote) t.ombre(t.forme().ovale(cx - rx + 1, 26.4, 2.4, 3.2).ovale(cx + rx - 1, 26.4, 2.4, 3.2), P); // les oreilles
  if (dir === 'haut') { // de dos : les cheveux convergent vers le chignon
    for (const [x, y] of [[12, 27], [16, 31], [21, 33], [27, 33], [32, 31], [36, 27]]) lignes(t, crane, CH[0], [[x, y, q[0] + (x - 24) * 0.2, q[1] + 3]]);
    lignes(t, crane, CH[2], [[14, 24, q[0] - 4, q[1] + 2], [33, 22, q[0] + 4, q[1] + 1]]); chignon(); t.rect(q[0] - 4 | 0, Math.round(q[1] + 4), 9, 1, N); return t.contour(C.trait);
  }
  const [fx, , frx] = k.visage, v = t.forme().ovale(...k.visage).si((x, y) => y < FRONT + (Math.abs(x + 0.5 - fx - (cote ? 1 : 0)) / (frx - 0.8)) ** 3 * 7, 0); t.ombre(v, P, { bas: 1, droite: 1, haut: 0 });
  // cheveux tirés vers le chignon
  const o = fx - 24, tires = crane.copie().sauf(v); lignes(t, tires, CH[0], [[q[0] - 1, q[1] + 2, cx - rx + 4, 18], [q[0] + 3, q[1] + 3, 35 + o * 0.5, 15]]); lignes(t, tires, CH[2], [[q[0] - 3, q[1] + 3, cx - rx + 3, 15], [q[0] + 2, q[1] + 4, 32 + o * 0.5, 12]]);
  if (cote) { lignes(t, tires, CH[0], [[q[0], q[1] + 5, 13, 26], [cx - rx + 3, 23, 16, 30]]); lignes(t, tires, CH[2], [[q[0] - 2, q[1] + 5, cx - rx + 3, 21]]); const X = fx - frx + 0.2; t.ombre(t.forme().ovale(X, 27, 2.4, 3.2), P); t.px(X - 0.5 | 0, 27, P[0]); }
  const bx = cote ? fx + 2 : 24, by = 34; barbe(t, v, bx, cote);
  // yeux, lunettes et sourcils
  k.yeux.forEach(([x, r], i) => {
    const loin = cote && i, Y = 26, X = Math.round(x - 3);
    if (e === 'mal') t.texte(X + 1, Y - 2, i ? ['...K', '.KK.', 'K...', '.KK.', '...K'] : ['K...', '.KK.', '...K', '.KK.', 'K...'], IRIS); else if (e === 'joie') t.texte(X, Y - 1, ['..KK..', '.K..K.', 'K....K'], IRIS); else if (e === 'cligne') t.texte(X, Y + 1, ['KKKKKK'], IRIS); else t.texte(X, Y - 3, loin ? OEIL.map((l) => l.slice(0, 5)) : OEIL, IRIS);
    t.peint(t.forme().ovale(x, Y, r, VERRE, 2.4).sauf(t.forme().ovale(x, Y, r - 1, VERRE - 1, 2.4)), N); t.px(Math.round(x - r + 1.4), Math.round(Y - VERRE + 2), '#ffffff');
    const s = Y - VERRE - (e === 'mal' ? 2 : 2.6) | 0, w = loin ? 4 : 5, S = Math.round(x - w / 2); if (e === 'mal') lignes(t, v, CH[1], [i ? [S, s + 2, S + w, s] : [S, s, S + w, s + 2]]); else { t.rect(S, s, w, 1, CH[1]); t.px(i ? S + w : S - 1, s + 1, CH[1]); }
  });
  // le pont et les branches des lunettes
  const [[a, ra], [b, rb]] = k.yeux, branche = (x0, x1) => t.rect(x0, 25, Math.max(1, x1), 1, N); branche(Math.round(a + ra - 0.5), Math.round(b - a - ra - rb + 1));
  if (cote) branche(fx - frx + 2 | 0, Math.round(a - ra - (fx - frx + 2) + 1)); else { branche(cx - rx + 2 | 0, Math.round(a - ra - cx + rx - 1.5)); branche(Math.round(b + rb), Math.round(cx + rx - 2 - b - rb)); }
  // nez, moustache, bouche, joues
  t.px(bx - 1, 31, '#ecb39a'); t.px(bx, 31, P[0]); t.texte(bx - 5, 32, ['.DDDDDDD.', 'DD......DD'], { D: POIL[1] });
  if (e === 'bisou') t.texte(bx - 2, by - 1, ['.RR.', 'RKKr', '.rr.'], { R: '#c4505c', r: '#f08a94', K: '#8a2c3e' }); else if (e === 'mal') t.rect(bx - 2, by, 4, 2, '#6a2230'); else if (e === 'joie') { t.rect(bx - 3, by - 1, 6, 1, '#6a2230'); t.rect(bx - 3, by, 6, 1, '#ffffff'); t.rect(bx - 2, by + 1, 4, 1, '#c4505c'); } else { t.rect(bx - 2, by, 4, 1, '#96404a'); t.px(bx + 2, by - 1, '#96404a'); t.px(bx - 3, by - 1, '#96404a'); t.rect(bx - 1, by + 1, 2, 1, '#dc9486'); }
  for (const x of cote ? [fx - 6, fx - 5, fx + 8] : [13, 14, 33, 34]) if (v.a(x, 31)) t.px(x, 31, C.joue + 'aa');
  return t.contour(C.trait);
}
