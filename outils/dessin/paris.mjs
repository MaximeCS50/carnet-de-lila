// Paris le soir : le ciel, la tour, les façades, les devantures, les réverbères. Les briques des décors de l'étage 2.
import { S, hasard, melange, trame, grain, lumiere } from './decor.mjs';
import { centre, largeur } from './police.mjs';
import { ciel, nuage } from './jour.mjs';
import { etoiles } from './chine.mjs';
export const NUIT = ['#141830', '#1e2442', '#303860'], PIERRE = ['#a08868', '#dcc6a0', '#fdeecb'], OMBREE = ['#5c5070', '#8a7a92', '#b8a6b4'], ZINC = ['#3c4668', '#5a6890', '#90a2ca'], OR = ['#a8641a', '#ffb842', '#fff2b0'], FONTE = ['#12261e', '#2a4e3e', '#5a8c70'], BOIS = ['#4a2a1e', '#7a4a30', '#a87048'];
export const SOIR = ['#24225a', '#3c337a', '#69448c', '#a4588e', '#dc7486', '#f89c7a', '#ffcb90'], FER = '#1c1a2c';
const VERRE = ['#2a3058', '#3e4878', '#6a7ab0'];

// Le ciel du crépuscule : étoiles en haut, nuages roses, lune fine.
export function cielSoir(t, x, y, a, b, { c = SOIR, n = 40, nuages = [], lune } = {}) { ciel(t, x, y, a, b, c); etoiles(t, x, y, a, b * 0.62, n, hasard(a + b)); if (lune) { const [X, Y, r = 7] = lune; lumiere(t, X, Y, r * 4, r * 4, '#ffe8c8', 0.4); t.peint(t.forme().ovale(X, Y, r, r).sauf(t.forme().ovale(X + r * 0.6, Y - r * 0.24, r * 0.92, r * 0.92)), '#fff6dc'); } const z = t.forme().rect(x, y, a, b); for (const [X, Y, l] of nuages) nuage(t, X, Y, l, z, ['#8a5090', '#d87c96', '#ffb8a4']); }

// La tour, dentelle d'or. bas : le sol, h : sa hauteur.
export function eiffel(t, cx, bas, h, { g = OR, lueur = 0.4 } = {}) {
  if (lueur) lumiere(t, cx, bas - h * 0.46, h * 0.66, h * 0.72, '#ffb060', lueur, 5);
  const demi = (k) => h * (0.007 + 0.03 * k + 0.158 * Math.pow(k, 3.2)), R = demi(1) * 0.62, H = Math.round(h);
  for (let j = 0; j < H; j++) { const k = j / H, w = demi(k), Y = bas - H + j, haut = H - j; if (k < 0.06) { t.px(cx, Y, j < 2 ? '#ffffff' : g[2]); continue; }
    const vide = k < 0.64 ? -1 : k < 0.8 ? w * 0.5 * (k - 0.64) / 0.16 : -1; for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) { const d = Math.abs(i); if (d > w + 0.4 || d < vide || (k > 0.8 && i * i + haut * haut * 0.92 < R * R)) continue; const croix = ((i + j + 400) % 4 === 0) || ((i - j + 400) % 4 === 0), bord = d > w - 1; t.px(cx + i, Y, bord ? (i < 0 ? g[2] : g[1]) : croix ? g[2] : i > w * 0.3 ? melange(g[1], g[0], 0.62) : melange(g[1], g[0], 0.3)); } }
  for (let a = 0; a <= 180; a += 3) t.px(cx + Math.cos(a / 57.3) * (R + 0.6), bas - Math.sin(a / 57.3) * (R + 0.6) * 1.04, g[2]);
  for (const [k, e] of [[0.075, 1], [0.64, 2], [0.8, 3]]) { const w = Math.round(demi(k)) + e, Y = Math.round(bas - H + k * H); t.rect(cx - w, Y - 1, w * 2 + 1, 1, '#ffffff'); t.rect(cx - w, Y, w * 2 + 1, e > 1 ? 2 : 1, g[1]); if (e > 1) t.rect(cx - w + 1, Y + 2, w * 2 - 1, 1, g[0]); }
}

// Une fenêtre haute, allumée ou non.
export function fenetre(t, X, Y, u, h, oui, v = 0.5) { t.rect(X, Y, u, h, VERRE[0]); if (oui) { for (let j = 0; j < h; j++) t.rect(X, Y + j, u, 1, melange('#ffe9a8', '#ffb458', j / h)); t.rect(X, Y, 2, h, '#fff6d4'); t.rect(X + u - 2, Y, 2, h, '#fff0c4'); if (v < 0.22) { t.peint(t.forme().ovale(X + u / 2, Y + h * 0.52, 2, 2).rect(X + u / 2 - 2, Y + h * 0.62, 4, h * 0.38), '#8a4a48'); } else if (v > 0.8) t.rect(X + 2, Y + h - 4, u - 4, 2, '#4a8a5c'); } else { t.peint(t.forme().poly([[X, Y], [X + u * 0.8, Y], [X, Y + h * 0.7]]), VERRE[1]); t.px(X + 1, Y + 1, VERRE[2]); t.px(X + 2, Y + 1, VERRE[2]); } t.rect(X + (u >> 1), Y, 1, h, '#f4e8d4'); if (h > 9) t.rect(X, Y + (h * 0.34 | 0), u, 1, '#f4e8d4'); }
export const balcon = (t, x, y, l, h = 6) => { t.rect(x, y, l, 1, '#3a3650'); for (let k = 0; k < l; k += 2) t.rect(x + k, y + 1, 1, h - 1, FER); for (let k = 3; k + 3 < l; k += 8) t.rect(x + k, y + 2, 3, h - 4, FER); t.rect(x, y + h, l, 1, FER); t.rect(x, y + h + 1, l, 1, '#00000030'); };

// Un immeuble haussmannien : cheminées, combles de zinc à lucarnes, corniche, balcon filant, étages de pierre. Le rez-de-chaussée (rdc) reste libre pour les boutiques.
export function haussmann(t, x, haut, l, bas, { al = hasard(x * 3 + l), p = PIERRE, toit = 15, etages = 2, rdc = 36, u = 9, pas = 18, lum = 0.62, cheminees } = {}) {
  const yT = haut + toit, n = Math.floor((l - 6) / pas), dx = Math.round((l - n * pas + pas - u) / 2), hE = (bas - rdc - yT - 3) / etages;
  for (const k of cheminees || (l > 110 ? [0.1, 0.5, 0.86] : l > 60 ? [0.22, 0.8] : [0.4])) { const X = x + k * l - 7 | 0; t.ombre(t.forme().rect(X, haut - 6, 15, 9), ['#74504a', '#a47468', '#d09c8c'], { bas: 0, droite: 3 }); t.rect(X - 1, haut - 7, 17, 2, '#d8b4a0'); for (let i = 1; i < 14; i += 4) { t.rect(X + i, haut - 11, 3, 4, '#c0603e'); t.rect(X + i, haut - 11, 1, 4, '#f09a70'); } }
  t.ombre(t.forme().poly([[x, yT], [x + 2, haut + 5], [x + 6, haut], [x + l - 6, haut], [x + l - 2, haut + 5], [x + l, yT]]), ZINC, { bas: 0, droite: 4, haut: 1 }); for (let i = 5; i < l - 4; i += 6) t.rect(x + i, haut + 1, 1, toit - 1, melange(ZINC[0], ZINC[1], 0.35)); t.rect(x + 5, haut, l - 10, 1, ZINC[2]);
  for (let i = 0; i < n; i++) { const X = x + dx + i * pas; t.ombre(t.forme().rect(X - 2, haut + 5, u + 4, toit - 5).ovale(X + u / 2, haut + 5, u / 2 + 2, 3.2), p, { bas: 0, droite: 2 }); fenetre(t, X, haut + 6, u, toit - 7, al() < lum * 0.8, al()); }
  t.rect(x, yT, l, bas - yT, p[1]); for (let y = yT + 6; y < bas - rdc; y += 6) t.rect(x, y, l, 1, melange(p[1], p[0], 0.28)); for (const X of [x, x + l - 4]) { t.rect(X, yT, 4, bas - yT, melange(p[1], p[2], 0.5)); t.rect(X + 3, yT, 1, bas - yT, p[0]); }
  t.rect(x - 1, yT - 1, l + 2, 2, p[2]); t.rect(x - 1, yT + 1, l + 2, 1, p[0]); for (let i = 1; i < l; i += 4) t.rect(x + i, yT + 2, 2, 1, p[0]);
  for (let e = 0; e < etages; e++) { const Y = Math.round(yT + 4 + e * hE), h = Math.round(hE - 4); if (e) { t.rect(x, Y - 3, l, 1, p[2]); t.rect(x, Y - 2, l, 1, p[0]); }
    for (let i = 0; i < n; i++) { const X = x + dx + i * pas; t.rect(X - 2, Y - 1, u + 4, h + 1, p[2]); t.rect(X + u + 1, Y - 1, 1, h + 1, p[0]); t.rect(X - 3, Y - 2, u + 6, 1, p[2]); fenetre(t, X, Y, u, h, al() < lum, al()); if (e) balcon(t, X - 3, Y + h - 6, u + 6, 5); else if (al() < 0.3) for (let k = 0; k < u; k += 3) t.rect(X + k, Y + h - 8, 2, 2, ['#f0607a', '#ffd070', '#ffb0c0'][k % 9 / 3 | 0]); } if (!e) balcon(t, x + 1, Y + h - 6, l - 2, 5); }
  if (rdc) { t.rect(x, bas - rdc - 3, l, 2, p[2]); t.rect(x, bas - rdc - 1, l, 1, p[0]); }
}

// Une devanture de bois peint : enseigne, vitrine éclairée (vitrine = ce qu'on voit derrière), porte et store à festons.
export function devanture(t, x, y, l, h, { c, nom, encre = '#ffe9b0', store, vitrine, porte = 18, bord = 9, ou = 0.5 } = {}) {
  t.ombre(t.forme().rect(x, y, l, h), c, { bas: 0, droite: 2, haut: 1 }); t.rect(x + 2, y + 2, l - 4, 10, melange(c[0], '#0c0814', 0.25)); t.rect(x + 2, y + 2, l - 4, 1, '#00000040'); if (nom) centre(t, nom, x + l * ou, y + 3, encre);
  const X = x + 4, w = l - 8 - (porte ? porte + 2 : 0), Y = y + 14, b = h - 21; const verre = (a, y2, m, k) => { for (let j = 0; j < k; j++) t.rect(a, y2 + j, m, 1, melange('#ffe6a0', '#ff9c48', j / k * 0.7)); }; verre(X, Y, w, b); vitrine?.(t, X, Y, w, b); t.peint(t.forme().poly([[X + 5, Y], [X + 11, Y], [X + 4, Y + b], [X, Y + b], [X, Y + 9]]).dans(t.forme().rect(X, Y, w, b)), '#ffffff48'); for (let i = Math.max(20, w / Math.round(w / 26)); i < w - 6; i += Math.max(20, w / Math.round(w / 26))) t.rect(X + i | 0, Y, 2, b, c[1]);
  t.rect(x + 2, y + h - 7, l - 4, 6, c[0]); for (let i = 4; i < w - 10; i += 18) { t.rect(x + 2 + i, y + h - 6, 14, 4, c[1]); t.rect(x + 2 + i, y + h - 6, 14, 1, c[2]); }
  if (porte) { const P = x + l - porte - 3; t.rect(P, Y - 1, porte, h - 13, c[0]); t.rect(P + 1, Y, porte - 2, h - 14, c[1]); verre(P + 4, Y + 2, porte - 8, h - 25); t.rect(P + 3, y + h - 8, porte - 6, 5, c[0]); t.rect(P + porte - 4, Y + 11, 1, 4, '#ffe08a'); }
  if (store) { const s = y + 12; t.rect(x, s, l, bord - 3, store[1]); for (let i = 0; i < l; i++) { const r = (i / 7 | 0) % 2, k = i % 7, d = k === 0 || k === 6 ? 1 : 3; t.rect(x + i, s, 1, bord - 3 + d, r ? store[1] : store[0]); if (store[2]) t.px(x + i, s, store[2]); t.px(x + i, s + bord - 3 + d, '#00000050'); } t.rect(x, s + bord, l, 3, '#2a0c1c30'); }
}
// L'angle d'un immeuble : grosses pierres, socle, et parfois la plaque bleue de la rue. Un coin de mur libre pour les mosaïques (invaders.mjs).
const MINI = { L: ['X..', 'X..', 'X..', 'X..', 'XXX'], I: ['X', 'X', 'X', 'X', 'X'], O: ['XXX', 'X.X', 'X.X', 'X.X', 'XXX'] };
export function angle(t, x, y, l, h, { p = PIERRE, plaque } = {}) {
  const j0 = melange(p[1], p[0], 0.55); t.rect(x, y, l, h, p[1]); for (let j = 0; j < h - 7; j += 8) { t.rect(x, y + j, l, 1, melange(p[1], p[2], 0.55)); t.rect(x, y + j + 7, l, 1, j0); for (let i = (j / 8 % 2) * 9 + 5; i < l; i += 18) t.rect(x + i, y + j, 1, 7, j0); } t.rect(x, y, 1, h, p[2]); t.rect(x + l - 1, y, 1, h, p[0]); t.rect(x, y + h - 6, l, 6, p[0]); t.rect(x, y + h - 6, l, 1, p[2]);
  if (plaque) { const L = [...plaque].reduce((n, c) => n + MINI[c][0].length + 1, -1), X = x + ((l - L - 6) >> 1), Y = y + 1; t.rect(X, Y, L + 6, 9, '#2f6a4a'); t.rect(X + 1, Y + 1, L + 4, 7, '#2450a0'); t.rect(X + 1, Y + 1, L + 4, 1, '#4a78c8'); let a = X + 3; for (const c of plaque) { t.texte(a, Y + 2, MINI[c], { X: '#ffffff' }); a += MINI[c][0].length + 1; } }
}
// Le réverbère de fonte et sa lanterne. (x, y) : son pied.
export function candelabre(t, x, y, h = 78, { lueur = 0.5, bras = false } = {}) {
  const lanterne = (X, Y) => { if (lueur) lumiere(t, X, Y + 5, 34, 32, '#ffcc78', lueur, 5); t.ombre(t.forme().poly([[X - 5, Y], [X + 6, Y], [X + 4, Y + 12], [X - 3, Y + 12]]), ['#f0a848', '#ffe8a0', '#ffffff'], { bas: 1, droite: 1, haut: 1 }); t.rect(X, Y + 1, 1, 11, '#d89a50'); t.ombre(t.forme().poly([[X - 6, Y], [X - 2, Y - 5], [X + 3, Y - 5], [X + 7, Y]]), FONTE, { bas: 1 }); t.rect(X, Y - 8, 1, 3, FONTE[2]); t.rect(X - 3, Y + 12, 7, 2, FONTE[1]); };
  t.ombre(t.forme().rect(x - 1, y - h + 12, 3, h - 14).rect(x - 2, y - 24, 5, 22).rect(x - 4, y - 5, 9, 5).rect(x - 3, y - h + 26, 7, 3), FONTE, { bas: 0, droite: 1, gauche: 1 }); if (bras) { t.peint(t.forme().trait(x - 13, y - h + 22, x + 14, y - h + 22, 2).trait(x - 13, y - h + 22, x - 13, y - h + 16, 1).trait(x + 14, y - h + 22, x + 14, y - h + 16, 1), FONTE[1]); lanterne(x - 13, y - h + 2); lanterne(x + 14, y - h + 2); } lanterne(x, y - h - (bras ? 6 : 0));
}
// Lumière d'une vitrine étalée sur le pavé.
export function flaque(t, x, y, l, h, c = '#ffc070', force = 0.55) { for (let j = 0; j < h; j++) for (let i = -j * 0.35; i < l + j * 0.35; i++) { const X = Math.round(x + i), Y = y + j; if (X < S.x0 || X >= S.x1 || trame(X, Y) > (1 - j / h) * 0.85 * Math.min(1, (i + j * 0.35 + 2) / 24, (l + j * 0.35 - i + 2) / 24)) continue; const p = t.lit(X, Y); if (p[3]) t.px(X, Y, melange(p, c, force)); } }
// Feuilles mortes, tombées des platanes.
export function feuilles(t, x, y, a, b, n, al = hasard(n + x)) { for (let i = 0; i < n; i++) { const X = x + al() * a | 0, Y = y + al() * b | 0, c = ['#c4633c', '#e8a83c', '#a8843c', '#d8884a'][al() * 4 | 0]; t.rect(X, Y, 3, 1, c); t.px(X + 1, Y - 1, c); t.px(X + 1, Y + 1, melange(c, '#2a1430', 0.4)); } }
export { grain, largeur };
