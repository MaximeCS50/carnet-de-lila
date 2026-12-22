// Petits meubles et obstacles de l'étage 1.
import { Toile, hasard } from './toile.mjs';
import { C } from './couleurs.mjs';
const K = C.trait, BOIS = ['#8a5230', '#c08048', '#e8b070'], METAL = ['#4a4c5e', '#767a90', '#a8adc2'], VERT = ['#24513a', '#3c7a4c', '#6cae5c'];
const T = (l, h) => new Toile(l, h);

export function bureau() { const t = T(36, 40);
  t.ombre(t.forme().rect(4, 22, 3, 15).rect(29, 22, 3, 15), METAL, { bas: 0, droite: 1 }); t.ombre(t.forme().rect(5, 20, 26, 8), METAL, { bas: 2 });
  t.ombre(t.forme().rect(2, 8, 32, 13), BOIS, { bas: 3, droite: 1 }); t.rect(8, 11, 9, 7, '#fff8ee'); t.rect(9, 13, 6, 1, '#7f9cc0'); t.rect(9, 15, 5, 1, '#7f9cc0'); t.rect(20, 11, 8, 2, '#e05a6a'); t.px(28, 11, '#ffd24a'); t.rect(22, 15, 6, 3, '#4a7ab0'); t.rect(22, 15, 6, 1, '#7aa8d8');
  return t.contour(K); }
export function casier() { const t = T(36, 46); t.ombre(t.forme().rect(2, 4, 32, 39), ['#6a3448', '#a04c62', '#d07a84']);
  for (const x of [3, 18]) { t.rect(x, 9, 14, 32, '#8c4056'); t.rect(x, 9, 14, 1, '#c86c7a'); t.rect(x + 13, 9, 1, 32, '#5a2c3e'); for (let i = 0; i < 3; i++) t.rect(x + 3, 13 + i * 3, 8, 1, '#5a2c3e'); t.rect(x + 10, 26, 2, 4, '#ffd98a'); }
  t.texte(6, 30, ['.K.K.', 'KKKKK', 'KKKKK', '.KKK.', '..K..'], { K: '#f2a0ac' }); t.rect(22, 32, 6, 5, '#ffe9a8'); return t.contour(K); }
export function buisson() { const t = T(40, 38), f = t.forme().ovale(20, 22, 17, 13).ovale(12, 16, 9, 8).ovale(27, 14, 10, 9); t.ombre(f, VERT, { bas: 4, droite: 3, haut: 2, gauche: 2 });
  const al = hasard(2); for (let i = 0; i < 46; i++) { const x = al() * 40 | 0, y = al() * 34 | 0; if (f.a(x, y) && f.a(x + 2, y + 2)) { t.px(x, y, VERT[al() < 0.5 ? 0 : 2]); t.px(x + 1, y, VERT[al() < 0.5 ? 0 : 2]); } }
  for (const [x, y] of [[10, 14], [26, 10], [20, 24], [31, 20]]) { t.rect(x, y, 3, 3, '#f7a8b8'); t.px(x + 1, y + 1, '#ffe08a'); } return t.contour(K); }
export function rocher() { const t = T(36, 34); t.ombre(t.forme().poly([[4, 28], [2, 18], [9, 7], [20, 3], [30, 9], [34, 20], [31, 30], [18, 32]]), ['#4c4358', '#756a84', '#a59ab2'], { bas: 5, droite: 4, haut: 2, gauche: 2 });
  t.peint(t.forme().trait(14, 9, 18, 16).trait(18, 16, 15, 22), '#4c4358'); t.rect(8, 20, 5, 2, '#6f9a62'); t.rect(7, 22, 9, 2, '#4f7a4c'); return t.contour(K); }
export function copies() { const t = T(30, 32); for (let i = 0; i < 7; i++) { const x = 4 + [0, 2, 1, 3, 0, 2, 1][i]; t.rect(x, 24 - i * 3, 20, 4, i % 2 ? '#e9ddcf' : '#fff8ee'); t.rect(x, 27 - i * 3, 20, 1, '#b9a9a8'); }
  t.rect(8, 7, 12, 1, '#7f9cc0'); t.rect(9, 3, 9, 4, '#fff8ee'); t.texte(17, 3, ['RR.', 'R.R', 'RR.'], { R: '#d83a4c' }); return t.contour(K); }
export function poubelle() { const t = T(28, 36); t.ombre(t.forme().poly([[4, 10], [24, 10], [22, 33], [6, 33]]), METAL, { bas: 2, droite: 3 }); for (const x of [9, 14, 19]) t.rect(x, 14, 1, 16, METAL[0]);
  t.ombre(t.forme().rect(2, 7, 24, 4), METAL); t.rect(7, 2, 9, 6, '#fff8ee'); t.rect(15, 4, 5, 4, '#f2a33a'); t.rect(8, 4, 5, 1, '#7f9cc0'); return t.contour(K); }
export function banc() { const t = T(58, 34); t.ombre(t.forme().rect(8, 18, 4, 13).rect(46, 18, 4, 13), METAL, { bas: 1, droite: 1 }); for (const y of [3, 9, 17]) t.ombre(t.forme().rect(3, y, 52, 5), BOIS, { bas: 1, droite: 1 }); t.texte(26, 4, ['R.R', 'RRR', '.R.'], { R: '#7a3a28' }); return t.contour(K); }
export function lampadaire() { const t = T(22, 92); t.ombre(t.forme().rect(9, 22, 4, 66), METAL, { bas: 0, droite: 1 }); t.ombre(t.forme().rect(5, 84, 12, 6), METAL); t.ombre(t.forme().poly([[4, 8], [18, 8], [15, 24], [7, 24]]), ['#e8a83c', '#ffd878', '#fff6cc']); t.ombre(t.forme().poly([[2, 8], [11, 1], [20, 8]]), METAL); return t.contour(K); }
export function arbre(rose) { const g = rose ? ['#7a3450', '#b8567a', '#ee96aa'] : VERT, t = T(76, 96); t.ombre(t.forme().poly([[32, 58], [44, 58], [48, 92], [28, 92]]), ['#4a2c28', '#74473a', '#9c6a50'], { bas: 0, droite: 3 });
  const f = t.forme().ovale(38, 34, 30, 26).ovale(20, 42, 17, 15).ovale(56, 42, 17, 15).ovale(38, 18, 20, 15); t.ombre(f, g, { bas: 7, droite: 5, haut: 3, gauche: 3 }); const al = hasard(rose ? 5 : 3);
  for (let i = 0; i < 170; i++) { const x = al() * 76 | 0, y = al() * 64 | 0; if (f.a(x, y) && f.a(x + 4, y + 4) && f.a(x - 3, y - 3)) { const c = g[al() < 0.45 ? 0 : 2]; t.rect(x, y, 3, 1, c); t.px(x + 1, y + 1, c); } } return t.contour(K); }
export function pot() { const t = T(26, 36); t.ombre(t.forme().poly([[5, 20], [21, 20], [19, 33], [7, 33]]), ['#8a3f28', '#c4633c', '#ee9a68']); t.ombre(t.forme().rect(3, 17, 20, 4), ['#8a3f28', '#c4633c', '#ee9a68']); t.ombre(t.forme().ovale(8, 11, 3, 7).ovale(13, 8, 3, 8).ovale(18, 11, 3, 7), VERT, { bas: 2, droite: 1 }); t.rect(12, 2, 3, 3, '#ffb0c0'); return t.contour(K); }
export function socle() { const t = T(34, 22); t.ombre(t.forme().ovale(17, 14, 15, 6.5, 3), ['#5a4a6a', '#84709a', '#b9a4cc']); t.ombre(t.forme().ovale(17, 9, 13, 5.5, 3), ['#84709a', '#b9a4cc', '#e6d6f2']); t.texte(14, 14, ['K.K', 'KKK', '.K.'], { K: '#ff8aa2' }); return t.contour(K); }
export const OBSTACLES = { bureau, casier, buisson, rocher, copies, poubelle, banc, pot };
