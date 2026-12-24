// Les briques de l'étage Thaïlande : lettres thaïes, toits de temples, chedis, prangs, gardiens, palmiers, parasols, câbles.
import { S, hasard, melange, trame, lumiere } from './decor.mjs';
import { ORC, LAQUE } from './chine.mjs';
export const OR = ['#a8681a', '#f0b838', '#fff2a8'], ORV = ['#7a4a18', '#d89428', '#ffe07a'], TUILE = ['#a83c1c', '#e8702c', '#ffb468'], VERTT = ['#14584a', '#2a9070', '#7ad8a8'], ROUGET = ['#7a1626', '#b82c38', '#ec6a5c'], NACRE = ['#a4a8b8', '#e0dfe0', '#ffffff'], COB = ['#1c3486', '#2f5fd0', '#86b4ff'];
export const TROPIQUE = ['#1c6a48', '#3fa04c', '#a4dc5c'], PALME = ['#1a5c4a', '#2f9458', '#94d860'], TECK = ['#5a3220', '#94582f', '#d09458'], BETON = ['#8a8898', '#bcb8c0', '#e6e0de'];

// ---------- Lettres thaïes, 10 points de haut, dessinées à la main ----------
export const LET = {
  'ส': ['.......#', '.####.#.', '#....##.', '......#.', '.####.#.', '#....##.', '#.....#.', '###...#.', '#.#...#.', '###...#.'],
  'ข': ['###...#', '#.#...#', '###...#', '..#...#', '.#....#', '.#....#', '.#....#', '.#....#', '.#....#', '.######'],
  'ม': ['###...#', '#.#...#', '###...#', '..#...#', '..#...#', '..#...#', '###...#', '#.###.#', '###..##', '......#'],
  'ว': ['.####.', '#....#', '.....#', '.....#', '.....#', '.....#', '.....#', '..####', '..#.##', '..####'],
  'ท': ['###..##.', '#.#.#..#', '###.#..#', '..##...#', '..##...#', '..##...#', '..#....#', '..#....#', '..#....#', '..#....#'],
  'จ': ['.####.', '#....#', '.....#', '###..#', '#.#..#', '###..#', '..#..#', '..#..#', '..#.#.', '...#..'],
  'ต': ['.##.##.', '#..#..#', '#.....#', '#.###.#', '#.#.#.#', '#.###.#', '#..#..#', '#.#...#', '##....#', '#.....#'],
  'ก': ['.#####.', '#.....#', '.#....#', '.##...#', '.#....#', '.#....#', '.#....#', '.#....#', '.#....#', '.#....#'],
  'ร': ['.....#.', '.####..', '#......', '#......', '.####..', '.....#.', '.....#.', '..####.', '..#.##.', '..####.'],
  'พ': ['###..#..#', '#.#..#..#', '###..#..#', '..#.#.#.#', '..#.#.#.#', '..#.#.#.#', '..#.#.#.#', '..##...##', '..##...##', '..#.....#'],
  'ะ': ['......', '###..#', '#.#.#.', '####..', '......', '......', '###..#', '#.#.#.', '####..', '......'],
  'น': ['###...#.', '#.#...#.', '###...#.', '..#...#.', '..#...#.', '..#...#.', '..#..###', '..#.##.#', '..##.###', '..#.....'],
  'ค': ['.#####.', '#.....#', '#.....#', '#.###.#', '#.#.#.#', '#.###.#', '#..#..#', '#.#...#', '##....#', '#.....#'],
  'เ': ['#..', '#..', '#..', '#..', '#..', '#..', '#..', '###', '#.#', '###'],
  'ย': ['###...#', '#.#...#', '###...#', '.#....#', '#.....#', '.##...#', '.#....#', '#.....#', '#.....#', '.#####.'],
  'า': ['.###.', '#...#', '....#', '....#', '....#', '....#', '....#', '....#', '....#', '....#'],
  'ช': ['.......##', '###...#..', '#.#...#..', '###...#..', '..#...#..', '.#....#..', '.#....#..', '.#....#..', '.#....#..', '.######..'],
  'ไ': ['##.', '..#', '.#.', '.#.', '.#.', '.#.', '.#.', '.#.', '.#.', '.##'],
  'บ': ['###...#', '#.#...#', '###...#', '..#...#', '..#...#', '..#...#', '..#...#', '..#...#', '..#...#', '..#####'],
  'อ': ['.#####.', '#.....#', '......#', '###...#', '#.#...#', '###...#', '#.....#', '#.....#', '#.....#', '.#####.'],
  'ิ': ['.###.', '#####'], 'ั': ['....#', '##.#.', '####.'], 'ุ': ['##', '##', '.#'], 'ี': ['....#', '.##.#', '#####'],
};
// mots : liste de [lettre, signe au-dessus, signe au-dessous]
export const VILLES_TH = { sukhumvit: [['ส', , 'ุ'], ['ข', , 'ุ'], ['ม'], ['ว', 'ิ'], ['ท']], chatuchak: [['จ'], ['ต', , 'ุ'], ['จ', 'ั'], ['ก'], ['ร']], phranakhon: [['พ'], ['ร'], ['ะ'], ['น'], ['ค'], ['ร']], yaowarat: [['เ'], ['ย'], ['า'], ['ว'], ['ร'], ['า'], ['ช']] };
export const largeurThai = (m) => m.reduce((n, [c]) => n + LET[c][0].length + 2, -2);
const signe = (t, g, x, y, c, k) => g.forEach((l, j) => [...l].forEach((p, i) => { if (p === '#') t.rect(x + i * k, y + j * k, k, k, c); }));
export function thai(t, m, x, y, c, k = 1) { for (const [a, haut, bas] of m) { const g = LET[a], l = g[0].length; signe(t, g, x, y, c, k); if (haut) signe(t, LET[haut], x + (l - LET[haut][0].length) * k, y - (LET[haut].length + 1) * k, c, k); if (bas) signe(t, LET[bas], x + (l - 2) * k, y + 11 * k, c, k); x += (l + 2) * k; } return x; }

// ---------- Temples ----------
// Corne dorée au sommet des toits. sens : -1 vers la gauche, 1 vers la droite.
export function corne(t, x, y, h = 10, sens = 1, c = OR) { for (let j = 0; j < h; j++) { const k = j / h, X = x + sens * (Math.sin(k * 3.6) * h * 0.2 + k * k * h * 0.1); t.rect(Math.round(X - (k < 0.5 ? 1 : 0)), Math.round(y - j), k < 0.5 ? 3 : k < 0.8 ? 2 : 1, 1, k > 0.7 ? c[2] : c[1]); } t.px(x + sens * 2, y - h * 0.62, c[2]); }
// Pignon vu de face : plusieurs toits emboîtés, planches de rive dorées, fronton sculpté.
export function pignon(t, cx, base, l, h, { etages = 3, fond = ROUGET, tuile = TUILE, bord = VERTT, or = OR } = {}) {
  for (let e = 0; e < etages; e++) {
    const w = (l / 2) * (1 - e * 0.17), haut = h * (1 - e * 0.21), b = base + (e ? 1 : 0) - (etages - 1 - e) * h * 0.07, Y = (u) => b - haut * Math.max(0, 1 - u) ** 1.3;
    for (let x = Math.ceil(cx - w); x <= cx + w; x++) { const u = Math.abs(x - cx) / w, y = Math.round(Y(u)); for (let j = y; j < b; j++) { const d = j - y; t.px(x, j, d < 2 ? (d ? or[1] : or[2]) : d < 5 ? bord[d === 4 ? 0 : 1] : d < 9 ? tuile[(x + j) % 3 ? 1 : 0] : d === 9 ? or[0] : fond[1]); } if (Math.round(x - cx) % 4 === 0 && u > 0.08 && u < 0.96) { t.px(x, y - 1, or[2]); t.px(x, y - 2, or[1]); } }
    for (const s of [-1, 1]) corne(t, cx + s * w, b - 1, Math.max(5, h * 0.12), s, or); if (!e) corne(t, cx, b - haut + 1, Math.max(8, h * 0.24), 1, or);
  }
  // fronton : volutes dorées autour d'une fleur
  const f = h * 0.3, y = base - 4; for (let i = -1; i < 2; i += 2) for (let k = 0; k < 4; k++) { const X = cx + i * (4 + k * l * 0.055), Yy = y - f * (0.72 - k * 0.2); t.rect(X, Yy, 2, 2, or[1]); t.px(X + i, Yy - 1, or[2]); t.px(X, Yy + 2, or[0]); } t.ombre(t.forme().ovale(cx + 0.5, y - f * 0.55, 3.6, 4.4), or, { bas: 1, droite: 1 }); t.rect(cx - 1, y - f * 0.55 - 1, 2, 2, fond[0]); t.rect(cx - l * 0.3, base - 2, l * 0.6, 2, or[1]);
}
// Long toit vu de côté : pans emboîtés, tuiles orange bordées de vert, cornes aux deux bouts.
export function toitLong(t, x, y, l, h, { pans = 2, tuile = TUILE, bord = VERTT, or = OR } = {}) {
  for (let p = 0; p < pans; p++) { const X = x + p * l * 0.1, L = l - p * l * 0.2, Y = y - p * h * 0.24; for (let j = 0; j < h; j++) { const v = j / h, d = (1 - v) ** 1.6 * h * 0.62; for (let i = Math.round(d); i < L - d; i++) { const e = Math.min(i - d, L - d - i), b = h - 1 - j; t.px(X + i, Y + j, b < 1 ? or[2] : b < 2 ? or[1] : e < 2 ? or[1] : e < 6 || b < 6 || j < 4 ? bord[(i + (j >> 1)) % 3 ? 1 : 0] : tuile[(i + (j % 4 < 2 ? 0 : 2)) % 4 === 0 ? 0 : j % 4 === 0 ? 2 : 1]); } } const d = h * 0.62; t.rect(X + d, Y - 1, L - d * 2, 2, or[1]); t.rect(X + d, Y - 1, L - d * 2, 1, or[2]); corne(t, X + d, Y, h * 0.4, -1, or); corne(t, X + L - d, Y, h * 0.4, 1, or); corne(t, X, Y + h - 2, h * 0.22, -1, or); corne(t, X + L, Y + h - 2, h * 0.22, 1, or); }
}
// Silhouette tournée comme sur un tour de potier : rayon(v) avec v de 0 (sol) à 1 (pointe). La lumière vient de gauche.
export function tourne(t, cx, base, h, rayon, couleur, c) { for (let j = 0; j < h; j++) { const v = j / h, r = rayon(v), y = Math.round(base - j); for (let x = Math.ceil(cx - r); x <= cx + r; x++) { const u = (x - cx) / Math.max(1, r) + (trame(x, y) - 0.5) * 0.22; let k = u < -0.55 ? melange(c[1], c[2], 0.55) : u < -0.2 ? c[2] : u < 0.36 ? c[1] : u < 0.72 ? melange(c[1], c[0], 0.6) : c[0]; k = couleur?.(k, u, v, x, y) ?? k; t.px(x, y, k); } } }
// Chedi : cloche dorée, anneaux, longue flèche.
export function chedi(t, cx, base, l, h, c = OR, blanc) {
  const R = l / 2, r = (v) => v < 0.05 ? R : v < 0.09 ? R * 0.92 : v < 0.13 ? R * 0.84 : v < 0.17 ? R * 0.8 : v < 0.2 ? R * 0.7 : v < 0.46 ? R * (0.36 + 0.3 * Math.cos(((v - 0.2) / 0.26) * 1.5) ** 0.8) : v < 0.52 ? R * 0.27 : v < 0.56 ? R * 0.18 : v < 0.86 ? R * (0.24 - (v - 0.56) * 0.6) + (Math.round(v * h) % 4 < 2 ? 1 : 0) : v < 0.89 ? R * 0.1 : Math.max(0.5, R * 0.05 * (1 - v) * 9);
  tourne(t, cx, base, h, r, (k, u, v, x, y) => (blanc && v < 0.2 ? melange(k, '#ffffff', 0.45) : [0.05, 0.09, 0.13, 0.17, 0.2, 0.46, 0.52].some((q) => Math.abs(v - q) * h < 0.6) ? c[0] : v > 0.56 && v < 0.86 && (base - y) % 4 === 0 ? c[0] : null), c);
}
// Prang : la haute tour en épi du temple de l'Aube, incrustée de porcelaine.
export function prang(t, cx, base, l, h, c = NACRE, { al = hasard(cx + h), fleurs = ['#e87aa0', '#5ab88a', '#f0c040', '#4a90d0', '#d85a4a'], marches = true, fut = 0.32 } = {}) {
  const R = l / 2, r = (v) => v < 0.42 ? R * (1 - Math.floor(v / 0.105) * (0.9 - fut) / 3.4 - ((v % 0.105) / 0.105 > 0.8 ? 0 : 0.03)) : v < 0.88 ? R * fut * (1 + Math.max(0, 0.48 - v) * 4 - ((v - 0.42) / 0.46) ** 2 * 0.55) : v < 0.95 ? R * fut * 0.42 * (1 - (v - 0.88) / 0.1) + 1 : 0.6;
  tourne(t, cx, base, h, r, (k, u, v, x, y) => { const e = base - y; if (v < 0.42 && (v % 0.105) * h < 1.2) return c[0]; if (v >= 0.42 && v < 0.88) { if (e % 6 === 0) return c[0]; if (e % 6 === 1) return c[2]; if (Math.abs(u * 6) % 2 < 0.35) return melange(k, c[0], 0.6); } return null; }, c);
  for (let i = 0; i < l * h * 0.022; i++) { const v = al() * 0.84, y = Math.round(base - v * h), w = r(v) - 2, x = Math.round(cx + (al() * 2 - 1) * w); if (w < 2) continue; const k = fleurs[(al() * fleurs.length) | 0]; t.px(x, y, k); if (al() < 0.4) t.px(x + 1, y, melange(k, '#ffffff', 0.5)); }
  if (marches) for (let j = 0; j < h * 0.42; j++) { const w = Math.max(2, l * 0.09 * (1 - j / h)); t.rect(cx - w, base - j, w * 2, 1, j % 3 ? c[1] : c[0]); t.px(cx - w, base - j, c[0]); t.px(cx + w - 1, base - j, c[0]); }
  t.rect(cx - 0.5, base - h - 3, 1, 5, OR[1]); t.px(cx - 2, base - h, OR[2]); t.px(cx + 1, base - h, OR[2]); t.px(cx, base - h - 4, OR[2]);
}
// Gardien géant : armure de mosaïque, massue, casque pointu, crocs. h ≈ 92.
export function yaksha(t, cx, base, h = 92, peau = ['#1c6a54', '#36a07c', '#8adcb0'], arm = ['#7a4a18', '#d89428', '#ffe88a'], k2 = COB) {
  const u = h / 92, P = (a) => a.map(([x, y]) => [cx + x * u, base - y * u]), F = () => t.forme(), corps = F().poly(P([[-13, 7], [-4, 7], [-2, 30], [-12, 32]])).poly(P([[13, 7], [4, 7], [2, 30], [12, 32]])).poly(P([[-15, 24], [15, 24], [11, 42], [-11, 42]])).poly(P([[-13, 40], [13, 40], [15, 60], [-15, 60]]));
  t.ombre(F().poly(P([[-15, 0], [-3, 0], [-3, 4], [-4, 8], [-13, 8]])).poly(P([[15, 0], [3, 0], [3, 4], [4, 8], [13, 8]])), arm, { bas: 1, droite: 1 }); t.ombre(F().poly(P([[-13, 7], [-4, 7], [-2, 30], [-12, 32]])).poly(P([[13, 7], [4, 7], [2, 30], [12, 32]])), k2, { bas: 1, droite: 2 });
  t.ombre(F().poly(P([[-15, 24], [15, 24], [11, 42], [-11, 42]])), arm, { bas: 2, droite: 3 }); t.ombre(F().poly(P([[-4, 12], [4, 12], [5, 40], [-5, 40]])), ROUGET, { bas: 1, droite: 1 }); t.ombre(F().poly(P([[-13, 40], [13, 40], [15, 60], [-15, 60]])), k2, { bas: 1, droite: 3 });
  for (let y = 10; y < 60; y += 4) for (let x = -14; x < 15; x += 4) { const X = Math.round(cx + (x + (y % 8 ? 2 : 0)) * u), Y = Math.round(base - y * u); if (corps.a(X, Y)) t.px(X, Y, (x + y) % 3 ? '#fff4c0' : '#ff9ab0'); }
  t.ombre(F().poly(P([[-15, 60], [-21, 58], [-18, 42], [-8, 36], [-6, 41], [-13, 47]])).poly(P([[15, 60], [21, 58], [18, 42], [8, 36], [6, 41], [13, 47]])), arm, { bas: 1, droite: 1 }); t.ombre(F().ovale(cx - 17 * u, base - 59 * u, 6 * u, 4 * u).ovale(cx + 17 * u, base - 59 * u, 6 * u, 4 * u), OR, { bas: 1, droite: 1 });
  t.ombre(F().rect(cx - 2 * u, base - 44 * u, 4 * u, 44 * u), TECK, { bas: 0, droite: 1 }); for (let j = 3; j < 42; j += 5) t.rect(cx - 2 * u, base - j * u, 4 * u, 1, OR[1]); t.ombre(F().ovale(cx, base - 40 * u, 5 * u, 4 * u), peau, { bas: 1, droite: 1 });
  t.ombre(F().ovale(cx, base - 67 * u, 9.6 * u, 8.6 * u, 2.4), peau, { bas: 2, droite: 2 }); t.ombre(F().poly(P([[-11, 71], [11, 71], [8, 77], [4, 80], [3, 88], [0, 98], [-3, 88], [-4, 80], [-8, 77]])), OR, { bas: 1, droite: 2 }); for (const s of [-1, 1]) { t.ombre(F().poly(P([[s * 10, 66], [s * 15, 76], [s * 11, 74], [s * 9, 70]])), OR, { bas: 0, droite: 1 }); t.rect(cx + s * 4 * u - 1.5 * u, base - 70 * u, 3 * u, 2.6 * u, '#ffffff'); t.rect(cx + s * 4 * u - 0.5, base - 69.4 * u, 1.4 * u, 1.8 * u, '#1b1420'); t.peint(F().trait(cx + s * 7 * u, base - 74 * u, cx + s * 2 * u, base - 71.6 * u), '#1b1420'); t.rect(cx + s * 4 * u - 0.5, base - 62.6 * u, 1, 2.6 * u, '#ffffff'); }
  t.rect(cx - 4 * u, base - 63 * u, 8 * u, 1.4 * u, '#6a1420'); for (let j = 80; j < 96; j += 4) t.rect(cx - 2 * u, base - j * u, 4 * u, 1, ROUGET[1]);
}

// ---------- Ville, plantes, marché ----------
// Une palme : nervure courbe et folioles qui tombent.
export function palme(t, x, y, a, n, g = PALME, chute = 1) { for (let i = 0; i < n; i++) { const k = i / n, X = x + Math.cos(a) * i, Y = y + Math.sin(a) * i + chute * k * k * n * 0.5, l = Math.sin(Math.min(1, k * 1.25 + 0.12) * Math.PI) * n * 0.26; t.px(X, Y, g[0]); if (i % 2 === 0) for (const s of [-1, 1]) for (let q = 0; q < l; q++) t.px(X + Math.cos(a) * q * 0.55 - Math.sin(a) * q * s * 0.5, Y + q * (s > 0 ? 0.95 : -0.3) + q * q * 0.03, q < l * 0.35 ? g[1] : s < 0 ? g[2] : g[q > l * 0.8 ? 0 : 1]); } }
export function palmier(t, x, base, h, n = 26, g = PALME, al = hasard(x + h)) { const pen = (al() - 0.5) * 8; for (let j = 0; j < h; j++) { const X = Math.round(x + pen * (j / h) ** 2), w = j < 4 ? 5 : 3; t.rect(X - (w >> 1), base - j, w, 1, j % 5 === 0 ? '#6a4a34' : '#a87c54'); t.px(X - (w >> 1), base - j, '#d0a478'); } const X = x + pen, Y = base - h; for (const a of [-2.7, -2.1, -1.2, -0.5, -3.3, 0.1, -1.65]) palme(t, X, Y, a, n * (0.8 + al() * 0.35) | 0, g, 1.15); t.ombre(t.forme().ovale(X - 2, Y + 2, 2.6, 2.6).ovale(X + 3, Y + 3, 2.6, 2.6), ['#5a7a2c', '#9ab83c', '#d8e880'], { bas: 1, droite: 1 }); }
// Parasol de marché, vu un peu de face : quartiers de couleur, frange, mât.
export function parasol(t, cx, y, l, h, cs, mat = 0) { if (mat) t.rect(cx - 1, y + h - 2, 2, mat, '#8a8494').rect(cx - 1, y + h - 2, 1, mat, '#d8d4dc'); const n = cs.length; for (let j = 0; j < h; j++) { const w = (l / 2) * Math.sin(Math.min(1, (j + 1) / h) * 1.5708) ** 0.8; for (let x = Math.ceil(cx - w); x <= cx + w; x++) { const u = (x - cx) / w, q = Math.min(n - 1, Math.floor(((Math.asin(Math.max(-1, Math.min(1, u))) / 3.1416) + 0.5) * n)), c = cs[q]; t.px(x, y + j, j > h - 3 ? melange(c, '#201030', 0.28) : j < 2 || u < -0.7 ? melange(c, '#ffffff', 0.35) : u > 0.72 ? melange(c, '#201030', 0.22) : c); } } for (let x = -l / 2 + 2; x < l / 2 - 1; x += 5) t.rect(cx + x, y + h, 3, 2, cs[0]); t.rect(cx - 1, y - 2, 2, 3, '#d8d4dc'); }
// Écheveau de câbles électriques, comme dans toutes les rues de Bangkok.
export function cables(t, xa, ya, xb, yb, n = 7, creux = 12, al = hasard(xa + n)) { for (let c = 0; c < n; c++) { const d = al() * 7, k2 = creux * (0.6 + al() * 0.7); for (let i = 0; i <= xb - xa; i++) { const k = i / (xb - xa); t.px(xa + i, ya + d + (yb - ya) * k + Math.sin(k * Math.PI) * k2, c % 3 ? '#181424' : '#2c2638'); } } }
export function poteau(t, x, haut, base) { t.ombre(t.forme().rect(x - 2, haut, 5, base - haut), BETON, { bas: 0, droite: 2 }); t.rect(x - 11, haut + 5, 23, 2, '#6a6478'); for (const d of [-10, -4, 3, 9]) t.rect(x + d, haut + 2, 2, 3, '#c86a4c'); t.ombre(t.forme().rect(x + 3, haut + 12, 7, 11), ['#6a6880', '#9a98ac', '#ccc8d4'], { bas: 1, droite: 1 }); for (let r = 6; r > 3; r--) t.peint(t.forme().ovale(x - 3, haut + 17, r, r).sauf(t.forme().ovale(x - 3, haut + 17, r - 1, r - 1)), r % 2 ? '#181424' : '#34304a'); }
// Orchidées : une hampe qui retombe, chargée de fleurs.
export function orchidee(t, x, y, c = ['#a82c80', '#ec5ab0', '#ffb8e0'], sens = 1, n = 5) { for (let i = 0; i < n * 4; i++) { const k = i / (n * 4); t.px(x + sens * i, y - Math.sin(k * 2.4) * n * 1.7 + k * k * n * 1.4, '#4a8a3c'); } for (let i = 1; i <= n; i++) { const k = i / n * 0.96, X = Math.round(x + sens * k * n * 4), Y = Math.round(y - Math.sin(k * 2.4) * n * 1.7 + k * k * n * 1.4); t.texte(X - 2, Y - 1, ['.P.P.', 'PPLPP', '.PYP.', '..P..'], { P: c[1], L: c[2], Y: '#ffe04a' }); t.px(X + 1, Y + 2, c[0]); } }
export const pot = (t, x, y, l, h, c = ['#8a3c24', '#c8643c', '#f0a070']) => { t.ombre(t.forme().poly([[x - l / 2, y - h], [x + l / 2, y - h], [x + l * 0.36, y], [x - l * 0.36, y]]), c, { bas: 1, droite: 2 }); t.rect(x - l / 2 - 1, y - h, l + 2, 2, c[2]); t.rect(x - l / 2 - 1, y - h + 2, l + 2, 1, c[0]); };
// Étiquette de prix écrite à la main : de petits traits, aucun vrai chiffre.
export const etiquette = (t, x, y, c = '#fff8e8', e = '#2a4ab0') => { t.rect(x, y, 11, 7, '#2a2438'); t.rect(x, y, 10, 6, c); t.rect(x + 2, y + 1, 3, 1, e); t.rect(x + 6, y + 1, 2, 1, e); t.rect(x + 2, y + 3, 6, 1, e); };
export { S, hasard, melange, trame, lumiere, ORC, LAQUE };
