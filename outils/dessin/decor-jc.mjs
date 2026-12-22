// Le salon de JC : canapé marron à gauche, meuble télé et étagères en verre à droite,
// deux portes-fenêtres en bois au fond, grand sapin dans l'angle, carrelage blanc.
import { S, Toile, hasard, murs, lumiere, vignette, melange, trame } from './decor.mjs';
import { C } from './couleurs.mjs';
const { L, H, x0, y0, x1, y1, cx } = S, l = x1 - x0, h = y1 - y0, K = C.trait, BAS = 86;
const CUIR = ['#4e261a', '#80452c', '#ad6a46'], BOIS = ['#5c3420', '#8e5834', '#bc8250'], VERT = ['#24513a', '#3c7a4c', '#6cae5c'];

// Canapé vu de côté : le dossier est contre le mur de gauche, on s'assoit face à la télé.
export function canapeJC() { const t = new Toile(62, 144), o = { bas: 3, droite: 3, haut: 2, gauche: 2 };
  t.ombre(t.forme().ovale(12, 68, 11, 64, 7), CUIR, o);                                             // dossier
  t.ombre(t.forme().ovale(32, 11, 28, 9, 5), CUIR, o);                                              // accoudoir du fond
  t.peint(t.forme().rect(20, 18, 38, 100), CUIR[0]);
  for (const y of [19, 50, 81]) { t.ombre(t.forme().ovale(19, y + 15, 9, 15, 4), CUIR, { bas: 3, droite: 2, haut: 2, gauche: 0 }); t.ombre(t.forme().ovale(40, y + 15, 17, 15, 6), [CUIR[0], '#8c4e33', '#bd7850'], { bas: 2, droite: 4, haut: 2, gauche: 1 }); t.px(38, y + 14, CUIR[0]); t.px(39, y + 14, CUIR[0]); t.peint(t.forme().trait(28, y + 5, 36, y + 4), '#c98a62'); }
  t.ombre(t.forme().ovale(32, 121, 28, 10, 5), CUIR, { bas: 2, droite: 3, haut: 3, gauche: 2 }); t.ombre(t.forme().rect(5, 124, 54, 14), [CUIR[0], '#6c3823', '#8a4e34'], { bas: 3, droite: 2, haut: 1 }); for (const x of [8, 52]) t.rect(x, 138, 4, 4, BOIS[0]);
  t.ombre(t.forme().poly([[22, 24], [36, 20], [40, 36], [26, 40]]), ['#a8701c', '#e0a02c', '#ffd070'], { bas: 2, droite: 2 }); t.ombre(t.forme().poly([[23, 84], [37, 88], [33, 104], [19, 99]]), ['#8a2438', '#c0404e', '#e87a78'], { bas: 2, droite: 2 });
  return t.contour(K); }

// Un meuble contre le mur de droite. u = position le long du mur, v = hauteur ; la façade regarde vers la gauche.
const facade = (X, Y, long, dx, dy) => (u, v) => [X + v * dx, Y + u * long - v * dy];
const pan = (t, f, u0, v0, u1, v1) => t.forme().poly([f(u0, v0), f(u0, v1), f(u1, v1), f(u1, v0)]);
const plante = (t, x, y, k = 1, pot = ['#b0a8a0', '#e8e2dc', '#ffffff']) => { t.ombre(t.forme().poly([[x - 4 * k, y - 6 * k], [x + 4 * k, y - 6 * k], [x + 3 * k, y], [x - 3 * k, y]]), pot, { bas: 1, droite: 1 }); for (const [a, b, r] of [[-5, -11, 3], [0, -15, 3.4], [5, -11, 3], [-2, -9, 3], [3, -8, 3]]) t.ombre(t.forme().ovale(x + a * k, y + b * k, r * k, r * 1.3 * k), VERT, { bas: 1, droite: 1 }); };
export function meubleTele() { const t = new Toile(76, 168), long = 112, D = 38, E = 30, f = facade(4, 48, long, D, E), dessus = [f(0, 1), [74, f(0, 1)[1]], [74, f(1, 1)[1]], f(1, 1)];
  t.ombre(t.forme().poly(dessus), BOIS, { bas: 2, droite: 1, haut: 2, gauche: 1 }); for (const y of [40, 66, 96]) t.rect(48, y, 24, 1, '#7c4a2c');
  t.peint(pan(t, f, 0, 0, 1, 1), BOIS[1]); t.peint(t.forme().poly([f(1, 0), [74, 160], [74, 130], f(1, 1)]), BOIS[0]); t.peint(t.forme().trait(...f(0, 1), ...f(1, 1), 2), BOIS[2]); t.peint(t.forme().trait(...f(1, 0), ...f(1, 1)).trait(...f(1, 1), 74, 130), BOIS[2]);
  for (const [a, b] of [[0.03, 0.17], [0.83, 0.97]]) for (const [c, d] of [[0.06, 0.46], [0.54, 0.93]]) { t.peint(pan(t, f, a, c, b, d), BOIS[0]); t.peint(pan(t, f, a + 0.012, c + 0.03, b - 0.012, d - 0.03), '#a86c42'); const [x, y] = f((a + b) / 2, (c + d) / 2); t.rect(x - 1, y - 1, 2, 3, '#f0d080'); }
  t.peint(pan(t, f, 0.2, 0.05, 0.8, 0.22), '#3a2018'); for (const [u, c] of [[0.3, '#5a5464'], [0.5, '#c43c50'], [0.68, '#4a78b8']]) { const [x, y] = f(u, 0.13); t.rect(x - 2, y - 3, 5, 7, c); }
  t.peint(pan(t, f, 0.19, 0.27, 0.81, 0.96), '#120f18');                                              // la télé, dans le meuble
  t.peint(pan(t, f, 0.22, 0.32, 0.78, 0.91), (x) => { const v = (x - 4) / D; return v > 0.66 ? '#8ad0f0' : v > 0.6 ? '#d8f0c0' : '#58a860'; });
  t.peint(pan(t, f, 0.22, 0.38, 0.78, 0.46), '#a8a2b0'); { const [x, y] = f(0.5, 0.42); for (const d of [-8, 7]) { t.peint(t.forme().ovale(x, y + d, 3.5, 4.5), '#1c1c28'); t.peint(t.forme().ovale(x, y + d, 1.5, 2.2), '#d8d4e0'); } t.peint(t.forme().trait(x + 1, y - 7, x + 5, y, 2).trait(x + 5, y, x + 1, y + 7, 2), '#f0506a'); t.peint(t.forme().trait(x + 6, y + 3, x + 11, y - 3, 4), '#ffd24a'); t.rect(x + 11, y - 7, 5, 5, C.peau[1]); t.rect(x + 14, y - 7, 2, 5, '#ffffff'); }
  t.peint(t.forme().trait(...f(0.26, 0.88), ...f(0.32, 0.66)), '#ffffff99');
  // sur le meuble : lampe et cadre
  t.ombre(t.forme().rect(60, 30, 3, 10), ['#b88a3c', '#e8c878', '#fff0b8']); t.ombre(t.forme().poly([[52, 30], [71, 30], [67, 16], [56, 16]]), ['#e8b060', '#ffe0a0', '#fff6d8']); t.ombre(t.forme().rect(54, 88, 14, 17), ['#b88a3c', '#e8c878', '#fff0b8'], { bas: 1, droite: 1 }); t.rect(56, 90, 10, 13, '#a8d0d8'); t.rect(56, 97, 10, 6, '#6aa060');
  return t.contour(K); }
export function etagereVerre() { const t = new Toile(62, 92), M = ['#7a8290', '#b8c2cc', '#eef4f8'];
  for (const x of [6, 54]) t.ombre(t.forme().rect(x, 14, 3, 74), M, { bas: 0, droite: 1 });
  for (const y of [22, 44, 66, 84]) { t.peint(t.forme().poly([[5, y], [12, y - 6], [60, y - 6], [57, y]]), '#bfe8ecb0'); t.rect(5, y, 53, 2, '#86c0c8'); t.rect(5, y, 53, 1, '#f4ffff'); }
  plante(t, 18, 20, 0.9); plante(t, 44, 20, 1, ['#8a3f28', '#c4633c', '#ee9a68']); plante(t, 30, 43, 1); t.ombre(t.forme().ovale(49, 38, 4, 5), ['#3a6a8a', '#6aa0c0', '#a8d4e8']);
  plante(t, 14, 65, 0.9, ['#3a6a8a', '#6aa0c0', '#a8d4e8']); plante(t, 45, 65, 1); for (const [x, y] of [[9, 26], [11, 30], [10, 34], [53, 48], [55, 52], [54, 56]]) t.rect(x, y, 3, 3, VERT[(y >> 1) % 2 + 1]); // feuilles qui retombent
  t.ombre(t.forme().rect(14, 74, 5, 10), ['#8a2438', '#c0404e', '#e87a78']); t.ombre(t.forme().rect(20, 72, 5, 12), ['#2a4a7a', '#4a78b8', '#7aa8dc']); t.ombre(t.forme().rect(26, 75, 5, 9), ['#a8701c', '#e0a02c', '#ffd070']); t.ombre(t.forme().ovale(45, 79, 6, 5), ['#c0b0a8', '#f0e8e0', '#ffffff']); return t.contour(K); }
export function grandSapin() { const t = new Toile(92, 134), v = ['#1a4632', '#2c6a46', '#549a5a'];
  t.ombre(t.forme().rect(38, 114, 16, 16), ['#a83244', '#e0566e', '#ff93a0']); t.rect(36, 113, 20, 4, '#ff93a0');
  for (const [y, r] of [[104, 41], [84, 35], [64, 28], [45, 21], [28, 13]]) { const f = t.forme().poly([[46, y - 28], [46 + r, y + 9], [46 + r * 0.6, y + 13], [46, y + 10], [46 - r * 0.6, y + 13], [46 - r, y + 9]]); t.ombre(f, v, { bas: 5, droite: 4, haut: 2, gauche: 2 }); }
  const al = hasard(12); for (let i = 0; i < 210; i++) { const x = al() * 92 | 0, y = 20 + al() * 94 | 0, c = t.lit(x, y); if (c[3] && c[1] > c[0] + 20 && t.lit(x + 3, y + 2)[3]) { t.px(x, y, v[al() < 0.5 ? 0 : 2]); t.px(x + 1, y + 1, v[al() < 0.5 ? 0 : 2]); } }
  // trois guirlandes lumineuses en biais
  const col = ['#ffd24a', '#ff6a8a', '#7ad0ff', '#fff8ee', '#a8f08a']; let n = 0; for (const [yg, r] of [[36, 14], [56, 23], [77, 31], [99, 38]]) for (let i = 0; i <= r * 2; i++) { const x = 46 - r + i, y = yg + Math.sin((i / (r * 2)) * Math.PI) * 8 + i * 0.06 | 0; if (!t.lit(x, y)[3]) continue; t.px(x, y, '#ffe9a8'); if (i % 7 === 3) { const c = col[n++ % 5]; t.ombre(t.forme().ovale(x + 0.5, y + 1.5, 2.2, 2.2), [c, c, '#ffffff'], { bas: 0, droite: 0 }); } }
  for (const [x, y, c] of [[38, 46, 1], [54, 70, 2], [30, 74, 0], [62, 94, 1], [22, 108, 2], [46, 92, 0], [70, 110, 0], [44, 110, 1]]) t.ombre(t.forme().ovale(x, y, 3.4, 3.4), [['#b88a10', '#ffd24a', '#fff6b8'], ['#a02438', '#e8405a', '#ffa0b0'], ['#2a5a9a', '#5a9ae0', '#c0e0ff']][c], { bas: 1, droite: 1 });
  t.texte(41, 0, ['.....J.....', '....JJJ....', 'JJJJJWJJJJJ', '.JJJWWWJJJ.', '..JJJWJJJ..', '..JJJJJJJ..', '.JJJ...JJJ.', '.J.......J.'], { J: '#ffd24a', W: '#fff' }); return t.contour(K); }

export function salonJC() { const t = new Toile(L, H);
  const jo = '#b4aeb8', va = hasard(7), sol = t.forme().rect(x0, y0, l, h);
  for (let y = 0; y < h; y += 49) for (let x = 0; x < l; x += 49) { const base = melange('#f1eef0', '#fbf9f8', va()); for (let j = 0; j < 49; j++) for (let i = 0; i < 49; i++) if (x + i < l && y + j < h) t.px(x0 + x + i, y0 + y + j, i === 48 || j === 48 ? jo : i === 0 || j === 0 ? '#ffffff' : i === 47 || j === 47 ? '#dcd7de' : base); }
  const al = hasard(19); for (let y = y0; y < y1; y += 49) for (let x = x0; x < x1; x += 49) if (al() < 0.75) { const a = x + 8 + al() * 16 | 0, b = y + 8 + al() * 14 | 0; t.peint(t.forme().trait(a, b + 9, a + 9, b).trait(a + 4, b + 9, a + 9, b + 4).dans(sol), '#ffffff'); }
  const mur = (t, x, y, a, b) => { t.rect(x, y, a, b, '#e8cf9c'); for (let i = 0; i < a; i += 14) t.rect(x + i, y, 5, b, '#dfc28a'); };
  murs(t, { dessus: ['#1c1428', '#2a1f3a', '#40304f'], plinthe: ['#8a7a70', '#efe8de', '#ffffff'], cote: ['#b09468', '#d8bc8c'], face: mur });
  // le mur du fond descend plus bas : il faut de la place pour les grandes portes-fenêtres
  mur(t, x0 - 7 + 7, 9, l, BAS - 13); t.rect(x0, BAS - 4, l, 4, '#efe8de'); t.rect(x0, BAS - 4, l, 1, '#ffffff'); t.rect(x0, BAS - 1, l, 1, '#8a7a70'); for (let j = 0; j < 7; j++) for (let x = x0; x < x1; x++) if (j < 4 || trame(x, j) > (j - 3) / 5) t.px(x, BAS + j, '#160c2044');
  for (const X of [104, 306]) { const w = 104; // une porte-fenêtre : deux battants en bois et le balcon derrière
    t.rect(X - 3, 10, w + 6, BAS - 10, BOIS[0]); t.rect(X - 2, 11, w + 4, BAS - 11, BOIS[1]); t.rect(X - 2, 11, w + 4, 1, BOIS[2]); t.rect(X - 2, 11, 1, BAS - 11, BOIS[2]);
    for (let y = 16; y < 80; y++) t.rect(X + 3, y, w - 6, 1, melange('#8ab8e8', '#ffe0c8', Math.min(1, (y - 16) / 46)));
    const dehors = t.forme().rect(X + 3, 16, w - 6, 64); t.peint(t.forme().ovale(X + 20, 66, 20, 16).ovale(X + 58, 70, 24, 14).ovale(X + 92, 62, 18, 18).dans(dehors), '#6a9a6c'); t.peint(t.forme().ovale(X + 18, 60, 14, 6).ovale(X + 92, 52, 12, 6).ovale(X + 58, 63, 16, 5).dans(dehors), '#e8f0f4');
    t.rect(X + 3, 72, w - 6, 8, '#cfc6c4'); t.rect(X + 3, 54, w - 6, 3, '#4a4658'); t.rect(X + 3, 53, w - 6, 1, '#ffffff'); for (let x = X + 6; x < X + w - 4; x += 6) t.rect(x, 57, 2, 16, '#4a4658'); t.rect(X + 3, 71, w - 6, 2, '#4a4658');
    for (const b of [X, X + w / 2]) { const m = w / 2; t.ombre(t.forme().rect(b, 13, m, BAS - 13).sauf(t.forme().rect(b + 7, 19, m - 14, 47)), BOIS, { bas: 1, droite: 1 }); t.rect(b + 7, 41, m - 14, 3, BOIS[1]); t.rect(b + 7, 41, m - 14, 1, BOIS[2]); t.rect(b + (m >> 1) - 1, 19, 3, 47, BOIS[1]); t.rect(b + (m >> 1) - 1, 19, 1, 47, BOIS[2]); t.ombre(t.forme().rect(b + 7, 69, m - 14, 11), BOIS, { bas: 1, droite: 1, haut: 1 }); t.peint(t.forme().trait(b + 10, 34, b + 19, 23), '#ffffffaa'); }
    t.rect(X + w / 2 - 5, 45, 2, 7, '#f0d080'); t.rect(X + w / 2 + 3, 45, 2, 7, '#f0d080'); }
  // entre les deux : un tableau et l'horloge
  t.ombre(t.forme().rect(236, 38, 42, 30), ['#b88a3c', '#e8c878', '#fff0b8']); t.rect(239, 41, 36, 24, '#a8d0d8'); t.rect(239, 55, 36, 10, '#6aa060'); t.peint(t.forme().poly([[244, 55], [255, 43], [268, 55]]), '#7a86a8'); t.peint(t.forme().poly([[251, 47], [255, 43], [260, 47]]), '#ffffff'); t.peint(t.forme().trait(262, 64, 254, 56), '#d8c8a0'); t.ombre(t.forme().ovale(257, 22, 10, 10), BOIS); t.peint(t.forme().ovale(257, 22, 7.5, 7.5), '#fff8ee'); t.peint(t.forme().trait(257, 22, 257, 17).trait(257, 22, 260, 24), K);
  // lumière du jour qui tombe des portes-fenêtres
  for (const X of [104, 306]) t.peint(t.forme().poly([[X + 6, BAS + 1], [X + 98, BAS + 1], [X + 112, BAS + 78], [X - 8, BAS + 78]]).si((x, y) => trame(x, y) < (y - BAS) / 90, 0), '#fff0c866');
  const ombre = (x, y, a, b) => t.peint(t.forme().ovale(x, y, a, b, 3).dans(sol), '#1a102844'); ombre(70, 176, 38, 72); ombre(452, 196, 34, 82); ombre(80, 272, 40, 9);
  for (let x = 0; x < 30; x++) for (let y = -40; y < 40; y++) if (trame(x, y) > x / 34 + 0.1 && Math.abs(y) < 38 + x * 0.3) t.px(407 - x, 168 + y, '#8ac8f044'); // lueur de la télé
  t.colle(canapeJC(), 38, 92); t.colle(meubleTele(), 404, 58); t.colle(etagereVerre(), 417, 189); t.colle(grandSapin(), 34, 148);
  lumiere(t, 80, 214, 74, 74, '#ffd878', 0.3); lumiere(t, 466, 82, 46, 42, '#ffe0a0', 0.35);
  for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) { const d = Math.hypot((x - cx) / 330, (y - 175) / 200); if (d > 0.74) t.px(x, y, melange(t.lit(x, y), '#5a4470', Math.min(0.24, Math.floor((d - 0.74) * 9 + trame(x, y)) / 13))); }
  vignette(t, '#1a1024', 0.32); return t; }
