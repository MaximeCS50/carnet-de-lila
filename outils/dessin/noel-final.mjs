// Étage 6, les deux grands moments : la balade du 31 sur les quais, et la clairière du Grand Paquet.
import { ciel } from './jour.mjs';
import { eiffel } from './paris.mjs';
import { paquet, guirlande, neige, KRAFT } from './noel.mjs';
import { K, W, NEIGE, NEIGEN, ROUGE, OR, VERT, BLEU, NACRE, VIOLET, LUMIERES, L, H, x0, x1, y1, cx, l, o1, o2, neuve, hasard, Toile, murs, lumiere, melange, trame, bourrelet, sapinSauvage, ligne, boule, etoiles, lune, branche, ruban, cadreNuit, rogneNuit, congeres, refletsSol, papillotes, lampadaire, sucre, finit } from './noel-nuit.mjs';
import { sapinFete, collines } from './noel-dehors.mjs';
import { flaque } from './villes-hk.mjs';
export const HAUT_FINAL = { quai31: 112, clairiere: 104 };

// ---------- Le quai du 31 ----------
export function quai31() {
  const t = neuve(), y0 = HAUT_FINAL.quai31, al = hasard(64); for (let y = 0; y < y1 - y0; y++) for (let x = 0; x < l; x++) { const j = y / 11 | 0, u = (x + (j % 2) * 11) % 22, w = Math.sin(((x + (j % 2) * 11) / 22 | 0) * 12.9 + j * 78.2) * 43758.5, q = w - Math.floor(w); t.px(x0 + x, y0 + y, u === 0 || y % 11 === 0 ? '#1c1c48' : y % 11 === 1 ? '#6468a4' : melange('#383a74', '#50528e', q)); } congeres(t, y0, { e: 18, al: hasard(8) });
  murs(t, ...cadreNuit((_, x, y, a) => {
    ciel(t, x, y, a, 72, ['#04061e', '#0a0e34', '#121650', '#20226a', '#3c2f80', '#6a4894']); etoiles(t, x, y, a, 40, 70, al);
    for (let X = 29; X < 485;) { const w = 16 + al() * 20 | 0, h = 9 + al() * 11 | 0, p = melange('#242052', '#3c3470', al()); t.rect(X, 78 - h, w - 1, h, p); t.rect(X, 77 - h, w - 1, 2, NEIGE[1]); for (let j = 3; j < h; j += 5) for (let i = 2; i + 3 < w; i += 5) if (al() < 0.62) t.rect(X + i, 78 - h + j, 2, 3, al() < 0.8 ? '#ffd078' : '#ff9a6a'); X += w; } eiffel(t, 150, 79, 66, { lueur: 0.5 });
    // la Seine, pleine de lumières
    for (let j = 0; j < 23; j++) for (let X = 29; X < 485; X++) { const q = Math.sin(X / 6 + j * 1.9) + Math.sin(X / 2.6 - j); t.px(X, 78 + j, q > 1.25 ? '#3c4494' : q < -1.2 ? '#080a30' : j < 6 ? '#1a1e5c' : '#12164a'); } for (let i = 0; i < 150; i++) { const X = 32 + al() * 446 | 0; t.rect(X, 80 + al() * 18 | 0, 3 + al() * 6 | 0, 1, ['#ffd078', '#ffb060', '#8a8cf8', '#ff8a8a'][al() * 4 | 0] + 'a0'); } for (let j = 0; j < 19; j += 2) t.rect(150 - 3 - (j % 3) * 2 | 0, 80 + j, 8 + (j % 4) * 2, 1, '#ffc060d0');
    // un bateau illuminé, tout en guirlandes
    t.ombre(t.forme().poly([[196, 84], [286, 84], [278, 94], [206, 94]]), ['#8a90b8', '#e8ecff', W], o2); t.rect(208, 76, 64, 8, '#ffd880'); for (let i = 0; i < 9; i++) t.rect(208 + i * 8, 76, 1, 8, '#5a5478'); t.rect(204, 74, 72, 2, W); t.rect(200, 88, 80, 1, ROUGE[1]); ligne(t, 200, 84, 240, 62, '#5a5478'); ligne(t, 280, 84, 240, 62, '#5a5478'); t.rect(240, 62, 1, 14, '#c0c4e0'); for (let i = 0; i < 10; i++) { const u = i / 9, X = 200 + u * 80, Y = 84 - (1 - Math.abs(u * 2 - 1)) * 22; t.rect(X, Y, 2, 2, LUMIERES[i % 4]); lumiere(t, X + 1, Y + 1, 7, 7, LUMIERES[i % 4], 0.6, 3); } lumiere(t, 240, 82, 60, 18, '#ffd890', 0.4);
    // le pont du métro
    for (let X = 300; X < 485; X++) { const u = (X - 300) % 46; t.rect(X, 58, 1, 5, '#2c3a5c'); t.px(X, 57, NEIGE[2]); t.px(X, 58, NEIGE[1]); if (u < 2 || u > 43) t.rect(X, 63, 1, 22, u < 2 ? '#5a6c90' : '#1c2844'); else if (Math.abs(u - 23) > 15) for (let j = 63; j < 63 + (Math.abs(u - 23) - 15); j++) t.px(X, j, '#3c4c70'); } for (let X = 304; X < 484; X += 46) { t.rect(X - 6, 84, 10, 5, '#4a4a7a'); t.rect(X - 1, 64, 2, 2, '#ffd890'); lumiere(t, X, 66, 14, 14, '#ffd890', 0.5, 3); }
    t.rect(29, 96, 456, 16, '#4c4880'); for (let X = 29; X < 485; X += 26) t.rect(X, 98, 1, 14, '#302c60'); t.rect(29, 104, 456, 1, '#3c3870'); bourrelet(t, 29, 485, 96, 5); { const p = []; for (let i = 0; i <= 60; i++) p.push([30 + i * 7.55, 102 + Math.abs(Math.sin(i / 60 * Math.PI * 9)) * 6]); branche(t, p, { ep: 3, pas: 26, lampes: 11, givre: 0.06 }); } for (const X of [65, 233, 283, 449]) lampadaire(t, X, 111, 60); guirlande(t, 66, 56, 231, 56, 9, 10, { d: 1, lueur: 0.6 }); guirlande(t, 284, 56, 447, 56, 9, 10, { d: 2, lueur: 0.6 }); rogneNuit(t, y0);
  }, y0)); refletsSol(t, y0, [[65, 18, '#ffd890', 110], [104, 14, '#ff7a8a', 60], [150, 26, '#ffc060', 140], [192, 14, '#7ad0ff', 60], [233, 18, '#ffd890', 110], [258, 12, '#fff0c0', 70], [283, 18, '#ffd890', 110], [330, 14, '#9aee8a', 60], [372, 16, '#ffb060', 80], [410, 14, '#ff7a8a', 60], [449, 18, '#ffd890', 110]], 0.6); for (const X of [65, 233, 283, 449]) lumiere(t, X, y0 + 22, 64, 40, '#ffd890', 0.45, 5);
  flaque(t, 108, 228, 34, 8, ['#ffc060', '#ff7a8a', '#ffc060'], '#10123c'); flaque(t, 390, 196, 38, 8, ['#7ad0ff', '#ffd24a', '#9aee8a'], '#10123c'); flaque(t, 330, 258, 30, 7, ['#ff7a8a', '#ffd24a'], '#10123c'); papillotes(t, y0, 90, al); return finit(t, y0, { ombre: '#06082c', force: 0.55, cadre: { boules: [OR, NACRE, BLEU], noeud: OR } });
}
// La rame qui passe sur le pont
export const metroAerien = () => { const t = new Toile(120, 16); for (let i = 0; i < 3; i++) { const X = 1 + i * 40; t.ombre(t.forme().rect(X, 1, 37, 12), ['#8a94a8', '#e8eef4', W], o1); t.rect(X, 8, 37, 2, '#3aa888'); for (let k = 3; k < 32; k += 8) t.rect(X + k, 3, 6, 4, '#ffe08a'); } return t.contour('#1c2038'); };

// ---------- La clairière du Grand Paquet ----------
const CADEAUX = [[ROUGE, OR], [VERT, ROUGE], [OR, ROUGE], [BLEU, NACRE], [KRAFT, VERT], [NACRE, ROUGE], [VIOLET, OR]];
export function clairiere() {
  const t = neuve(), y0 = HAUT_FINAL.clairiere, al = hasard(65); neige(t, x0, y0, l, y1 - y0, { c: ['#5a4aa8', '#8a7cd4', '#d0c0ff'] });
  murs(t, ...cadreNuit((_, x, y, a) => {
    ciel(t, x, y, a, 90, ['#0e0634', '#200c50', '#40186c', '#782884', '#c04890', '#ff8a94']); etoiles(t, x, y, a, 70, 170, al); lune(t, 96, 30, 11); collines(t, 84, 6, 106, ['#4a2c80', '#6e4aa8', '#b894e8'], 2); lumiere(t, cx, 60, 190, 80, '#ffc890', 0.42, 7);
    // le plus grand sapin du monde : on n'en voit que le bas
    sapinSauvage(t, cx, 106, 196, { etages: 5, al: hasard(9) }); for (const [Y, w, d] of [[16, 30, 1], [30, 40, 0], [46, 52, 1], [62, 62, 2], [78, 70, 3], [94, 80, 0]]) guirlande(t, cx - w, Y, cx + w, Y + 2, 8, 7, { fil: '#1c4a38', lueur: 0.7, d }); for (const [X, Y, c, q] of [[232, 30, ROUGE, 5], [278, 34, OR, 5], [256, 42, BLEU, 5], [214, 54, OR, 6], [242, 58, VIOLET, 5], [274, 56, NACRE, 5], [300, 58, ROUGE, 6], [196, 78, ROUGE, 7], [224, 76, NACRE, 5], [250, 78, OR, 6], [280, 80, BLEU, 6], [310, 80, OR, 7], [184, 98, BLEU, 6], [330, 98, VIOLET, 6]]) { boule(t, X, Y, q, c); t.rect(X - 1, Y - q - 2, 3, 2, OR[1]); lumiere(t, X, Y, q * 2.2, q * 2.2, c[2], 0.22, 3); }
    for (const [X, h] of [[44, 82], [88, 66], [130, 74], [384, 74], [428, 66], [470, 84]]) sapinFete(t, X, 105, h, { etages: 5, n: 4, boules: h > 70 });
    // des montagnes de cadeaux de chaque côté
    [[34, 86, 28, 20], [62, 90, 22, 16], [86, 84, 26, 22], [114, 92, 22, 14], [46, 68, 24, 18], [76, 71, 18, 13], [138, 90, 24, 16], [96, 73, 14, 11], [162, 94, 16, 12], [352, 90, 24, 16], [378, 84, 26, 22], [406, 90, 22, 16], [430, 84, 28, 22], [460, 88, 24, 18], [390, 69, 20, 15], [440, 68, 22, 16], [416, 77, 14, 13], [336, 94, 16, 12]].forEach(([X, Y, w, h], i) => paquet(t, X, Y, w, h, ...CADEAUX[i % 7])); for (const X of [174, 340]) sucre(t, X, 106, 40, X < 257 ? 1 : -1); rogneNuit(t, y0, ['#200c50', '#2c1464', '#4c2c8c']);
  }, y0, { m: ['#200c50', '#2c1464', '#4c2c8c'], plinthe: ['#4a2c80', '#c0a8f8', '#f4ecff'], cote: ['#5a3c9c', '#8262c4'] })); bourrelet(t, x0, 220, y0 + 4, 5); bourrelet(t, 294, x1, y0 + 4, 5);
  // au sol, un immense flocon d'or et de glace dessiné dans la neige
  const f = t.forme(), Y = 200, cercle = t.forme().ovale(cx, Y, 172, 72).sauf(t.forme().ovale(cx, Y, 168, 69.4)).ovale(cx, Y, 160, 65).sauf(t.forme().ovale(cx, Y, 159, 64)); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, p = (r, d = 0) => [cx + Math.cos(a + d) * r * 1.44, Y + Math.sin(a + d) * r * 0.62]; f.trait(...p(0), ...p(100), 4); for (const [r, n] of [[36, 0.4], [60, 0.28], [82, 0.18]]) for (const s of [-1, 1]) f.trait(...p(r), ...p(r + 18, s * n), 3); } t.peint(cercle.dans(t.forme().rect(x0, y0 + 6, l, H)), '#ffe0a0'); t.peint(f, (x, y) => (f.a(x, y - 2) ? '#a894ec' : '#c8b8f8')); t.peint(t.forme().si((x, y) => !f.a(x, y) && f.a(x, y - 2), 0), '#5444a4');
  refletsSol(t, y0 + 4, [[70, 24, '#ff6a7a', 60], [110, 20, '#ffd24a', 50], [196, 20, '#9aee8a', 70], [230, 18, '#ffd24a', 90], [257, 22, '#fff0c0', 110], [284, 18, '#ff6a7a', 90], [318, 20, '#7ad0ff', 70], [404, 20, '#ffd24a', 50], [446, 24, '#c09aff', 60]], 0.45); for (const [X, Y2, c] of [[86, 150, '#ff6a7a'], [428, 150, '#ffd24a'], [86, 262, '#6ad0ff'], [428, 262, '#8ae07a']]) lumiere(t, X, Y2, 80, 40, c, 0.26, 5); lumiere(t, cx, 180, 200, 100, '#ffe8c0', 0.32, 6); return finit(t, y0, { ombre: '#180638', force: 0.6, cadre: { boules: [ROUGE, OR, VIOLET] } });
}
export const FINAL_NOEL = { quai31, clairiere };
