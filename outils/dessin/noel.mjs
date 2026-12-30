// Étage 6 : les briques de Noël. Notre sapin, notre première boule (le petit sapin en céramique), la neige, les guirlandes, les paquets.
import { Toile, hasard } from './toile.mjs';
import { melange, trame, lumiere } from './decor.mjs';
import { C } from './couleurs.mjs';
export const K = C.trait, W = '#ffffff';
export const NEIGE = ['#8a9cd4', '#c4d2f4', '#f4f8ff'], SAPIN = ['#143c34', '#2a6a50', '#6cb07c'], ROUGE = ['#8e1426', '#d62a3c', '#ff7a78'], OR = ['#a8641a', '#f0b03c', '#ffeaa0'], BOIS = ['#4c2c24', '#8a563a', '#c48a5c'], KRAFT = ['#946238', '#cc9660', '#f0c894'], PAPIER = ['#c4bccc', '#f8f4f4', W], EPICE = ['#7c4020', '#bc6c34', '#e8a464'], VERRE = ['#7ab0d8', '#c4e4f8', W];
export const LUMIERES = ['#ffd24a', '#ff5a6a', '#6ad0ff', '#8ae07a'];

// ---------- La neige ----------
// Neige posée sur un bord : une ligne épaisse et bosselée, de x0 à x1, sur la hauteur y.
export function bourrelet(t, x0, x1, y, e = 4, al = hasard(Math.round(x0 * 3 + y)), c = NEIGE) { const f = t.forme(); for (let x = x0; x < x1; x += 4) { const r = e * (0.7 + al() * 0.6); f.ovale(x + 2, y, 4.4, r * 0.8); } f.rect(x0, y - 1, x1 - x0, 2).si((x, y2) => x < x0 || x >= x1, 0); t.ombre(f, c, { bas: Math.max(1, e >> 1), droite: 1 }); for (let i = 0; i < (x1 - x0) / 16; i++) { const x = x0 + 3 + al() * (x1 - x0 - 6) | 0; t.rect(x, y + 1, 1, 2 + al() * 4 | 0, c[1]); } return t; }
// Sol enneigé : congères douces, traces et paillettes.
export function neige(t, x0, y0, l, h, { c = NEIGE, al = hasard(41), pas = [] } = {}) {
  t.rect(x0, y0, l, h, c[1]); for (let i = 0; i < (l * h) / 1500; i++) { const cx = x0 + al() * l, cy = y0 + al() * h, rx = 18 + al() * 44, ry = rx * 0.24, k = al() < 0.5; for (let y = Math.max(y0, cy - ry | 0); y < Math.min(y0 + h, cy + ry); y++) for (let x = Math.max(x0, cx - rx | 0); x < Math.min(x0 + l, cx + rx); x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1 && trame(x, y) < (1 - d) * 1.2) t.px(x, y, melange(t.lit(x, y), k ? c[0] : c[2], k ? 0.16 : 0.34)); } }
  for (let i = 0; i < (l * h) / 620; i++) { const x = x0 + 4 + al() * (l - 14) | 0, y = y0 + 6 + al() * (h - 10) | 0, n = 3 + al() * 8 | 0; t.rect(x, y, n, 1, c[2]); t.rect(x + 1, y + 1, n, 1, melange(c[1], c[0], 0.5)); }
  for (const [x, y, dx, dy, n] of pas) for (let i = 0; i < n; i++) { const X = x + dx * i + (i % 2 ? dy : -dy) * 0.24, Y = y + dy * i + (i % 2 ? 3 : -3); t.peint(t.forme().ovale(X, Y, 3, 2), melange(c[1], c[0], 0.75)); t.rect(X - 2 | 0, Y + 2 | 0, 4, 1, c[2]); }
  for (let i = 0; i < (l * h) / 900; i++) t.px(x0 + al() * l | 0, y0 + al() * h | 0, W);
}
// Guirlande d'ampoules entre deux points, un peu molle.
export function guirlande(t, x0, y0, x1, y1, mou = 10, pas = 12, { fil = '#2c3a3a', lueur = 0.5, c = LUMIERES, d = 0 } = {}) { const n = Math.max(2, Math.round(Math.abs(x1 - x0) / pas)); let a = [x0, y0]; for (let i = 0; i <= n * 4; i++) { const k = i / (n * 4), x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * mou; t.peint(t.forme().trait(...a, x, y), fil); a = [x, y]; } for (let i = 0; i <= n; i++) { const k = i / n, x = Math.round(x0 + (x1 - x0) * k), y = Math.round(y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * mou), q = c[(i + d) % c.length]; if (lueur) lumiere(t, x + 1, y + 2, 10, 10, q, lueur, 3); t.rect(x, y, 2, 3, q); t.px(x, y, W); } }

// ---------- Un sapin de la forêt, avec ou sans neige ----------
export function sapinSauvage(t, cx, bas, h, { v = SAPIN, neige: n = true, al = hasard(Math.round(cx * 3 + h)), trait = null, etages = 4 } = {}) {
  t.rect(cx - h * 0.04 | 0, bas - h * 0.12 | 0, Math.max(2, h * 0.08 | 0), Math.ceil(h * 0.12), BOIS[0]); const tout = t.forme(), e0 = al() * 6;
  for (let e = 0; e < etages; e++) { const k = (e + 1) / etages, y1 = bas - h * 0.09 - h * 0.86 * (1 - k) * 0.86, w = h * (0.13 + 0.25 * k), hh = h * 0.42, f = t.forme(); const pts = [[cx, y1 - hh]]; const m = 5; for (let i = 0; i <= m; i++) { const u = i / m; pts.push([cx + w * (1 - 2 * u), y1 + (i % 2 ? -h * 0.035 : h * 0.012) + Math.abs(1 - 2 * u) * -h * 0.02]); } f.poly(pts); tout.plus(f); t.ombre(f, v, { bas: Math.max(1, h / 22 | 0), droite: Math.max(1, h / 26 | 0), haut: 0, gauche: 1 });
    if (n) for (let x = Math.floor(cx - w); x <= cx + w; x++) { let y = Math.floor(y1 - hh); while (y < y1 && !f.a(x, y)) y++; const u = (x - cx) / w, ep = h * (u > 0.15 ? 0.045 : 0.08) * (0.55 + 0.55 * Math.sin(x * 38 / h + e0 + e * 2) ** 2) * (1 - Math.abs(u) * 0.35); for (let j = 0; j < ep; j++) if (f.a(x, y + j)) t.px(x, y + j, u > 0.15 || j > ep - 1.6 ? NEIGE[1] : NEIGE[2]); } }
  if (n) for (let i = 0; i < h / 5; i++) { const x = cx + (al() - 0.5) * h * 0.6 | 0, y = bas - al() * h * 0.8 | 0; if (tout.a(x, y) && tout.a(x + 3, y + 1)) { t.rect(x, y, 3, 1, NEIGE[2]); t.px(x + 1, y + 1, NEIGE[1]); } } if (trait) t.peint(t.forme().si((x, y) => !tout.a(x, y) && (tout.a(x - 1, y) || tout.a(x + 1, y) || tout.a(x, y - 1) || tout.a(x, y + 1)), 1, [cx - h * 0.5, bas - h - 4, cx + h * 0.5, bas + 2]), trait);
}

// ---------- Notre première boule : le petit sapin en céramique verte ----------
// Trois étages ronds, quatre ailettes, un anneau et sa ficelle argentée. k : taille (1 = 13 x 19 pixels).
export function bouleSapin(t, cx, y, k = 1, ficelle = 0) {
  const G = ['#2c5422', '#6c9434', '#b8c858'], X = (v) => cx + v * k, Y = (v) => y + v * k;
  if (ficelle) { t.peint(t.forme().trait(cx, y - ficelle, cx, y + k, Math.max(1, k * 0.6 | 0)), '#c8d0e0'); for (let q = 0; q < ficelle; q += 3) t.px(cx, y - q, W); }
  t.peint(t.forme().ovale(X(0), Y(1), 1.5 * k, 1.5 * k).sauf(t.forme().ovale(X(0), Y(1), 0.75 * k, 0.75 * k)), '#aab4c8');
  const cote = (s, w, g) => { const f = t.forme(); for (const [a, b, r] of [[6.4, 3.1, 3.6], [11, 4.7, 3.8], [15.8, 6.2, 3.9]]) f.poly([[X(0), Y(a - r - 1.6)], [X(s * b * w * 0.72), Y(a - 0.6)], [X(s * b * w), Y(a + 0.9)], [X(s * b * w * 0.92), Y(a + 2)], [X(s * b * w * 0.5), Y(a + 2.5)], [X(0), Y(a + 2.2)]]).ovale(X(s * b * w * 0.82), Y(a + 0.9), 1.3 * k, 1.3 * k); f.rect(X(Math.min(0, s * 1.1)), Y(3), Math.ceil(1.1 * k), 16.4 * k); t.ombre(f, g, { bas: Math.max(1, k * 0.8 | 0), droite: Math.max(1, k * 0.6 | 0), haut: Math.max(1, k * 0.35 | 0), gauche: Math.max(1, k * 0.3 | 0) }); return f; };
  cote(-1, 1, G); cote(1, 1, [G[0], '#55802c', '#98b048']);
  // l'ailette de face : plus étroite, plus claire, bordée de jaune là où l'émail est mince
  if (k > 1.5) { const f = t.forme(); for (const [a, b, r] of [[6.4, 1.3, 3.6], [11, 1.9, 3.8], [15.8, 2.5, 3.9]]) f.poly([[X(-0.3), Y(a - r - 1)], [X(b * 0.4 - 0.3), Y(a - 1)], [X(b - 0.3), Y(a + 1.5)], [X(-0.3), Y(a + 3.2)], [X(-b * 0.86 - 0.3), Y(a + 1.7)]]); t.peint(t.forme().si((x, q) => f.a(x - Math.ceil(k * 0.5), q) && !f.a(x, q)), G[0]); t.ombre(f, ['#6c9434', '#a4b848', '#e4e08a'], { bas: Math.max(1, k * 0.6 | 0), droite: Math.max(1, k * 0.4 | 0), haut: 1 }); for (const [a, b] of [[-0.6, 5.6], [-0.9, 10], [-1.1, 14.8]]) { t.rect(X(a) | 0, Y(b) | 0, Math.max(1, k * 0.5 | 0), Math.max(1, k * 1.1 | 0), W); } for (const [a, b] of [[-2.5, 6.6], [-3.9, 11.2], [-5.2, 16], [3.4, 11.4], [4.8, 16.2]]) t.rect(X(a) | 0, Y(b) | 0, Math.max(1, k * 0.9 | 0), Math.max(1, k * 0.4 | 0), '#f0f4c8'); }
  else { for (const a of [5, 9.4, 14]) t.rect(X(-0.5) | 0, Y(a) | 0, 1, Math.max(2, 2.4 * k | 0), G[2]); t.px(X(-1.6), Y(6), W); t.px(X(-2.6), Y(11), W); }
}
export const grandeBoule = () => { const t = new Toile(88, 128); bouleSapin(t, 44, 26, 5, 24); return t.contour('#1c3a1a'); };

// ---------- Notre sapin ----------
// Touffu en bas, mince et un peu penché en haut, la guirlande rouge en spirale et le nœud écossais tout au sommet.
const ORNEMENTS = [ // [côté -1..1, hauteur 0 (haut)..1 (bas), sorte]
  [-0.35, 0.2, 'b'], [0.5, 0.27, 'r'], [-0.62, 0.36, 'papier'], [0.12, 0.34, 'sucre'], [0.72, 0.45, 'b'], [-0.2, 0.47, 'r'], [0.36, 0.52, 'coeur'], [-0.7, 0.56, 'sucre'], [-0.36, 0.63, 'houx'], [0.68, 0.64, 'r'], [0.1, 0.66, 'b'], [-0.74, 0.74, 'b'], [0.4, 0.75, 'toupie'], [-0.1, 0.79, 'r'], [0.76, 0.81, 'sucre'], [-0.5, 0.86, 'papier'], [0.18, 0.89, 'givre'], [0.56, 0.93, 'b'], [-0.78, 0.93, 'r'], [-0.22, 0.95, 'coeur']];
const ORNE = {
  b: (t, x, y, k) => t.ombre(t.forme().ovale(x, y + 2 * k, 2.6 * k, 2.6 * k), ['#c0b4c0', '#fff8f4', W], { bas: 1, droite: 1 }), r: (t, x, y, k) => { t.ombre(t.forme().ovale(x, y + 2 * k, 2.6 * k, 2.6 * k), ROUGE, { bas: 1, droite: 1, haut: 0, gauche: 0 }); t.px(x - k, y + k, W); },
  papier: (t, x, y, k) => { t.ombre(t.forme().ovale(x, y + 3 * k, 3.4 * k, 3.6 * k), PAPIER, { bas: 1, droite: 1 }); for (let i = -2; i < 3; i++) t.peint(t.forme().trait(x + i * k, y + k, x + i * k * 1.1, y + 5 * k), i % 2 ? '#d8ccd4' : W); },
  coeur: (t, x, y, k) => { t.ombre(t.forme().ovale(x - 1.5 * k, y + 2 * k, 1.9 * k, 1.9 * k).ovale(x + 1.5 * k, y + 2 * k, 1.9 * k, 1.9 * k).poly([[x - 3.3 * k, y + 2.6 * k], [x + 3.3 * k, y + 2.6 * k], [x, y + 6.4 * k]]), PAPIER, { bas: 1, droite: 1 }); t.rect(x, y + 2 * k, 1, 3 * k, '#d8ccd4'); },
  toupie: (t, x, y, k) => { t.ombre(t.forme().poly([[x, y], [x + 3 * k, y + 3 * k], [x, y + 8 * k], [x - 3 * k, y + 3 * k]]), PAPIER, { bas: 1, droite: 1 }); t.rect(x - 2 * k, y + 3 * k, 4 * k, 1, '#d8ccd4'); },
  sucre: (t, x, y, k) => { const f = t.forme().trait(x, y + 1, x, y + 7 * k, Math.max(2, 1.6 * k | 0)).trait(x, y + 1, x + 2 * k, y - k, Math.max(2, 1.4 * k | 0)).trait(x + 2 * k, y - k, x + 3.4 * k, y + k, Math.max(2, 1.4 * k | 0)); t.peint(f, (a, b) => ((a + b + 200) % 4 < 2 ? '#e0304a' : W)); },
  houx: (t, x, y, k) => { t.peint(t.forme().ovale(x, y + 4 * k, 4.4 * k, 4.4 * k), '#e8f4ff90'); t.peint(t.forme().poly([[x - 3 * k, y + 5 * k], [x, y + 3 * k], [x + 3 * k, y + 5 * k], [x, y + 6 * k]]), '#3aa05a'); t.rect(x, y + 4 * k, Math.max(1, k | 0), Math.max(1, k | 0), '#ff4a5a'); t.rect(x - 2 * k, y + 1.4 * k, Math.max(1, k | 0), Math.max(1, k | 0), W); },
  givre: (t, x, y, k) => { t.peint(t.forme().ovale(x, y + 4 * k, 4.4 * k, 4.4 * k), '#e0f0ff90'); t.peint(t.forme().ovale(x, y + 6 * k, 3.6 * k, 2 * k), W); t.rect(x - 2 * k, y + 1.4 * k, Math.max(1, k | 0), Math.max(1, k | 0), W); },
};
export function bonhommeEpice(t, x, y, k = 1) { const o = { bas: 1, droite: 1 }; t.ombre(t.forme().ovale(x, y + 3 * k, 3.2 * k, 3 * k).ovale(x, y + 8.4 * k, 3.4 * k, 3.6 * k).ovale(x - 3.6 * k, y + 7 * k, 2 * k, 1.5 * k).ovale(x + 3.6 * k, y + 7 * k, 2 * k, 1.5 * k).ovale(x - 2 * k, y + 12.4 * k, 1.6 * k, 2 * k).ovale(x + 2 * k, y + 12.4 * k, 1.6 * k, 2 * k), EPICE, o); if (k >= 1) { t.px(x - 1, y + 2 * k, W); t.px(x + 1, y + 2 * k, W); t.rect(x - 1, y + 4 * k, 3, 1, W); t.px(x, y + 7 * k, '#5ac05a'); t.px(x, y + 9 * k, '#5ac05a'); t.rect(x - 5 * k, y + 6 * k, 1, 3, '#e0304a'); t.rect(x + 5 * k, y + 6 * k, 2, 2, '#8a4a20'); } }
export function noeudEcossais(t, x, y, k = 1) {
  const c = (a, b) => { const u = ((a - x) * 1.1 + 400) % (6 * k), v = ((b - y) + 400) % (6 * k); if (u < k * 0.9 && v < k * 0.9) return W; if (u < k * 0.9 || v < k * 0.9) return '#f0e4e0'; if ((u > 3 * k && u < 4.6 * k) || (v > 3 * k && v < 4.6 * k)) return '#1c3a34'; return '#c8283a'; };
  const f = t.forme().poly([[x - 1.4 * k, y + 3 * k], [x + 0.4 * k, y + 3 * k], [x - 4.4 * k, y + 15 * k], [x - 7.4 * k, y + 14 * k]]).poly([[x - 0.4 * k, y + 3 * k], [x + 1.4 * k, y + 3 * k], [x + 7 * k, y + 13 * k], [x + 4 * k, y + 15 * k]]), g = t.forme().poly([[x, y + 2 * k], [x - 9 * k, y - 4 * k], [x - 10 * k, y + 5 * k], [x - 5 * k, y + 5.6 * k]]).poly([[x, y + 2 * k], [x + 9 * k, y - 4 * k], [x + 10 * k, y + 5 * k], [x + 5 * k, y + 5.6 * k]]);
  t.peint(f, c); t.peint(g, c); t.ombre(t.forme().ovale(x, y + 2 * k, 2.4 * k, 2.6 * k), ROUGE, { bas: 1, droite: 1 }); t.peint(t.forme().si((a, b) => g.a(a, b) && !g.a(a, b + 1)), '#7a1424');
}
// h : hauteur du feuillage. Renvoie l'endroit où s'accroche la boule.
export function notreSapin(t, cx, bas, h, { boule = false, k = h / 118 } = {}) {
  const al = hasard(24), penche = (v) => Math.sin(v * 2.4) * h * 0.012 - (1 - v) ** 2 * h * 0.035, demi = (v) => h * (0.02 + 0.33 * v ** 0.86) * (0.93 + 0.07 * Math.sin(v * 21)), Y = (v) => bas - h * 0.07 - h * 0.93 * (1 - v);
  t.rect(cx - h * 0.018 | 0, bas - h * 0.1 | 0, Math.max(3, h * 0.036 | 0), h * 0.08 | 0, BOIS[0]); for (const s of [-1, 1]) t.peint(t.forme().trait(cx, bas - h * 0.05, cx + s * h * 0.1, bas - 1, Math.max(2, h * 0.02 | 0)), '#1c2a26');
  // Des centaines de petites touffes d'aiguilles, du fond vers nous
  const N = Math.round(h * 5.4), V = ['#0e2c26', '#173f34', '#205242', '#2c6a50', '#3f8462'];
  for (let p = 0; p < 3; p++) for (let i = 0; i < N; i++) { const v = Math.pow(al(), 0.68), u = (al() * 2 - 1) * (p ? 0.93 : 1), w = demi(v), x = cx + penche(v) + u * w, y = Y(v) + Math.abs(u) * w * 0.16, L = (2.4 + al() * 3) * Math.max(0.8, k), a = Math.PI / 2 + -u * 0.95 + (al() - 0.5) * 0.9, c = V[Math.min(4, Math.max(0, p + (al() * 2.4 | 0) - (u > 0.4 ? 1 : 0)))]; t.peint(t.forme().trait(x, y, x + Math.cos(a) * L * 1.1, y + Math.sin(a) * L * 0.7), c); }
  t.peint(t.forme().trait(cx + penche(0.02), Y(-0.02), cx + penche(0.12), Y(0.14), Math.max(2, k * 2 | 0)), V[2]);
  // La guirlande rouge : elle descend en spirale, plus large à chaque tour
  for (let q = 0; q < 6; q++) { const v0 = 0.1 + q * 0.145 + q * q * 0.002, s = q % 2 ? -1 : 1; let av = null; for (let i = 0; i <= 40; i++) { const u = i / 40, v = v0 + u * 0.1, e = Math.cos(u * Math.PI) * s, w = demi(v) * 0.97, x = cx + penche(v) - e * w, y = Y(v) + Math.sin(u * Math.PI) * h * 0.034; if (av) { t.peint(t.forme().trait(...av, x, y, Math.max(2, 2.5 * k | 0)), al() < 0.5 ? ROUGE[1] : '#b01c30'); if (al() < 0.42) t.px(x + (al() * 3 - 1), y + (al() * 2 - 1), al() < 0.5 ? '#ffb0a8' : '#ff5a60'); if (al() < 0.4) t.px(x + (al() * 6 - 3), y + 2 * k, ROUGE[0]); } av = [x, y]; } }
  for (const [u, v, n] of ORNEMENTS) { const x = Math.round(cx + penche(v) + u * demi(v) * 0.9), y = Math.round(Y(v)); if (k > 0.9) t.rect(x, y - 2, 1, 3, u > 0 ? '#ff8a90' : W); ORNE[n](t, x, y, k); }
  bonhommeEpice(t, Math.round(cx + demi(0.58) * 0.02), Math.round(Y(0.555)), k * 0.8); noeudEcossais(t, Math.round(cx + penche(0)), Math.round(Y(0.015)), Math.max(0.8, k * 0.95));
  const place = [Math.round(cx + penche(0.42) + demi(0.42) * 0.26), Math.round(Y(0.4))]; if (boule) bouleSapin(t, place[0], place[1], Math.max(0.8, k), 2); return place;
}
export const sapinSalon = () => { const t = new Toile(80, 112); notreSapin(t, 41, 110, 100, { boule: true }); return t.contour('#10241f'); };
export const sapinSansBoule = () => { const t = new Toile(80, 112); notreSapin(t, 41, 110, 100); return t.contour('#10241f'); };
export const grandNotreSapin = () => { const t = new Toile(128, 178); notreSapin(t, 66, 176, 160); return t.contour('#10241f'); };

// ---------- Les paquets au pied du sapin ----------
export function paquet(t, x, y, l, h, c, r, motif) { const f = t.forme().rect(x, y, l, h); t.ombre(f, c, { bas: Math.max(2, h / 6 | 0), droite: Math.max(2, l / 8 | 0) }); motif?.((a, b, q) => { if (f.a(a, b)) t.px(a, b, q); }); t.rect(x + (l >> 1) - 1, y, 3, h, r[1]); t.rect(x + (l >> 1) - 1, y, 1, h, r[2]); t.ombre(t.forme().poly([[x + l / 2, y + 1], [x + l / 2 - 7, y - 5], [x + l / 2 - 7, y + 1]]).poly([[x + l / 2, y + 1], [x + l / 2 + 7, y - 5], [x + l / 2 + 7, y + 1]]), r, { bas: 1, droite: 1 }); t.rect(x + (l >> 1) - 1, y - 2, 3, 3, r[0]); }
export function sachet(t, x, y, l, h, c, dessin) { t.ombre(t.forme().poly([[x, y], [x + l, y], [x + l + 1, y + h], [x - 1, y + h]]), c, { bas: 2, droite: 3 }); t.rect(x, y, l, 1, c[2]); t.peint(t.forme().trait(x + l * 0.3, y, x + l * 0.36, y - 5).trait(x + l * 0.36, y - 5, x + l * 0.64, y - 5).trait(x + l * 0.64, y - 5, x + l * 0.7, y), c[0]); dessin?.(); }
const botte = (t, x, y, c) => t.texte(x, y, ['.B.', '.B.', 'BBB'], { B: c });
export function cadeauxSapin() {
  const t = new Toile(104, 46), petitSapin = (x, y) => t.texte(x, y, ['.J.', 'JJJ', '.J.'], { J: OR[1] });
  // à gauche : le sac vert à frise et la pochette à carreaux ; au fond : le sac kraft
  sachet(t, 62, 10, 18, 26, KRAFT); t.ombre(t.forme().poly([[71, 14], [65, 10], [65, 18]]).poly([[71, 14], [77, 10], [77, 18]]), ROUGE, { bas: 1, droite: 1 });
  sachet(t, 4, 12, 17, 26, ['#1c4a34', '#2f7a50', '#7ac08a'], () => { t.rect(4, 26, 17, 3, W); for (let x = 5; x < 20; x += 4) t.rect(x, 27, 2, 1, '#e0304a'); for (let x = 6; x < 20; x += 5) t.texte(x, 18, ['.W.', 'WWW', '.W.'], { W: '#eafff0' }); });
  t.peint(t.forme().rect(14, 26, 19, 14), (x, y) => ['#c05070', '#8a2440', '#4a78b8', '#e8b84a'][(((x - 14) / 5 | 0) * 3 + ((y - 26) / 5 | 0) * 2) % 4]); t.rect(14, 26, 19, 1, W);
  paquet(t, 30, 24, 30, 15, ROUGE, OR); for (const [x, y] of [[33, 27], [39, 33], [50, 28], [55, 33]]) botte(t, x, y, OR[2]);
  sachet(t, 80, 16, 18, 24, ['#123a2c', '#1c5a42', '#4a9a74'], () => { for (const [x, y] of [[83, 24], [90, 21], [94, 29], [85, 32], [91, 35]]) petitSapin(x, y); }); t.ombre(t.forme().poly([[89, 17], [82, 12], [82, 21]]).poly([[89, 17], [96, 12], [96, 21]]), ROUGE, { bas: 1, droite: 1 });
  paquet(t, 58, 30, 18, 13, KRAFT, ROUGE); for (const [x, y] of [[60, 33], [70, 36]]) botte(t, x, y, ROUGE[1]);
  return t.contour(K);
}
