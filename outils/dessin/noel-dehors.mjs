// Étage 6, dehors sous la boule à neige : le village de Noël, la forêt de sapins, le lac gelé, le quai du 31 décembre et la clairière du Grand Paquet.
import { S, Toile, hasard, grain, murs, lumiere, vignette, melange, trame } from './decor.mjs';
import { ciel } from './jour.mjs';
import { eiffel } from './paris.mjs';
import { K, W, NEIGE, SAPIN, ROUGE, OR, BOIS, KRAFT, LUMIERES, bourrelet, neige, guirlande, sapinSauvage, paquet, bonhommeEpice } from './noel.mjs';
const { L, H, x0, x1, y1, cx } = S, l = x1 - x0;
export const HAUT_DEHORS = { village: 110, foret: 106, 'lac-gele': 112, quai31: 112, clairiere: 104 };
const NUIT = ['#1a2454', '#26336e', '#3a4a8e'], CIEL = ['#10143c', '#1c2258', '#303478', '#50489a', '#7c62b4', '#b088c4'];
const neuve = () => new Toile(L, H);
// Le tour de la salle est enneigé : des congères bleues, et la neige qui déborde sur le mur.
const cadre = (face, y0) => [{ dessus: ['#7286c4', '#8ea2dc', '#b4c6f0'], plinthe: ['#6a7cb8', '#dce8ff', W], cote: ['#a4b6e8', '#c8d6f8'], face }, { ...S, y0 }];
const rogneN = (t, y0) => { const al = hasard(3); for (const [x, w] of [[0, x0 - 7], [x1 + 7, L - x1 - 7]]) { t.rect(x, 0, w, y0, '#8ea2dc'); for (let i = 0; i < 50; i++) t.px(x + al() * w | 0, al() * y0 | 0, al() < 0.5 ? '#7286c4' : '#b4c6f0'); } t.rect(0, 0, L, 8, '#8ea2dc'); for (let i = 0; i < 80; i++) t.px(al() * L | 0, al() * 8 | 0, '#b4c6f0'); };
function etoiles(t, x, y, a, b, n, al) { for (let i = 0; i < n; i++) { const X = x + al() * a | 0, Y = y + al() * b | 0, c = al() < 0.7 ? '#dfe4ff' : '#fff0c0'; t.px(X, Y, c); if (al() < 0.12) { t.px(X - 1, Y, '#a8b0f0'); t.px(X + 1, Y, '#a8b0f0'); t.px(X, Y - 1, '#a8b0f0'); t.px(X, Y + 1, '#a8b0f0'); } } }
const lune = (t, x, y, r) => { lumiere(t, x, y, r * 4.4, r * 4.4, '#dfe6ff', 0.42); t.ombre(t.forme().ovale(x, y, r, r), ['#c8cce8', '#f4f2ff', W], { bas: 2, droite: 2 }); t.rect(x - r * 0.4 | 0, y - 2, 3, 2, '#d4d6f0'); t.rect(x + r * 0.2 | 0, y + r * 0.3 | 0, 2, 2, '#d4d6f0'); };
// Le verre de la boule : deux grands reflets courbes, tout là-haut.
const reflet = (t, y0) => { for (const [r, e, f] of [[236, 4, 0.12], [226, 1.4, 0.1]]) for (let a = 200; a < 246; a += 0.12) { const q = a / 57.3; for (let i = 0; i < e; i++) { const X = Math.round(cx + Math.cos(q) * (r - i)), Y = Math.round(176 + Math.sin(q) * (r - i) * 0.78); if (Y > 9 && Y < y0 - 6 && X > 30 && X < 484) t.px(X, Y, melange(t.lit(X, Y), W, f * (1 - Math.abs(a - 223) / 24))); } } };
const collines = (t, y, a, b, c, graine) => { for (let x = 29; x < 485; x++) { const h = Math.sin(x / 61 + graine) * a + Math.sin(x / 23 + graine * 3) * a * 0.3; for (let j = Math.round(y + h); j < b; j++) t.px(x, j, j < y + h + 2 ? c[2] : trame(x, j) < (j - y - h) / 40 ? c[0] : c[1]); } };
// Une petite maison au loin, fenêtres allumées.
function maison(t, x, y, l2, h, c, al) { t.rect(x, y - h, l2, h, c); t.rect(x + l2 - 2, y - h, 2, h, melange(c, '#101430', 0.4)); t.ombre(t.forme().poly([[x - 3, y - h + 1], [x + l2 / 2, y - h - l2 * 0.55], [x + l2 + 3, y - h + 1]]), NEIGE, { bas: 2, droite: 2 }); for (let i = 3; i + 4 < l2; i += 6) { t.rect(x + i, y - h + 5, 3, 4, al() < 0.85 ? '#ffd878' : '#3a4070'); } if (al() < 0.6) { t.rect(x + l2 * 0.7 | 0, y - h - l2 * 0.5 | 0, 3, 6, '#7a4a4a'); t.rect(x + l2 * 0.7 - 1 | 0, y - h - l2 * 0.5 - 1 | 0, 5, 2, NEIGE[2]); } }

// ---------- Le village et son marché de Noël ----------
function chalet(t, x, y, w, toit, dessin, { store = ['#d62a3c', '#fff4ec'] } = {}) {
  t.ombre(t.forme().rect(x, y - 44, w, 44), BOIS, { bas: 0, droite: 3 }); for (let j = y - 40; j < y; j += 5) t.rect(x, j, w - 3, 1, BOIS[0]); t.rect(x + 4, y - 38, w - 9, 22, '#3a1c1c'); for (let j = 0; j < 22; j++) t.rect(x + 4, y - 38 + j, w - 9, 1, melange('#ffc878', '#a8542c', j / 24)); dessin(x + 4, y - 38, w - 9);
  t.ombre(t.forme().rect(x - 2, y - 17, w + 4, 17), BOIS, { bas: 2, droite: 2 }); for (let i = 4; i < w; i += 7) t.rect(x + i, y - 14, 1, 13, BOIS[0]); t.rect(x - 3, y - 19, w + 6, 3, BOIS[2]); bourrelet(t, x - 3, x + 6, y - 20, 2); bourrelet(t, x + w - 8, x + w + 3, y - 20, 2);
  for (let i = 0; i < w + 6; i++) for (let j = 0; j < 7 + (((i / 6 | 0) % 2) ? 0 : 2); j++) t.px(x - 3 + i, y - 42 + j, melange(store[(i / 6 | 0) % 2], '#2a1030', j > 6 ? 0.3 : 0));
  t.ombre(t.forme().poly([[x - 7, y - 41], [x + w / 2, y - 41 - toit], [x + w + 7, y - 41]]), [BOIS[0], BOIS[1], BOIS[2]], { bas: 2, droite: 2 }); t.ombre(t.forme().poly([[x - 9, y - 43], [x + w / 2, y - 46 - toit], [x + w + 9, y - 43], [x + w + 6, y - 39], [x + w / 2, y - 39 - toit + 5], [x - 6, y - 39]]), NEIGE, { bas: 3, droite: 2 }); for (let i = 2; i < w; i += 9) t.rect(x + i, y - 40, 1, 3 + (i % 3), NEIGE[1]); lumiere(t, x + w / 2, y - 26, w * 0.62, 26, '#ffcf80', 0.4, 4);
}
export function village() {
  const t = neuve(), y0 = HAUT_DEHORS.village, al = hasard(61); neige(t, x0, y0, l, y1 - y0, { pas: [[90, y0 + 60, 13, 2, 11], [410, y0 + 40, -12, 7, 12], [250, y0 + 130, 3, -11, 8]] });
  murs(t, ...cadre((_, x, y, a) => {
    ciel(t, x, y, a, 74, CIEL); etoiles(t, x, y, a, 50, 90, al); lune(t, 432, 27, 10); collines(t, 66, 6, 92, ['#5464a8', '#7084c8', '#a8bcec'], 1); for (const [X, h, w] of [[44, 16, 16], [66, 12, 14], [300, 15, 17], [324, 11, 13], [344, 17, 18]]) maison(t, X, 76, w, h, ['#8a5a6a', '#6a6a9a', '#a06a5a'][al() * 3 | 0], al);
    // l'église, puis le grand sapin de la place
    t.ombre(t.forme().rect(262, 40, 15, 40), ['#5a5a8a', '#8486b4', '#b4b8dc'], { bas: 0, droite: 3 }); t.ombre(t.forme().poly([[259, 41], [269.5, 12], [280, 41]]), NEIGE, { bas: 1, droite: 4 }); t.peint(t.forme().ovale(269.5, 49, 3.6, 3.6), '#ffe8a8'); t.rect(269, 47, 1, 3, K); t.rect(269, 49, 3, 1, K); t.rect(266, 62, 6, 9, '#ffd878'); collines(t, 78, 3, 110, ['#7e92d4', '#a8baec', '#dce8ff'], 5);
    for (const [X, h] of [[36, 40], [160, 30], [372, 34], [474, 44]]) sapinSauvage(t, X, 92, h, { al: hasard(X) });
    lumiere(t, 214, 62, 60, 62, '#ffd890', 0.4); sapinSauvage(t, 214, 106, 92, { etages: 5 }); for (const [a, b, c, d, m, e] of [[198, 40, 226, 46, 3, 0], [190, 58, 236, 64, 4, 1], [184, 76, 244, 82, 5, 2], [190, 93, 238, 95, 4, 3]]) guirlande(t, a, b, c, d, m, 8, { fil: '#1c4a38', lueur: 0.5, d: e }); t.texte(208, 8, ['......J......', '......J......', '.....JJJ.....', 'JJJJJJWJJJJJJ', '..JJJJJJJJJ..', '....JJJJJ....', '...JJJ.JJJ...', '...J.....J...'], { J: OR[1], W }); lumiere(t, 214, 12, 26, 22, '#fff0b0', 0.6);
    // quatre chalets
    chalet(t, 46, 107, 62, 17, (X, Y) => { for (let i = 0; i < 5; i++) { const q = X + 5 + i * 11; t.peint(t.forme().ovale(q, Y + 11, 4, 4).sauf(t.forme().ovale(q, Y + 11, 1.6, 1.6)), i % 2 ? '#8a4a20' : '#c8803c'); t.rect(q, Y + 2, 1, 5, '#e8d0a0'); } });
    chalet(t, 122, 107, 56, 16, (X, Y) => { for (let i = 0; i < 4; i++) { const q = X + 6 + i * 11, c = [ROUGE, ['#1c5a42', '#2f9a64', '#8ae0a0'], OR, ['#2a4a9a', '#4a7ae0', '#a0c0ff']][i]; t.rect(q, Y, 1, 7, W); t.ombre(t.forme().ovale(q, Y + 11, 4, 4), c, { bas: 1, droite: 1 }); t.px(q - 1, Y + 9, W); } }, { store: ['#2f8a5a', '#f4fff4'] });
    chalet(t, 300, 107, 56, 16, (X, Y) => { t.ombre(t.forme().rect(X + 7, Y + 6, 16, 12).ovale(X + 15, Y + 6, 8, 2.4), ['#7a3a1c', '#c8703c', '#ffb880'], { bas: 1, droite: 2 }); for (const q of [28, 36, 43]) t.ombre(t.forme().rect(X + q, Y + 13, 5, 6), ROUGE, { bas: 1, droite: 1 }); for (let i = 0; i < 9; i++) t.px(X + 11 + (i * 5) % 11, Y - 1 + (i * 7) % 6, '#ffffffc0'); }, { store: ['#c8502c', '#fff0dc'] });
    chalet(t, 376, 107, 66, 17, (X, Y, w) => { for (let i = 0; i < 4; i++) bonhommeEpice(t, X + 8 + i * 14, Y + 6, 0.9); t.rect(X, Y + 3, w, 1, '#e8d0a0'); });
    guirlande(t, 29, 50, 206, 56, 10, 11, { d: 1 }); guirlande(t, 222, 54, 485, 46, 12, 11, { d: 2 }); reflet(t, y0); rogneN(t, y0);
  }, y0));
  for (const X of [77, 150, 328, 409]) lumiere(t, X, y0 + 6, 46, 40, '#ffc878', 0.5, 5); lumiere(t, 214, y0 + 10, 64, 34, '#ffe0a0', 0.4, 5); bourrelet(t, x0, 190, y0 + 3, 4); bourrelet(t, 240, x1, y0 + 3, 4);
  // le rond de pavés, au milieu de la place, déneigé
  t.peint(t.forme().ovale(cx, 206, 92, 44, 2.4), (x, y) => { const u = Math.hypot((x - cx) / 92, (y - 206) / 44), r = u * 9 | 0, a = Math.atan2(y - 206, (x - cx) * 0.5) + 3.15, n = 8 + r * 6, q = a / 6.3 * n, w = Math.sin((q | 0) * 12.9 + r * 78.2) * 43758.5; if (u > 0.86 && trame(x, y) < (u - 0.86) * 7) return NEIGE[1]; return (u * 9) % 1 < 0.16 || q % 1 < 0.1 ? '#6a6c98' : melange('#9a9cc4', w - Math.floor(w) < 0.5 ? '#8486b4' : '#b8bcdc', 0.6); });
  lumiere(t, cx, 190, 220, 110, '#ffe0b8', 0.22); vignette(t, '#1a1c50', 0.5); return t;
}

// ---------- La forêt de sapins ----------
export function foret() {
  const t = neuve(), y0 = HAUT_DEHORS.foret, al = hasard(62); neige(t, x0, y0, l, y1 - y0, { c: ['#7c90cc', '#b4c6ee', '#eaf2ff'], pas: [[60, 252, 14, -9, 12], [452, 150, -13, 4, 8]] });
  murs(t, ...cadre((_, x, y, a) => {
    ciel(t, x, y, a, 82, ['#0c1238', '#141c50', '#1e2c6a', '#2c4486', '#4468a0', '#7094bc']); etoiles(t, x, y, a, 60, 120, al);
    // l'aurore : des rideaux verts et violets
    for (const [Y, m, c, f, g] of [[44, 9, '#5af0b0', 0.55, 0], [32, 12, '#6ad8f0', 0.36, 2], [52, 7, '#b47af0', 0.42, 4]]) for (let X = 29; X < 485; X++) { const b = Y + Math.sin(X / 47 + g) * m + Math.sin(X / 17 + g) * 2.4, h = 20 + Math.sin(X / 9 + g * 2) * 5 + Math.sin(X / 31) * 6; for (let j = 0; j < h; j++) { const k = (1 - j / h) ** 1.2 * f * 1.5 * (0.75 + 0.25 * Math.sin(X / 3.2)); if (b - j > 9 && trame(X, b - j | 0) < k * 1.7) t.px(X, b - j | 0, melange(t.lit(X, b - j | 0), c, k * 0.8)); } }
    lune(t, 96, 26, 9);
    for (let i = 0; i < 34; i++) sapinSauvage(t, 26 + i * 14 + al() * 6 | 0, 88 + al() * 3, 26 + al() * 14, { v: ['#2a4478', '#38588e', '#5a80b0'], al: hasard(i), etages: 3, neige: i % 3 === 0 }); collines(t, 86, 3, 106, ['#7e92d4', '#9cb0e4', '#ccdcfa'], 2);
    // la cabane du garde, une fenêtre allumée
    t.ombre(t.forme().rect(352, 66, 40, 26), BOIS, { bas: 0, droite: 4 }); for (let j = 70; j < 92; j += 5) t.rect(352, j, 37, 1, BOIS[0]); lumiere(t, 364, 80, 26, 20, '#ffcf80', 0.6); t.rect(358, 74, 12, 10, '#ffe0a0'); t.rect(363, 74, 1, 10, BOIS[0]); t.rect(358, 78, 12, 1, BOIS[0]); t.rect(376, 74, 9, 18, BOIS[0]); t.px(378, 83, OR[1]); t.ombre(t.forme().poly([[352, 68], [372, 50], [392, 68]]), BOIS, { bas: 0, droite: 4 }); t.ombre(t.forme().poly([[345, 68], [372, 46], [399, 68], [396, 72], [372, 53], [348, 72]]), NEIGE, { bas: 3, droite: 2 }); t.rect(384, 46, 6, 12, '#7a5a64'); t.rect(383, 45, 8, 3, NEIGE[2]); for (let i = 0; i < 9; i++) t.peint(t.forme().ovale(387 + i * 2.2 + Math.sin(i) * 2, 41 - i * 3, 2 + i * 0.3, 2), '#d8e0ff50');
    for (const [X, h] of [[40, 82], [78, 66], [126, 74], [172, 60], [214, 70], [302, 66], [330, 54], [424, 74], [462, 86]]) sapinSauvage(t, X, 104, h, { al: hasard(X), etages: 5 }); reflet(t, y0); rogneN(t, y0);
  }, y0)); bourrelet(t, x0, x1, y0 + 3, 5);
  for (const [X, Y] of [[70, 170], [420, 250], [390, 140], [110, 262]]) t.peint(t.forme().ovale(X, Y, 30, 9), '#5a70b438'); for (let i = 0; i < 12; i++) { const X = x0 + 14 + al() * (l - 30) | 0, Y = y0 + 20 + al() * 140 | 0; t.ombre(t.forme().ovale(X, Y, 2.4, 3), ['#5a3420', '#94603a', '#c8946a'], { bas: 1, droite: 1 }); t.rect(X - 2, Y - 3, 3, 1, NEIGE[2]); }
  lumiere(t, 365, y0 + 8, 50, 34, '#ffc878', 0.42, 4); lumiere(t, cx, 180, 230, 110, '#c8f0f0', 0.2); vignette(t, '#121a50', 0.6); return t;
}

// ---------- Le lac gelé ----------
export function lacGele() {
  const t = neuve(), y0 = HAUT_DEHORS['lac-gele'], al = hasard(63); neige(t, x0, y0, l, y1 - y0);
  const glace = t.forme().ovale(cx, 200, 222, 84, 3.4).dans(t.forme().rect(x0, y0 + 8, l, 300));
  t.peint(glace, (x, y) => { const v = (y - y0) / (y1 - y0) + Math.sin(x / 40 + y / 26) * 0.07; return melange('#5aa4dc', '#a4dcf4', Math.floor((v + trame(x, y) * 0.12) * 8) / 8); }); t.ombre(t.forme().si((x, y) => glace.a(x, y) && (!glace.a(x, y - 4) || !glace.a(x - 3, y)), 1), ['#3a7cc0', '#4a90d0', '#4a90d0'], { bas: 0, droite: 0 });
  for (let i = 0; i < 26; i++) { const X = 60 + al() * 390, Y = y0 + 16 + al() * 140, n = 20 + al() * 60; t.peint(t.forme().poly([[X, Y], [X + n * 0.2, Y], [X + n * 0.2 - n * 0.5, Y + n * 0.5], [X - n * 0.5, Y + n * 0.5]]).dans(glace), (x, y) => melange(t.lit(x, y), W, 0.16)); }
  for (let i = 0; i < 16; i++) { const f = t.forme(), X = 90 + al() * 320, Y = y0 + 26 + al() * 120, r = 16 + al() * 36, d = al() * 6; let p = null; for (let k = 0; k < 30; k++) { const a = d + k / 30 * (2 + al() * 0.1), q = [X + Math.cos(a) * r, Y + Math.sin(a) * r * 0.42]; if (p) f.trait(...p, ...q); p = q; } t.peint(f.dans(glace), '#e8faffb0'); }
  for (let i = 0; i < 5; i++) { let X = 80 + al() * 340, Y = y0 + 24 + al() * 110; for (let k = 0; k < 26; k++) { t.px(X, Y, '#e8faff'); t.px(X, Y + 1, '#3a7cc080'); X += al() < 0.7 ? 1 : -1; Y += al() < 0.4 ? 1 : 0; } }
  murs(t, ...cadre((_, x, y, a) => {
    ciel(t, x, y, a, 78, ['#141a4c', '#262c70', '#443c90', '#7452a8', '#b070b4', '#e89cb8', '#ffd0b8']); etoiles(t, x, y, a, 34, 50, al);
    // les montagnes roses du soir
    for (const [c, Y, g, m] of [[['#6a64b0', '#8a80c8', '#f0c8e0'], 64, 1, 20], [['#5668b0', '#7488cc', '#dce8ff'], 76, 4, 15]]) for (let X = 29; X < 485; X++) { const p = Math.abs(((X / 74 + g * 0.31) % 1) * 2 - 1), q = Math.abs(((X / 31 + g * 0.7) % 1) * 2 - 1), h = p * m + q * m * 0.35; for (let j = Math.round(Y - h - m * 0.6); j < 94; j++) { const d = j - (Y - h - m * 0.6), ombre = ((X / 74 + g * 0.31) % 1) > 0.5; t.px(X, j, d < 7 + q * 5 ? (ombre ? '#c4c0ec' : c[2]) : ombre ? c[0] : c[1]); } }
    collines(t, 86, 3, 112, ['#8296d8', '#acc0f0', '#e4eeff'], 3); for (const [X, w, h] of [[60, 18, 13], [84, 15, 10], [410, 19, 13], [436, 14, 11]]) maison(t, X, 95, w, h, '#8a5a6a', al); for (const [X, h] of [[40, 46], [108, 40], [138, 30], [340, 32], [382, 44], [470, 50]]) sapinSauvage(t, X, 102, h, { al: hasard(X) });
    // le chalet des patins
    t.ombre(t.forme().rect(222, 66, 72, 36), BOIS, { bas: 0, droite: 4 }); for (let j = 70; j < 102; j += 5) t.rect(222, j, 68, 1, BOIS[0]); lumiere(t, 258, 86, 52, 28, '#ffcf80', 0.5); t.rect(229, 78, 58, 13, '#ffd890'); for (let i = 0; i < 6; i++) { const X = 233 + i * 9; t.ombre(t.forme().rect(X, 80, 4, 5).rect(X, 84, 6, 3), i % 2 ? ROUGE : ['#c8ccdc', '#f4f6ff', W], { bas: 0, droite: 1 }); t.rect(X - 1, 88, 8, 1, '#5a6a8c'); } t.rect(225, 91, 66, 3, BOIS[2]); t.ombre(t.forme().poly([[222, 67], [258, 47], [294, 67]]), BOIS, { bas: 0, droite: 4 }); for (const y of [56, 61]) t.rect(258 - (y - 47) * 1.7 | 0, y, (y - 47) * 3.4 | 0, 1, BOIS[0]); t.ombre(t.forme().ovale(258, 60, 4, 4), ['#a8542c', '#ffd878', '#fff0c0'], { bas: 1, droite: 1 }); t.ombre(t.forme().poly([[214, 68], [258, 44], [302, 68], [299, 72], [258, 51], [217, 72]]), NEIGE, { bas: 3, droite: 2 }); guirlande(t, 220, 73, 296, 73, 4, 9, { d: 1 }); guirlande(t, 29, 46, 214, 66, 14, 12, { d: 0 }); guirlande(t, 302, 66, 485, 46, 14, 12, { d: 3 }); reflet(t, y0); rogneN(t, y0);
  }, y0)); bourrelet(t, x0, x1, y0 + 3, 4);
  lumiere(t, 258, y0 + 16, 74, 34, '#ffd8a0', 0.55, 6); lumiere(t, cx, 196, 210, 90, '#ffe0f0', 0.2); vignette(t, '#1a1c58', 0.5); return t;
}

// ---------- Les quais de Grenelle, le soir du 31 ----------
export function quai31() {
  const t = neuve(), y0 = HAUT_DEHORS.quai31, al = hasard(64); t.rect(x0, y0, l, y1 - y0, '#6a6a94'); for (let y = 0; y < y1 - y0; y++) for (let x = 0; x < l; x++) { const r = y / 11 | 0, u = (x + (r % 2) * 11) % 22, w = Math.sin(((x + (r % 2) * 11) / 22 | 0) * 12.9 + r * 78.2) * 43758.5; t.px(x0 + x, y0 + y, u === 0 || y % 11 === 0 ? '#50507a' : melange('#70719c', w - Math.floor(w) < 0.5 ? '#62638e' : '#8a8cb4', 0.6)); }
  // la neige tassée laisse un passage au milieu
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const d = Math.max(Math.abs(x - cx) / 200, Math.abs(y - 200) / 62) + Math.sin(x / 19) * 0.05 + Math.sin(y / 13 + x / 40) * 0.06; if (d > 0.82 && trame(x, y) < (d - 0.82) * 5) t.px(x, y, melange(NEIGE[1], NEIGE[2], trame(x + 1, y) < 0.3 ? 0.7 : 0)); }
  murs(t, ...cadre((_, x, y, a) => {
    ciel(t, x, y, a, 72, ['#080a24', '#0e1234', '#161a46', '#22245a', '#38306e', '#5c4484']); etoiles(t, x, y, a, 40, 46, al);
    // l'autre rive, la tour, puis le métro qui passe sur son pont
    for (let X = 29; X < 485;) { const w = 16 + al() * 20 | 0, h = 9 + al() * 11 | 0, p = melange('#34305c', '#504878', al()); t.rect(X, 78 - h, w - 1, h, p); t.rect(X, 77 - h, w - 1, 2, NEIGE[1]); for (let j = 3; j < h; j += 5) for (let i = 2; i + 3 < w; i += 5) if (al() < 0.62) t.rect(X + i, 78 - h + j, 2, 3, '#ffd078'); X += w; } eiffel(t, 150, 79, 66, { lueur: 0.5 });
    for (let j = 0; j < 23; j++) for (let X = 29; X < 485; X++) { const q = Math.sin(X / 6 + j * 1.9) + Math.sin(X / 2.6 - j); t.px(X, 78 + j, q > 1.25 ? '#4a4c94' : q < -1.2 ? '#10123a' : j < 6 ? '#262a66' : '#1c1f54'); } for (let i = 0; i < 90; i++) { const X = 32 + al() * 448 | 0; t.rect(X, 80 + al() * 18 | 0, 3 + al() * 6 | 0, 1, ['#ffd078', '#ffb060', '#8a8cd8'][al() * 3 | 0] + '90'); } for (let j = 0; j < 19; j += 2) t.rect(150 - 3 - (j % 3) * 2 | 0, 80 + j, 8 + (j % 4) * 2, 1, '#ffc060c0');
    for (let X = 300; X < 485; X++) { const u = (X - 300) % 46; t.rect(X, 58, 1, 5, '#3a4a5c'); t.px(X, 57, NEIGE[2]); t.px(X, 58, NEIGE[1]); if (u < 2 || u > 43) t.rect(X, 63, 1, 22, u < 2 ? '#6a7c90' : '#2c3a4c'); else if (Math.abs(u - 23) > 15) for (let j = 63; j < 63 + (Math.abs(u - 23) - 15); j++) t.px(X, j, '#4a5c70'); } for (let X = 304; X < 484; X += 46) t.rect(X - 6, 84, 10, 5, '#5a5a82');
    // le parapet, sa neige, les lampadaires
    t.rect(29, 96, 456, 16, '#8c86a4'); for (let X = 29; X < 485; X += 26) t.rect(X, 98, 1, 14, '#6a6484'); t.rect(29, 104, 456, 1, '#746e8e'); bourrelet(t, 29, 485, 96, 5);
    for (const X of [64, 232, 282, 448]) { t.rect(X, 52, 2, 46, '#1c2a34'); t.rect(X - 3, 90, 8, 6, '#1c2a34'); t.rect(X - 3, 45, 8, 9, '#ffe9a8'); t.rect(X - 4, 43, 10, 3, '#1c2a34'); t.rect(X - 4, 41, 10, 2, NEIGE[2]); lumiere(t, X + 1, 50, 30, 28, '#ffd890', 0.5, 5); }
    guirlande(t, 66, 56, 231, 56, 9, 12, { d: 1 }); guirlande(t, 284, 56, 447, 56, 9, 12, { d: 2 }); reflet(t, y0); rogneN(t, y0);
  }, y0)); for (const X of [65, 233, 283, 449]) lumiere(t, X, y0 + 22, 52, 30, '#ffd890', 0.45, 5);
  for (let i = 0; i < 70; i++) { const X = x0 + 20 + al() * (l - 40) | 0, Y = y0 + 14 + al() * 146 | 0; t.rect(X, Y, 2, 1, ['#ffd24a', '#ff6a8a', '#7ad0ff', '#a8e07a', W][al() * 5 | 0]); } vignette(t, '#0c0c34', 0.6); return t;
}
// Le parapet et les lampadaires, posés devant l'eau : on s'y accoude.
export const metroAerien = () => { const t = new Toile(120, 16); for (let i = 0; i < 3; i++) { const X = 1 + i * 40; t.ombre(t.forme().rect(X, 1, 37, 12), ['#8a94a8', '#e8eef4', W], { bas: 2, droite: 1 }); t.rect(X, 8, 37, 2, '#3aa888'); for (let k = 3; k < 32; k += 8) t.rect(X + k, 3, 6, 4, '#ffe08a'); } return t.contour('#1c2038'); };

// ---------- La clairière du Grand Paquet ----------
export function clairiere() {
  const t = neuve(), y0 = HAUT_DEHORS.clairiere, al = hasard(65); neige(t, x0, y0, l, y1 - y0, { c: ['#8c94d8', '#c8d0f6', '#f6f8ff'] });
  murs(t, ...cadre((_, x, y, a) => {
    ciel(t, x, y, a, 90, ['#1a0e3c', '#2c1452', '#4a1e68', '#742c78', '#a84484', '#dc6c8c']); etoiles(t, x, y, a, 70, 150, al); lumiere(t, cx, 60, 190, 70, '#ffd890', 0.4, 6);
    // le plus grand sapin du monde : on n'en voit que le bas
    sapinSauvage(t, cx, 106, 190, { etages: 5, al: hasard(9) }); for (const [Y, w, d] of [[22, 34, 0], [40, 46, 1], [58, 58, 2], [76, 66, 3], [92, 74, 0]]) guirlande(t, cx - w, Y, cx + w, Y + 2, 7, 9, { fil: '#1c4a38', lueur: 0.6, d }); for (const [X, Y, c] of [[230, 34, ROUGE], [282, 38, OR], [214, 58, OR], [256, 54, ['#2a4a9a', '#4a7ae0', '#a0c0ff']], [300, 62, ROUGE], [196, 82, ROUGE], [240, 78, OR], [284, 84, ['#2a4a9a', '#4a7ae0', '#a0c0ff']], [318, 82, OR]]) { t.ombre(t.forme().ovale(X, Y, 5, 5), c, { bas: 2, droite: 2 }); t.rect(X - 2, Y - 3, 2, 2, W); t.rect(X, Y - 7, 1, 2, OR[1]); }
    for (const [X, h] of [[44, 74], [84, 60], [124, 52], [390, 52], [430, 62], [470, 78]]) { sapinSauvage(t, X, 104, h, { al: hasard(X) }); guirlande(t, X - h * 0.2, 84, X + h * 0.2, 86, 3, 7, { fil: '#1c4a38', lueur: 0.4, d: X }); }
    // des montagnes de cadeaux de chaque côté
    const Q = [[ROUGE, OR], [['#1c5a42', '#2f8a5a', '#8ad8a0'], ROUGE], [OR, ROUGE], [['#2a4a9a', '#4a7ae0', '#a0c0ff'], ['#c0b4c0', '#fff8f4', W]], [KRAFT, ['#1c5a42', '#2f8a5a', '#8ad8a0']], [['#c0b4c0', '#fff8f4', W], ROUGE]]; [[36, 88, 26, 18], [66, 92, 20, 14], [90, 86, 24, 20], [118, 94, 20, 12], [48, 72, 22, 16], [78, 74, 18, 13], [146, 92, 22, 14], [370, 92, 22, 14], [396, 86, 24, 20], [424, 92, 20, 14], [448, 88, 28, 18], [406, 72, 20, 14], [436, 73, 22, 15], [350, 94, 18, 12]].forEach(([X, Y, w, h], i) => paquet(t, X, Y, w, h, ...Q[i % 6]));
    reflet(t, y0); rogneN(t, y0);
  }, y0)); bourrelet(t, x0, 220, y0 + 4, 5); bourrelet(t, 294, x1, y0 + 4, 5);
  // au sol, un immense flocon dessiné dans la neige
  const f = t.forme(), Y = 206; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, p = (r, d = 0) => [cx + Math.cos(a + d) * r * 1.3, Y + Math.sin(a + d) * r * 0.62]; f.trait(...p(0), ...p(100), 3); for (const [r, n] of [[40, 0.34], [66, 0.24], [86, 0.15]]) for (const s of [-1, 1]) f.trait(...p(r), ...p(r + 16, s * n), 2); } t.peint(f, (x, y) => melange(t.lit(x, y), '#7c86d0', 0.62)); t.peint(t.forme().si((x, y) => f.a(x, y - 1) && !f.a(x, y)), W);
  for (const [X, Y2, c] of [[86, 150, '#ff6a7a'], [428, 150, '#ffd24a'], [86, 262, '#6ad0ff'], [428, 262, '#8ae07a']]) lumiere(t, X, Y2, 70, 34, c, 0.2, 4); lumiere(t, cx, 190, 190, 90, '#ffe8c0', 0.3); vignette(t, '#240c48', 0.55); return t;
}
export const DEHORS_NOEL = { village, foret, 'lac-gele': lacGele, quai31, clairiere };
