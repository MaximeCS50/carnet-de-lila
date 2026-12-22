// Lila et Max, ados et adultes : têtes (3 directions x 5 expressions) et corps (3 directions x 5 poses).
import { Toile } from './toile.mjs';
import { C } from './couleurs.mjs';

const L = 48, H = 62, COU = 33; // la tête occupe y 0-45, le corps commence à y = 33
export const DIRS = ['bas', 'cote', 'haut'];
export const EXPR = ['normal', 'bisou', 'mal', 'joie', 'cligne'];
const VERT = { G: '#5d9c56', g: '#a9d884', P: '#1c2a1c', W: '#ffffff', K: '#22171c' };
const BLEU = { K: '#1b1420', W: '#ffffff', B: '#3c6f8f', C: C.bleuC };

// ---------- Têtes ----------
function chevelure(t, q, dir) {
  const c = q.qui === 'lila' ? C.cheveuxL : C.cheveuxM, d = dir === 'cote' ? -3 : 0;
  if (q.qui === 'lila' && q.ado) t.ombre(t.forme().ovale(24 + d, 27, 16, 17, 3).si((x, y) => y > 41 + ((x * 7) % 3) || (dir !== 'haut' && y > 34 && (dir === 'cote' ? x > 20 : Math.abs(x - 23.5) < 10)), 0), c, { bas: 3, droite: 3 });
  if (q.qui === 'lila' && !q.ado) t.ombre(t.forme().ovale(24 + d, 6.5, 6, 4), c);
  if (q.qui === 'max' && !q.ado) {
    t.ombre(t.forme().ovale(dir === 'cote' ? 14 : 29, 7.5, 4.6, 3.8), c);
    t.ombre(t.forme().ovale(12 + d, 33, 2.4, 4).ovale(36 + d, 33, 2.4, 4), c, { bas: 1, droite: 1 });
  }
  return c;
}
// Les boucles de Max ado : une couronne de petites bosses.
const boucles = (t) => { const f = t.forme().ovale(24, 21, 14, 13, 2.3); for (let i = 0; i < 11; i++) { const a = Math.PI * (0.9 + (i / 10) * 1.2); f.ovale(24 + Math.cos(a) * 13.5, 20.5 + Math.sin(a) * 12, i % 2 ? 3.6 : 2.6, i % 2 ? 3.6 : 2.6); } return f.ovale(9.5, 27, 2.4, 3).ovale(38.5, 27, 2.4, 3).ovale(8, 30, 1.6, 1.6).ovale(40, 30, 1.6, 1.6); };
const frise = (t, dans, c, bas = 24) => { for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { const x = 8 + i * 6 + (r % 2) * 3, y = 7 + r * 5 - Math.round(i * 0.6) + (r % 2); if (y > bas || !dans.a(x, y) || !dans.a(x + 4, y + 3)) continue; t.texte(x, y, ['.LLL.', 'L..SL', 'L.L.S', '.SSS.'], { L: c[2], S: c[0] }); } };

function yeuxLila(t, e, dir) {
  const xs = dir === 'cote' ? [20, 31] : [14, 27], k = BLEU;
  if (e === 'mal') { t.texte(xs[0], 25, ['K....', '.KK..', '...KK', '.KK..', 'K....'], k); t.texte(xs[1] + 1, 25, ['....K', '..KK.', 'KK...', '..KK.', '....K'], k); return; }
  if (e === 'joie') { for (const x of xs) t.texte(x, 26, ['..KKK..', '.K...K.', 'K.....K'], k); return; }
  if (e === 'cligne') { for (const x of xs) t.texte(x, 28, ['K.....K', '.KKKKK.'], k); return; }
  const g = ['.KKKKK.', 'KKKKKKK', 'KWWKKKK', 'KWWKKKK', 'KKKKKBK', 'KKKBBCK', '.KBCCK.'];
  t.texte(xs[0], 24, g, k); t.texte(xs[1], 24, dir === 'cote' ? g.map((l) => l.slice(0, 6)) : g, k);
}
function yeuxMax(t, e, dir) {
  const cs = dir === 'cote' ? [23.5, 34] : [17.5, 30.5];
  cs.forEach((cx, i) => {
    const rx = dir === 'cote' && i ? 4.2 : 5.2, r = t.forme().ovale(cx, 26, rx, 4.9, 2.5), v = t.forme().ovale(cx, 26, rx - 1, 3.9, 2.5);
    t.peint(v, '#ffffff4d'); t.peint(r.sauf(v), '#16131c');
    if (e === 'mal') t.texte(cx - 1.5, 24, i ? ['..K', 'KK.', '..K'] : ['K..', '.KK', 'K..'], VERT);
    else if (e === 'joie') t.texte(cx - 2.5, 24, ['.KKK.', 'K...K'], VERT);
    else if (e === 'cligne') t.texte(cx - 2.5, 26, ['KKKKK'], VERT);
    else t.texte(cx - 2.5, 23, ['.KKK.', 'KWWGK', 'KWPGK', 'KGPgK', '.KgK.'], VERT);
  });
  t.rect(dir === 'cote' ? 29 : 23, 25, dir === 'cote' ? 1 : 2, 1, '#16131c'); t.rect(dir === 'cote' ? 16 : 10, 25, 2, 1, '#16131c'); if (dir === 'bas') t.rect(36, 25, 2, 1, '#16131c');
}
function bouche(t, e, cx, y) {
  if (e === 'bisou') { t.rect(cx - 1, y - 1, 2, 3, '#e0566e'); t.px(cx - 2, y, '#c4445c'); t.px(cx + 1, y, '#ff8a9c'); }
  else if (e === 'mal') { t.rect(cx - 2, y, 4, 2, '#7a2436'); t.px(cx - 3, y + 1, C.bouche); t.px(cx + 2, y + 1, C.bouche); }
  else if (e === 'joie') { t.rect(cx - 3, y - 1, 6, 1, C.bouche); t.rect(cx - 2, y, 4, 2, '#8a2c3e'); t.rect(cx - 1, y + 1, 2, 1, '#f08a94'); }
  else { t.rect(cx - 2, y, 4, 1, C.bouche); t.px(cx - 3, y - 1, C.bouche); t.px(cx + 2, y - 1, C.bouche); }
}

export function tete(q, dir = 'bas', e = 'normal') {
  const t = new Toile(L, 46), lila = q.qui === 'lila', c = chevelure(t, q, dir), cote = dir === 'cote', dos = dir === 'haut';
  const oreilles = !(q.ado); // cachées par les cheveux chez les ados
  if (oreilles && !cote) t.ombre(t.forme().ovale(10.5, 27, 2.6, 3.4).ovale(37.5, 27, 2.6, 3.4), C.peau);
  const crane = !lila && q.ado ? boucles(t) : t.forme().ovale(24, 22, 15, 14, 2.4);
  t.ombre(crane, c, { bas: 3, droite: 3, haut: 2 });
  if (dos) {
    if (lila && q.ado) { t.ombre(t.forme().ovale(24, 25, 15.5, 18, 3).si((x, y) => y > 42 + ((x * 5) % 3) || y < 12, 0), c, { bas: 3, droite: 3, haut: 0 }); t.peint(t.forme().trait(18, 14, 16, 38).trait(30, 14, 32, 38), c[0]); t.peint(t.forme().trait(14, 14, 12, 26).trait(23, 12, 22, 30), c[2]); }
    else if (!lila && q.ado) frise(t, crane, c, 34);
    else { t.peint(t.forme().trait(13, 28, 22, 10).trait(35, 28, 27, 10).trait(24, 32, 24, 14), c[0]); t.peint(t.forme().trait(16, 26, 22, 12), c[2]); t.ombre(t.forme().ovale(24, lila ? 8 : 12, lila ? 6.5 : 5.2, lila ? 5 : 4.4), c); }
    return t.contour(C.trait);
  }
  const fx = cote ? 28 : 24, peau = t.forme().ovale(fx, 25.5, cote ? 11 : 12.5, lila ? 11.5 : 12, 2.5);
  const ligne = (x) => {
    const d = x + 0.5 - fx;
    if (lila && q.ado) return d < 7 ? 11.5 + 11 * ((7 - d) / 19) ** 0.75 : 11.5 + 9 * ((d - 7) / 6) ** 1.6;   // la mèche balayée
    if (lila) return 11.5 + (Math.abs(d) / 12) ** 1.35 * 13;
    if (q.ado) return (d < 8 ? 13 + (8 - d) * 0.42 : 13 + (d - 8) * 2) + [0, 1, 2, 1][x & 3];   // la frange frisée
    return 12 + (Math.abs(d) / 12) ** 3.2 * 9;
  };
  peau.si((x, y) => y < ligne(x), 0);
  t.ombre(peau, C.peau, { bas: 2, droite: 1, haut: 0 });
  t.peint(t.forme().si((x, y) => peau.a(x, y) && !peau.a(x, y - 1)), C.peau[0]);
  if (cote && oreilles) { t.ombre(t.forme().ovale(15.5, 27, 2.6, 3.4), C.peau); t.px(15, 27, C.peau[0]); }
  // mèches et reflets
  const m = (col, ...p) => p.forEach(([a, b, x, y]) => t.peint(t.forme().trait(a, b, x, y).dans(crane).sauf(peau), col));
  if (lila && q.ado) {
    const o = fx - 24; m(c[2], [28 + o, 9, 15 + o, 15], [30 + o, 11, 18 + o, 16], [34 + o, 11, 37 + o, 18]); m(c[0], [30 + o, 10, 14 + o, 19], [31 + o, 9, 31 + o, 12]);
    if (cote) t.ombre(t.forme().ovale(14, 31, 5, 12, 3).si((x, y) => y > 41, 0), c, { bas: 2, droite: 2, haut: 0 });
    else { t.ombre(t.forme().trait(10, 18, 9, 39, 4).trait(37, 18, 38, 39, 4), c, { bas: 0, droite: 1, haut: 0 }); }
  } else if (lila) {
    const o = fx - 24; m(c[0], [24 + o, 8, 24 + o, 12], [22 + o, 12, 14 + o, 19], [26 + o, 12, 34 + o, 19]); m(c[2], [21 + o, 10, 14 + o, 16], [18 + o, 10, 12 + o, 17], [27 + o, 10, 33 + o, 15]);
    t.peint(t.forme().trait(cote ? 18 : 12, 22, cote ? 17 : 11, 32), c[1]); if (!cote) t.peint(t.forme().trait(36, 22, 36, 31), c[1]);
  } else if (q.ado) frise(t, crane.copie().sauf(peau), c);
  else { m(c[2], [19, 9, 13, 16], [24, 9, 22, 12], [29, 9, 34, 15]); m(c[0], [21, 9, 16, 13], [27, 9, 31, 13]); }
  // visage
  const cx = cote ? 30 : 24;
  if (lila) {
    yeuxLila(t, e, dir);
    const s = '#3a2220', y = e === 'mal' ? 21 : e === 'joie' ? 19 : 20;
    if (cote) { t.rect(21, y, 5, 2, s); t.rect(31, y, 5, 2, s); }
    else for (let i = 0; i < 6; i++) { const d = i === 0 || i === 5 ? 1 : 0; for (const x of q.ado ? [28 + i] : [19 - i, 28 + i]) { t.px(x, y + d, s); if (i < 5) t.px(x, y + 1, s); } }
  } else {
    if (!q.ado) { // bouc et moustache
      t.peint(t.forme().si((x, y) => peau.a(x, y) && ((y >= 34 && Math.abs(x + 0.5 - cx) < 7) || (y >= 31 && (cote ? x < 20 : x < 14 || x > 33)))), (x, y) => C.barbe[(x * 3 + y * 5) % 4 ? 1 : 0]);
      t.rect(cx - 3, 32, 6, 1, C.barbe[0]); t.rect(cx - 3, 33, 6, 1, C.peau[1]);
      const y = e === 'mal' ? 19 : 18; t.rect(cote ? 21 : 14, y, 6, 2, c[1]); t.rect(cote ? 32 : 28, y, cote ? 4 : 6, 2, c[1]);
    }
    yeuxMax(t, e, dir);
  }
  t.px(cx - 1, 31 - (lila ? 0 : 1), C.peau[0]); t.px(cx, 31 - (lila ? 0 : 1), C.peau[0]);
  bouche(t, e, cx, 34);
  for (const x of cote ? [20, 21, 22, 36, 37] : [14, 15, 16, 31, 32, 33]) if (peau.a(x, 32)) { t.px(x, 32, C.joue + 'aa'); if (x % 2) t.px(x, 33, C.joue + '66'); }
  if (lila && !q.ado) { // lunettes de soleil écaille
    const o = cote ? 3 : 0, v = t.forme().ovale(17.5 + o, 13, 6, 3.6, 3).ovale(30.5 + o, 13, 6 - o / 2, 3.6, 3).rect(22 + o, 11, 4, 2); t.ombre(v, C.ecaille, { bas: 1, droite: 1 });
    t.peint(t.forme().ovale(17.5 + o, 13, 4, 2, 3).ovale(30.5 + o, 13, 4 - o / 2, 2, 3), '#6d4a4c'); t.rect(15 + o, 12, 2, 1, '#e9c9b6'); t.rect(28 + o, 12, 2, 1, '#e9c9b6');
  }
  return t.contour(C.trait);
}

// ---------- Corps ----------
// pose 0-3 : marche ; pose 4 : bras levés
export function corps(q, dir = 'bas', p = 0) {
  const t = new Toile(L, H), lila = q.qui === 'lila', cote = dir === 'cote', dos = dir === 'haut';
  const leve = p === 1 ? [2, 0] : p === 3 ? [0, 2] : [0, 0], av = p === 1 ? 3 : p === 3 ? -3 : 0;
  const pants = lila ? C.peau : q.ado ? C.jean : C.peau, soulier = q.ado ? (lila ? C.rougeC : C.noir) : C.tee;
  const jambe = (x, y0, dy) => { t.ombre(t.forme().rect(x, y0, 4, 7 - dy), pants, { bas: 0, droite: 1, haut: 0 }); t.ombre(t.forme().ovale(x + (cote ? 2.6 : x < 24 ? 1.5 : 2.5), 57 - dy, 3.4, 2.2, 3), soulier, { bas: 1, droite: 1 }); };
  if (cote) { jambe(22 - av, 50, av > 0 ? 1 : 0); jambe(22 + av, 50, av < 0 ? 1 : 0); } else { jambe(18, 50, leve[0]); jambe(26, 50, leve[1]); }
  const haut = lila ? C.tee : q.ado ? C.marine : C.cremeT;
  const bras = (x0, x1, dy, long) => {
    if (p === 4) { t.ombre(t.forme().trait(x0, 40, x1 + (x1 < 24 ? -2 : 2), 34, 3), C.peau, { bas: 1, droite: 1, haut: 0 }); t.ombre(t.forme().trait(x0, 40, x0 + (x1 - x0) / 2, 38, 4), haut, { bas: 1, droite: 1 }); return; }
    t.ombre(t.forme().trait(x0, 40, x1, 47 + dy, 3), C.peau, { bas: 1, droite: 1, haut: 0 }); t.ombre(t.forme().trait(x0, 38, x0 + (x1 - x0) * 0.6, 38 + long, 4), haut, { bas: 1, droite: 1 });
  };
  const e = lila ? 9.5 : 11, long = q.ado && !lila ? 6 : 3;
  if (lila) {
    t.ombre(t.forme().poly(cote ? [[19, 35], [29, 35], [30, 43], [18, 43]] : [[18, 35], [30, 35], [32, 43], [16, 43]]), C.tee);
    const s = av / 3, robe = t.forme().poly(cote ? [[19, 39], [29, 39], [30, 43], [34 + s, 53], [14 + s, 53], [18, 43]] : [[18, 39], [30, 39], [31, 43], [35, 53], [13, 53], [17, 43]]); t.ombre(robe, C.marine);
    t.rect(cote ? 23 : 18, 36, 2, 4, C.marine[1]); if (!cote) t.rect(28, 36, 2, 4, C.marine[1]);
    [[18, 45], [22, 42], [27, 44], [20, 49], [25, 48], [30, 50], [16, 51], [23, 52], [28, 41], [31, 47]].forEach(([x, y], i) => { if (robe.a(x, y)) t.px(x, y, i % 3 ? '#d8cfe0' : '#f0a9b4'); });
  } else {
    t.ombre(t.forme().poly(cote ? [[18, 35], [30, 35], [31, 47], [17, 47]] : [[16, 35], [32, 35], [34, 47], [14, 47]]), haut);
    t.ombre(t.forme().poly(cote ? [[17, 46], [31, 46], [31, 53], [17, 53]] : [[14, 46], [34, 46], [34, 53], [25, 53], [24, 50], [23, 53], [14, 53]]), q.ado ? C.jean : C.gris, { haut: 0 });
    if (q.ado) { if (dos) t.ombre(t.forme().ovale(24, 38, 7, 4), C.marine); else { t.peint(t.forme().trait(cote ? 26 : 21, 36, cote ? 26 : 21, 41).trait(cote ? 29 : 27, 36, cote ? 29 : 27, 41), C.creme[1]); } }
    else if (dos) t.peint(t.forme().trait(18, 36, 31, 45, 2), C.noir[1]);
    else { t.peint(t.forme().trait(30, 36, 17, 45, 2), C.noir[1]); t.ombre(t.forme().ovale(cote ? 19 : 15, 47, 5, 3.6, 2.6), C.marine); t.rect(cote ? 18 : 14, 47, 2, 2, C.ecaille[2]); }
  }
  if (cote) bras(24, p === 4 ? 30 : 24 - av, 0, long); else { bras(24 - e, 24 - e - 1, -leve[1], long); bras(24 + e, 24 + e + 1, -leve[0], long); }
  t.contour(C.trait);
  const r = new Toile(L, H - COU); r.colle(t, 0, -COU); return r;
}

// ---------- Accessoires visibles de Lila (mêmes cases que les têtes et les corps) ----------
export const accTete = {
  ecouteurs(t, d) {
    const r = ['#a83244', '#e0566e', '#ff93a0'];
    if (d === 'cote') { t.ombre(t.forme().ovale(16, 26, 4, 5), r); t.peint(t.forme().trait(17, 20, 20, 8, 2), '#3a3444'); }
    else { t.ombre(t.forme().ovale(9, 26, 3, 5).ovale(39, 26, 3, 5), r); t.peint(t.forme().si((x, y) => { const k = Math.hypot((x + 0.5 - 24) / 16.5, (y + 0.5 - 22) / 16.5); return k <= 1 && k > 0.9 && y < 21; }), '#3a3444'); }
  },
  barrette(t, d) { if (d !== 'haut') t.texte(d === 'cote' ? 15 : 10, 13, ['...K...', '..KJK..', 'KKJWJKK', 'KJWJJJK', '.KJJJK.', 'KJJKJJK', 'KKK.KKK'], { K: '#7a4a10', J: '#ffd24a', W: '#fff6c0' }); },
  gloss(t, d) { if (d !== 'haut') { const x = d === 'cote' ? 30 : 24; t.rect(x - 2, 34, 4, 1, '#ff3d68'); t.px(x + 1, 33, '#ffd0dc'); } },
};
export const accCorps = {
  baskets(t, d, p) { const a = p === 1 ? 2 : 0, b = p === 3 ? 2 : 0, av = p === 1 ? 3 : p === 3 ? -3 : 0, f = ['#c99a1c', '#ffd24a', '#fff3a8']; const f1 = t.forme(); if (d === 'cote') f1.ovale(24.6 - av, 57 - (av > 0 ? 1 : 0), 3.4, 2.2, 3).ovale(24.6 + av, 57 - (av < 0 ? 1 : 0), 3.4, 2.2, 3); else f1.ovale(19.5, 57 - a, 3.4, 2.2, 3).ovale(28.5, 57 - b, 3.4, 2.2, 3); t.ombre(f1, f, { bas: 1, droite: 1 }); },
  bracelet(t, d, p) { const cols = ['#ff5d7a', '#ffd24a', '#57c6b0']; if (p === 4) return; const av = p === 1 ? 3 : p === 3 ? -3 : 0; if (d === 'cote') { cols.forEach((c, i) => t.px(23 - av + i, 46, c)); } else cols.forEach((c, i) => { t.px(12 + i, 45, c); t.px(33 + i, 45, c); }); },
};
export const caseAcc = (type, nom, d, p) => {
  if (type === 'tete') { const t = new Toile(L, 46); accTete[nom](t, d); return t; }
  const t = new Toile(L, H); accCorps[nom](t, d, p); const r = new Toile(L, H - COU); r.colle(t, 0, -COU); return r;
};
export const QUI = { 'lila-ado': { qui: 'lila', ado: true }, 'lila-adulte': { qui: 'lila' }, 'max-ado': { qui: 'max', ado: true }, 'max-adulte': { qui: 'max' } };
