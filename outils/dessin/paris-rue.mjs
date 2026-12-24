// L'arrivée à Paris : une avenue au crépuscule, la tour au bout, et les objets de la rue (colonne d'affiches, bouche de métro…).
import { S, Toile, hasard, murs, lumiere, vignette, melange, trame, grain } from './decor.mjs';
import { centre } from './police.mjs';
import { C } from './couleurs.mjs';
import { rogne, arbre } from './jour.mjs';
import { paves } from './decors-paris.mjs';
import { buste, nue } from './pnj.mjs';
import { angle, NUIT, OMBREE, OR, FONTE, FER, cielSoir, eiffel, haussmann, devanture, candelabre, flaque, feuilles } from './paris.mjs';
const { L, H, x0, x1, y1, cx } = S, l = x1 - x0, K = C.trait;
export const Y_RUE = 106;
const AUTOMNE = [['#7a3a2c', '#c4703a', '#f0b050'], ['#5a5430', '#94883c', '#d8c45c'], ['#6a2c34', '#b04a3c', '#e88a50']];

const CLIENTS = { lui: { peau: 'brune', cheveux: 'noir', coupe: 'court', yeux: 'doux', tenue: 'simple', haut: nue('#4a6ab8') }, elle: { peau: 'claire', cheveux: 'roux', coupe: 'carre', yeux: 'rieur', cils: true, fins: true, tenue: 'simple', haut: nue('#d8a03c') } };
// Une table de bistrot et ses deux chaises cannées.
export function terrasse(t, x, y, { tasse = '#ffffff', clients = [] } = {}) {
  const chaise = (X, m) => { t.ombre(t.forme().rect(X, y - 21, 10, 13), ['#8a2c34', '#d8505a', '#ffb0a8'], { bas: 1, droite: 1, haut: 1 }); for (let j = 0; j < 12; j += 2) for (let i = (j / 2) % 2; i < 9; i += 2) t.px(X + i, y - 20 + j, '#fff0dc'); t.rect(X - 1, y - 8, 12, 3, '#b8784a'); t.rect(X, y - 5, 2, 7, '#8a5434'); t.rect(X + 8, y - 5, 2, 7, '#8a5434'); };
  chaise(x - 21); chaise(x + 12); clients.forEach(([o, m]) => t.colle(buste(o, 0), x + (m < 0 ? -16 : 18) - 36, y - 70));
  t.rect(x, y - 10, 2, 11, FER); t.ombre(t.forme().ovale(x + 1, y + 2, 6, 2), ['#1c1a2c', '#3a3850', '#6a6888']); t.ombre(t.forme().ovale(x + 1, y - 11, 11, 4), ['#a8a0ac', '#f0eae8', '#ffffff'], { bas: 2, droite: 1 }); t.rect(x - 4, y - 15, 4, 4, tasse); t.rect(x - 4, y - 15, 4, 1, '#6a3a24'); t.px(x, y - 14, tasse); t.rect(x + 3, y - 14, 5, 2, '#e8a040'); t.px(x + 4, y - 15, '#ffd080');
}
// L'avenue qui file vers la tour : deux rangées d'immeubles en perspective, des arbres, des phares.
function avenue(t, a, b, y0) {
  const fx = cx, fy = y0 - 15;
  for (const m of [-1, 1]) { const X0 = m < 0 ? a : b - 1; for (let i = 0; i < 44; i++) { const X = X0 - m * i * 1, k = 1 - i / 60, haut = Math.round(fy - 56 * k), bas = Math.round(fy + 15 * k), pan = i % 15 === 0; t.rect(X, haut, 1, bas - haut, melange(OMBREE[1], OMBREE[0], 0.15 + i / 80)); t.rect(X, haut - Math.round(8 * k), 1, Math.round(8 * k), melange('#4a5478', '#38365e', i / 44)); t.px(X, haut, OMBREE[2]); if (pan) t.rect(X, haut, 1, bas - haut, OMBREE[0]); for (let e = 0; e < 4; e++) { const Y = haut + (6 + e * 14) * k, hh = 8 * k; if (i % 5 > 1 && Y + hh < bas - 10 * k) { t.rect(X, Y, 1, hh, (Math.floor(i / 5) * 7 + e * 3 + (m > 0 ? 1 : 0)) % 4 ? '#ffce78' : '#3a3660'); if (i % 5 === 2) t.px(X, Y, '#fff2c0'); } } t.rect(X, bas - 9 * k, 1, 8 * k, i % 11 < 8 ? ['#ffb860', '#e88a6a', '#ffd890'][(i / 11 | 0) % 3] : '#3a2c4a'); } }
  t.peint(t.forme().poly([[a + 30, y0], [b - 30, y0], [fx + 4, fy], [fx - 4, fy]]), (X, Y) => melange('#3a3a62', '#8a6c94', (y0 - Y) / 15)); for (const m of [-1, 1]) t.peint(t.forme().poly([[fx + m * (b - a) / 2, y0], [fx + m * ((b - a) / 2 - 30), y0], [fx + m * 4, fy], [fx + m * 9, fy]]), '#7c728c');
  for (const [k, r] of [[0.1, 3], [0.24, 4], [0.42, 6], [0.68, 9]]) for (const m of [-1, 1]) { const X = fx + m * (8 + k * 44), Y = fy + 1 + k * 15; arbre(t, X, Y, r, { g: AUTOMNE[(r + (m > 0 ? 1 : 0)) % 3], tronc: r * 0.8, al: hasard(r * 7 + m), trait: '#3a2038' }); t.px(X - m * (r * 0.5 + 2), Y - r * 2, '#fff0b0'); }
  for (let j = 0; j < 14; j += 3) t.rect(fx - (j >> 3), fy + j, 1 + (j >> 2), 1, '#d8c8d8'); for (const [X, Y, c, n] of [[fx - 3, fy + 4, '#fff6d0', 1], [fx - 6, fy + 8, '#fff6d0', 2], [fx + 4, fy + 4, '#ff5a50', 1], [fx + 7, fy + 9, '#ff5a50', 2]]) { t.rect(X, Y, n, n, c); t.rect(X + n * 2, Y, n, n, c); }
}
export function rue() {
  const t = new Toile(L, H), y0 = Y_RUE; paves(t, x0, y0, l, y1 - y0, ['#3a3c54', '#646882', '#9096b0']);
  murs(t, { dessus: NUIT, plinthe: ['#4a4450', '#8a8288', '#c8bebc'], cote: ['#8a7664', '#b8a080'], face: (t, x, y, a, b) => {
    cielSoir(t, x, y, a, b, { n: 46, lune: [214, 22, 6], nuages: [[300, 34, 44], [226, 58, 38], [292, 70, 30]] }); eiffel(t, cx, y0 - 13, 80); avenue(t, 200, 315, y0);
    haussmann(t, x, 22, 172, y0, { rdc: 38, toit: 14, cheminees: [0.16, 0.5, 0.86] }); haussmann(t, 314, 20, 172, y0, { rdc: 38, toit: 15, p: ['#a8866e', '#e6cdb0', '#fff0d4'], al: hasard(91), cheminees: [0.12, 0.55, 0.88] });
    // à gauche : le café du coin
    devanture(t, 34, y0 - 38, 162, 38, { c: ['#5a1424', '#8c2438', '#c85060'], nom: 'Café du Coin', ou: 0.655, store: ['#c43c50', '#8c2438', '#f08a90'], porte: 20, vitrine: (t, X, Y, w, b) => { for (let i = 0; i < w; i += 13) { t.rect(X + i + 4, Y + 1, 1, 4, '#8a5a34'); t.ombre(t.forme().ovale(X + i + 4.5, Y + 6, 3, 2.4), ['#ffd070', '#fff4c0', '#ffffff']); } t.rect(X, Y + b - 6, w, 6, '#7a3a24'); t.rect(X, Y + b - 6, w, 1, '#d89a60'); const al = hasard(6); for (let i = 8; i < w - 8; i += 11) if (al() < 0.7) { t.peint(t.forme().ovale(X + i, Y + b - 10, 2.4, 2.6).rect(X + i - 3, Y + b - 8, 6, 3), '#6a3040'); } } });
    // à droite : la boulangerie et la librairie
    angle(t, 318, y0 - 38, 28, 38, { p: ['#a8866e', '#e6cdb0', '#fff0d4'], plaque: 'LILO' }); devanture(t, 346, y0 - 38, 73, 38, { c: ['#1c4456', '#2f6c80', '#6aa8b4'], nom: 'Boulangerie', store: ['#fff4e0', '#3a8296', '#ffffff'], porte: 17, vitrine: (t, X, Y, w, b) => { for (let r = 0; r < 2; r++) { t.rect(X, Y + 6 + r * 7, w, 1, '#a8643c'); for (let i = 2; i < w - 4; i += r ? 7 : 5) if (r) t.ombre(t.forme().ovale(X + i + 2, Y + 11, 3, 2), ['#a8641c', '#e0983c', '#ffd080']); else { t.rect(X + i, Y, 2, 6, '#d8903c'); t.px(X + i, Y + 1, '#ffd890'); } } } });
    devanture(t, 420, y0 - 38, 64, 38, { c: ['#2c4a2c', '#4a7444', '#8ab06c'], nom: 'Librairie', store: ['#fff0d0', '#5a8a50', '#ffffff'], porte: 17, vitrine: (t, X, Y, w, b) => { const al = hasard(8); for (let r = 0; r < 2; r++) { t.rect(X, Y + 7 + r * 8, w, 1, '#6a4428'); for (let i = 1; i < w - 3; i += 3) { const c = ['#b03a4a', '#3a6a9a', '#d89a34', '#4a8a6a', '#7a4a9a', '#f0e4c8'][al() * 6 | 0], h = 4 + al() * 3 | 0; t.rect(X + i, Y + 7 + r * 8 - h, 2, h, c); } } } });
    rogne(t, NUIT, y0);
  } }, { ...S, y0 });
  // le trottoir, sa bordure, le passage clouté
  t.rect(x0, y0, l, 22, '#8e8894'); grain(t, x0, y0, l, 22, ['#7c7684', '#a49eaa'], 620); for (let x = 48; x < x1; x += 34) t.rect(x, y0, 1, 22, '#767080'); t.rect(x0, y0 + 11, l, 1, '#7c7686'); t.rect(x0, y0 + 22, l, 3, '#bcb4bc'); t.rect(x0, y0 + 22, l, 1, '#dcd4d8'); t.rect(x0, y0 + 25, l, 2, '#2c2a40'); for (let j = 0; j < 7; j++) t.rect(x0, y0 + j, l, 1, `#160c20${['66', '55', '44', '33', '22', '18', '10'][j]}`);
  for (let i = 0; i < 6; i++) t.peint(t.forme().poly([[219 + i * 13, y0 + 27], [227 + i * 13, y0 + 27], [227 + i * 13.6 - 2, y0 + 48], [218 + i * 13.6 - 2, y0 + 48]]), (X, Y) => (trame(X, Y) < 0.86 ? '#d8d2dc' : '#a8a4b8'));
  // les vitrines éclairent le sol, le caniveau brille
  flaque(t, 38, y0 + 1, 132, 62, '#ff9c6a', 0.5); flaque(t, 176, y0 + 1, 16, 40, '#ffc880', 0.5); flaque(t, 350, y0 + 1, 48, 62, '#ffd08a', 0.52); flaque(t, 424, y0 + 1, 40, 62, '#ffd08a', 0.5);
  for (const [X, w] of [[60, 34], [150, 22], [358, 30], [434, 26]]) for (let i = 0; i < w; i += 2) t.px(X + i, y0 + 25, '#ffd08a');
  // la terrasse : deux tables occupées, une libre
  terrasse(t, 72, y0 + 20, { clients: [[CLIENTS.lui, -1], [CLIENTS.elle, 1]] }); terrasse(t, 140, y0 + 20);
  candelabre(t, 203, y0 + 21, 80); candelabre(t, 311, y0 + 21, 80); lumiere(t, 203, y0 + 26, 46, 18, '#ffd890', 0.42); lumiere(t, 311, y0 + 26, 46, 18, '#ffd890', 0.42);
  feuilles(t, x0 + 6, y0 + 30, l - 16, y1 - y0 - 38, 46); lumiere(t, cx, 180, 210, 100, '#a8a4e8', 0.14); vignette(t, '#0c0e20'); return t;
}

// ---------- Les objets de la rue ----------
export function colonne() { // la colonne d'affiches
  const t = new Toile(46, 104), v = FONTE; t.ombre(t.forme().rect(8, 92, 30, 9).rect(6, 97, 34, 5), v, { bas: 2, droite: 4, gauche: 2 }); t.ombre(t.forme().rect(10, 34, 26, 58), ['#c8b48c', '#f4e4c0', '#fff8e0'], { bas: 0, droite: 5 });
  const affiche = (x, y, l, h, c, mot, f) => { t.rect(x, y, l, h, c[1]); t.rect(x + l - 3, y, 3, h, c[0]); t.rect(x, y, l, 1, c[2]); f?.(x, y); centre(t, mot, x + l / 2, y + h - 8, '#fff8e8'); };
  affiche(11, 36, 23, 27, ['#a82c3c', '#e0505a', '#ff9a90'], 'BAL', (x, y) => { t.ombre(t.forme().ovale(x + 8, y + 6, 2.6, 3), C.peau); t.peint(t.forme().poly([[x + 8, y + 8], [x + 3, y + 18], [x + 14, y + 18]]), '#ffe08a'); t.peint(t.forme().ovale(x + 14, y + 6, 2.4, 2.6).rect(x + 12, y + 8, 4, 10), '#2a1a34'); }); affiche(11, 65, 23, 26, ['#1c4a78', '#2f7ab0', '#8ac8f0'], 'JAZZ', (x, y) => { t.peint(t.forme().trait(x + 7, y + 4, x + 11, y + 13, 2).ovale(x + 14, y + 13, 3.4, 3), '#ffd24a'); t.px(x + 17, y + 6, '#ffffff'); t.px(x + 18, y + 4, '#ffffff'); });
  t.ombre(t.forme().rect(6, 27, 34, 8), v, { bas: 2, droite: 4, haut: 1 }); for (let x = 8; x < 38; x += 4) t.rect(x, 34, 2, 2, v[2]); t.ombre(t.forme().ovale(23, 22, 15, 11).rect(8, 22, 30, 5), v, { bas: 2, droite: 4, haut: 2 }); for (let j = 13; j < 26; j += 3) for (let x = 10 + (j % 2) * 2; x < 36; x += 4) if (t.lit(x, j)[3]) t.px(x, j, v[0]); t.ombre(t.forme().ovale(23, 9, 5, 5).rect(22, 1, 3, 5), v, { bas: 1, droite: 1 }); t.px(23, 0, OR[2]); return t.contour(K);
}
export function boucheMetro() { // l'entrée de métro, fonte verte et lampes d'ambre
  const t = new Toile(116, 104), v = ['#14402e', '#2c7050', '#6ab084'];
  t.rect(20, 58, 76, 36, '#120e20'); for (let i = 0; i < 6; i++) { t.rect(24 + i * 2, 62 + i * 5, 68 - i * 4, 5, melange('#8a8496', '#1a1426', i / 6)); t.rect(24 + i * 2, 62 + i * 5, 68 - i * 4, 1, melange('#c8c0cc', '#2a2438', i / 6)); } lumiere(t, 58, 90, 34, 20, '#ffc860', 0.6);
  for (const m of [-1, 1]) { const X = 58 + m * 44; t.ombre(t.forme().trait(X, 96, X, 50, 4).trait(X, 52, X + m * 5, 30, 3).trait(X + m * 5, 32, X + m * 1, 16, 3), v, { bas: 0, droite: 1, gauche: 1 }); t.ombre(t.forme().ovale(X + m * 3, 40, 4, 6).ovale(X, 60, 4, 4), v, { bas: 1, droite: 1 }); t.ombre(t.forme().ovale(X - m * 2, 13, 6, 8), ['#d8601c', '#ffa83c', '#ffe8a0'], { bas: 2, droite: 2, haut: 2 }); t.peint(t.forme().ovale(X - m * 2 - 1, 11, 2, 3), '#fff8d8'); t.ombre(t.forme().poly([[X - m * 2 - 7, 17], [X - m * 2 + 7, 17], [X - m * 2 + 3, 24], [X - m * 2 - 3, 24]]), v, { bas: 1, droite: 1 }); }
  t.ombre(t.forme().poly([[18, 28], [30, 24], [86, 24], [98, 28], [94, 44], [22, 44]]), v, { bas: 2, droite: 2, haut: 1 }); t.rect(22, 28, 72, 12, '#ffe49a'); t.rect(22, 28, 72, 1, '#fff8d8'); centre(t, 'MÉTROPOLITAIN', 58, 30, '#1c4a34');
  for (const m of [-1, 1]) { const a = m < 0 ? 8 : 96; for (let i = 0; i < 1; i++) { t.ombre(t.forme().rect(a, 66, 12, 28), v, { bas: 1, droite: 1 }); t.peint(t.forme().ovale(a + 6, 78, 3.6, 7), '#0e2a20'); t.peint(t.forme().ovale(a + 6, 78, 1.6, 4), '#ffc860'); } } t.ombre(t.forme().rect(4, 94, 108, 7), ['#7a7484', '#aaa4b0', '#d8d2da'], { bas: 2 }); return t.contour(K);
}
export function bancParis() { const t = new Toile(66, 36), b = ['#1f4a30', '#3a7a50', '#7ab888']; for (const y of [6, 11, 16]) t.ombre(t.forme().rect(5, y, 56, 4), b, { bas: 1 }); t.ombre(t.forme().rect(3, 21, 60, 6), b, { bas: 2 }); for (const x of [8, 32, 55]) { t.ombre(t.forme().rect(x, 4, 3, 28), FONTE, { bas: 0, droite: 1 }); t.rect(x - 2, 31, 7, 2, FONTE[1]); } return t.contour(K); }
