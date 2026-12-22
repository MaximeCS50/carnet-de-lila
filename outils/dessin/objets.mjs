// Objets, souvenirs, cœurs, tirs, particules, portes et éléments d'interface.
import { Toile } from './toile.mjs';
import { C } from './couleurs.mjs';
const K = C.trait, T = (l, h) => new Toile(l, h), OR = ['#c99a1c', '#ffd24a', '#fff3a8'], ROSE = ['#b8284c', '#f0506a', '#ff9aa8'];
const C3 = (f, l = 30, h = 30) => { const t = T(l, h); f(t); return t.contour(K); };
export const coeur = (l, h, g) => { const t = T(l, h), r = (l - 2) / 4; const f = t.forme().si((x, y) => { const X = (x + 0.5 - l / 2) / (l / 2 - 1) * 1.18, Y = -(y + 0.5 - h * 0.46) / (h / 2 - 1) * 1.12; return (X * X + Y * Y - 0.92) ** 3 - X * X * Y ** 3 * 1.35 <= 0; }); t.ombre(f, g, { bas: Math.max(1, h / 9 | 0), droite: Math.max(1, l / 9 | 0) }); t.rect(Math.round(l * 0.27), Math.round(h * 0.26), Math.max(1, l / 9 | 0), Math.max(1, l / 9 | 0), '#ffffff'); return t.contour(g[3] || K); };
// Tirs de Lila : une couleur par pouvoir
export const TIRS = [['#d83a60', '#ff6a8a', '#ffc0cc', '#6a1430'], ['#a80c34', '#f01c4c', '#ff90a0', '#4a0418'], ['#2a7ac0', '#6ac0ff', '#d0f0ff', '#143a6a'], ['#2a9a5a', '#6ae08a', '#d0ffd8', '#0c4a2a'], ['#c08a10', '#ffd24a', '#fff6b8', '#6a4008'], ['#7a3ac0', '#c08aff', '#ecd8ff', '#3a146a']];
export const tirs = () => TIRS.map((g) => coeur(15, 14, g));
export const tirsEnnemis = () => [['#1c3a7a', '#3e6ac8', '#8ab0ff'], ['#c84a86', '#ff8ac0', '#ffd8ec'], ['#c9b48c', '#fff8dc', '#ffffff'], ['#a83a1c', '#f07a3a', '#ffc87a']].map((g) => { const t = T(15, 14); t.ombre(t.forme().ovale(7.5, 7, 5, 5), g); t.rect(5, 4, 2, 2, '#fff'); return t.contour(K); });

export const OBJETS = {
  baladeur: (t) => { t.ombre(t.forme().rect(5, 6, 14, 20), ['#c0b8cc', '#f0ecf8', '#ffffff'], { bas: 2, droite: 2 }); t.rect(7, 8, 9, 6, '#4a8ab8'); t.rect(8, 9, 4, 1, '#c8ecff'); t.peint(t.forme().ovale(11.5, 20, 4, 4), '#a89ab8'); t.peint(t.forme().ovale(11.5, 20, 1.6, 1.6), '#fff'); t.peint(t.forme().trait(19, 8, 24, 5).trait(24, 5, 25, 14), '#fff8ee'); t.ombre(t.forme().ovale(25, 17, 3, 3), ROSE); },
  barrette: (t) => { t.ombre(t.forme().poly([[15, 2], [19, 10], [28, 11], [21, 17], [23, 27], [15, 22], [7, 27], [9, 17], [2, 11], [11, 10]]), OR, { bas: 2, droite: 2 }); t.rect(11, 12, 2, 2, '#fff'); },
  scoubidou: (t) => { const c = [['#2a7ac0', '#6ac0ff', '#d0f0ff'], ROSE]; for (let i = 0; i < 6; i++) t.ombre(t.forme().rect(9 + (i % 2) * 5, 3 + i * 3, 7, 4), c[i % 2], { bas: 1, droite: 1 }); t.peint(t.forme().trait(11, 21, 6, 27, 2), '#6ac0ff'); t.peint(t.forme().trait(17, 21, 22, 27, 2), '#f0506a'); },
  gloss: (t) => { t.ombre(t.forme().rect(9, 13, 12, 14), ['#a80c34', '#f01c4c', '#ff90a0'], { bas: 2, droite: 2 }); t.ombre(t.forme().rect(11, 3, 8, 10), OR); t.rect(11, 16, 2, 7, '#ffd0dc'); t.texte(14, 18, ['R.R', 'RRR', '.R.'], { R: '#ffd0dc' }); },
  mot: (t) => { t.ombre(t.forme().poly([[4, 8], [25, 5], [27, 22], [6, 25]]), ['#d8c8b0', '#fff8ee', '#ffffff']); t.peint(t.forme().trait(5, 9, 16, 16).trait(26, 6, 16, 16), '#c9b4a4'); t.texte(12, 13, ['RR.RR', 'RRRRR', 'RRRRR', '.RRR.', '..R..'], { R: '#f0506a' }); },
  baskets: (t) => { t.ombre(t.forme().poly([[4, 9], [12, 9], [15, 15], [26, 18], [27, 24], [4, 24]]), OR, { bas: 1, droite: 2 }); t.rect(4, 23, 23, 3, '#fff8ee'); t.rect(4, 26, 23, 1, '#c9b4a4'); t.rect(12, 13, 3, 1, '#fff'); t.rect(14, 15, 3, 1, '#fff'); for (const [x, y] of [[23, 7], [19, 4], [26, 11]]) { t.px(x, y, '#fff'); t.px(x - 1, y, OR[1]); t.px(x + 1, y, OR[1]); t.px(x, y - 1, OR[1]); t.px(x, y + 1, OR[1]); } },
  gomme: (t) => { t.ombre(t.forme().poly([[3, 11], [21, 5], [26, 18], [8, 25]]), ['#c84a86', '#ff8ac0', '#ffc4e0'], { bas: 2, droite: 2 }); t.peint(t.forme().poly([[12, 8], [21, 5], [26, 18], [17, 21]]), '#6ac0ff'); t.rect(15, 11, 6, 1, '#fff'); t.rect(16, 14, 6, 1, '#fff'); },
  bracelet: (t) => { const f = t.forme().ovale(15, 15, 11, 9).sauf(t.forme().ovale(15, 15, 7, 5)); t.peint(f, (x, y) => ['#f0506a', '#ffd24a', '#57c6b0', '#c08aff'][((x + y) >> 1) & 3]); t.texte(12, 21, ['RR.RR', 'RRRRR', '.RRR.', '..R..'], { R: '#ff9aa8' }); },
  stylo: (t) => { t.ombre(t.forme().poly([[20, 3], [26, 9], [11, 24], [5, 18]]), ['#3a6ab0', '#8ac0ff', '#ffffff'], { bas: 2, droite: 1 }); t.peint(t.forme().poly([[5, 18], [11, 24], [4, 26]]), '#fff8ee'); t.rect(4, 25, 2, 2, '#1c2a4a'); ['#f0506a', '#3e6ac8', '#3ab06a', '#1c1c2a'].forEach((c, i) => t.rect(18 + i * 2, 2 + i * 2, 3, 3, c)); },
};
export const SOUVENIRS = {
  'souvenir-carnet': (t) => { t.ombre(t.forme().rect(6, 3, 18, 24), ['#2a4a7a', '#4a78b8', '#7aa8dc'], { bas: 2, droite: 2 }); t.rect(9, 7, 12, 7, '#fff8ee'); t.rect(11, 9, 8, 1, '#5a4a6a'); t.rect(11, 11, 5, 1, '#5a4a6a'); t.rect(6, 3, 2, 24, '#ffd24a'); t.texte(13, 18, ['R.R', 'RRR', '.R.'], { R: '#ff9aa8' }); },
  'souvenir-casquette': (t) => { t.ombre(t.forme().ovale(13, 15, 10, 9), ['#7a3ac0', '#a86ae8', '#d8b0ff']); t.peint(t.forme().rect(0, 19, 30, 11), '#00000000'); t.ombre(t.forme().ovale(19, 19, 10, 3), ['#5a2890', '#7a3ac0', '#a86ae8']); t.texte(9, 11, ['Y.Y', 'YYY', '.Y.'], { Y: '#ffd24a' }); },
  'souvenir-plume': (t) => { t.ombre(t.forme().poly([[24, 3], [27, 9], [18, 19], [9, 23], [8, 18], [14, 8]]), ['#c0b0c8', '#fff8ee', '#ffffff'], { bas: 2, droite: 2 }); t.peint(t.forme().trait(24, 5, 5, 27), '#a89ab8'); },
};
export const PICKUPS = {
  coeur: () => coeur(21, 19, [...ROSE, K]),
  demi: () => { const t = coeur(21, 19, [...ROSE, K]), r = T(21, 19); for (let y = 0; y < 19; y++) for (let x = 0; x < 11; x++) { const c = t.lit(x, y); if (c[3]) r.px(x + 5, y, x === 10 ? K : c); } return r; },
  doudou: () => C3((t) => { const b = ['#8a5a3a', '#c48a58', '#f0c08a']; t.ombre(t.forme().ovale(7, 7, 3.5, 3.5).ovale(17, 7, 3.5, 3.5).ovale(12, 18, 8, 7).ovale(12, 10, 7.5, 6.5), b); t.peint(t.forme().ovale(12, 12.5, 3.5, 2.5), '#ffe2c0'); t.rect(9, 8, 1, 2, K); t.rect(14, 8, 1, 2, K); t.rect(11, 11, 2, 1, K); t.rect(9, 17, 6, 4, '#8ad0f0'); }, 24, 27),
};
export const hud = () => { const v = ['#3a2a40', '#54405c', '#6a5474', '#fff0e0'], p = [...ROSE, '#fff0e0'], pl = coeur(19, 17, p), vi = coeur(19, 17, v), de = T(19, 17); vi.px(5, 4, v[2]); vi.rect(4, 3, 3, 3, v[1]); de.colle(vi, 0, 0); for (let y = 0; y < 17; y++) for (let x = 0; x < 10; x++) { const c = pl.lit(x, y); if (c[3]) de.px(x, y, c); } const b = coeur(19, 17, ['#3a8ab0', '#7ad0f0', '#d8f6ff', '#fff0e0']); return [pl, de, vi, b]; };

export const particules = () => { const f = (g) => { const t = T(16, 16); g(t); return t; }; return [
  f((t) => t.rect(6, 6, 3, 3, '#fff')), f((t) => t.texte(5, 5, ['.W.W.', 'WWWWW', 'WWWWW', '.WWW.', '..W..'], { W: '#fff' })), f((t) => t.texte(4, 4, ['...W...', '...W...', '..WWW..', 'WWWWWWW', '..WWW..', '...W...', '...W...'], { W: '#fff' })),
  f((t) => { t.peint(t.forme().ovale(8, 8, 6, 5), '#ffffffcc'); t.peint(t.forme().ovale(6, 6, 3, 2), '#ffffff'); }), f((t) => { t.peint(t.forme().poly([[3, 5], [12, 3], [13, 11], [5, 13]]), '#fff'); t.rect(6, 7, 5, 1, '#c0c8d8'); }), f((t) => { t.rect(7, 3, 2, 8, '#fff'); t.peint(t.forme().ovale(6, 11, 3, 2.4), '#fff'); t.rect(9, 3, 3, 2, '#fff'); }),
  f((t) => t.peint(t.forme().ovale(8, 8, 2, 2), '#fff')), f((t) => t.peint(t.forme().ovale(8, 9, 2.5, 3.5).poly([[8, 2], [11, 9], [5, 9]]), '#fff')) ]; };
export const taches = () => [0, 1, 2].map((i) => { const t = T(40, 24), f = t.forme().ovale(20, 12, 11 - i, 6); for (let k = 0; k < 7; k++) { const a = k * 0.9 + i * 1.7, r = 9 + ((k * 5 + i * 3) % 7); f.ovale(20 + Math.cos(a) * r, 12 + Math.sin(a) * r * 0.5, 2 + ((k + i) % 3), 1.5 + ((k + i) % 2)); } t.peint(f, '#ffffff'); return t; });
export const ombreSol = () => { const t = T(40, 14); t.peint(t.forme().ovale(20, 7, 18, 5.5), '#160c20'); return t; };

// ---------- Portes : [ouverte, fermée] ----------
const BP = { normale: [['#5a3424', '#94593a', '#c88a58'], '#ffd24a'], boss: [['#5a1420', '#a02c3a', '#dc5a5a'], '#ffd24a'], bonus: [['#8a6410', '#d8a42c', '#ffe08a'], '#ff8aa2'], secrete: [['#3a2a48', '#6a4a80', '#9a78b0'], '#cfe0ff'] };
export function porte(genre, sens, ouverte) {
  const [g, or] = BP[genre];
  if (sens === 'haut') { const t = T(56, 48); t.ombre(t.forme().rect(4, 4, 48, 43), g, { bas: 0, droite: 2, haut: 2, gauche: 2 }); t.rect(10, 10, 36, 37, ouverte ? '#120a18' : g[0]);
    if (ouverte) { t.rect(10, 38, 36, 9, '#2a1c30'); t.rect(10, 10, 4, 37, g[1]); t.rect(42, 10, 4, 37, g[1]); } else for (const x of [11, 28]) { t.ombre(t.forme().rect(x, 11, 17, 35), g); t.rect(x + 3, 15, 11, 11, g[0]); t.rect(x + 3, 30, 11, 11, g[0]); t.rect(x === 11 ? 24 : 30, 27, 2, 3, or); }
    if (genre === 'boss') { t.ombre(t.forme().ovale(28, 7, 7, 5.5), ['#c47862', '#eeb091', '#ffd0b2']); for (const x of [25, 28, 31]) t.rect(x, 7, 1, 4, '#c47862'); } else if (genre === 'bonus') t.texte(24, 2, ['...J...', '..JJJ..', 'JJJWJJJ', '.JJJJJ.', '.JJ.JJ.'], { J: '#ff8aa2', W: '#fff' }); return t.contour(K); }
  if (sens === 'bas') { const t = T(56, 36); t.ombre(t.forme().rect(4, 2, 48, 32), g, { bas: 2, droite: 2 }); t.rect(10, 1, 36, 34, ouverte ? '#120a18' : g[0]); if (ouverte) t.rect(10, 1, 36, 6, '#2a1c30'); else { t.ombre(t.forme().rect(11, 4, 17, 11).rect(28, 4, 17, 11), g); t.rect(25, 9, 2, 3, or); t.rect(29, 9, 2, 3, or); t.rect(11, 16, 34, 18, '#1c1024'); } return t.contour(K); }
  const t = T(38, 62); t.ombre(t.forme().rect(2, 4, 34, 54), g, { bas: 3, droite: 2, haut: 2 }); t.rect(1, 12, 36, 38, ouverte ? '#120a18' : g[0]); if (ouverte) { t.rect(29, 12, 8, 38, '#2a1c30'); t.rect(1, 12, 36, 5, g[0]); } else { t.ombre(t.forme().rect(24, 13, 11, 18).rect(24, 31, 11, 18), g); t.rect(28, 27, 3, 2, or); t.rect(28, 33, 3, 2, or); } return t.contour(K);
}
export const fente = () => { const t = T(30, 30); t.peint(t.forme().trait(6, 4, 12, 11, 2).trait(12, 11, 9, 17, 2).trait(9, 17, 18, 24, 2).trait(12, 11, 20, 9, 1).trait(9, 17, 3, 21, 1), '#140a1a'); t.peint(t.forme().trait(8, 4, 14, 11).trait(11, 18, 20, 24), '#ffd87888'); return t; };

// ---------- Interface ----------
export const manche = () => { const t = T(80, 80); t.peint(t.forme().ovale(40, 40, 38, 38), '#fff0e01c'); t.peint(t.forme().ovale(40, 40, 38, 38).sauf(t.forme().ovale(40, 40, 36, 36)), '#fff0e066'); for (const [a, b] of [[40, 8], [40, 71], [8, 40], [71, 40]]) t.peint(t.forme().ovale(a, b, 2, 2), '#fff0e088'); return t; };
export const pommeau = (tir) => { const t = T(40, 40); t.ombre(t.forme().ovale(20, 20, 17, 17), tir ? ROSE : ['#8a7a94', '#c8b8d0', '#f0e6f4'], { bas: 3, droite: 3, haut: 2, gauche: 2 }); if (tir) t.texte(14, 15, ['.WWW..WWW.', 'WWWWWWWWWW', 'WWWWWWWWWW', '.WWWWWWWW.', '..WWWWWW..', '...WWWW...', '....WW....'].map((l) => l + '.'), { W: '#fff0f2' }); else for (const [x, y] of [[19, 9], [19, 28], [9, 19], [28, 19]]) t.rect(x, y, 3, 3, '#5a4a66'); return t.contour(K); };
export const boutonPause = () => C3((t) => { t.ombre(t.forme().ovale(15, 15, 13, 13, 3), ['#3a2a48', '#5a4470', '#8a70a0']); t.rect(10, 9, 4, 12, '#fff0e0'); t.rect(16, 9, 4, 12, '#fff0e0'); });
// Carte : inconnue, vue, visitée, courante, puis symboles
export const carte = () => { const c = (g) => { const t = T(17, 12); t.ombre(t.forme().rect(1, 1, 15, 10), g, { bas: 1, droite: 1 }); return t; }; const s = (l, k) => { const t = T(17, 12); t.texte(5, 2, l, k); return t; }; return [c(['#2a2034', '#3a2e46', '#4a3c58']), c(['#4a3c58', '#6a587a', '#8a769a']), c(['#8a769a', '#c0aacc', '#e4d4ec']), c(['#c03a58', '#ff7a90', '#ffd0d8']),
  s(['.KKKKK.', 'KRRRRRK', 'KRRRRRK', 'KRKRKRK', 'KRKRKRK', '.KKKKK.'], { K, R: '#eeb091' }), s(['...J...', '.JJJJJ.', '..JJJ..', '.JJ.JJ.'], { J: '#ffb800' }), s(['.RR.RR.', 'RRRRRRR', '.RRRRR.', '..RRR..', '...R...'], { R: '#f0305a' }), s(['...B...', '..BBB..', 'BBBBBBB', '.BWBWB.', '.BWBWB.'], { B: '#3a4a98', W: '#ffe9b0' }), s(['.VVV.', 'V...V', '...V.', '..V..', '.....', '..V..'], { V: '#7a3ac0' })]; };
// La page lumineuse du carnet, qui mène au chapitre suivant
export const page = () => { const t = T(56, 36); t.ombre(t.forme().poly([[4, 8], [27, 12], [27, 33], [2, 29]]), ['#d8c8b0', '#fff8ee', '#ffffff']); t.ombre(t.forme().poly([[52, 8], [29, 12], [29, 33], [54, 29]]), ['#d8c8b0', '#fff8ee', '#ffffff']); t.rect(27, 12, 2, 21, '#a8504c'); for (let i = 0; i < 4; i++) { t.peint(t.forme().trait(7, 13 + i * 4, 22, 16 + i * 4), '#9ab4d8'); } t.texte(35, 16, ['.RR.RR.', 'RRRRRRR', 'RRRRRRR', '.RRRRR.', '..RRR..', '...R...'], { R: '#f0506a' }); return t.contour(K); };
