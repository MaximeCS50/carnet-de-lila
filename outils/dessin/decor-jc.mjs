// Le salon de JC : une maison classique, grands carreaux blancs au sol.
import { S, Toile, hasard, murs, lumiere, vignette, colleBas, melange, trame } from './decor.mjs';
import { C } from './couleurs.mjs';
import * as A from './accessoires-livry.mjs';
const { L, H, x0, y0, x1, y1, cx } = S, l = x1 - x0, h = y1 - y0, K = C.trait;
const CUIR = ['#5a2c1e', '#8a4a30', '#b8704a'], BOIS = ['#5c3420', '#8e5834', '#bc8250'];

export function canapeCuir() { const t = new Toile(150, 66);
  t.ombre(t.forme().ovale(75, 22, 70, 20, 6), CUIR, { bas: 3, droite: 3, haut: 2 }); for (const x of [34, 75, 116]) { t.ombre(t.forme().ovale(x, 22, 20, 15, 3.4), CUIR, { bas: 3, droite: 2, haut: 2 }); t.px(x, 20, CUIR[0]); t.px(x - 7, 22, CUIR[0]); t.px(x + 7, 22, CUIR[0]); }
  t.ombre(t.forme().rect(14, 36, 122, 22), CUIR, { bas: 6, droite: 2, haut: 2 }); t.rect(54, 37, 1, 15, CUIR[0]); t.rect(95, 37, 1, 15, CUIR[0]); t.ombre(t.forme().ovale(9, 38, 8, 21, 4).ovale(141, 38, 8, 21, 4), CUIR, { bas: 4, droite: 2, haut: 2 });
  t.ombre(t.forme().poly([[24, 26], [36, 20], [42, 32], [30, 38]]), ['#2f6a58', '#4a9a7c', '#84ccaa']); for (const x of [16, 130]) t.rect(x, 58, 5, 4, BOIS[0]); return t.contour(K); }
export function buffet() { const t = new Toile(98, 62); t.ombre(t.forme().rect(4, 22, 90, 34), BOIS, { bas: 3, droite: 2, haut: 2 }); for (const x of [8, 37, 66]) { t.ombre(t.forme().rect(x, 28, 24, 23), BOIS); t.rect(x + 11, 37, 2, 4, '#e8c878'); } t.rect(8, 56, 5, 4, BOIS[0]); t.rect(85, 56, 5, 4, BOIS[0]);
  t.ombre(t.forme().rect(12, 8, 13, 15), ['#b88a3c', '#e8c878', '#fff0b8']); t.rect(14, 10, 9, 11, '#8ab0d8'); t.ombre(t.forme().ovale(18.5, 16, 3, 3), C.peau); // cadre photo tout simple
  t.ombre(t.forme().poly([[44, 22], [55, 22], [57, 12], [42, 12]]), ['#3a6a8a', '#6aa0c0', '#a8d4e8']); for (const [x, y, c] of [[44, 7, '#f0506a'], [49, 4, '#ffd24a'], [54, 7, '#ff9aa8']]) { t.rect(x, y + 3, 1, 6, '#3c7a4c'); t.ombre(t.forme().ovale(x + 0.5, y, 3, 3), [melange(c, '#000000', 0.3), c, '#ffffff'], { bas: 1, droite: 1 }); }
  t.ombre(t.forme().poly([[74, 22], [82, 22], [81, 18], [84, 9], [72, 9], [75, 18]]), ['#b88a10', '#ffd24a', '#fff6b8']); return t.contour(K); }
export function teleJC() { const t = new Toile(84, 64); t.ombre(t.forme().rect(3, 42, 78, 16), BOIS, { bas: 3, droite: 2, haut: 2 }); t.rect(30, 46, 24, 8, '#2a1c20'); t.rect(33, 48, 14, 2, '#5a5464'); t.ombre(t.forme().rect(10, 4, 64, 37), ['#0e0c14', '#1e1c28', '#3a3848']); for (let y = 7; y < 37; y++) t.rect(13, y, 58, 1, y < 20 ? '#7ac0e8' : '#58a058'); t.peint(t.forme().poly([[36, 37], [48, 37], [44, 20], [40, 20]]), '#8a8494'); t.rect(41, 24, 2, 3, '#fff'); t.rect(41, 31, 3, 4, '#fff'); // course de vélo à la télé
  t.ombre(t.forme().ovale(27, 31, 3.4, 3.4).sauf(t.forme().ovale(27, 31, 2, 2)), ['#1c1c28', '#1c1c28', '#1c1c28']); t.ombre(t.forme().ovale(37, 31, 3.4, 3.4).sauf(t.forme().ovale(37, 31, 2, 2)), ['#1c1c28', '#1c1c28', '#1c1c28']); t.peint(t.forme().trait(27, 30, 32, 26).trait(32, 26, 37, 30).trait(27, 30, 33, 30), '#f0506a'); t.rect(30, 20, 5, 5, '#ffd24a'); t.rect(33, 17, 3, 3, C.peau[1]); return t.contour(K); }

export function salonJC() { const t = new Toile(L, H);
  const jo = '#b4aeb8', va = hasard(7);
  for (let y = 0; y < h; y += 49) for (let x = 0; x < l; x += 49) { const base = melange('#f1eef0', '#fbf9f8', va()); for (let j = 0; j < 49; j++) for (let i = 0; i < 49; i++) if (x + i < l && y + j < h) t.px(x0 + x + i, y0 + y + j, i === 48 || j === 48 ? jo : i === 0 || j === 0 ? '#ffffff' : i === 47 || j === 47 ? '#dcd7de' : base); }
  // petits reflets sur le carrelage
  const al = hasard(19); for (let y = y0; y < y1; y += 49) for (let x = x0; x < x1; x += 49) { if (al() < 0.75) { const a = x + 8 + al() * 16 | 0, b = y + 8 + al() * 14 | 0; t.peint(t.forme().trait(a, b + 9, a + 9, b).dans(t.forme().rect(x0, y0, l, h)), '#ffffff'); t.peint(t.forme().trait(a + 4, b + 9, a + 9, b + 4).dans(t.forme().rect(x0, y0, l, h)), '#ffffff'); } }
  murs(t, { dessus: ['#1c1428', '#2a1f3a', '#40304f'], plinthe: ['#8a7a70', '#efe8de', '#ffffff'], cote: ['#b09468', '#d8bc8c'], face: (t, x, y, a, b) => { t.rect(x, y, a, b, '#e8cf9c'); for (let i = 0; i < a; i += 14) { t.rect(x + i, y, 5, b, '#dfc28a'); } } });
  // deux fenêtres à rideaux sur le jardin
  for (const X of [126, 342]) { t.rect(X - 2, 9, 50, 29, '#b8aca0'); t.rect(X - 1, 10, 48, 27, '#ffffff'); for (let y = 12; y < 35; y++) t.rect(X + 1, y, 44, 1, melange('#f0a878', '#ffe0b0', (y - 12) / 23)); t.peint(t.forme().ovale(X + 10, 36, 10, 8).ovale(X + 34, 37, 13, 9).dans(t.forme().rect(X + 1, 12, 44, 23)), '#4a7a4c'); t.rect(X + 22, 10, 3, 27, '#ffffff'); for (const d of [0, 1]) { t.ombre(t.forme().poly(d ? [[X + 50, 8], [X + 34, 8], [X + 42, 24], [X + 40, 39], [X + 50, 39]] : [[X - 4, 8], [X + 12, 8], [X + 4, 24], [X + 6, 39], [X - 4, 39]]), ['#8a2c38', '#b8485a', '#dc7a80'], { bas: 0, droite: 3 }); } t.rect(X - 8, 7, 62, 2, BOIS[1]); }
  // cadres et horloge
  t.ombre(t.forme().rect(224, 11, 34, 23), ['#b88a3c', '#e8c878', '#fff0b8']); t.rect(227, 14, 28, 17, '#a8d0d8'); t.rect(227, 25, 28, 6, '#6aa060'); t.peint(t.forme().poly([[232, 25], [240, 16], [249, 25]]), '#7a86a8'); t.ombre(t.forme().ovale(282, 21, 9, 9), BOIS); t.peint(t.forme().ovale(282, 21, 6.5, 6.5), '#fff8ee'); t.peint(t.forme().trait(282, 21, 282, 17).trait(282, 21, 285, 22), K);
  colleBas(t, buffet(), 96, 80); colleBas(t, canapeCuir(), 257, 84); colleBas(t, teleJC(), 414, 82); colleBas(t, A.pot(), 340, 76); colleBas(t, A.pot(), 466, 80); colleBas(t, A.pot(), 48, 274); colleBas(t, A.pot(), 466, 274);
  lumiere(t, 150, 90, 70, 60, '#ffd8a8', 0.2); lumiere(t, 366, 90, 70, 60, '#ffd8a8', 0.2);
  for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) { const d = Math.hypot((x - cx) / 300, (y - 175) / 190); if (d > 0.72) t.px(x, y, melange(t.lit(x, y), '#5a4470', Math.min(0.3, Math.floor((d - 0.72) * 9 + trame(x, y)) / 12))); }
  vignette(t, '#1a1024', 0.35); return t; }
