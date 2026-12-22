// La chambre de Lila, le soir : un matelas au sol, des plantes partout, des lumières orange et tout un mur vitré.
import { S, Toile, hasard, lattes, grain, murs, lumiere, vignette, colleBas, melange, trame } from './decor.mjs';
import * as Pl from './plantes.mjs';
import { LIVRES } from './accessoires-paris.mjs';
const { L, H, x0, y0, x1, y1, cx } = S, l = x1 - x0, h = y1 - y0, NOIR = ['#0e0a14', '#1c1622', '#3a3044'], BAS = 92; // BAS : pied de la vitre

function jardin(t) { // la vue : le ciel du soir, des maisons sur les collines, les arbres du jardin
  const al = hasard(77), v = t.forme().rect(x0, 10, l, BAS - 14); for (let y = 10; y < BAS - 4; y++) for (let x = x0; x < x1; x++) { const k = Math.min(1, (y - 10) / 52), i = Math.min(4, Math.floor(k * 5 + trame(x, y) - 0.4)); t.px(x, y, ['#1a1c46', '#33285e', '#6a3a70', '#b0586c', '#ec8a62'][Math.max(0, i)]); }
  for (let i = 0; i < 40; i++) t.px(x0 + al() * l | 0, 11 + al() * 20 | 0, '#ffe8d0'); t.peint(t.forme().ovale(398, 24, 7, 7), '#fff0cc'); t.peint(t.forme().ovale(401, 22, 6, 6).dans(t.forme().ovale(398, 24, 7, 7)), '#ffe0a8');
  const col = (f, c) => { for (let x = x0; x < x1; x++) { const y = Math.round(f(x)); t.peint(t.forme().rect(x, y, 1, BAS - 4 - y), c); } };
  const c1 = (x) => 54 + Math.sin(x / 46) * 6 + Math.sin(x / 17) * 2; col(c1, '#5a3560');
  for (let i = 0; i < 26; i++) { const x = x0 + 8 + i * 17 + al() * 8 | 0, y = c1(x) + 3 + al() * 6 | 0, w = 8 + al() * 6 | 0; if (x + w > x1 - 3) break; t.rect(x, y - 5, w, 9, '#7a4a6a'); t.peint(t.forme().poly([[x - 2, y - 5], [x + w / 2, y - 11], [x + w + 2, y - 5]]), '#3e2648'); t.rect(x + w - 3, y - 11, 2, 4, '#3e2648'); t.rect(x + 2, y - 2, 2, 3, '#ffc864'); if (al() < 0.6) t.rect(x + w - 4, y - 2, 2, 3, '#ffc864'); }
  const c2 = (x) => 68 + Math.sin(x / 38 + 1) * 4; col(c2, '#34284e');
  for (const [x, w] of [[96, 26], [214, 22], [300, 28], [430, 24]]) { const y = c2(x) + 8 | 0; t.rect(x, y - 14, w, 16, '#8a5468'); t.rect(x, y - 14, 3, 16, '#a86a74'); t.peint(t.forme().poly([[x - 3, y - 14], [x + w / 2, y - 25], [x + w + 3, y - 14]]), '#4a2a44'); t.rect(x + w - 7, y - 25, 4, 8, '#4a2a44'); for (const q of [5, w - 9]) { t.rect(x + q, y - 10, 4, 5, '#ffd070'); t.rect(x + q, y - 8, 4, 1, '#c07848'); } lumiere(t, x + w / 2, y - 7, 18, 12, '#ffb050', 0.3, 3); }
  for (let i = 0; i < 90; i++) { const x = x0 + 4 + al() * (l - 8), y = 74 + al() * 14 - (Math.abs(x - cx) / 221) ** 3 * 20, r = 5 + al() * 6, c = [['#0f2430', '#17373c', '#2a5a4c'], ['#122a2c', '#1f4a3e', '#3a7050']][i % 2]; t.ombre(t.forme().ovale(x, y, r, r * 0.8).dans(v), c, { bas: 2, droite: 1 }); }
  for (const x of [58, 176, 372, 456]) { t.peint(t.forme().rect(x, 38, 2, 40).dans(v), '#1a1826'); for (let j = 0; j < 8; j++) t.ombre(t.forme().poly([[x + 1, 26 + j * 6], [x - 3 - j * 1.5, 34 + j * 6], [x + 5 + j * 1.5, 34 + j * 6]]).dans(v), ['#0f2430', '#1a3c3e', '#2c5c4c'], { bas: 1, droite: 2 }); }
}
function lit(t) { // le matelas posé par terre, contre le mur de gauche
  t.peint(t.forme().ovale(98, 196, 60, 12), '#08040c66'); t.ombre(t.forme().rect(42, 118, 110, 78), ['#3a2418', '#5e3c26', '#845838'], { bas: 6, droite: 3 }); t.ombre(t.forme().ovale(96, 153, 53, 37, 8), ['#a88a80', '#e0ccb8', '#f8ead4'], { bas: 6, droite: 3 });
  for (const y of [135, 168]) { t.ombre(t.forme().ovale(61, y, 14, 14, 3.4), ['#b0988c', '#f0e0cc', '#fffaf0'], { bas: 3, droite: 3 }); t.rect(56, y - 2, 9, 1, '#c8b4a4'); } t.ombre(t.forme().ovale(74, 152, 9, 9, 3), ['#7a2c1c', '#c05a30', '#f09050'], { bas: 2, droite: 2 });
  t.ombre(t.forme().poly([[84, 116], [150, 117], [152, 150], [150, 191], [88, 191], [82, 170], [86, 146]]), ['#5a2030', '#94384a', '#c45a5e'], { bas: 5, droite: 3, haut: 2 }); t.ombre(t.forme().poly([[84, 116], [98, 117], [94, 146], [100, 190], [88, 191], [81, 170], [86, 146]]), ['#c08a70', '#eec8a0', '#ffe4c0'], { bas: 2, droite: 2 }); t.peint(t.forme().trait(112, 124, 122, 150).trait(122, 150, 114, 178).trait(134, 122, 140, 142).trait(140, 160, 132, 184), '#6e2a3a'); t.peint(t.forme().trait(114, 124, 124, 150).trait(136, 122, 142, 142), '#c45a5e');
  t.ombre(t.forme().poly([[118, 176], [152, 168], [158, 194], [126, 200]]), ['#8a4a1c', '#d08030', '#f8b050'], { bas: 3, droite: 2 }); for (let x = 128; x < 156; x += 5) t.rect(x, 194 + ((x / 5) & 1), 1, 5, '#f8b050'); // un plaid à franges
  t.ombre(t.forme().rect(106, 134, 17, 12), ['#2a4a5c', '#4a7a8c', '#7ab0b8'], { bas: 1, droite: 1 }); t.rect(114, 134, 1, 12, '#2a4a5c'); }
function boule(t, x, y, r) { t.ombre(t.forme().ovale(x, y, r, r), ['#e07a28', '#ffb04a', '#ffe6a8'], { bas: 2, droite: 2 }); for (let j = -r + 3; j < r; j += 4) t.rect(Math.round(x - Math.sqrt(r * r - j * j)) + 1, y + j, Math.round(Math.sqrt(r * r - j * j) * 2) - 2, 1, '#e8903a'); }

export function studio() { const t = new Toile(L, H); lattes(t, x0, y0, l, h, ['#2c1a20', '#4e3230', '#6e4a3c'], 12);
  murs(t, { dessus: ['#0e0a16', '#181222', '#2a2036'], plinthe: NOIR, cote: ['#3a2430', '#54343c'], face: (t, x, y, a, b) => t.rect(x, y, a, b, NOIR[1]) }); jardin(t);
  // les montants fins de la verrière, et le rebord couvert de pots
  t.rect(x0, 8, l, 3, NOIR[1]); t.rect(x0, 8, l, 1, NOIR[2]); for (let x = x0; x <= x1; x += 63) { t.rect(x - 1, 8, 3, BAS - 12, NOIR[1]); t.rect(x - 1, 8, 1, BAS - 12, NOIR[2]); } t.rect(x0, 34, l, 1, NOIR[1]); for (const x of [84, 210, 336]) t.peint(t.forme().trait(x, 80, x + 26, 40).trait(x + 7, 80, x + 33, 40), '#ffffff18');
  t.ombre(t.forme().rect(x0, BAS - 5, l, 9), ['#2a1a18', '#5a3a2c', '#8a5c40'], { bas: 4 }); for (let j = 0; j < 7; j++) t.peint(t.forme().rect(x0, BAS + 4 + j, l, 1).si((x, y) => trame(x, y) > j / 7, 0), '#06030a77');
  // guirlande orange, plantes suspendues
  for (let i = 0; i < 37; i++) { const x = 42 + i * 12, y = 13 + Math.round(Math.abs(Math.sin(i * 0.52)) * 7); t.rect(x - 6, y - 1, 12, 1, '#1c141c'); t.rect(x, y, 3, 4, i % 3 ? '#ffb84a' : '#ff8a3a'); t.px(x + 1, y + 1, '#fff4c8'); lumiere(t, x + 1, y + 2, 11, 11, '#ff9a3a', 0.5, 3); }
  for (const [x, n, g] of [[62, 44, 3], [152, 30, 5], [352, 34, 8], [446, 48, 11]]) t.colle(Pl.suspendue(n, g), x - 20, 9);
  // tapis tressé
  t.ombre(t.forme().ovale(282, 186, 92, 44), ['#4a2620', '#8a4a34', '#b06a44'], { bas: 3 }); for (const [r, c] of [[0.86, '#d89a58'], [0.62, '#5a2c28'], [0.4, '#d89a58']]) t.peint(t.forme().ovale(282, 185, 92 * r, 44 * r).sauf(t.forme().ovale(282, 185, 92 * r - 3, 44 * r - 3)), c); for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; t.rect(282 + Math.cos(a) * 92 | 0, 186 + Math.sin(a) * 44 | 0, 2, 3, '#d89a58'); }
  for (const [X, c] of [[242, ['#5a2c20', '#a85a34', '#e09058']], [322, ['#2a3c38', '#4a6a58', '#7aa080']]]) { t.ombre(t.forme().ovale(X, 188, 25, 11), c, { bas: 4 }); t.peint(t.forme().ovale(X, 185, 19, 6), c[2]); }
  lit(t);
  // à droite : une étagère basse, des livres, un tourne-disque de poche, encore des plantes
  t.ombre(t.forme().rect(446, 112, 32, 92), ['#3a2418', '#6a4430', '#966644'], { bas: 8, droite: 2 }); t.rect(446, 196, 32, 1, '#2a1810'); { let y = 186; for (const c of [0, 2, 3, 6, 1]) { t.rect(451, y, 21, 5, LIVRES[c]); t.rect(451, y, 21, 1, '#ffffff33'); t.rect(469, y + 1, 3, 3, '#f0dcc0'); y -= 6; } }
  colleBas(t, Pl.sansevieria(), 460, 152, false); colleBas(t, Pl.petiteMonstera(), 452, 126, false); colleBas(t, Pl.cactus(), 468, 166, false);
  for (const [f, x, y] of [[Pl.cactus, 176, 92], [Pl.sansevieria, 204, 93], [Pl.petiteMonstera, 300, 94], [Pl.cactus, 340, 92], [Pl.sansevieria, 392, 93]]) colleBas(t, f(), x, y, false);
  // lumières au sol : lampion près du lit, bougies, lampe de sel
  const lampe = (x, y, r) => { lumiere(t, x, y, r * 7, r * 5, '#ff8a2a', 0.6, 5); boule(t, x, y - r, r); }; colleBas(t, Pl.monstera(), 78, 115, false); colleBas(t, Pl.palmier(), 412, 128, false);
  lampe(164, 128, 10); lampe(166, 214, 6); lampe(424, 214, 8); for (const [x, y] of [[178, 134], [184, 129], [436, 208], [150, 212]]) { t.ombre(t.forme().rect(x - 2, y - 6, 5, 7), ['#c8a080', '#fff0d8', '#ffffff'], { bas: 1, droite: 1 }); t.rect(x, y - 10, 2, 3, '#ffd860'); t.px(x, y - 11, '#fff6c8'); }
  colleBas(t, Pl.palmier(), 180, 281, false); colleBas(t, Pl.sansevieria(), 146, 281, false); colleBas(t, Pl.monstera(), 352, 281, false); colleBas(t, Pl.petiteMonstera(), 396, 281, false);
  // ambiance : la pièce est sombre, seules les lampes la réchauffent
  for (let y = BAS + 4; y < y1; y++) for (let x = x0; x < x1; x++) { let k = 0; for (const [a, b, r] of [[164, 124, 110], [424, 206, 90], [166, 210, 66], [282, 186, 120], [257, 96, 90]]) k = Math.max(k, 1 - Math.hypot(x - a, (y - b) * 1.35) / r); const n = Math.max(0, 0.46 - k * 0.9), q = Math.floor(n * 9 + trame(x, y) * 0.9) / 9; if (q > 0) t.px(x, y, melange(t.lit(x, y), '#140a22', q)); }
  lumiere(t, 164, 122, 96, 72, '#ff9a3a', 0.36, 5); lumiere(t, 424, 206, 78, 60, '#ff9a3a', 0.34, 5); lumiere(t, 282, 180, 130, 70, '#ffa050', 0.2, 5); vignette(t, '#08040e', 0.7); return t; }
export const FONDS = { studio };
