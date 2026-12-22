// Briques communes à tous les décors : murs, sols, lumière tramée.
import { Toile, hasard, hex } from './toile.mjs';
import { ecris, largeur } from './police.mjs';

// Dimensions d'une salle, identiques à src/moteur/reglages.js (SALLE).
export const S = { L: 514, H: 316, x0: 36, y0: 44, x1: 478, y1: 282, cx: 257, cy: 163 };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const trame = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
export const melange = (a, b, k) => { a = hex(a); b = hex(b); return [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * k)).concat(255); };

// Lumière ronde en paliers nets, façon pixel art.
export function lumiere(t, cx, cy, rx, ry, couleur, force = 0.3, paliers = 4) {
  for (let y = Math.max(0, cy - ry | 0); y < Math.min(t.h, cy + ry); y++) for (let x = Math.max(0, cx - rx | 0); x < Math.min(t.l, cx + rx); x++) {
    const d = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (d <= 0) continue;
    const k = Math.floor(d * paliers + trame(x, y) * 0.9) / paliers, c = t.lit(x, y);
    if (k > 0 && c[3]) t.px(x, y, melange(c, couleur, Math.min(1, k) * force));
  }
}
export function vignette(t, couleur = '#120a18', force = 0.62) {
  for (let y = 0; y < t.h; y++) for (let x = 0; x < t.l; x++) {
    const d = Math.max(0, Math.hypot((x - t.l / 2) / (t.l / 2), (y - t.h / 2) / (t.h / 2)) - 0.72) / 0.7;
    const k = Math.floor(d * 5 + trame(x, y) * 0.9) / 5, c = t.lit(x, y);
    if (k > 0 && c[3]) t.px(x, y, melange(c, couleur, Math.min(1, k) * force));
  }
}
export const briques = (t, x0, y0, l, h, [s, b, c], lb = 18, hb = 9, al = hasard(5)) => {
  for (let y = 0; y < h; y += hb) for (let x = -((y / hb) % 2) * (lb / 2); x < l; x += lb) {
    const v = al(), base = v < 0.18 ? melange(b, s, 0.35) : v > 0.84 ? melange(b, c, 0.35) : b;
    for (let j = 0; j < hb; j++) for (let i = 0; i < lb; i++) { const X = x + i, Y = y + j; if (X < 0 || X >= l || Y >= h) continue; t.px(x0 + X, y0 + Y, j === hb - 1 || i === lb - 1 ? s : j === 0 ? c : base); }
  }
};
export const lattes = (t, x0, y0, l, h, [s, b, c], hl = 11, al = hasard(9)) => {
  for (let y = 0; y < h; y += hl) { let x = -Math.floor(al() * 50); while (x < l) { const n = 44 + Math.floor(al() * 40), v = al(), base = melange(b, v < 0.5 ? s : c, Math.abs(v - 0.5) * 0.5);
    for (let j = 0; j < hl; j++) for (let i = 0; i < n; i++) { const X = x + i, Y = y + j; if (X < 0 || X >= l || Y >= h) continue; t.px(x0 + X, y0 + Y, j === hl - 1 || i === n - 1 ? s : j === 0 ? melange(base, c, 0.5) : (j * 7 + i) % 23 === 0 && j % 3 === 0 ? melange(base, s, 0.4) : base); }
    x += n; } }
};
// Parquet mosaïque (comme dans l'appartement) : carrés de lattes alternées.
export const mosaique = (t, x0, y0, l, h, [s, b, c], n = 24, al = hasard(4)) => {
  for (let y = 0; y < h; y++) for (let x = 0; x < l; x++) {
    const cx = (x / n) | 0, cy = (y / n) | 0, i = x % n, j = y % n, hor = (cx + cy) % 2, u = hor ? j : i, w = (u / (n / 4)) | 0;
    const v = Math.sin(cx * 12.9 + cy * 78.2 + w * 37.7) * 43758.5, r = v - Math.floor(v);
    t.px(x0 + x, y0 + y, u % (n / 4) === n / 4 - 1 || i === n - 1 || j === n - 1 ? melange(b, s, 0.6) : melange(b, r < 0.5 ? s : c, Math.abs(r - 0.5) * 0.7));
  }
};
export const dalles = (t, x0, y0, l, h, a, b, n = 34, al = hasard(6)) => {
  for (let y = 0; y < h; y += n) for (let x = 0; x < l; x += n) {
    const g = ((x + y) / n) % 2 ? a : b, v = al() * 0.3;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { if (x + i >= l || y + j >= h) continue; t.px(x0 + x + i, y0 + y + j, j === n - 1 || i === n - 1 ? g[0] : j === 0 || i === 0 ? melange(g[1], g[2], 0.6) : melange(g[1], g[0], v)); }
  }
};
export const grain = (t, x0, y0, l, h, cs, n, al = hasard(11)) => { for (let i = 0; i < n; i++) t.px(x0 + (al() * l | 0), y0 + (al() * h | 0), cs[(al() * cs.length) | 0]); };
export const herbe = (t, x0, y0, l, h, [s, b, c], al = hasard(8)) => {
  t.rect(x0, y0, l, h, b);
  for (let i = 0; i < (l * h) / 500; i++) { const cx = x0 + al() * l, cy = y0 + al() * h, r = 8 + al() * 22; const k = al() < 0.5 ? melange(b, s, 0.4) : melange(b, c, 0.25); for (let y = -r / 2; y < r / 2; y++) for (let x = -r; x < r; x++) { const X = cx + x | 0, Y = cy + y | 0; if (X >= x0 && Y >= y0 && X < x0 + l && Y < y0 + h && (x / r) ** 2 + (y / (r / 2)) ** 2 < trame(X, Y) * 0.6 + 0.5) t.px(X, Y, k); } }
  for (let i = 0; i < (l * h) / 130; i++) { const x = x0 + (al() * (l - 4) | 0), y = y0 + 3 + (al() * (h - 3) | 0), k = al() < 0.5 ? s : c; t.px(x, y, k); t.px(x, y - 1, k); t.px(x + 2, y, k); if (al() < 0.5) t.px(x + 2, y - 1, k); }
};
export const fissure = (t, x, y, n, c, al) => { for (let i = 0; i < n; i++) { t.px(x, y, c); x += al() < 0.7 ? 1 : 0; y += al() < 0.5 ? 1 : al() < 0.3 ? -1 : 0; if (al() < 0.1) t.px(x, y + 1, c); } };

// Les quatre murs : la face du haut est visible, les autres sont vus du dessus.
export function murs(t, m, zone = S) { // zone : pour une pièce plus petite que la salle
  const { L, H, x0, y0, x1, y1 } = zone, [s, b, c] = m.dessus;
  t.rect(0, 0, L, y0, b); t.rect(0, y0, x0, H - y0, b); t.rect(x1, y0, L - x1, H - y0, b); t.rect(0, y1, L, H - y1, b);
  grain(t, 0, 0, L, H, [s], 0);
  const al = hasard(21); for (let i = 0; i < 900; i++) { const x = al() * L | 0, y = al() * H | 0; if (x < x0 - 6 || x > x1 + 6 || y > y1 + 6) t.px(x, y, al() < 0.5 ? s : c); }
  m.face(t, x0 - 7, 9, x1 - x0 + 14, y0 - 9);
  t.rect(x0 - 7, 8, x1 - x0 + 14, 1, c); t.rect(x0 - 7, y0 - 4, x1 - x0 + 14, 4, m.plinthe[1]); t.rect(x0 - 7, y0 - 4, x1 - x0 + 14, 1, m.plinthe[2]); t.rect(x0 - 7, y0 - 1, x1 - x0 + 14, 1, m.plinthe[0]);
  // rebords latéraux et bas
  for (let y = 9; y < y1 + 7; y++) { for (let i = 0; i < 7; i++) { t.px(x0 - 1 - i, y, i === 0 ? m.plinthe[0] : i === 6 ? c : m.cote[y % 9 === 0 ? 0 : 1]); t.px(x1 + i, y, i === 0 ? m.plinthe[0] : i === 6 ? c : m.cote[y % 9 === 0 ? 0 : 1]); } }
  for (let x = x0 - 7; x < x1 + 7; x++) { t.px(x, y1, m.plinthe[0]); for (let j = 1; j < 6; j++) t.px(x, y1 + j, m.cote[1]); t.px(x, y1 + 6, c); }
  // ombre portée du mur du haut sur le sol
  for (let y = 0; y < 9; y++) for (let x = x0; x < x1; x++) if (y < 5 || trame(x, y) > (y - 4) / 5) t.px(x, y0 + y, '#160c2055');
  for (let y = y0; y < y1; y++) for (let i = 0; i < 4; i++) if (i < 2 || trame(i, y) > 0.5) { t.px(x0 + i, y, '#160c2044'); t.px(x1 - 1 - i, y, '#160c2033'); }
}
export const colleBas = (t, s, cx, y, ombre = true) => { if (ombre) t.peint(t.forme().ovale(cx, y - 1, s.l * 0.46, 4), '#1a102866'); t.colle(s, Math.round(cx - s.l / 2), y - s.h); };
export const panneau = (t, s, cx, y, fond, bord, encre, k = 1) => { const l = largeur(s) * k + 10, h = 7 * k + 8, x = Math.round(cx - l / 2); t.rect(x - 1, y - 1, l + 2, h + 2, '#1e1420'); t.rect(x, y, l, h, bord); t.rect(x + 1, y + 1, l - 2, h - 2, fond); ecris(t, s, x + 5, y + 4, encre, k); };
export { Toile, hasard };
