// Étage 4, troisième ville : Guilin. La rivière à l'aube et les rizières dans la brume.
import { S, Toile, hasard, grain, murs, lumiere, vignette, melange, trame, herbe } from './decor.mjs';
import { rogne, ciel, nuage, zoneCiel } from './jour.mjs';
import { BAMBOU, JADE, pic, brume, eau, miroirEau, bambou, toitCourbe, lampion } from './chine.mjs';
const { L, H, x0, x1, y1, cx } = S, l = x1 - x0, neuve = () => new Toile(L, H), Z = (y0) => ({ ...S, y0 });
export const AUBE = ['#1c4a50', '#2c6a68', '#5a9a88'], LOIN = ['#8ab4c4', '#a4c6cc', '#c4dcd8'], MOYEN = ['#4a8a90', '#66a49c', '#9accb0'], PRES = ['#1f5a50', '#3a8058', '#86bc68'];
export const bordAube = { dessus: AUBE, plinthe: ['#4a6a4a', '#8aa868', '#d0dc94'], cote: ['#2c6458', '#468a70'] };

// Le vieux pêcheur sur son radeau, avec sa lanterne et ses deux cormorans.
export function pecheur(t, X, Y) {
  t.peint(t.forme().ovale(X, Y + 3, 34, 3), '#2a5a6466'); for (let i = 0; i < 4; i++) { t.rect(X - 30 + i, Y - 1 + i, 60, 1, ['#e0c878', '#b89a4c', '#8a6c34', '#5a4424'][i]); } for (let i = -28; i < 30; i += 11) t.rect(X + i, Y - 1, 1, 4, '#5a4424'); t.rect(X - 33, Y - 3, 4, 2, '#e0c878'); t.rect(X + 29, Y - 3, 4, 2, '#e0c878');
  t.rect(X - 7, Y - 10, 3, 9, '#2c3a54'); t.rect(X - 3, Y - 10, 3, 9, '#22304a'); t.ombre(t.forme().poly([[X - 9, Y - 20], [X + 1, Y - 20], [X + 2, Y - 9], [X - 9, Y - 9]]), ['#6a4a34', '#9a7048', '#c89a68'], { bas: 1, droite: 2 }); t.rect(X - 6, Y - 25, 6, 5, '#e8b48c'); t.rect(X - 6, Y - 21, 6, 2, '#f4f0ea'); t.ombre(t.forme().poly([[X - 13, Y - 23], [X - 3, Y - 31], [X + 7, Y - 23]]), ['#a8803c', '#e0bc64', '#fff0b0'], { bas: 1, droite: 2 }); // chapeau conique
  t.peint(t.forme().trait(X + 2, Y - 17, X + 9, Y - 14, 2), '#9a7048'); t.peint(t.forme().trait(X + 9, Y - 36, X + 6, Y + 5), '#5a4424'); t.rect(X + 18, Y - 13, 1, 12, '#5a4424'); t.ombre(t.forme().rect(X + 15, Y - 12, 7, 7), ['#e08a2c', '#ffd070', '#fff8d0'], { bas: 1, droite: 1 }); lumiere(t, X + 18, Y - 9, 26, 20, '#ffd070', 0.55);
  for (const [a, s] of [[-22, 1], [26, -1]]) { t.peint(t.forme().ovale(X + a, Y - 6, 3, 4.4), '#1c2a3a'); t.peint(t.forme().trait(X + a + s, Y - 9, X + a + s * 2, Y - 14, 2), '#1c2a3a'); t.rect(X + a + (s > 0 ? 3 : -5), Y - 14, 3, 1, '#ffb03c'); t.px(X + a - s, Y - 7, '#5a7a94'); t.rect(X + a - 1, Y - 2, 3, 1, '#ffb03c'); }
}
// Le fond commun : ciel d'aube, trois rangs de pics, brume.
export function pics(t, x, y, a, eauY, { c = ['#7ab0d0', '#a4c8d8', '#cfdcd8', '#f4e2c8', '#ffd4ac', '#ffc49c'], soleil = [150, 46], voile = '#ffe6d0', graine = 0 } = {}) {
  ciel(t, x, y, a, eauY - y, c); const zc = zoneCiel(t, x, y, a, eauY - y), dans = (X, Y) => X >= x && X < x + a && Y >= y; lumiere(t, soleil[0], soleil[1], 90, 62, '#fff4d0', 0.75, 5); t.peint(t.forme().ovale(soleil[0], soleil[1], 9, 9), '#fffbe8');
  for (const [X, Y, w] of [[90, 26, 60], [300, 20, 80], [430, 30, 56]]) nuage(t, X, Y, w, zc, ['#ffc4a4', '#ffe4cc', '#fffaf0']);
  [[46, 74, 40], [96, 62, 34], [140, 80, 30], [196, 72, 44], [248, 58, 36], [300, 82, 50], [352, 66, 40], [404, 78, 46], [462, 70, 42]].forEach(([X, w, h], i) => pic(t, X, eauY - 2, w, h, LOIN, { graine: i * 13 + 5 + graine, voile, fondu: 1, dans })); brume(t, x, eauY - 34, a, 22, voile, 0.6, hasard(4 + graine));
  [[66, 58, 52], [120, 50, 36], [232, 62, 40], [280, 46, 58], [336, 60, 38], [420, 66, 60], [474, 50, 44]].forEach(([X, w, h], i) => pic(t, X, eauY - 1, w, h, MOYEN, { graine: i * 29 + 11 + graine, voile, fondu: 0.92, touffes: 14, dans })); brume(t, x, eauY - 22, a, 18, '#fff0e0', 0.7, hasard(9 + graine));
}

export function riviere() {
  const y0 = 116, t = neuve(), G = ['#3f7f48', '#6cae56', '#b4d86e']; herbe(t, x0, y0, l, y1 - y0, G, hasard(18));
  murs(t, { ...bordAube, face: (t, x, y, a, b) => { const E = 78; pics(t, x, y, a, E); const dans = (X, Y) => X >= x && X < x + a && Y >= y;
    pic(t, 38, E, 70, 66, PRES, { graine: 8, voile: '#e0ead0', fondu: 0.5, touffes: 60, dans }); pic(t, 480, E, 76, 60, PRES, { graine: 21, voile: '#e0ead0', fondu: 0.5, touffes: 60, dans }); pic(t, 186, E, 46, 40, PRES, { graine: 33, voile: '#eee6d0', fondu: 0.7, touffes: 34, dans });
    for (let i = 0; i < a; i++) { const h = 2 + Math.sin(i * 0.07) * 1.4 + Math.sin(i * 0.31) * 1; for (let j = 0; j < h; j++) t.px(x + i, E - 1 - j, j > h - 1.4 ? '#8abc68' : '#3a7a54'); }
    miroirEau(t, x, E, a, y0 - E - 2, ['#8ac0c4', '#64a8b0', '#4a909c', '#3a7c8c'], { force: 0.42, k: 1.7, onde: 1.8, rides: 1.5 }); lumiere(t, 150, E + 16, 34, 22, '#fff0c0', 0.6); pecheur(t, 340, 100); rogne(t, AUBE, y0); } }, Z(y0));
  // la berge : galets, sable humide, herbe haute
  const al = hasard(13), rive = (x) => y0 + 13 + Math.sin(x * 0.035) * 4 + Math.sin(x * 0.11) * 2; for (let x = x0; x < x1; x++) { const r = rive(x); for (let y = y0 - 4; y < r + 18; y++) { const d = y - r; if (d < 0) t.px(x, y, melange('#4a98a0', '#a8dcd4', Math.max(0, (d + 9) / 9 + trame(x, y) * 0.3 - 0.2))); else if (d < 1.6) t.px(x, y, '#f4fffa'); else if (d < 7 + trame(x, y) * 4) t.px(x, y, melange('#c0a878', '#dcc896', trame(x, y))); else if (d < 15 && trame(x, y) > (d - 7) / 9) t.px(x, y, '#e4d4a4'); } }
  for (let i = 0; i < 70; i++) { const x = x0 + 4 + al() * (l - 8), y = rive(x) + 2 + al() * 11, r = 1.6 + al() * 2.6; t.ombre(t.forme().ovale(x, y, r * 1.3, r), [['#7a8a8a', '#aebcb8', '#e4ece4'], ['#8a7a74', '#bcaa9c', '#ece0d0'], ['#5a7a84', '#8aa8ac', '#c8dcd8']][i % 3], { bas: 1, droite: 1 }); }
  // un sentier de planches et de pierres plates qui traverse la prairie
  for (let i = 0; i < 17; i++) { const x = x0 + 10 + i * 26.4, y = 208 + Math.sin(i * 0.7) * 9; t.peint(t.forme().ovale(x + 1, y + 3, 11, 6), '#2f6a4066'); t.ombre(t.forme().ovale(x, y, 10.5, 5.6), ['#8a9a90', '#c0ccbc', '#eef4e4'], { bas: 2, droite: 2 }); if (i % 3 === 0) t.rect(x - 5, y + 1, 4, 1, '#7ab05c'); }
  for (let i = 0; i < 120; i++) { const x = x0 + 5 + al() * (l - 10) | 0, y = y0 + 40 + al() * 118 | 0; if (al() < 0.6) for (let k = -2; k < 3; k++) { const n = 3 + al() * 4 | 0; for (let q = 0; q < n; q++) t.px(x + k + (k * q) / 5, y - q, q > n * 0.6 ? G[2] : k % 2 ? G[0] : '#58984c'); } else { t.rect(x, y, 2, 2, ['#ffffff', '#ffd0e0', '#fff09a'][i % 3]); t.px(x, y + 2, G[0]); } }
  for (const [X, s] of [[44, 0], [54, 1], [66, 2], [470, 3], [460, 4], [448, 5]]) bambou(t, X, y0 + 26 + (s % 3) * 7, 88 + (s % 3) * 14, { pen: X < 200 ? 0.06 : -0.06, al: hasard(s + 60), feuilles: 16, e: 3 }); for (const X of [40, 462]) { const f = t.forme().ovale(X + 8, y0 + 34, 18, 7); t.peint(f, '#2f6a4055'); }
  lumiere(t, 150, 150, 150, 70, '#fff0b8', 0.26); lumiere(t, 380, 240, 120, 50, '#fff8c8', 0.18); brume(t, x0, y0 + 2, l, 30, '#fff4e4', 0.34, hasard(91)); vignette(t, '#0c3438', 0.45); return t;
}

export function rizieres() {
  const y0 = 112, t = neuve(), al = hasard(27), dans = (X, Y) => X >= x0 - 7 && X < x1 + 7 && Y >= 9;
  // une rizière : courbes de niveau, bord de terre, rangs de riz, miroirs d'eau
  const riz = (x, y, a, b, pas, phase) => { for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const p = pas * (0.55 + 0.75 * j / b), v = j + phase * 13 + Math.sin(i * 0.017 + phase) * p * 0.85 + Math.sin(i * 0.037 + phase * 2) * p * 0.4, k = v / p, n = Math.floor(k), u = k - n, h = Math.sin(n * 91.7 + phase * 7) * 43758.5, q = h - Math.floor(h), X = x + i, Y = y + j; let c; if (u < 0.1) c = '#dcec8c'; else if (u < 0.2) c = '#7a9a44'; else if (u < 0.34) c = '#5a6a38'; else if (q < 0.34) { c = melange('#cfe4dc', '#8ac4c8', (u - 0.34) * 1.5); if ((i + n * 9) % 23 < 9 && Math.floor(j) % 3 === 0) c = '#ffffff'; if (Math.floor(i / 5 + n) % 2 && j % 4 === 0 && u > 0.5) c = '#7ab050'; } else { const g = q < 0.67 ? ['#4f9a48', '#7cc054', '#b8e070'] : ['#8aa83c', '#c0cc50', '#f0e884']; c = (i + (n % 2) * 2) % 4 < 2 ? g[1] : (j % 3 === 0 ? g[2] : g[0]); } t.px(X, Y, c); } };
  riz(x0, y0, l, y1 - y0, 30, 1.3);
  // le chemin de terre battue adoucit le milieu, pour que l'action reste lisible
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const d = Math.abs(y - (200 + Math.sin(x * 0.014) * 16)) / 27, e = Math.hypot((x - cx) / 150, (y - 202) / 52); const k = Math.max(0, 1 - Math.min(d, e)) * 1.7; if (k > trame(x, y)) t.px(x, y, melange(t.lit(x, y), (x * 7 + y * 13) % 29 < 3 ? '#b8a468' : '#d4c48c', 0.8)); else t.px(x, y, melange(t.lit(x, y), '#8ab884', 0.26)); }
  murs(t, { ...bordAube, dessus: ['#24504c', '#386c60', '#6aa080'], face: (t, x, y, a, b) => { ciel(t, x, y, a, 74, ['#9cc4d0', '#b8d6d6', '#d8e6dc', '#f0ecd8', '#fbe8cc']); lumiere(t, 380, 22, 110, 50, '#fffbe4', 0.7, 5);
    [[60, 80, 46], [130, 66, 36], [208, 90, 50], [300, 70, 38], [372, 84, 46], [450, 78, 52]].forEach(([X, w, h], i) => pic(t, X, 72, w, h, LOIN, { graine: i * 17 + 3, voile: '#f0f0e0', fondu: 1, dans })); brume(t, x, 34, a, 28, '#ffffff', 0.8, hasard(3));
    // la colline en terrasses qui monte derrière
    const crete = (i) => 58 - Math.sin(i * 0.0135 + 0.4) * 16 - Math.sin(i * 0.034 + 2) * 5; const z = new Toile(L, H); { const g = t; const sauve = []; for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) sauve.push(g.lit(x + i, y + j)); riz(x, y + 20, a, b - 20, 9, 2.6); for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const Y = y + j, c = crete(i); if (Y < c) g.px(x + i, Y, sauve[j * a + i]); else if (Y < c + 2) g.px(x + i, Y, '#d8ec94'); else { const d = Math.max(0, 1 - (Y - c) / 40) * 0.42; g.px(x + i, Y, melange(g.lit(x + i, Y), '#dcecdc', d)); } } }
    // le village de bois
    const maison = (X, Y, w, h) => { t.ombre(t.forme().rect(X, Y, w, h), ['#5a3a28', '#8a5c3c', '#b8845a'], { bas: 0, droite: 3 }); for (let i = 3; i < w; i += 4) t.rect(X + i, Y, 1, h, '#6a4630'); t.rect(X - 1, Y + h * 0.5 | 0, w + 2, 1, '#4a2e20'); for (let i = 0; i < w / 9 - 1; i++) { t.rect(X + 4 + i * 9, Y + 3, 4, 4, '#ffd888'); t.rect(X + 4 + i * 9, Y + (h * 0.5 | 0) + 3, 4, 4, i % 2 ? '#3a2418' : '#ffd888'); } for (let i = 1; i < w; i += 7) t.rect(X + i, Y + h, 2, 5, '#4a2e20'); toitCourbe(t, X - 5, Y - 9, w + 10, 11, ['#3a3a44', '#5c5c6a', '#8c8c98'], '#2a2a34'); }; maison(84, 56, 34, 18); maison(122, 64, 28, 16); maison(62, 72, 30, 15); maison(396, 60, 36, 18); maison(434, 70, 26, 15); t.peint(t.forme().ovale(108, 48, 3, 3), '#ffffff88');
    brume(t, x, 60, a, 20, '#ffffff', 0.5, hasard(33)); rogne(t, ['#24504c', '#386c60', '#6aa080'], y0); } }, Z(y0));
  for (let i = 0; i < 60; i++) { const x = x0 + 6 + al() * (l - 12) | 0, y = y0 + 12 + al() * (y1 - y0 - 18) | 0; if (Math.abs(y - 200) < 26 && Math.abs(x - cx) < 130) continue; for (let k = -2; k < 3; k++) for (let q = 0; q < 6 - Math.abs(k); q++) t.px(x + k + k * q / 4, y - q, q > 3 ? '#e4f49a' : k % 2 ? '#4a8a3c' : '#6cb04c'); }
  brume(t, x0, y0 + 4, l, 34, '#ffffff', 0.4, hasard(71)); brume(t, x0, 238, l, 36, '#ffffff', 0.26, hasard(72)); vignette(t, '#18403c', 0.42); return t;
}
export const VILLES_GL = { riviere, rizieres };
