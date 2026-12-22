// Le boss final : le Poulet de Chongqing, géant, en feu, et de plus en plus rouge à chaque phase.
import { Toile, hasard } from './toile.mjs';
import { C } from './couleurs.mjs';
import { melange } from './decor.mjs';
const K = '#2a0c14', W = '#ffffff', T = (l, h) => new Toile(l, h);
const DX = 18, DY = 20; // marge à gauche et en haut, pour les ailes et la crête
export const LP = 180, HP = 152, SOL = 124 + DY; // taille d'une image ; SOL : la hauteur des pattes
// [ombre, base, lumière, reflet] du plumage, puis le ventre, la queue
const TONS = [
  { p: ['#a84a14', '#e8862c', '#ffb850', '#ffe08a'], v: ['#d8782c', '#ffc468', '#ffe8a8'], q: ['#8a2414', '#d8481c', '#ff8a3c'], bec: ['#a8641c', '#ffc02c', '#fff0a0'] },
  { p: ['#8c2410', '#d8501c', '#ff8038', '#ffc060'], v: ['#c8481c', '#ff9044', '#ffc880'], q: ['#6a1014', '#b8201c', '#ff5a2c'], bec: ['#a8501c', '#ffb02c', '#ffe88a'] },
  { p: ['#6a0a18', '#b81420', '#ec3428', '#ff8a4a'], v: ['#a81c1c', '#ff5a30', '#ffa860'], q: ['#4a0614', '#8a0c1c', '#d8281c'], bec: ['#a83c14', '#ff9c24', '#ffe070'] },
  { p: ['#c8a884', '#f4e2c4', '#fffaec', W], v: ['#e0c8a4', '#fff6e4', W], q: ['#a8784c', '#dcb07c', '#f8dcb0'], bec: ['#c8801c', '#ffc44a', '#fff0a8'] },
];
// Un volume rond, avec quatre tons et un tramage entre deux.
function rond(t, f, [cx, cy, rx, ry], g, k = 0) { t.peint(f, (x, y) => { const X = (x - cx) / rx, Y = (y - cy) / ry, l = 0.56 - X * 0.34 - Y * 0.52 + k + (((x ^ y) & 1) ? 0.045 : -0.045); return l < 0.24 ? g[0] : l < 0.62 ? g[1] : l < 0.94 ? g[2] : g[3] || g[2]; }); }
const petitPiment = (t, x, y, a, l, c = ['#8c0c18', '#e8281c', '#ff8a6a']) => { const co = Math.cos(a), si = Math.sin(a), q = (u, v) => [x + co * u - si * v, y + si * u + co * v]; t.ombre(t.forme().poly([q(0, -l * 0.19), q(l * 0.45, -l * 0.21), q(l, l * 0.06), q(l * 0.5, l * 0.2), q(0, l * 0.19)]), c, { bas: 1, droite: 1 }); const [A, B] = q(-l * 0.05, 0); t.ombre(t.forme().ovale(A, B, l * 0.18, l * 0.18), ['#2c6a2c', '#5cb03c', '#b8e878'], { bas: 1, droite: 1 }); };
const patte = (t, x, y, bas, g, plie = 0) => { t.ombre(t.forme().trait(x, y, x + plie, bas - 3, 5), g, { bas: 0, droite: 2 }); const X = x + plie; t.ombre(t.forme().trait(X, bas - 2, X + 11, bas + 2, 4).trait(X, bas - 2, X + 1, bas + 3, 4).trait(X, bas - 2, X - 9, bas + 2, 4), g, { bas: 1, droite: 1 }); for (const [a, b] of [[12, 3], [2, 4], [-10, 3]]) t.rect(X + a - 1, bas + b - 1, 3, 2, K); };
const aile = (t, x, y, l, h, g, bout, d = 0) => { const f = t.forme().ovale(x, y, l, h, 2.2); for (let i = 0; i < 4; i++) f.ovale(x - l * 0.72 + i * l * 0.36 - d * i, y + h * (0.62 + Math.sin(i * 0.9) * 0.22), l * 0.34, h * 0.48); rond(t, f, [x, y, l * 1.1, h * 1.3], g, 0.08); for (let i = 0; i < 4; i++) { const X = x - l * 0.72 + i * l * 0.36 - d * i, Y = y + h * (0.86 + Math.sin(i * 0.9) * 0.22); t.peint(t.forme().ovale(X, Y + 2, l * 0.2, h * 0.24), bout[1]); t.peint(t.forme().ovale(X, Y + 3, l * 0.11, h * 0.12), bout[2]); } t.peint(t.forme().si((X, Y) => { const u = (X - x) / l, v = (Y - y) / h, e = u * u + v * v; return e < 0.62 && e > 0.5 && v > 0.1; }), g[0]); };
// Une aile grande ouverte, plume par plume.
const grandeAile = (t, x, y, s, g, bout, haut = 0) => { for (let i = 5; i >= 0; i--) { const a = -0.95 + i * 0.36 + haut, L = 44 - Math.abs(i - 2) * 4, X = x + s * Math.cos(a) * L, Y = y + Math.sin(a) * L; t.ombre(t.forme().trait(x, y, X, Y, 11).ovale(X, Y, 6.4, 6.4), [g[0], g[1], g[2]], { bas: 2, droite: 1 }); t.ombre(t.forme().ovale(X + s * 2, Y, 4.4, 4.4), bout, { bas: 1, droite: 1 }); } rond(t, t.forme().ovale(x + s * 8, y, 16, 12), [x + s * 8, y, 18, 14], g, 0.06); };

// pose : 0 debout, 1 et 2 pas, 3 gonfle, 4 crache, 5 se tasse, 6 bond, 7 épuisé, 8 charge, 9 cocorico, 10 boit, 11 content
export const POSES = 12;
export function poulet(ph, pose) {
  const t = T(LP, HP), g = TONS[ph], calme = ph === 3, al = hasard(7);
  const bas = { 1: -1, 2: -1, 3: -2, 5: 14, 6: -10, 7: 9, 8: 8, 9: -2 }[pose] || 0; // le corps monte ou s'écrase
  const tx = { 3: -9, 4: 6, 5: 2, 7: 2, 8: 17, 9: -4, 10: 1 }[pose] || 0, ty = { 1: 1, 2: 1, 3: -4, 4: 5, 5: 13, 6: -9, 7: 15, 8: 28, 9: -9 }[pose] || 0;
  const X = 62 + DX, Y = 82 + DY + bas, tX = 84 + DX + tx, tY = 45 + DY + ty, sq = pose === 5 ? 1.12 : pose === 6 ? 0.96 : pose === 7 ? 1.05 : 1;
  // ---- la queue : un bouquet de piments séchés et de plumes ----
  if (!calme) { for (const [a, l] of [[-2.05, 50], [-2.4, 56], [-2.75, 52], [-3.08, 44], [-3.4, 34]]) { const A = a + (pose === 8 ? -0.35 : pose === 7 ? -0.5 : 0), x = X - 24, y = Y - 6; t.ombre(t.forme().poly([[x + 6, y - 5], [x + Math.cos(A - 0.13) * l * 0.7, y + Math.sin(A - 0.13) * l * 0.7], [x + Math.cos(A) * l, y + Math.sin(A) * l], [x + Math.cos(A + 0.15) * l * 0.66, y + Math.sin(A + 0.15) * l * 0.66], [x + 4, y + 7]]), g.q, { bas: 2, droite: 2 }); } for (const [a, l] of [[-2.25, 40], [-2.6, 44], [-2.95, 38]]) { const A = a + (pose === 8 ? -0.35 : pose === 7 ? -0.5 : 0); petitPiment(t, X - 24 + Math.cos(A) * 18, Y - 6 + Math.sin(A) * 18, A, l * 0.6); } }
  else for (const [a, l] of [[-2.1, 42], [-2.5, 46], [-2.9, 40], [-3.25, 30]]) { const x = X - 24, y = Y - 6; t.ombre(t.forme().trait(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, 11).ovale(x + Math.cos(a) * l, y + Math.sin(a) * l, 7, 7), [g.p[0], g.p[1], g.p[2]], { bas: 2, droite: 2 }); t.ombre(t.forme().ovale(x + Math.cos(a) * (l + 1), y + Math.sin(a) * (l + 1), 5, 5), g.q, { bas: 1, droite: 1 }); }
  // ---- les pattes ----
  const P2 = (x, y, b2, pl = 0) => patte(t, x + DX, y + DY, b2, g.bec, pl); if (pose === 6) { P2(50, 100, SOL - 11, -6); P2(72, 100, SOL - 10, 4); } else if (pose === 1) { P2(50, 106, SOL, -3); P2(72, 104, SOL - 8, 7); } else if (pose === 2) { P2(50, 104, SOL - 8, -7); P2(72, 106, SOL, 2); } else if (pose === 8) { P2(44, 108, SOL, -8); P2(74, 108, SOL, 6); } else { P2(50, 107, SOL); P2(73, 107, SOL, 1); }
  // ---- l'aile du fond, quand elles s'ouvrent ----
  if (pose === 6) { grandeAile(t, X - 26, Y - 12, -1, g.p, g.q, -0.25); grandeAile(t, X + 32, Y - 10, 1, g.p, g.q, -0.25); } if (pose === 9) { grandeAile(t, X - 26, Y - 4, -1, g.p, g.q, 0.1); grandeAile(t, X + 34, Y - 2, 1, g.p, g.q, 0.1); }
  // ---- le corps ----
  const corps = t.forme().ovale(X, Y, 39 * sq, (pose === 5 ? 27 : 32), 2.25).poly([[X - 16, Y - 8], [tX - 20, tY + 2], [tX + 20, tY + 8], [X + 36, Y + 4]]); rond(t, corps, [X, Y - 4, 42, 36], g.p); rond(t, t.forme().ovale(X + 12, Y + 8, 23, pose === 5 ? 17 : 21).dans(corps), [X + 12, Y + 6, 26, 24], [g.v[0], g.v[1], g.v[2], g.v[2]], 0.1);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - (j % 2); i++) { const a = X - 3 + i * 10 + (j % 2) * 5, b = Y - 4 + j * 7; if (corps.a(a, b + 2)) t.peint(t.forme().trait(a - 2, b, a, b + 2).trait(a, b + 2, a + 2, b), g.v[0]); }
  // la collerette du cou, en pointes
  for (let i = 0; i < 6; i++) { const a = tX - 21 + i * 7.6, b = tY + 17 + Math.sin(i / 5 * 3.14) * 6; t.ombre(t.forme().poly([[a - 5, b - 8], [a + 5, b - 8], [a, b + 7]]), i % 2 ? [g.p[0], g.p[2], g.p[3]] : [g.p[0], g.p[1], g.p[2]], { bas: 1, droite: 1 }); }
  // graines de sésame et grains de poivre : la recette de Chongqing
  if (!calme) for (let i = 0; i < 26; i++) { const x = X - 34 + al() * 66 | 0, y = Y - 20 + al() * 46 | 0; if (corps.a(x, y) && corps.a(x + 3, y + 2)) { if (i % 5) { t.rect(x, y, 2, 1, '#fff0c8'); } else t.rect(x, y, 2, 2, '#3a1018'); } }
  // ---- l'aile devant ----
  if (pose === 10) aile(t, X - 14, Y + 2, 19, 13, g.p, g.q); else if (pose === 7) aile(t, X - 22, Y + 13, 17, 14, g.p, g.q, 2); else if (pose === 8) aile(t, X - 20, Y - 10, 24, 11, g.p, g.q, 3); else if (pose === 5) aile(t, X - 18, Y - 2, 21, 13, g.p, g.q); else if (pose !== 6 && pose !== 9) aile(t, X - 16, Y + 1 + (pose === 1 ? -2 : pose === 2 ? 2 : 0), 20, 14, g.p, g.q);
  // ---- la crête ----
  if (!calme) for (const [x, y, a, l] of [[-15, -17, -2.35, 19], [-5, -21, -1.95, 24], [7, -21, -1.5, 23], [17, -16, -1.05, 17]]) petitPiment(t, tX + x, tY + y, a + (pose === 7 ? (x < 0 ? -0.5 : 0.6) : 0), l); else { const f = t.forme(); for (const [x, y, r] of [[-10, -21, 6], [0, -25, 7.4], [10, -22, 6]]) f.ovale(tX + x, tY + y, r, r + 1); t.ombre(f, ['#a81c30', '#f0405a', '#ff9aa0'], { bas: 2, droite: 2 }); }
  // ---- la tête ----
  const gros = pose === 3 ? 4 : 0, tete = t.forme().ovale(tX, tY, 25 + gros * 0.6, 22, 2.25); if (gros) tete.ovale(tX + 9, tY + 11, 20, 14); rond(t, tete, [tX - 1, tY - 1, 27, 25], g.p, 0.05);
  if (gros) { t.peint(t.forme().ovale(tX + 9, tY + 13, 12, 7), (x, y) => (((x ^ y) & 1) ? '#ff5a3c' : g.p[2])); } else if (!calme) { t.peint(t.forme().ovale(tX - 6, tY + 11, 5.4, 3.4), (x, y) => (((x ^ y) & 1) ? '#ff4a30' : g.p[1])); } else t.peint(t.forme().ovale(tX - 6, tY + 11, 5.4, 3), '#ffb0a8');
  // les yeux
  const oX = tX + 7, oY = tY - 5;
  if (pose === 7) { for (const [a, b] of [[oX - 8, oY], [oX + 9, oY]]) { t.peint(t.forme().trait(a - 4, b - 4, a + 4, b + 4, 3).trait(a + 4, b - 4, a - 4, b + 4, 3), K); } } else if (pose === 10 || pose === 11 || (calme && pose === 0)) { for (const [a, b] of [[oX - 7, oY], [oX + 10, oY]]) t.peint(t.forme().trait(a - 5, b + 3, a, b - 2, 2).trait(a, b - 2, a + 5, b + 3, 2), K); } else {
    const v = pose === 9 ? -2 : 0; t.ombre(t.forme().ovale(oX - 7, oY + v, 8.4, 8.6), ['#e8c8c0', '#fffaf0', W], { bas: 2, droite: 1 }); t.ombre(t.forme().ovale(oX + 11, oY + v, 6.6, 8), ['#e8c8c0', '#fffaf0', W], { bas: 2, droite: 1 });
    const d = pose === 9 ? -3 : pose === 8 ? 2 : 1; if (ph === 2) { t.peint(t.forme().ovale(oX - 5, oY + d + v, 4, 4.4), '#ffb02c'); t.peint(t.forme().ovale(oX + 12, oY + d + v, 3.6, 4.4), '#ffb02c'); } t.peint(t.forme().ovale(oX - 5, oY + d + v, 2.8, 3.2), K); t.peint(t.forme().ovale(oX + 12, oY + d + v, 2.6, 3.2), K); t.rect(oX - 7, oY + d - 3 + v, 2, 2, W); t.rect(oX + 10, oY + d - 3 + v, 2, 2, W);
    t.peint(t.forme().trait(oX - 17, oY - 11 + v, oX - 1, oY - 4 + v, 4).trait(oX + 20, oY - 10 + v, oX + 6, oY - 4 + v, 4), K); t.peint(t.forme().trait(oX - 16, oY - 12 + v, oX - 3, oY - 6 + v), g.q[2]); }
  // le bec
  const bX = tX + 14, bY = tY + 7;
  if (pose === 4) { t.ombre(t.forme().poly([[bX - 9, bY + 3], [bX + 22, bY + 12], [bX + 12, bY + 22], [bX - 8, bY + 17]]), g.bec, { bas: 2, droite: 2 }); t.peint(t.forme().poly([[bX - 6, bY], [bX + 20, bY + 1], [bX + 17, bY + 12], [bX - 5, bY + 13]]), '#5a0c18'); t.peint(t.forme().ovale(bX + 6, bY + 10, 9, 3.6), '#ff6a7a'); t.peint(t.forme().ovale(bX + 8, bY + 5, 7, 4), '#ffb02c'); t.peint(t.forme().ovale(bX + 9, bY + 5, 4, 2.4), '#fff4a8'); t.ombre(t.forme().poly([[bX - 9, bY + 2], [bX - 2, bY - 8], [bX + 14, bY - 7], [bX + 28, bY + 3], [bX + 26, bY + 6], [bX + 12, bY + 1]]), g.bec, { bas: 2, droite: 1 }); } else if (pose === 9) { t.ombre(t.forme().poly([[bX - 8, bY + 2], [bX + 14, bY + 2], [bX + 14, bY + 11], [bX - 5, bY + 12]]), g.bec, { bas: 2, droite: 2 }); t.peint(t.forme().poly([[bX - 6, bY - 2], [bX + 16, bY - 8], [bX + 14, bY + 6], [bX - 4, bY + 7]]), '#5a0c18'); t.peint(t.forme().ovale(bX + 5, bY + 4, 7, 3), '#ff6a7a'); t.ombre(t.forme().poly([[bX - 9, bY], [bX - 4, bY - 10], [bX + 10, bY - 13], [bX + 24, bY - 19], [bX + 20, bY - 8], [bX + 8, bY - 3]]), g.bec, { bas: 2, droite: 1 }); } else {
    if (pose === 7) { t.ombre(t.forme().poly([[bX - 2, bY + 6], [bX + 7, bY + 6], [bX + 9, bY + 18], [bX + 5, bY + 22], [bX, bY + 18]]), ['#c83c5a', '#ff7a8a', '#ffb8c0'], { bas: 2, droite: 1 }); t.rect(bX + 3, bY + 9, 1, 9, '#c83c5a'); }
    t.ombre(t.forme().poly([[bX - 8, bY + 2], [bX + 16, bY + 5], [bX + 6, bY + 12], [bX - 5, bY + 11]]), g.bec, { bas: 2, droite: 2 }); t.ombre(t.forme().poly([[bX - 10, bY + 2], [bX - 4, bY - 8], [bX + 10, bY - 6], [bX + 24, bY + 4], [bX + 22, bY + 8], [bX + 8, bY + 5]]), g.bec, { bas: 2, droite: 2 }); t.rect(bX + 1, bY - 4, 3, 2, g.bec[0]); }
  // les barbillons : deux petits piments
  if (!calme) { petitPiment(t, bX - 5, bY + 16 + (pose === 4 ? 4 : 0), 1.75, 15); petitPiment(t, bX + 3, bY + 15 + (pose === 4 ? 6 : 0), 1.35, 13); } else t.ombre(t.forme().ovale(bX - 4, bY + 17, 3.6, 5.4).ovale(bX + 3, bY + 16, 3.4, 5), ['#a81c30', '#f0405a', '#ff9aa0'], { bas: 1, droite: 1 });
  if (pose === 7) for (const [a, b] of [[tX - 26, tY - 12], [tX + 28, tY - 14]]) t.ombre(t.forme().ovale(a, b, 3, 4).poly([[a, b - 8], [a + 3, b], [a - 3, b]]), ['#4a9ad0', '#8ad0f8', W], { bas: 1, droite: 1 });
  if (pose === 3) for (const [a, b] of [[bX + 26, bY + 2], [bX + 22, bY + 14]]) t.peint(t.forme().ovale(a, b, 3, 2), '#ffffffb0');
  if (pose === 10) { t.colle(verre(1), tX + 16, tY + 8); aile(t, tX + 18, tY + 40, 12, 8, g.p, g.q); }
  return t.contour(K);
}
// ---------- Le feu : des langues de flammes qui dansent (4 images) ----------
export function feu(k, l, h, n, { graine = 1, pen = 0, plein = 1 } = {}) {
  const t = T(l, h), al = hasard(graine), G = Array.from({ length: n }, (_, i) => ({ x: l * (0.16 + 0.68 * (n > 1 ? i / (n - 1) : 0.5)), w: l * (0.5 / Math.sqrt(n)) * (0.8 + al() * 0.4), h: h * (0.62 + al() * 0.34) * (1 - Math.abs(n > 1 ? i / (n - 1) - 0.5 : 0) * 0.5), a: al() * 6.28 }));
  const c = ['#d8281c', '#ff6a1c', '#ffb02c', '#fff08a'], E = [1, 0.76, 0.52, 0.28];
  E.forEach((e, j) => t.peint(t.forme().si((x, y) => G.some((q) => { const H = q.h * e * (0.84 + 0.16 * Math.sin(k * 1.571 + q.a)), v = (h - 1 - y) / H; if (v < 0 || v > 1) return false; const cx = q.x + pen * v * H * 0.5 + Math.sin(v * 4.6 + k * 1.571 + q.a) * 2.6 * v; return Math.abs(x + 0.5 - cx) < q.w * 0.5 * e * Math.sin(Math.min(1, (1 - v) * 1.25) * 1.571) * (v < 0.12 ? 0.8 + v * 1.6 : 1); })), c[j])); void plein; return t;
}
export const crete = (k) => feu(k, 60, 40, 4, { graine: 4, pen: -0.25 });
export const queue = (k) => feu(k, 58, 58, 4, { graine: 9, pen: -0.5 });
export const brasier = (k) => feu(k, 132, 118, 7, { graine: 21 });
export const flammeche = (k) => feu(k, 20, 26, 1, { graine: 3 });
// ---------- L'huile brûlante ----------
export function flaque(k) { const t = T(64, 46), f = t.forme().ovale(32, 28, 27, 12, 2.2).ovale(13, 32, 9, 5).ovale(50, 25, 10, 6).ovale(40, 37, 10, 4); t.ombre(f, ['#8a1c14', '#d8481c', '#ff8a2c'], { bas: 2, droite: 2, haut: 1 }); t.peint(t.forme().ovale(30, 27, 18, 7), '#ff7a24'); t.peint(t.forme().ovale(26, 25, 9, 3).ovale(44, 27, 4, 1.6), '#ffd060'); for (const [x, y, p] of [[20, 29, 0], [38, 31, 1], [48, 26, 2], [30, 23, 3]]) { const r = ((k + p) % 4); if (r < 3) t.ombre(t.forme().ovale(x, y, 1.4 + r, 1.2 + r * 0.8), ['#d8481c', '#ffb04a', '#fff0b0'], { bas: 1, droite: 1 }); } for (const [x, y, p] of [[14, 30, 0], [33, 22, 1], [51, 27, 2]]) { const q = feu((k + p) % 4, 14, 20, 1, { graine: 5 + p }); t.colle(q, x - 7, y - 18); } return t; }
export const zone = () => { const t = T(64, 46); t.peint(t.forme().si((x, y) => { const d = Math.hypot((x + 0.5 - 32) / 30, (y + 0.5 - 24) / 15); return d <= 1 && d > 0.86; }), '#ffd84a'); t.peint(t.forme().si((x, y) => { const d = Math.hypot((x + 0.5 - 32) / 30, (y + 0.5 - 24) / 15); return d <= 0.8 && ((x + y) & 7) < 3; }), '#ff5a3c90'); return t; };
// Le jet d'huile : 0 bouillonne, 1 et 2 jaillit, 3 retombe
export function geyser(k) { const t = T(44, 96), H = [16, 84, 90, 48][k], l = [15, 11, 10, 12][k], g = ['#b8341c', '#ff7a24', '#ffc04a']; const f = t.forme().si((x, y) => { const v = (92 - y) / H; if (v < 0 || v > 1) return false; const w = l * (0.55 + 0.45 * Math.cos(v * 2.6)) + 3 + Math.sin(y * 0.32 + k * 2) * 1.6; return Math.abs(x + 0.5 - 22) < w; }); f.ovale(22, 92 - H, k === 0 ? 10 : 13, k === 0 ? 5 : 9); if (k) for (const [x, y] of [[6, 0.2], [38, 0.3], [4, 0.6], [40, 0.66]]) f.ovale(x, 92 - H + y * H * 0.5, 3.4, 4); t.ombre(f, g, { bas: 3, droite: 3, haut: 2 }); t.peint(t.forme().si((x, y) => f.a(x, y) && Math.abs(x - 19 - Math.sin(y * 0.3 + k) * 2) < 2.4), '#fff0a8'); t.ombre(t.forme().ovale(22, 90, 18, 5), g, { bas: 1 }); return t.contour('#6a1010'); }
// Un piment qui tombe du ciel, la pointe en bas, tout en flammes
export function pimentCiel(k) { const t = T(30, 58); t.colle(feu(k * 2, 26, 34, 2, { graine: 12 }), 2, 0); t.ombre(t.forme().poly([[7, 28], [23, 28], [24, 38], [17, 55], [14, 55], [6, 38]]).ovale(15, 31, 8.6, 6), ['#8c0c18', '#e8281c', '#ff8a6a'], { bas: 2, droite: 3 }); t.ombre(t.forme().ovale(15, 27, 7, 3.4), ['#2c6a2c', '#5cb03c', '#b8e878'], { bas: 1, droite: 1 }); t.rect(14, 21, 3, 5, '#4a9a34'); t.rect(10, 34, 1, 8, '#ffd0c0'); return t.contour(K); }
// Le grand verre de lait de la fin : 0 plein, 1 à moitié, 2 vide
export function verre(k = 0) { const t = T(40, 50); t.peint(t.forme().trait(27, 1, 20, 24, 4), '#ff7a90'); for (let i = 0; i < 6; i++) t.rect(25 - i, 4 + i * 4, 4, 2, W); t.ombre(t.forme().poly([[5, 12], [35, 12], [31, 47], [9, 47]]), ['#8ab8d8', '#d8f2ff', W], { bas: 2, droite: 2 }); const y = [17, 30, 44][k]; if (k < 2) { t.ombre(t.forme().poly([[7 + (y - 12) * 0.1, y], [33 - (y - 12) * 0.1, y], [30, 45], [10, 45]]), ['#c8d0e4', '#fffdf8', W], { bas: 2, droite: 3 }); t.peint(t.forme().ovale(20, y, 12 - k, 2.4), W); } if (k === 0) t.texte(14, 25, ['..RR...RR..', '.RRRR.RRRR.', 'RRRRRRRRRRR', 'RRRRRRRRRRR', '.RRRRRRRRR.', '..RRRRRRR..', '...RRRRR...', '....RRR....', '.....R.....'], { R: '#ff8aa0' }); t.rect(8, 15, 2, 26, '#ffffffc0'); return t.contour(C.trait); }
// Pour l'écran « Lila contre… »
export function tetePoulet(calme = false) { const c = calme ? poulet(3, 11) : poulet(1, 0), t = T(56, 60); if (!calme) t.colle(crete(1), -6, -6); for (let y = 0; y < 60; y++) for (let x = 0; x < 56; x++) { const p = c.lit(58 + DX + x, 8 + DY + y); if (p[3]) t.px(x, y, p); } return t; }
void melange;
