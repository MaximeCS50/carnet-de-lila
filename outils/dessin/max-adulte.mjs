// Max adulte : cinq propositions de tête (48 x 46, trois directions, cinq expressions), toutes avec un profil court et rond.
// Chaque modèle est une liste de réglages ; le dessin est le même pour tous. Planche à regarder : node outils/planche-max-adulte.mjs
import { Toile } from './toile.mjs';
import { C } from './couleurs.mjs';
const BRUN = ['#2c1a16', '#5b3a28', '#8f6240'], FONCE = ['#1e1312', '#45291f', '#74503a'], N = '#15121a', IRIS = { K: '#1d1418', W: '#ffffff', D: '#17402a', G: '#2b683a', g: '#5fa862' };
const ROUX = ['#7a4630', '#955a3c', '#ae7450', '#c8956f', '#e2b394'], BRUNE = ['#5f3527', '#7c4932', '#9a6243', '#ba8460', '#dcab8a'];
const OEIL = {
  doux: ['.KKKK.', 'KWWDDK', 'KWDKGK', 'KWGKgK', '.WGgg.'],
  grand: ['.KKKK.', 'KKKKKK', 'KWWKKK', 'KWWKGK', 'KKDGGK', '.KGgg.'],
};
// visage : [centre x, centre y, rayon x, rayon y, carrure] ; crane : pareil ; chignon : [x, y, rx, ry] ; oeil et verre : positions de gauche et de droite.
export const ADULTES = {
  1: { nom: 'Le même, profil court', cheveux: BRUN, poil: ROUX, oeil: 'doux', verre: [5.6, 5, 2.4], barbe: 3, bas: { crane: [24, 20.8, 15.4, 13, 2.2], visage: [24, 25, 14, 13.2, 2.1], chignon: [27, 7.4, 4.8, 4.2], x: [17.6, 31.4] }, cote: { crane: [22.8, 20.6, 14.2, 13, 2.2], visage: [27, 25.2, 11.4, 12.9, 2.2], chignon: [17.4, 7.2, 4.8, 4.2], x: [23.6, 33.6], pres: 5.2, loin: 3.8 } },
  2: { nom: 'Tout rond, grands yeux', cheveux: BRUN, poil: ROUX, oeil: 'grand', verre: [6, 5.8, 2.3], barbe: 3, bas: { crane: [24, 21.4, 15, 14, 2.3], visage: [24, 25.8, 12.6, 12, 2.4], chignon: [24, 6.8, 5.6, 4.2], x: [17.4, 30.6] }, cote: { crane: [23.4, 21.4, 14.4, 14, 2.3], visage: [27, 25.8, 11, 12, 2.4], chignon: [20, 6.8, 5.4, 4.2], x: [23.4, 33.6], pres: 5.4, loin: 3.9 } },
  3: { nom: 'Cheveux tirés, petit chignon bas', cheveux: FONCE, poil: BRUNE, oeil: 'doux', verre: [5.6, 5, 2.8], epais: true, barbe: 4, front: 11.4, bas: { crane: [24, 20.6, 14.2, 13, 2.3], visage: [24, 25, 12.8, 13, 2.5], x: [17.6, 30.4] }, cote: { crane: [23.2, 20.6, 13.8, 13, 2.3], visage: [27.2, 25, 10.8, 13, 2.5], chignon: [10.4, 27, 4, 4.2], x: [23.6, 33.6], pres: 5.2, loin: 3.8 }, dos: [24, 25, 4.8, 4.8] },
  4: { nom: 'Vrai profil, un seul œil', cheveux: BRUN, poil: ROUX, oeil: 'doux', verre: [5.6, 5, 2.4], barbe: 3, bas: { crane: [24, 20.8, 14.6, 13, 2.2], visage: [24, 25, 13, 13, 2.2], chignon: [25, 7.2, 4.8, 4.2], x: [17.6, 30.4] }, cote: { crane: [22.4, 20.6, 13.8, 13, 2.2], visage: [25.8, 25.2, 11.6, 12.8, 2.3], chignon: [14.4, 8.4, 4.8, 4.4], x: [31.2], nez: true, barbe: 6 } },
  5: { nom: 'Barbe fournie, grosses lunettes', cheveux: FONCE, poil: BRUNE, oeil: 'doux', verre: [6, 5.2, 3.2], epais: true, barbe: 6, bas: { crane: [24, 20.8, 14.8, 13, 2.3], visage: [24, 25.4, 13.2, 13, 2.7], chignon: [26, 7.2, 5, 4.2], x: [17.2, 30.8] }, cote: { crane: [23, 20.6, 14.2, 13, 2.3], visage: [27, 25.4, 11, 13, 2.7], chignon: [17.4, 7.2, 5, 4.2], x: [23.4, 33.6], pres: 5.4, loin: 3.9 } },
};

// Barbe : plus on est près du bord de la mâchoire, plus elle est foncée. n = épaisseur.
function barbe(t, v, cx, m, cote, n) {
  const p = m.poil, dist = (x, y) => { for (let r = 1; r <= n; r++) for (const [a, b] of [[-r, 0], [r, 0], [0, r], [-r * 0.7, r * 0.7], [r * 0.7, r * 0.7]]) if (!v.a(Math.round(x + a), Math.round(y + b))) return r; return 9; };
  t.peint(t.forme().si((x, y) => v.a(x, y) && y > (cote && x > cx + 3 ? 31 : 28) && dist(x, y) <= Math.min(n, 1 + (y - 28) / 1.6)), (x, y) => { const r = dist(x, y), k = (r - 1) / n; return p[k < 0.3 ? 1 : k < 0.62 ? 2 : (x + y) % 2 ? 3 : 4]; });
}
const lignes = (t, f, c, l) => l.forEach(([a, b, x, y]) => t.peint(t.forme().trait(a, b, x, y).dans(f), c));

export function teteAdulte(n, dir = 'bas', e = 'normal') {
  const m = ADULTES[n], t = new Toile(48, 46), cote = dir === 'cote', k = cote ? m.cote : m.bas, ch = m.cheveux, crane = t.forme().ovale(...k.crane), P = C.peau;
  const chignon = (q) => { if (!q) return; t.ombre(t.forme().ovale(...q), ch, { bas: 2, droite: 2, haut: 1 }); t.peint(t.forme().trait(q[0] - q[2] * 0.4, q[1] + 1, q[0] + q[2] * 0.3, q[1] - q[3] * 0.4), ch[2]); };
  if (dir !== 'haut') chignon(k.chignon); t.ombre(crane, ch, { bas: 2, droite: 2, haut: 1 }); const [cx, cy, rx] = k.crane;
  if (!cote) t.ombre(t.forme().ovale(cx - rx + 1, 26.4, 2.4, 3.2).ovale(cx + rx - 1, 26.4, 2.4, 3.2), P);
  if (dir === 'haut') { // de dos : les cheveux convergent vers le chignon
    const q = m.dos || [k.chignon[0] * 0.5 + 12, 10.4, 5.4, 4.8];
    if (m.dos) { lignes(t, crane, ch[0], [[13, 15, 20, 22], [35, 15, 28, 22], [24, 9, 24, 20], [18, 10, 22, 20], [30, 10, 26, 20], [15, 31, 20, 29], [33, 31, 28, 29]]); lignes(t, crane, ch[2], [[15, 12, 21, 20], [27, 9, 25, 18]]); }
    else { for (const [x, y] of [[12, 27], [16, 31], [21, 33], [27, 33], [32, 31], [36, 27]]) lignes(t, crane, ch[0], [[x, y, q[0] + (x - 24) * 0.2, q[1] + 3]]); lignes(t, crane, ch[2], [[14, 24, q[0] - 4, q[1] + 2], [33, 22, q[0] + 4, q[1] + 1]]); }
    chignon(q); if (!m.dos) t.rect(q[0] - 4 | 0, Math.round(q[1] + 4), 9, 1, N); return t.contour(C.trait);
  }
  const [fx, , frx] = k.visage, v = t.forme().ovale(...k.visage), haut = m.front ?? 12.6; if (k.nez) v.plus(t.forme().ovale(37, 30, 2, 1.7)); v.si((x, y) => y < haut + (Math.abs(x + 0.5 - fx - (cote ? 1 : 0)) / (frx - 0.8)) ** 3 * 7, 0); t.ombre(v, P, { bas: 1, droite: 1, haut: 0 });
  // cheveux tirés vers le chignon
  const q = k.chignon || [cx, 8], o = fx - 24, sauf = crane.copie().sauf(v); lignes(t, sauf, ch[0], [[q[0] - 1, q[1] + 2, cx - rx + 4, 18], [q[0] + 3, q[1] + 3, 35 + o * 0.5, 15]]); lignes(t, sauf, ch[2], [[q[0] - 3, q[1] + 3, cx - rx + 3, 15], [q[0] + 2, q[1] + 4, 32 + o * 0.5, 12]]);
  if (cote) { lignes(t, sauf, ch[0], [[q[0], q[1] + 5, 13, 26], [cx - rx + 3, 23, 16, 30]]); lignes(t, sauf, ch[2], [[q[0] - 2, q[1] + 5, cx - rx + 3, 21]]); const X = fx - frx + 0.2; t.ombre(t.forme().ovale(X, 27, 2.4, 3.2), P); t.px(X - 0.5 | 0, 27, P[0]); }
  const bx = k.nez ? 33 : cote ? fx + 2 : 24, by = 34; barbe(t, v, bx, m, cote, k.barbe ?? m.barbe);
  // yeux, lunettes et sourcils
  k.x.forEach((x, i) => {
    const loin = cote && i, r = loin ? k.loin : (k.pres ?? m.verre[0]), Y = 26, X = Math.round(x - 3);
    if (e === 'mal') t.texte(X + 1, Y - 2, i ? ['...K', '.KK.', 'K...', '.KK.', '...K'] : ['K...', '.KK.', '...K', '.KK.', 'K...'], IRIS); else if (e === 'joie') t.texte(X, Y - 1, ['..KK..', '.K..K.', 'K....K'], IRIS); else if (e === 'cligne') t.texte(X, Y + 1, ['KKKKKK'], IRIS);
    else { const g = OEIL[m.oeil]; t.texte(X, Y - (g.length > 5 ? 3 : g.length > 4 ? 3 : 2), loin ? g.map((l) => l.slice(0, 5)) : g, IRIS); }
    const verre = t.forme().ovale(x, Y, r, m.verre[1], m.verre[2]); t.peint(verre.copie().sauf(t.forme().ovale(x, Y, r - 1, m.verre[1] - 1, m.verre[2])), N); if (m.epais) t.peint(verre.copie().si((a, b) => b > Y - m.verre[1] + 1, 0), N); t.px(Math.round(x - r + 1.4), Math.round(Y - m.verre[1] + 2), '#ffffff');
    const s = Y - m.verre[1] - (e === 'mal' ? 2 : m.epais ? 3 : 2.6) | 0, w = loin ? 4 : 5, S = Math.round(x - w / 2); if (e === 'mal') lignes(t, v, ch[1], [i ? [S, s + 2, S + w, s] : [S, s, S + w, s + 2]]); else { t.rect(S, s, w, 1, ch[1]); t.px(i ? S + w : S - 1, s + 1, ch[1]); }
  });
  const [a, b] = k.x, ry = 25, pr = k.pres ?? m.verre[0]; if (b) t.rect(Math.round(a + pr - 0.5), ry, Math.max(1, Math.round(b - a - pr - (cote ? k.loin : pr) + 1)), 1, N); if (cote) t.rect(fx - frx + 2 | 0, ry, Math.max(1, Math.round(a - pr - (fx - frx + 2) + 1)), 1, N); else { t.rect(cx - rx + 2 | 0, ry, Math.max(1, Math.round(a - m.verre[0] - cx + rx - 1.5)), 1, N); t.rect(Math.round(b + m.verre[0]), ry, Math.max(1, Math.round(cx + rx - 2 - b - m.verre[0])), 1, N); }
  // nez, moustache, bouche, joues
  if (!k.nez) { t.px(bx - 1, 31, '#ecb39a'); t.px(bx, 31, P[0]); } const c = m.poil; t.texte(bx - 5, 32, k.nez ? ['...DDDD.', '..D..D..'] : m.barbe > 4 ? ['.DDDDDDDD.', 'DDD....DDD', 'DD......DD'] : ['.DDDDDDD.', 'DD......DD'], { D: c[m.barbe > 3 ? 0 : 1] });
  if (e === 'bisou') t.texte(bx - 2, by - 1, ['.RR.', 'RKKr', '.rr.'], { R: '#c4505c', r: '#f08a94', K: '#8a2c3e' }); else if (e === 'mal') { t.rect(bx - 2, by, 4, 2, '#6a2230'); } else if (e === 'joie') { t.rect(bx - 3, by - 1, 6, 1, '#6a2230'); t.rect(bx - 3, by, 6, 1, '#ffffff'); t.rect(bx - 2, by + 1, 4, 1, '#c4505c'); } else { t.rect(bx - 2, by, 4, 1, '#96404a'); t.px(bx + 2, by - 1, '#96404a'); if (!k.nez) t.px(bx - 3, by - 1, '#96404a'); t.rect(bx - 1, by + 1, 2, 1, '#dc9486'); }
  for (const x of k.nez ? [24, 25] : cote ? [fx - 6, fx - 5, fx + 8] : [13, 14, 33, 34]) if (v.a(x | 0, 31)) t.px(x | 0, 31, C.joue + 'aa');
  return t.contour(C.trait);
}
