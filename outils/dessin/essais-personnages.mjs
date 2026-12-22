// Propositions de personnages (planche de choix). Les versions retenues iront dans personnages.mjs.
import { Toile, hasard } from './toile.mjs';

import { C } from './couleurs.mjs';
const L = 48, H = 62;
const neuf = () => new Toile(L, H);
const raie = (o, x) => o.haut + (Math.abs(x + 0.5 - 24) / 12) ** o.courbe * o.chute;

function visage(t, o) {
  const tete = t.forme().ovale(24, 22, o.rx ?? 15, 14, 2.4);
  if (o.oreilles) {
    const or = t.forme().ovale(10.5, 27, 2.6, 3.4).ovale(37.5, 27, 2.6, 3.4);
    t.ombre(or, C.peau); t.px(10, 27, C.peau[0]); t.px(37, 27, C.peau[0]);
  }
  t.ombre(tete, o.cheveux, { bas: 3, droite: 3, haut: 2, gauche: 1 });
  const peau = t.forme().ovale(24, 25.5, o.fx ?? 12.5, o.fy ?? 11.5, 2.5);
  peau.si((x, y) => y < raie(o, x), 0);
  t.ombre(peau, C.peau, { bas: 2, droite: 1, haut: 0, gauche: 1 });
  // ombre portée des cheveux sur le front
  t.peint(t.forme().si((x, y) => peau.a(x, y) && !peau.a(x, y - 1)), C.peau[0]);
  return { tete, peau };
}
const meches = (t, tete, peau, c, pts) => pts.forEach(([x0, y0, x1, y1]) => t.peint(t.forme().trait(x0, y0, x1, y1).dans(tete).sauf(peau), c));
const joues = (t, y = 31) => { for (const x of [14, 15, 16, 31, 32, 33]) { t.px(x, y, C.joue + 'aa'); if (x % 2) t.px(x, y + 1, C.joue + '66'); } };

const YEUX = {
  brillants: (t, y) => {
    const g = ['.KKKK.', 'KKBBKK', 'KWWBBK', 'KWWPPK', 'KBPPBK', 'KBBBCK', '.KCCK.'], k = { K: C.trait, B: C.bleu, W: '#ffffff', P: '#1d2f45', C: C.bleuC };
    t.texte(15, y, g, k); t.texte(27, y, g, k); t.px(14, y, C.trait); t.px(33, y, C.trait);
  },
  naturels: (t, y) => {
    const g = ['KKKKKK', 'KWBPBW', '.WBPBW', '.WCBCW', '..SSS.'], k = { K: C.trait, B: C.bleu, W: '#ffffff', P: '#1d2f45', C: C.bleuC, S: C.peau[0] };
    t.texte(15, y + 1, g, k); t.texte(27, y + 1, g.map((l) => [...l].reverse().join('')), k); t.px(14, y, C.trait); t.px(33, y, C.trait);
  },
  etranges: (t, y) => {
    const g = ['.KKKKK.', 'KKKKKKK', 'KWWKKKK', 'KWWKKKK', 'KKKKKBK', 'KKKBBCK', '.KBCCK.'], k = { K: '#1b1420', W: '#ffffff', B: '#3c6f8f', C: C.bleuC };
    t.texte(14, y, g, k); t.texte(27, y, g, k);
  },
};
const sourcils = (t, y, c, l = 6) => { for (let i = 0; i < l; i++) { const d = i === 0 ? 1 : i === l - 1 ? 1 : 0; t.px(19 - i, y + d, c); t.px(28 + i, y + d, c); if (i < l - 1) { t.px(19 - i, y + 1, c); t.px(28 + i, y + 1, c); } } };
const sourire = (t, y, l = 2) => { t.rect(24 - l, y + 1, l * 2, 1, C.bouche); t.px(23 - l, y, C.bouche); t.px(24 + l, y, C.bouche); };
const nez = (t, y) => { t.px(23, y, C.peau[0]); t.px(24, y, C.peau[0]); };

function jambes(t, y, peau, chaussure, ecart = 3) {
  const a = t.forme().rect(24 - ecart - 3, y, 4, 7).rect(24 + ecart - 1, y, 4, 7); t.ombre(a, peau, { bas: 0, droite: 1, haut: 0 });
  const s = t.forme().ovale(24 - ecart - 1.5, y + 7, 3.4, 2.2, 3).ovale(24 + ecart + 1.5, y + 7, 3.4, 2.2, 3); t.ombre(s, chaussure, { bas: 1, droite: 1 });
}
function bras(t, manche, long = 5, ecart = 9.5) {
  const b = t.forme().trait(24 - ecart, 40, 24 - ecart - 1, 47, 3).trait(24 + ecart, 40, 24 + ecart + 1, 47, 3); t.ombre(b, C.peau, { bas: 1, droite: 1, haut: 0 });
  const m = t.forme().trait(24 - ecart + 1, 38, 24 - ecart, 38 + long, 4).trait(24 + ecart - 1, 38, 24 + ecart, 38 + long, 4); t.ombre(m, manche, { bas: 1, droite: 1 });
}
const sangle = (t, c, x0, y0, x1, y1) => t.peint(t.forme().trait(x0, y0, x1, y1, 2), c);

// ---------- LILA ----------
export function lila(n) {
  const t = neuf(), o = { cheveux: C.cheveuxL, haut: 11.5, courbe: 1.35, chute: 13, oreilles: n !== 2 };
  if (n === 1) t.ombre(t.forme().ovale(36, 37, 4, 7).ovale(38, 43, 2.5, 5), C.cheveuxL);            // queue de cheval basse
  if (n === 2) t.ombre(t.forme().ovale(24, 28, 16.5, 18, 3).si((x, y) => y > 44 + ((x * 7) % 3), 0), C.cheveuxL, { bas: 3, droite: 3 }); // cheveux longs
  if (n === 3) { t.ombre(t.forme().ovale(24, 6.5, 6, 4), C.cheveuxL); }                               // chignon haut
  jambes(t, 50, n === 2 ? C.jean : C.peau, C.tee);
  if (n === 1) {
    t.ombre(t.forme().poly([[18, 35], [30, 35], [32, 43], [16, 43]]), C.tee);
    const robe = t.forme().poly([[18, 39], [30, 39], [31, 43], [35, 53], [13, 53], [17, 43]]); t.ombre(robe, C.marine);
    sangle(t, C.marine[1], 18, 36, 18, 39); sangle(t, C.marine[1], 29, 36, 29, 39);
    [[18, 45], [22, 42], [27, 44], [20, 49], [25, 48], [30, 50], [16, 51], [23, 52], [28, 41], [31, 47]].forEach(([x, y]) => t.px(x, y, '#d8cfe0'));
    bras(t, C.tee, 3);
    sangle(t, C.creme[1], 29, 36, 18, 46); t.ombre(t.forme().ovale(14.5, 48, 4.5, 3.6, 2.6), C.creme);
  } else if (n === 2) {
    t.ombre(t.forme().poly([[18, 35], [30, 35], [31, 47], [17, 47]]), C.tee); t.ombre(t.forme().rect(17, 46, 14, 6), C.jean, { haut: 0 });
    t.rect(23, 49, 2, 3, C.jean[0]); bras(t, C.tee, 3);
    sangle(t, C.creme[1], 28, 36, 19, 45); t.ombre(t.forme().ovale(16, 47, 5, 3.8, 2.6), C.creme);
    // mèches longues devant les épaules
    t.ombre(t.forme().ovale(10, 36, 3, 9).ovale(38, 36, 3, 9), C.cheveuxL, { bas: 2, droite: 1 });
  } else {
    t.ombre(t.forme().poly([[18, 35], [30, 35], [31, 46], [17, 46]]), C.noir); t.rect(19, 35, 10, 2, C.noir[2]);
    const p = t.forme().poly([[17, 45], [31, 45], [33, 56], [25, 56], [24, 50], [23, 56], [15, 56]]); t.ombre(p, ['#1c2433', '#303b4f', '#4a586f']);
    t.peint(p.copie().si((x, y) => !(x % 4 === 1 || y % 4 === 1), 0), '#556480aa');
    bras(t, C.noir, 7); t.ombre(t.forme().ovale(19, 57.5, 3.6, 2, 3).ovale(29, 57.5, 3.6, 2, 3), C.tee, { bas: 1, droite: 1 });
  }
  const { tete, peau } = visage(t, o);
  t.peint(t.forme().trait(24, 8, 24, 12).dans(tete), C.cheveuxL[0]);
  meches(t, tete, peau, C.cheveuxL[2], [[21, 10, 14, 16], [18, 10, 12, 17], [27, 10, 33, 15], [30, 11, 35, 17]]);
  meches(t, tete, peau, C.cheveuxL[0], [[22, 12, 14, 19], [26, 12, 34, 19]]);
  if (n !== 2) { t.peint(t.forme().trait(12, 22, 11, 32).trait(36, 22, 36, 31), C.cheveuxL[1]); t.px(12, 33, C.cheveuxL[1]); }
  if (n === 2) t.ombre(t.forme().trait(10, 20, 10, 38, 3).trait(37, 20, 38, 38, 3), C.cheveuxL, { bas: 0, droite: 1, haut: 0 });
  YEUX[['', 'brillants', 'naturels', 'etranges'][n]](t, 24);
  sourcils(t, 20, '#3a2220', n === 2 ? 7 : 6); nez(t, 31); sourire(t, 33, n === 2 ? 3 : 2); joues(t);
  if (n === 3) { // lunettes de soleil écaille sur la tête
    const v = t.forme().ovale(17.5, 13, 6, 3.6, 3).ovale(30.5, 13, 6, 3.6, 3).rect(22, 11, 4, 2); t.ombre(v, C.ecaille, { bas: 1, droite: 1 });
    t.peint(t.forme().ovale(17.5, 13, 4, 2, 3).ovale(30.5, 13, 4, 2, 3), '#6d4a4c'); t.rect(15, 12, 2, 1, '#e9c9b6'); t.rect(28, 12, 2, 1, '#e9c9b6');
  }
  return t.contour(C.trait);
}

// ---------- MAX ----------
export function max(n) {
  const t = neuf(), o = { cheveux: C.cheveuxM, haut: n === 3 ? 13 : 12, courbe: 3.2, chute: 9, oreilles: true, rx: 15, fy: 12 };
  if (n === 1) t.ombre(t.forme().ovale(24, 7.5, 5, 3.6), C.cheveuxM);
  if (n === 2) t.ombre(t.forme().ovale(35, 10, 4.5, 4.5), C.cheveuxM);
  if (n === 3) t.ombre(t.forme().ovale(24, 28, 16.5, 12, 2.6), C.cheveuxM);
  t.ombre(t.forme().ovale(12, 33, 2.4, 4).ovale(36, 33, 2.4, 4), C.cheveuxM, { bas: 1, droite: 1 });
  jambes(t, 50, n === 3 ? C.jean : C.peau, n === 3 ? C.noir : C.tee);
  const haut = n === 2 ? C.creme.map((_, i) => ['#cfc0a8', '#efe5d2', '#fffaf0'][i]) : n === 1 ? C.noir : C.marine;
  t.ombre(t.forme().poly([[16, 35], [32, 35], [34, 47], [14, 47]]), haut);
  t.ombre(t.forme().poly([[14, 46], [34, 46], [34, 53], [25, 53], [24, 50], [23, 53], [14, 53]]), n === 3 ? C.jean : C.gris, { haut: 0 });
  bras(t, haut, n === 3 ? 6 : 4, 11);
  if (n !== 3) { sangle(t, n === 1 ? '#5a586c' : C.noir[1], 30, 36, 17, 45); t.ombre(t.forme().ovale(15, 47, 5, 3.6, 2.6), n === 1 ? ['#3b3a48', '#5d5b6c', '#83819a'] : C.marine); t.rect(14, 47, 2, 2, C.ecaille[2]); }
  else { t.peint(t.forme().trait(21, 36, 21, 41).trait(27, 36, 27, 41), C.creme[1]); t.ombre(t.forme().rect(18, 43, 12, 3), C.marine.slice().reverse()); }
  const { tete, peau } = visage(t, o);
  meches(t, tete, peau, C.cheveuxM[2], [[19, 9, 13, 16], [24, 9, 22, 12], [29, 9, 34, 15]]);
  meches(t, tete, peau, C.cheveuxM[0], [[21, 9, 16, 13], [27, 9, 31, 13]]);
  // bouc et moustache
  const b = t.forme().si((x, y) => peau.a(x, y) && ((y >= 34 && Math.abs(x - 23.5) < 7) || (y >= 31 && (x < 14 || x > 33))));
  if (n !== 3) t.peint(b, (x, y) => ((x * 3 + y * 5) % 4 ? C.barbe[1] : C.barbe[0]));
  t.rect(21, 32, 6, 1, C.barbe[0]);
  t.rect(21, 34, 6, 1, C.bouche); t.px(20, 33, C.bouche); t.px(27, 33, C.bouche); t.rect(21, 33, 6, 1, C.peau[1]);
  if (n === 3) t.rect(22, 36, 4, 1, C.barbe[1]);
  // lunettes rondes noires
  for (const cx of [17.5, 30.5]) {
    const r = t.forme().ovale(cx, 26, 5.2, 4.7, 2.5), i = t.forme().ovale(cx, 26, 4.2, 3.7, 2.5);
    t.peint(i, '#ffffff4d'); t.peint(r.sauf(i), '#16131c');
    if (n === 3) { t.texte(cx - 2.5, 23, ['.KKKK.', 'KWWKKK', 'KWWKKK', 'KKKBBK', '.KBBK.'], { K: '#1b1420', W: '#fff', B: '#8a5a34' }); }
    else if (n === 1) { t.texte(cx - 1.5, 24, ['KKKK', 'KWWK', 'KWBK', 'KBBK', '.KK.'], { K: '#22171c', W: '#fff', B: '#8a5a34' }); }
    else { t.texte(cx - 2.5, 24, ['KKKKKK', '.WKBW.', '.WKKW.', '.WBBW.'], { K: '#22171c', W: '#fff', B: '#8a5a34' }); }
  }
  t.rect(23, 25, 2, 1, '#16131c'); t.rect(10, 25, 2, 1, '#16131c'); t.rect(36, 25, 2, 1, '#16131c');
  t.rect(14, 19, 6, 1, C.cheveuxM[1]); t.rect(28, 19, 6, 1, C.cheveuxM[1]); t.rect(15, 18, 4, 1, C.cheveuxM[1]); t.rect(29, 18, 4, 1, C.cheveuxM[1]); nez(t, 30); joues(t, 31);
  return t.contour(C.trait);
}

// ---------- JC ----------
export function jc() {
  const t = new Toile(112, 104), vert = ['#1f5a36', '#2f8050', '#4fa86c'], g = C.marine, peau = ['#c47862', '#eeb091', '#ffd0b2'];
  const ch = ['#2b2a30', '#4c4a52', '#8d8b94'];
  t.ombre(t.forme().poly([[38, 78], [74, 78], [76, 97], [58, 97], [56, 86], [54, 97], [36, 97]]), ['#4a4538', '#6d6650', '#8d8568']);
  t.ombre(t.forme().ovale(45, 98, 10, 4, 3).ovale(67, 98, 10, 4, 3), C.tee, { bas: 1 });
  t.ombre(t.forme().poly([[30, 46], [82, 46], [84, 66], [78, 84], [34, 84], [28, 66]]), vert, { bas: 3, droite: 3 });
  const doud = t.forme().poly([[30, 45], [45, 45], [49, 84], [32, 84], [27, 64]]).poly([[82, 45], [67, 45], [63, 84], [80, 84], [85, 64]]); t.ombre(doud, g, { bas: 2, droite: 2 });
  for (const y of [52, 59, 66, 73, 80]) t.peint(t.forme().rect(20, y, 72, 1).dans(doud), g[0]);
  for (const y of [53, 60, 67, 74, 81]) t.peint(t.forme().rect(20, y, 72, 1).dans(doud), g[2]);
  t.peint(t.forme().trait(45, 46, 49, 83).trait(67, 46, 63, 83), '#d9dbe6');
  // manches et poings énormes
  t.ombre(t.forme().trait(27, 51, 18, 68, 13).trait(85, 51, 94, 68, 13), vert, { bas: 3, droite: 3 });
  t.ombre(t.forme().rect(10, 70, 16, 4).rect(86, 70, 16, 4), [vert[0], vert[0], vert[1]]);
  t.rect(88, 74, 13, 3, '#37b3b0');
  for (const [cx, s] of [[16, 1], [96, -1]]) {
    t.ombre(t.forme().ovale(cx, 85, 14, 12, 2.7), peau, { bas: 3, droite: 3, haut: 2 });
    for (let i = -1; i <= 2; i++) t.peint(t.forme().trait(cx - 7 + i * 5, 86, cx - 7 + i * 5, 95), peau[0]);
    t.ombre(t.forme().ovale(cx + s * 9, 80, 4.5, 6), peau, { bas: 2, droite: 2 }); t.rect(cx - 9, 84, 17, 1, peau[0]);
  }
  t.ombre(t.forme().ovale(56, 46, 13, 5), [vert[0], vert[0], vert[1]]);
  // tête
  t.ombre(t.forme().ovale(35.5, 29, 4, 5.5).ovale(76.5, 29, 4, 5.5), peau);
  const tete = t.forme().ovale(56, 25, 20, 21, 3); t.ombre(tete, ch, { bas: 3, droite: 3, haut: 1 });
  const f = t.forme().ovale(56, 28, 18.5, 18.5, 3); f.si((x, y) => y < 14 + (Math.abs(x - 55.5) / 18) ** 5 * 9 + ((x * 5) % 3 === 0 ? 1 : 0), 0); t.ombre(f, peau, { bas: 2, droite: 2, haut: 0 });
  const al = hasard(7);
  for (let y = 5; y < 26; y++) for (let x = 34; x < 78; x++) if (tete.a(x, y) && !f.a(x, y) && al() < (x < 40 || x > 71 ? 0.6 : 0.16)) t.px(x, y, '#a9a7b2');
  // barbe poivre et sel
  const bb = t.forme().si((x, y) => f.a(x, y) && (y > 38 || ((x < 41 || x > 70) && y > 29) || (y > 33 && Math.abs(x - 55.5) < 10 && Math.abs(x - 55.5) > 6)));
  t.peint(bb, () => (al() < 0.4 ? '#a7a0a4' : al() < 0.5 ? '#6f666c' : '#8c8288'));
  t.rect(47, 33, 18, 3, '#4f474d'); t.rect(48, 32, 7, 1, '#4f474d'); t.rect(57, 32, 7, 1, '#4f474d');
  t.peint(t.forme().poly([[48, 36], [64, 36], [61, 41], [51, 41]]), '#6b2430'); t.rect(49, 36, 14, 2, '#fff8ee'); for (const x of [52, 56, 60]) t.px(x, 37, '#cfc4c0');
  for (const x of [43, 60]) { t.rect(x, 24, 9, 5, '#ffffff'); t.rect(x + 3, 24, 4, 5, '#5a4a34'); t.rect(x + 4, 25, 2, 2, '#fff'); t.rect(x, 23, 9, 1, C.trait); t.rect(x + 1, 29, 7, 1, peau[0]); }
  t.peint(t.forme().poly([[41, 17], [53, 21], [53, 24], [41, 20]]).poly([[71, 17], [59, 21], [59, 24], [71, 20]]), '#35313a');
  t.ombre(t.forme().ovale(56, 30, 4, 2.6), [peau[0], '#e39c80', peau[2]], { bas: 1, droite: 1 }); t.rect(41, 31, 4, 2, '#e8877a99'); t.rect(67, 31, 4, 2, '#e8877a99');
  // lunettes écaille relevées
  const v = t.forme().ovale(46, 11, 9, 4.6, 4).ovale(66, 11, 9, 4.6, 4).rect(53, 8, 6, 3); t.ombre(v, C.ecaille, { bas: 1, droite: 1 });
  t.peint(t.forme().ovale(46, 11, 7, 2.9, 4).ovale(66, 11, 7, 2.9, 4), '#2c2230'); t.rect(41, 9, 4, 1, '#8d7f98'); t.rect(61, 9, 4, 1, '#8d7f98');
  return t.contour(C.trait);
}

// ---------- CHATS ----------
export function chat(nom) {
  const t = new Toile(34, 30), mi = nom === 'minette';
  const p = mi ? ['#5c5753', '#8b847c', '#b8afa3'] : ['#c46a22', '#ee9a45', '#ffc680'], r = mi ? '#3f3a3a' : '#c9691f', ventre = mi ? '#d8cbb8' : '#ffe2b6';
  const gx = mi ? 9 : 11;
  t.ombre(mi ? t.forme().ovale(28, 17, 4.5, 8).ovale(29, 10, 3.5, 5) : t.forme().trait(27, 24, 31, 17, 3).trait(31, 17, 29, 12, 3), p);
  t.ombre(t.forme().ovale(17, 21, gx, mi ? 7.5 : 8, 2.4), p);
  if (mi) for (let x = 8; x < 27; x += 3) t.px(x, 28, p[1]);
  t.peint(t.forme().ovale(17, 24, 4, 4.5), ventre); t.ombre(t.forme().ovale(13, 27.5, 3, 2).ovale(21, 27.5, 3, 2), [p[0], ventre, '#fff4e0'], { bas: 1, droite: 1 });
  for (const y of [18, 21, 24]) { t.rect(17 - gx + 1, y, 3, 1, r); t.rect(17 + gx - 4, y, 3, 1, r); }
  if (mi) t.ombre(t.forme().ovale(17, 17, 9, 4), [p[1], p[2], '#d6cdbf']);
  t.ombre(t.forme().poly([[7, 10], [8, 1], [15, 6]]).poly([[27, 10], [26, 1], [19, 6]]), p); t.peint(t.forme().poly([[9, 8], [9, 4], [13, 7]]).poly([[25, 8], [25, 4], [21, 7]]), '#f0a79a');
  t.ombre(t.forme().ovale(17, 11.5, mi ? 9.5 : 10.5, 7.5, 2.4), p);
  for (const x of [14, 17, 20]) t.rect(x - (x === 17 ? 0 : 0), 5, 1, 3, r); t.rect(8, 11, 2, 1, r); t.rect(24, 11, 2, 1, r); t.rect(8, 13, 2, 1, r); t.rect(24, 13, 2, 1, r);
  t.peint(t.forme().ovale(17, 15, 4.5, 2.8), ventre);
  if (mi) { for (const x of [11, 20]) { t.rect(x, 9, 4, 4, '#c9cf6a'); t.rect(x + 1, 9, 2, 4, '#1b1420'); t.px(x + 1, 9, '#fff'); t.rect(x, 8, 4, 1, C.trait); } }
  else { for (const x of [11, 20]) { t.rect(x, 10, 4, 3, '#a9bf7a'); t.rect(x + 1, 10, 2, 3, '#1b1420'); t.px(x + 1, 11, '#fff'); t.rect(x - 1, 9, 6, 1, C.trait); } }
  t.rect(16, 13, 2, 1, '#e0716c'); t.rect(16, 14, 2, 1, C.trait); t.rect(14, 15, 2, 1, C.trait); t.rect(18, 15, 2, 1, C.trait);
  return t.contour(C.trait);
}
