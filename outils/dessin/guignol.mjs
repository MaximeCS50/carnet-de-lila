// Le petit théâtre de Guignol du grand champ (étage 3) et sa marionnette, qui monte et descend (voir ambiances.js).
import { Toile, hasard, melange } from './decor.mjs';
import { centre } from './police.mjs';
const V = ['#1c5240', '#2f8060', '#6ac094'], R = ['#8a1c30', '#d0384a', '#ff8a7a'], OR = ['#a8641a', '#ffc04a', '#fff2b0'];
// (x, bas) : le coin gauche et le sol. La scène est à gauche, un panneau de bois reste libre à droite pour la mosaïque.
export function theatre(t, x, bas) {
  const l = 74, h = 40, y = bas - h; t.ombre(t.forme().rect(x, y, l, h), V, { bas: 0, droite: 3, haut: 1, gauche: 1 }); for (let i = 5; i < l - 3; i += 5) t.rect(x + i, y + 8, 1, h - 12, melange(V[1], V[0], 0.42)); t.rect(x - 1, bas - 4, l + 2, 4, V[0]); t.rect(x - 1, bas - 4, l + 2, 1, V[2]);
  // la scène, ses rideaux et ses ampoules
  t.ombre(t.forme().rect(x + 4, y + 9, 38, 25), OR, { bas: 1, droite: 1, haut: 1 }); t.rect(x + 6, y + 11, 34, 21, '#3a1c44'); for (let j = 0; j < 21; j++) t.rect(x + 6, y + 11 + j, 34, 1, melange('#2a1438', '#7a4a8a', j / 21)); for (const [a, s] of [[x + 6, 1], [x + 39, -1]]) for (let j = 0; j < 21; j++) { const w = 9 - Math.round(Math.sin(Math.min(1, j / 14) * Math.PI) * 4) + (j > 14 ? 2 : 0); for (let i = 0; i < w; i++) t.px(a + i * s, y + 11 + j, R[i % 3 === 2 ? 0 : i % 3 === 0 ? 2 : 1]); if (j === 14) t.rect(s > 0 ? a : a - w + 1, y + 11 + j, w, 1, OR[1]); }
  for (let i = 0; i < 34; i++) t.rect(x + 6 + i, y + 11, 1, 3 + (Math.abs((i % 8) - 4) > 2 ? 0 : 2), R[(i >> 2) % 2 ? 1 : 0]); t.rect(x + 3, y + 32, 40, 4, '#7a4a30'); t.rect(x + 3, y + 32, 40, 1, '#c08a58');
  // le toit de toile rayée et l'enseigne
  for (let i = -4; i < l + 4; i++) { const k = (i + 4) / 7 | 0, d = Math.abs(((i + 4) % 7) - 3); for (let j = 0; j < 12 + (d < 3 ? 2 : 0); j++) t.px(x + i, y - 7 + j, j < 1 ? '#ffffff' : melange(k % 2 ? '#fff4e4' : R[1], '#4a1c40', j / 60 + (j > 10 ? 0.12 : 0))); } t.ombre(t.forme().rect(x + 11, y - 15, 52, 13), OR, { bas: 1, droite: 1, haut: 1 }); t.rect(x + 13, y - 13, 48, 9, '#5a1c34'); centre(t, 'GUIGNOL', x + 37, y - 13, '#ffe9b0');
  for (const X of [x - 3, x + l + 2]) { t.rect(X, y - 18, 1, 12, '#7a4a30'); t.peint(t.forme().poly([[X + 1, y - 18], [X + 9, y - 15], [X + 1, y - 12]]), X < x ? '#ffc04a' : '#e0405a'); }
  // deux petits bancs devant
  for (const X of [x + 6, x + 26]) { t.rect(X, bas - 1, 16, 2, '#c08a58'); t.rect(X + 1, bas + 1, 2, 3, '#7a4a30'); t.rect(X + 13, bas + 1, 2, 3, '#7a4a30'); }
}
// Guignol : bicorne noir, bon sourire, nez rouge. 0 : il regarde ; 1 : il salue.
export const marionnette = () => [0, 1].map((n) => { const t = new Toile(20, 22), P = ['#d89a78', '#ffd8b8', '#fff0e0']; t.ombre(t.forme().poly([[5, 12], [14, 12], [16, 22], [3, 22]]), ['#6a3a1c', '#b8743a', '#e8a868'], { bas: 0, droite: 2 }); t.rect(9, 13, 2, 9, '#ffd24a'); t.ombre(t.forme().ovale(10, 9, 5, 5), P, { bas: 1, droite: 1 }); t.ombre(t.forme().poly([[2, 6], [10, 1], [18, 6], [15, 7], [5, 7]]), ['#14101f', '#2c2640', '#5a5078'], { bas: 0, droite: 1, haut: 1 }); t.px(10, 4, '#ff5a6a'); t.rect(7, 8, 1, 2, '#2a1a24'); t.rect(12, 8, 1, 2, '#2a1a24'); t.rect(9, 10, 2, 2, '#ff7a6a'); t.rect(8, 12, 4, 1, '#a82c3c'); t.rect(n ? 15 : 14, n ? 9 : 15, 3, 3, P[1]); t.rect(2, 15, 3, 3, P[1]); return t.contour('#2a1a24'); });
