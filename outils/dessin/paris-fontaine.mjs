// La place Saint-Michel, le soir : la fontaine de l'archange, la crêperie, le cinéma. C'est là que Lila retrouve Max.
import { S, Toile, hasard, murs, lumiere, vignette, melange, trame, grain, colleBas } from './decor.mjs';
import { paves } from './decors-paris.mjs';
import { platane } from './accessoires-paris.mjs';
import { rogne } from './jour.mjs';
import { angle, NUIT, PIERRE, OR, cielSoir, haussmann, devanture, candelabre, flaque, feuilles } from './paris.mjs';
const { L, H, x0, x1, y1, cx } = S, l = x1 - x0, BRONZE = ['#1c3a3c', '#3f7468', '#8cc4a8'], EAU = ['#2c5a8c', '#5aa0cc', '#d8f6ff'], MARBRE = ['#7a3430', '#bc6454', '#f0a48c'];
const Y0 = 104;

// L'archange de bronze, ailes ouvertes, épée levée, debout sur le démon. (X, Y) : ses pieds.
function archange(t, X, Y) {
  for (const s of [-1, 1]) { // les ailes, trois rangs de plumes
    t.ombre(t.forme().poly([[X + s * 3, Y - 31], [X + s * 10, Y - 42], [X + s * 20, Y - 47], [X + s * 27, Y - 44], [X + s * 25, Y - 30], [X + s * 19, Y - 18], [X + s * 13, Y - 10], [X + s * 6, Y - 16]]), BRONZE, { bas: 1, droite: 2, haut: 2 });
    for (const [a, b, c, d] of [[7, 30, 23, 38], [7, 26, 23, 29], [8, 22, 19, 20], [9, 18, 14, 13]]) t.peint(t.forme().trait(X + s * a, Y - b, X + s * c, Y - d), BRONZE[0]); for (const [a, b] of [[12, 41], [18, 45], [23, 44]]) t.rect(X + s * a, Y - b, 2, 1, '#c8f0d8');
  }
  t.ombre(t.forme().trait(X - 3, Y - 12, X - 6, Y, 4).trait(X + 3, Y - 12, X + 6, Y - 3, 4), BRONZE, { bas: 1, droite: 1 }); t.ombre(t.forme().poly([[X - 7, Y - 11], [X + 7, Y - 11], [X + 5, Y - 19], [X - 5, Y - 19]]), BRONZE, { bas: 1, droite: 2 }); for (let i = -5; i < 6; i += 3) t.rect(X + i, Y - 16, 1, 5, BRONZE[0]); // la jupe de cuir
  t.ombre(t.forme().rect(X - 5, Y - 31, 11, 13).ovale(X + 0.5, Y - 30, 6, 4), BRONZE, { bas: 2, droite: 3, haut: 1 }); t.rect(X - 4, Y - 20, 9, 1, '#e8c060'); t.px(X - 2, Y - 27, '#c8f0d8'); t.px(X + 2, Y - 27, '#c8f0d8');
  t.ombre(t.forme().ovale(X + 0.5, Y - 37, 4, 4.6), BRONZE, { bas: 1, droite: 2, haut: 1 }); t.ombre(t.forme().poly([[X - 4, Y - 38], [X + 5, Y - 38], [X + 3, Y - 43], [X - 2, Y - 43]]).rect(X, Y - 46, 1, 4), ['#8a5c14', '#dca83c', '#fff0b0'], { bas: 1, droite: 1 }); t.px(X - 1, Y - 36, BRONZE[0]); t.px(X + 2, Y - 36, BRONZE[0]);
  t.ombre(t.forme().trait(X + 5, Y - 30, X + 11, Y - 37, 3), BRONZE); t.ombre(t.forme().trait(X - 5, Y - 29, X - 11, Y - 24, 3), BRONZE); // un bras levé, l'autre tendu
  for (let i = 0; i < 17; i++) { const a = X + 11 + Math.round(Math.sin(i * 0.9) * 1.1); t.rect(a, Y - 40 - i, 2, 1, i % 2 ? '#fff6c8' : '#ffd870'); } t.rect(X + 8, Y - 40, 8, 1, '#dca83c'); t.rect(X + 11, Y - 39, 2, 3, '#8a5c14');
}
// Le démon vaincu, étalé sur son rocher.
function demon(t, X, Y) { const D = ['#24262e', '#4a5058', '#848c94']; t.ombre(t.forme().poly([[X - 30, Y + 18], [X - 22, Y + 4], [X - 10, Y - 2], [X + 8, Y], [X + 22, Y + 5], [X + 30, Y + 18]]), ['#54495a', '#81748a', '#b4a6b6'], { bas: 3, droite: 3, haut: 2 }); for (const [a, b, c] of [[-18, 8, 7], [-4, 5, 9], [10, 9, 8]]) t.peint(t.forme().trait(X + a, Y + b, X + a + c, Y + b + 4), '#54495a'); t.ombre(t.forme().trait(X - 18, Y + 2, X + 12, Y - 1, 5).trait(X + 10, Y, X + 22, Y + 6, 3).trait(X - 6, Y + 1, X - 12, Y + 9, 3), D, { bas: 1, droite: 1 }); t.ombre(t.forme().ovale(X - 20, Y, 5, 4), D, { bas: 1 }); t.rect(X - 24, Y - 6, 2, 3, D[2]); t.rect(X - 18, Y - 6, 2, 3, D[2]); t.px(X - 22, Y, '#ff9a5a'); t.px(X - 19, Y, '#ff9a5a'); t.peint(t.forme().trait(X + 22, Y + 6, X + 28, Y + 1).trait(X + 28, Y + 1, X + 26, Y - 4), D[1]); t.rect(X + 24, Y - 6, 4, 2, D[1]); }
// Une chimère ailée, assise, qui crache un filet d'eau vers le bassin. s : -1 regarde à droite.
function chimere(t, X, Y, s) {
  t.ombre(t.forme().rect(X - 13, Y - 4, 26, 9), PIERRE, { bas: 2, droite: 2, haut: 1 }); const q = (a, b) => [X + s * a, Y + b];
  t.ombre(t.forme().poly([q(3, -13), q(8, -30), q(15, -34), q(16, -22), q(10, -9)]), BRONZE, { bas: 1, droite: 2 }); for (const [a, b] of [[8, 14], [10, 12]]) t.peint(t.forme().trait(...q(a, -a - 6), ...q(b + 1, -b - 14)), BRONZE[0]);
  t.ombre(t.forme().ovale(...q(4, -9), 9, 7).trait(...q(-3, -8), ...q(-5, -4), 4).trait(...q(9, -4), ...q(3, -3), 3).trait(...q(-1, -12), ...q(-4, -20), 5), BRONZE, { bas: 2, droite: 2, haut: 1 }); t.ombre(t.forme().ovale(...q(-6, -21), 5, 4.4).rect(X + s * -11 - 2, Y - 22, 5, 4), BRONZE, { bas: 1, droite: 1, haut: 1 }); t.ombre(t.forme().poly([q(-4, -24), q(-1, -31), q(0, -23)]), BRONZE); t.px(...q(-7, -22), '#ffe08a'); t.peint(t.forme().trait(...q(12, -6), ...q(18, -12), 2).trait(...q(18, -12), ...q(15, -17), 1), BRONZE[1]);
  for (let i = 0; i < 15; i++) { const a = -(12 + i), b = -20 + i * i * 0.085; t.rect(X + s * a, Y + b | 0, 1, 3, i % 3 ? '#a8e4f8' : '#ffffff'); }
}
export function saintMichel() {
  const t = new Toile(L, H); paves(t, x0, Y0, l, y1 - Y0, ['#4c4860', '#7a7690', '#a4a0b8'], hasard(13));
  murs(t, { dessus: NUIT, plinthe: ['#4a4450', '#8a8288', '#c8bebc'], cote: ['#8a7664', '#b8a080'], face: (t, x, y, a, b) => {
    cielSoir(t, x, y, a, b, { n: 40, nuages: [[160, 26, 30], [356, 30, 34]] }); haussmann(t, x, 20, 128, Y0, { rdc: 38, toit: 14, cheminees: [0.2, 0.7] }); haussmann(t, x1 - 128, 22, 128, Y0, { rdc: 38, toit: 14, p: ['#a8866e', '#e6cdb0', '#fff0d4'], al: hasard(57), cheminees: [0.34, 0.82] });
    devanture(t, 34, Y0 - 38, 126, 38, { c: ['#5a3420', '#8e5a38', '#c89060'], nom: 'Crêperie', ou: 0.37, store: ['#ffb84a', '#fff2d4', '#ffffff'], porte: 18, vitrine: (t, X, Y, w, b) => { t.rect(X, Y + b - 5, w, 5, '#8a5030'); t.rect(X, Y + b - 5, w, 1, '#e8b078'); for (let i = 6; i < w - 8; i += 16) { t.ombre(t.forme().ovale(X + i + 4, Y + b - 6, 6, 2), ['#a8641c', '#e8b060', '#ffe0a0'], { bas: 1 }); t.ombre(t.forme().ovale(X + i + 4, Y + b - 9, 2.6, 2), ['#6a2c1c', '#b0503c', '#ff9a78'], { bas: 0 }); } } });
    // le cinéma, ses ampoules et son affiche
    angle(t, x1 - 28, Y0 - 38, 30, 38, { p: ['#a8866e', '#e6cdb0', '#fff0d4'] }); devanture(t, x1 - 126, Y0 - 38, 98, 38, { c: ['#3c1440', '#6a2c6c', '#a860a4'], nom: 'Cinéma', ou: 0.73, encre: '#fff2b0', porte: 26, vitrine: (t, X, Y, w, b) => { t.rect(X, Y, w, b, '#2a1430'); [['#ff8a9a', '#7a2c4a'], ['#8ad0ff', '#2c4a7a']].forEach(([a, c], i) => { const A = X + 5 + i * 30; t.rect(A - 1, Y + 1, 24, b - 3, '#e8c060'); t.rect(A, Y + 2, 22, b - 5, c); t.peint(t.forme().ovale(A + 11, Y + 9, i === 1 ? 4 : 6, i === 1 ? 6 : 4.6), a); t.rect(A + 3, Y + b - 7, 16, 2, '#fff8e8'); }); } }); for (let i = 0; i < 24; i++) { t.rect(x1 - 124 + i * 4, Y0 - 25, 2, 2, i % 2 ? '#fff6c8' : '#ffb84a'); }
    rogne(t, NUIT, Y0);
  } }, { ...S, y0: Y0 });
  // le trottoir au pied des façades, et la lumière des vitrines
  t.rect(x0, Y0, l, 16, '#8e8894'); grain(t, x0, Y0, l, 16, ['#7c7684', '#a49eaa'], 420); t.rect(x0, Y0 + 16, l, 3, '#bcb4bc'); t.rect(x0, Y0 + 16, l, 1, '#dcd4d8'); t.rect(x0, Y0 + 19, l, 2, '#2c2a40'); for (let j = 0; j < 7; j++) t.rect(x0, Y0 + j, l, 1, `#160c20${['66', '55', '44', '33', '22', '18', '10'][j]}`); flaque(t, 40, Y0 + 1, 96, 56, '#ffc070', 0.5); flaque(t, 372, Y0 + 1, 98, 56, '#e0a0e8', 0.42);
  // ---------- la fontaine ----------
  const a0 = 171, w = 172, corniche = (x, y, l2, h) => { t.ombre(t.forme().rect(x, y, l2, h), PIERRE, { bas: 1, droite: 2, haut: 1 }); for (let i = 3; i < l2 - 3; i += 5) t.rect(x + i, y + h, 2, 1, PIERRE[0]); };
  t.ombre(t.forme().rect(a0, 24, w, 92), PIERRE, { bas: 0, droite: 5, haut: 1, gauche: 2 }); for (let y = 32; y < 112; y += 8) for (let x = a0 + 2 + (y / 8 % 2) * 7; x < a0 + w - 4; x += 14) t.rect(x, y, 1, 7, melange(PIERRE[1], PIERRE[0], 0.35)); for (let y = 31; y < 112; y += 8) t.rect(a0 + 2, y, w - 6, 1, melange(PIERRE[1], PIERRE[0], 0.35));
  t.ombre(t.forme().rect(206, 7, 102, 14).poly([[214, 7], [300, 7], [286, 1], [228, 1]]), PIERRE, { bas: 0, droite: 3, haut: 1 }); t.rect(222, 9, 70, 9, '#b89c78'); t.rect(222, 9, 70, 1, PIERRE[0]); for (let i = 0; i < 5; i++) t.rect(228 + i * 12, 12, 8, 1, '#7a6048'); for (let i = 0; i < 4; i++) t.rect(233 + i * 13, 15, 8, 1, '#7a6048'); corniche(166, 19, 182, 5);
  for (const X of [178, 336]) { t.ombre(t.forme().ovale(X, 11, 5, 5).poly([[X - 4, 15], [X + 4, 15], [X + 6, 19], [X - 6, 19]]), BRONZE, { bas: 1, droite: 2 }); t.ombre(t.forme().ovale(X, 4, 2.6, 3), OR, { bas: 1 }); } // deux flammes de bronze
  for (const X of [178, 200, 304, 326]) { t.ombre(t.forme().rect(X - 1, 47, 13, 47), melangeTons(), { bas: 0 }); t.ombre(t.forme().rect(X, 47, 11, 45), MARBRE, { bas: 0, droite: 3, gauche: 1 }); for (let i = 0; i < 6; i++) t.px(X + 2 + (i * 5) % 7, 50 + i * 7, MARBRE[2]); corniche(X - 2, 43, 15, 4); t.ombre(t.forme().rect(X - 2, 91, 15, 5), PIERRE, { bas: 1, droite: 2 }); // une Vertu au-dessus de chaque colonne
    t.ombre(t.forme().poly([[X + 2, 42], [X + 9, 42], [X + 8, 32], [X + 3, 32]]), BRONZE, { bas: 0, droite: 2 }); t.ombre(t.forme().ovale(X + 5.5, 29.5, 2.4, 2.8), BRONZE, { bas: 0, droite: 1 }); }
  const niche = t.forme().rect(219, 52, 76, 60).ovale(257, 53, 38, 27); t.peint(niche, PIERRE[2]); const creux = t.forme().rect(223, 52, 68, 60).ovale(257, 54, 34, 24); t.peint(creux, (x, y) => melange('#2e2644', '#a87c78', Math.max(0, Math.min(1, (y - 34 + (trame(x, y) - 0.5) * 9) / 66)))); t.peint(creux.copie().si((x, y) => !creux.a(x - 4, y - 3), 0), '#1c162e'); for (let a = 20; a < 170; a += 14) t.rect(257 + Math.cos(a / 57.3) * 36 - 1, 53 - Math.sin(a / 57.3) * 25.5 - 1, 2, 2, PIERRE[0]);
  lumiere(t, 257, 84, 40, 34, '#ffd890', 0.36, 5); demon(t, 257, 80); archange(t, 257, 80);
  // la cascade : quatre bassins de plus en plus larges
  [[96, 30], [103, 42], [111, 55], [121, 72]].forEach(([y, r], k) => { t.ombre(t.forme().ovale(cx, y, r + 4, 6.5, 3), PIERRE, { bas: 3, droite: 2, haut: 1 }); t.peint(t.forme().ovale(cx, y - 1, r, 4, 3), EAU[1]); t.peint(t.forme().ovale(cx, y - 2.4, r - 3, 1.6, 3), EAU[0]); const al = hasard(k + 3); for (let i = -r + 5; i < r - 5; i += 6) t.rect(cx + i, y - 1 + (al() * 2 | 0), 3 + al() * 3 | 0, 1, EAU[2]); if (k < 3) for (let i = -r + 6; i < r - 5; i += 3) if (al() < 0.8) t.rect(cx + i, y + 2, 1 + (al() < 0.4), 5 + al() * 2 | 0, al() < 0.5 ? '#e8fbffdd' : '#8accec'); });
  chimere(t, 180, 118, -1); chimere(t, 334, 118, 1); t.ombre(t.forme().rect(162, 125, 190, 7).ovale(cx, 128, 95, 7, 4), PIERRE, { bas: 3, droite: 2, haut: 1 }); t.rect(166, 126, 182, 1, '#ffffff66'); t.peint(t.forme().ovale(cx, 136, 100, 4), '#160c2055'); for (const [X, k] of [[214, 1], [304, 2], [250, 3], [282, 4]]) t.rect(X, 127 + (k % 2), 2, 1, '#ffd070'); // des pièces, pour les vœux
  lumiere(t, cx, 112, 96, 30, '#a8ecff', 0.3, 5);
  for (const X of [130, 384]) { candelabre(t, X, 139, 80, { bras: true }); lumiere(t, X, 146, 52, 20, '#ffd890', 0.42); } for (const X of [62, 452]) colleBas(t, platane(), X, 272);
  feuilles(t, x0 + 6, Y0 + 40, l - 16, y1 - Y0 - 48, 40, hasard(21)); lumiere(t, cx, 210, 200, 90, '#ffb890', 0.24); vignette(t, '#0c0e20', 0.55); return t;
}
const melangeTons = () => PIERRE.map((c) => melange(c, '#3a2030', 0.25));
