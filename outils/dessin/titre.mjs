// L'écran-titre : Paris au crépuscule vu d'une terrasse, les immeubles haussmanniens, la tour Eiffel au loin.
import { Toile, hasard } from './toile.mjs';
import { lumiere, vignette, grain, melange, trame } from './decor.mjs';
const W = 900, HH = 320, HORIZON = 214;
const ZINC = ['#3a4468', '#56628e', '#8a96c4'], FER = ['#17131f', '#2a2536', '#4a4460'];

// La tour : large en bas, elle s'affine vite ; treillis doré, trois étages, une lumière au sommet.
export function tour(t, cx, bas, ht, k = 1) {
  const demi = (h) => (3 + 43 * Math.exp(-3.5 * h) - 1.4 * h) * k, vide = (h) => (h < 0.17 ? demi(h) - (13 - h * 18) * k : h < 0.37 ? demi(h) - (8.5 - h * 9) * k : 0);
  for (let j = 0; j < ht; j++) { const h = j / ht, y = bas - j, w = h > 0.9 ? (h > 0.94 ? 0.5 : 2) : demi(h), v = vide(h);
    for (let x = Math.floor(cx - w); x <= Math.ceil(cx + w); x++) { const d = Math.abs(x + 0.5 - cx); if (d > w || d < v) continue; const bord = w - d < 1.5 || (v > 0 && d - v < 1.5), croix = (x + y + 900) % 6 === 0 || (x - y + 900) % 6 === 0; if (bord) t.px(x, y, x < cx ? '#ffe2a0' : '#d8944a'); else if (croix) t.px(x, y, '#f0b05c'); else t.px(x, y, h > 0.5 ? '#a8643cee' : '#8a4c40cc'); } }
  for (let x = -26; x <= 26; x++) { const y = bas - (0.05 * ht + Math.sqrt(Math.max(0, 1 - (x / 27) ** 2)) * ht * 0.1); if (Math.abs(x * k) < demi(0.08)) { t.rect(Math.round(cx + x * k), Math.round(y), 1, 2, '#ffd890'); } } // l'arche
  for (const [h, e] of [[0.17, 4], [0.37, 3], [0.88, 2]]) { const w = Math.round(demi(h) + 2.5 * k), y = Math.round(bas - h * ht); t.rect(cx - w, y - e, w * 2, e, '#d8944a'); t.rect(cx - w, y - e, w * 2, 1, '#fff0b8'); t.rect(cx - w, y, w * 2, 1, '#6a3a3c'); }
  t.rect(cx - 1, bas - ht - 4, 2, 6, '#fff4c8');
}
// Un immeuble : boutiques, étages de pierre, balcons filants, toit de zinc à lucarnes et cheminées.
// p : pierre [ombre, base, lumière], u : largeur d'une fenêtre, ouvert : part des fenêtres allumées.
function immeuble(t, x, haut, l, bas, p, u, al, ouvert = 0.5) {
  const pas = u * 2 + 2, he = Math.round(u * 2.7), toit = Math.round(u * 2.5), n = Math.floor((l - 4) / pas), dx = Math.round((l - n * pas) / 2) + (u >> 1);
  t.peint(t.forme().poly([[x, haut], [x + u * 0.7, haut - toit], [x + l - u * 0.7, haut - toit], [x + l, haut]]), (a, b) => (b < haut - toit + 1 ? ZINC[2] : (a - x) % Math.max(4, u) === 0 ? ZINC[0] : a > x + l - u ? ZINC[0] : ZINC[1]));
  for (let i = 0; i < 2 + (l > 70); i++) { const X = Math.round(x + u + (l - u * 3 - 6) * Math.min(1, 0.04 + i * 0.44 + al() * 0.08)), hc = Math.round(u * 1.5); t.rect(X, haut - toit - hc, u + 5, hc, p[0]); t.rect(X, haut - toit - hc, 2, hc, p[1]); for (let q = 0; q < u + 4; q += 3) t.rect(X + q, haut - toit - hc - 3, 2, 3, '#b8584a'); }
  for (let i = 0; i < n; i++) { const X = x + dx + i * pas, y = haut - Math.round(toit * 0.82), h2 = Math.round(toit * 0.72); t.rect(X - 1, y, u + 2, h2, p[2]); t.rect(X, y + 1, u, h2 - 1, al() < ouvert ? '#ffcf78' : '#2e2a52'); if (u > 5) t.rect(X + (u >> 1), y + 1, 1, h2 - 1, p[2]); t.peint(t.forme().poly([[X - 2, y], [X + u / 2, y - u * 0.4], [X + u + 2, y]]), ZINC[2]); }
  t.rect(x, haut, l, bas - haut, p[1]); t.rect(x, haut, 1, bas - haut, p[2]); t.rect(x + l - 3, haut, 3, bas - haut, p[0]); t.rect(x - 1, haut - 1, l + 2, 2, p[2]); t.rect(x, haut + 1, l, 1, p[0]);
  if (u > 6) for (let y = haut + 5; y < bas; y += 5) t.rect(x + 1, y, l - 4, 1, melange(p[1], p[0], 0.3));
  let e = 0; for (let y = haut + Math.round(u * 0.6); y + he < bas; y += he + Math.round(u * 1.05), e++) {
    for (let i = 0; i < n; i++) { const X = x + dx + i * pas, on = al() < ouvert, a = al(); t.rect(X - 1, y - 1, u + 2, he + 1, p[2]); t.rect(X, y, u, he, on ? '#ffc868' : '#2e2a52'); if (on) { t.rect(X, y, u, he >> 1, '#ffdf9a'); if (u > 6) { t.rect(X, y, 2, he, a < 0.5 ? '#f0987a' : '#fff0d0'); t.rect(X + u - 2, y, 2, he, a < 0.5 ? '#f0987a' : '#fff0d0'); if (a > 0.86) { t.rect(X + (u >> 1) - 2, y + (he >> 1) - 1, 4, 4, '#5a3040'); t.rect(X + (u >> 1) - 3, y + (he >> 1) + 3, 6, he, '#5a3040'); } } } else if (u > 5) t.peint(t.forme().trait(X + 1, y + (he >> 1), X + u - 2, y + 2), '#56508a'); if (u > 4) { t.rect(X + (u >> 1), y, 1, he, p[2]); t.rect(X, y + Math.round(he * 0.38), u, 1, p[2]); } if (u > 7) { t.rect(X - 2, y - 3, u + 4, 2, p[2]); t.rect(X - 2, y - 1, u + 4, 1, p[0]); } }
    const filant = e % 3 === 1 || e === 0, yb = y + Math.round(he * 0.66), hb = he - Math.round(he * 0.66) + 1; const fer = (X, w) => { t.rect(X, yb, w, 1, FER[1]); for (let q = 0; q < w; q += u > 5 ? 3 : 2) t.rect(X + q, yb, 1, hb, FER[1]); if (u > 7) for (let q = 1; q < w - 1; q += 6) t.rect(X + q, yb + 3, 2, 2, FER[1]); t.rect(X, yb + hb, w, 1, FER[0]); if (u > 5) t.rect(X, yb + hb + 1, w, 1, p[0]); };
    if (filant) fer(x + 2, l - 5); else for (let i = 0; i < n; i++) fer(x + dx + i * pas - 1, u + 2);
    if (u > 7) for (let i = 0; i < n; i++) if (al() < 0.3) for (let q = 0; q < u; q += 2) t.rect(x + dx + i * pas + q, yb - 2 + (q % 4 ? 1 : 0), 2, 2, q % 4 ? '#4a8a5a' : ['#f0607a', '#ffa8b8', '#ff8a4a'][i % 3]);
  }
}
const arbre = (t, x, y, r, al) => { t.rect(x - 1, y - r, 3, r, '#2a1c2c'); for (let i = 0; i < 9; i++) { const a = al() * 6.28, d = al() * r * 0.7; t.ombre(t.forme().ovale(x + Math.cos(a) * d, y - r * 1.5 + Math.sin(a) * d * 0.7, r * 0.5, r * 0.42), ['#1e3a44', '#2f5a54', '#5a8a64'], { bas: 2, droite: 1 }); } };

export function titre() {
  const t = new Toile(W, HH), al = hasard(1889);
  // le ciel, par bandes tramées, puis les étoiles et les nuages roses
  const G = ['#191a44', '#2a2560', '#4a3480', '#7a4690', '#b85e92', '#ee8a80', '#ffbe84', '#ffd99a'];
  for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) { const v = Math.min(6.99, Math.max(0, (y / (HORIZON - 14)) * 7.2 - 0.3)), i = Math.min(7, Math.floor(v + trame(x, y))); t.px(x, y, G[i]); }
  for (let i = 0; i < 130; i++) { const x = al() * W | 0, y = al() * 92 | 0; t.px(x, y, '#ffeed8'); if (al() < 0.14) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) t.px(x + a, y + b, '#ffeed899'); }
  for (const [x, y, w] of [[120, 128, 90], [300, 146, 120], [480, 122, 80], [800, 118, 100], [590, 158, 110], [40, 160, 80], [870, 160, 70]]) for (let i = 0; i < 7; i++) { const a = x + (al() - 0.5) * w, b = y + (al() - 0.5) * 8, r = 12 + al() * w * 0.24; t.peint(t.forme().ovale(a, b, r, 2.6 + al() * 2), '#ff9f9a88'); t.peint(t.forme().ovale(a - 2, b - 2, r * 0.8, 1.4), '#ffd4b0aa'); }
  t.peint(t.forme().ovale(196, 48, 17, 17), '#fff2d0'); t.peint(t.forme().ovale(190, 44, 3.4, 3).ovale(200, 54, 5, 3.6).ovale(202, 41, 2.4, 2), '#ecd4a8'); lumiere(t, 196, 48, 84, 70, '#ffe6c0', 0.34);
  // au loin : la butte et sa basilique blanche, les toits, le dôme doré
  const B = ['#8a5a90', '#a8709a']; t.peint(t.forme().si((x, y) => y > 178 - Math.exp(-(((x - 300) / 62) ** 2)) * 26 && y < 220), B[0]);
  for (const [x, r, h] of [[300, 7, 24], [287, 4, 14], [313, 4, 14], [325, 3, 30]]) { t.rect(x - r, 156 - h + r, r * 2, h, '#d8a4b0'); t.peint(t.forme().ovale(x, 156 - h + r, r, r * 1.5), '#f4ccc4'); t.rect(x - 1, 154 - h - r * 0.4 | 0, 1, 3, '#f4ccc4'); } t.rect(282, 152, 46, 9, '#d8a4b0'); for (let x = 285; x < 326; x += 6) t.rect(x, 154, 2, 6, '#a8709a');
  for (let x = 0; x < W; x += 9 + (al() * 8 | 0)) { const h = 14 + al() * 16 | 0; t.rect(x, 194 - h, 16, h + 24, B[0]); t.rect(x, 194 - h, 16, 1, B[1]); t.rect(x + 4, 190 - h, 3, 4, B[0]); if (al() < 0.6) t.rect(x + 3 + (al() * 8 | 0), 197 - h, 2, 2, '#ffd890'); }
  t.peint(t.forme().ovale(560, 168, 9, 12), '#e0a050'); t.peint(t.forme().ovale(557, 165, 3, 8), '#ffdc90'); t.rect(559, 148, 2, 9, '#ffe8a8'); t.rect(550, 170, 20, 24, '#a8709a');
  lumiere(t, 672, 120, 120, 130, '#ffc880', 0.42); t.peint(t.forme().poly([[672, 32], [900, 4], [900, 26]]).si((x, y) => trame(x, y) < 0.45, 0), '#fff0c04d'); tour(t, 672, 208, 172);
  // les pâtés de maisons, du plus lointain au plus proche ; ils s'écartent autour de l'avenue
  const LOIN = ['#7a5a88', '#b0809a', '#d8a4a4'], MI = ['#7c6488', '#bc9aa4', '#e8c4b4'], PRES = ['#725e7c', '#c4a6a4', '#f0d4bc'];
  let x = -10; while (x < W) { const l = 34 + (al() * 5 | 0) * 6, centre = Math.abs(x + l / 2 - 450), y = 190 - Math.min(16, centre * 0.06) + (al() * 8 | 0) + (Math.abs(x + l / 2 - 672) < 62 ? 14 : 0); immeuble(t, x, y | 0, l, 250, LOIN, 3, al, 0.45); x += l; }
  for (const [X, y, l] of [[206, 176, 74], [280, 186, 62], [342, 196, 46], [506, 198, 48], [554, 188, 60], [722, 184, 66]]) immeuble(t, X, y, l, 262, MI, 5, al, 0.5);
  for (const [X, y, l] of [[-22, 104, 96], [74, 122, 80], [154, 138, 66], [766, 132, 72], [838, 112, 96]]) immeuble(t, X, y, l, 268, PRES, 9, al, 0.5);
  // l'avenue qui file vers la tour : pavés brillants, phares, réverbères, arbres
  t.peint(t.forme().poly([[388, 262], [444, 222], [456, 222], [512, 262]]), (a, b) => melange('#6a4a78', '#ffb080', Math.max(0, 0.7 - Math.abs(a - 450) / 60) * (trame(a, b) * 0.6 + 0.4))); for (const [a, b, c] of [[440, 236, '#fff4c8'], [434, 246, '#fff4c8'], [446, 229, '#fff4c8'], [460, 236, '#ff6a6a'], [468, 246, '#ff6a6a']]) { t.rect(a, b, 2, 2, c); t.rect(a + 4, b, 2, 2, c); }
  for (const [a, r] of [[402, 13], [376, 16], [498, 13], [524, 16], [344, 17], [556, 17]]) arbre(t, a, 262, r, al);
  // la terrasse : dalles, garde-corps en fer forgé, jardinières
  t.rect(0, 262, W, 58, '#3a3050'); for (let y = 268, i = 0; y < HH; y += 13 + i * 3, i++) { t.rect(0, y, W, 1, '#2a2240'); t.rect(0, y + 1, W, 1, '#54486c'); } for (let a = -300; a < 1200; a += 46) t.peint(t.forme().trait(450 + (a - 450) * 0.86, 268, a, 320), '#2a2240'); grain(t, 0, 268, W, 52, ['#443a5c', '#322848'], 1500);
  t.rect(0, 258, W, 7, '#8a7690'); t.rect(0, 258, W, 1, '#d8b8b4'); t.rect(0, 264, W, 2, '#2a2240');
  t.rect(0, 224, W, 3, FER[1]); t.rect(0, 224, W, 1, '#8a7ca0'); t.rect(0, 230, W, 1, FER[1]); t.rect(0, 254, W, 2, FER[1]); for (let a = 2; a < W; a += 18) { t.rect(a, 226, 2, 32, FER[1]); t.px(a, 226, FER[2]); t.texte(a + 4, 233, ['.FFF...FFF.', 'F...F.F...F', '....FFF....', 'F...F.F...F', '.FFF...FFF.', '.....F.....', '....FFF....', '...F.F.F...', '..F..F..F..', '..F..F..F..', '...F.F.F...', '....FFF....', '.....F.....', '.FFF.F.FFF.', 'F...FFF...F', 'F....F....F', '.FFF.F.FFF.'], { F: FER[1] }); } for (let a = 74; a < W; a += 144) { t.ombre(t.forme().rect(a, 218, 6, 42), FER, { bas: 0, droite: 2 }); t.ombre(t.forme().ovale(a + 3, 216, 4, 4), FER); }
  for (const a of [86, 206, 606, 736]) { t.ombre(t.forme().rect(a, 250, 58, 14), ['#7a3a30', '#b4604a', '#e8987a'], { bas: 2, droite: 2 }); for (let i = 0; i < 26; i++) { const X = a + 2 + al() * 54, y = 238 + al() * 13; t.ombre(t.forme().ovale(X, y, 4, 3.4), ['#1e4a3c', '#3a7a52', '#6aa868'], { bas: 1, droite: 1 }); } for (let i = 0; i < 13; i++) { const X = a + 3 + al() * 52, y = 235 + al() * 12, c = [['#a81c3c', '#f0506a', '#ffa8b4'], ['#c85a80', '#ff9ab8', '#ffe0ea']][i % 2]; t.ombre(t.forme().ovale(X, y, 2.6, 2.4), c, { bas: 1, droite: 1 }); } }
  lumiere(t, 450, 300, 260, 40, '#ffb890', 0.26); vignette(t, '#120a28', 0.6); return t;
}
export const FONDS = { titre };
