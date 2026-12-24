// Max ado : cinq modèles au choix. Le modèle utilisé par le jeu est réglé dans personnages.mjs (QUI).
// Têtes seulement : 48 x 46, trois directions, cinq expressions. Le corps est dans personnages.mjs.
import { Toile } from './toile.mjs';
import { C } from './couleurs.mjs';
const CH = ['#2c1a16', '#5b3a28', '#8f6240'], RAS = ['#2c1a16', '#472c20', '#5b3a28'], CASQ = ['#8e1626', '#d42c40', '#f4646e'];

// Une boucle : un petit volume rond, cerné de sombre, avec un éclat en haut à gauche.
const boucles = (t, liste, c = CH) => liste.forEach(([x, y, r, r2 = r]) => {
  t.peint(t.forme().ovale(x, y, r + 0.8, r2 + 0.8), c === CH ? '#3d251b' : c[0]); t.ombre(t.forme().ovale(x, y, r, r2), c, { bas: 1, droite: 1, haut: 0 });
  const a = Math.round(x - r * 0.55), b = Math.round(y - r2 * 0.45); t.px(a, b, c[2]); t.px(a + 1, b - 1, c[2]); if (r > 3) { t.px(a + 2, b - 1, c[2]); t.px(a, b + 1, c[2]); }
});

// base : le crâne ; sous : boucles derrière le visage ; sur : boucles devant le front.
export const MODELES = {
  1: { nom: 'Grosses boucles', yeux: 'grand', crane: [24, 20, 13.5, 12.5],
    bas: { sous: [[10.5, 25, 3], [37.5, 25, 3], [10, 19, 3.6], [38, 19, 3.6], [13.5, 12.5, 4.4], [34.5, 12.5, 4.4], [20, 8.5, 4.6], [28.5, 8.3, 4.6]], sur: [[13.6, 18.5, 3], [34, 18, 3], [19, 15, 4], [29, 14.8, 4.2], [24, 12, 4], [23, 18, 2.6]] },
    cote: { sous: [[13, 28, 3], [10.5, 22, 3.8], [12, 15, 4.4], [17, 10, 4.6], [25, 8, 4.8], [33, 10.5, 4.4]], sur: [[16.5, 25, 2.8], [17, 19, 4], [23, 14, 4.2], [30.5, 14.5, 4.2], [36.5, 17, 2.8], [26, 18, 2.6]] } },
  2: { nom: 'Skateur mi-long', yeux: 'amande', long: true, crane: [24, 21, 14.5, 13.5],
    bas: { sous: [[10.5, 31, 3], [37.5, 31, 3], [9, 25, 2.8], [39, 25, 2.8]], sur: [] }, cote: { sous: [[11, 31, 3], [15, 33, 3], [9.5, 25, 3]], sur: [] } },
  3: { nom: 'Côtés courts, boucles sur le front', yeux: 'grand', ras: true, oreilles: true, crane: [24, 21, 12.8, 12],
    bas: { sous: [[15.5, 11, 3.8], [32.5, 10, 3.8], [21, 7.6, 4.2], [28, 7, 4.2]], sur: [[31.5, 13.2, 3.2], [16.5, 15.5, 3.2], [26, 12, 4], [20.5, 13.6, 3.8], [17.5, 19.4, 2.3], [22.6, 18, 2.4]] },
    cote: { sous: [[17, 10, 3.8], [23, 7.4, 4.2], [30, 7.4, 4]], sur: [[21, 12.6, 3.8], [27.5, 12, 4], [34, 12.5, 3.8], [36.6, 17.4, 2.4], [31.5, 17, 2.4]] } },
  4: { nom: 'Boucles courtes, front dégagé', yeux: 'amande', oreilles: true, long2: 1, crane: [24, 20.5, 13, 12],
    bas: { sous: [[11.8, 20, 2.4], [36.2, 20, 2.4], [12.3, 15.6, 2.8], [35.7, 15.6, 2.8]], sur: [[15, 12, 2.8], [33, 12, 2.8], [19.5, 9.6, 3], [28.5, 9.6, 3], [24, 8.6, 3], [22, 13, 2.4], [27, 12.8, 2.4], [17.4, 15, 1.9]] },
    cote: { sous: [[12.5, 24, 2.6], [12, 18.5, 2.8], [14, 13, 2.8]], sur: [[17, 21, 2.2], [17.5, 15.6, 2.8], [18.5, 10, 2.9], [24, 8.4, 3], [30, 8.8, 3], [35, 11.6, 2.6], [23.5, 13.2, 2.6], [29, 13, 2.4]] } },
  5: { nom: 'Casquette rouge et boucles', yeux: 'grand', casquette: true, crane: [24, 21, 13.8, 12.5], rond: [24.8, 13, 12.3, 2.15],
    bas: { sous: [[9.6, 22, 3], [38.4, 22, 3], [9.8, 27.4, 2.7], [38.2, 27.4, 2.7]], sur: [[12.6, 20.4, 2.3], [35.6, 20.4, 2.3], [11.8, 25, 1.8], [36.4, 25, 1.8]] },
    cote: { sous: [[13, 28.8, 2.8], [10.6, 23.6, 3.2], [11, 19, 2.8]], sur: [[17, 25, 2.6], [15.4, 20.4, 2.8], [20, 20.2, 2.4]] } },
  adulte: { nom: 'Max adulte', yeux: 'doux', oreilles: true, adulte: true, crane: [24, 20.8, 15.4, 13], rond: [25, 14, 13.2, 2.1], bas: { sous: [], sur: [] }, cote: { sous: [], sur: [] } },
};

const V = { K: '#1d1418', W: '#ffffff', D: '#17402a', G: '#2b683a', g: '#509757' }; // verts foncés, comme sur les stickers
const YEUX = {
  grand: ['.KKKK.', 'KKKKKK', 'KWWKKK', 'KWWKDK', 'KKDDGK', '.KGgg.'],
  amande: ['.KKKKK', 'KWWDDK', 'KWGKGK', '.WGgg.'],
  doux: ['.KKKK.', 'KWWDDK', 'KWDKGK', 'KWGKgK', '.WGgg.'],
};
function regard(t, m, e, dir) {
  const xs = m.adulte ? (dir === 'cote' ? [22, 32] : [15, 28]) : dir === 'cote' ? [21, 31] : [15, 27], y = 23 + (m.long2 || 0);
  xs.forEach((x, i) => {
    if (e === 'mal') t.texte(x + 1, y + 1, i ? ['...K', '.KK.', 'K...', '.KK.', '...K'] : ['K...', '.KK.', '...K', '.KK.', 'K...'], V);
    else if (e === 'joie') t.texte(x, y + 2, ['..KK..', '.K..K.', 'K....K'], V);
    else if (e === 'cligne') t.texte(x, y + 4, ['KKKKKK'], V);
    else { let g = YEUX[m.yeux]; if (m.yeux === 'amande' && i === 0) g = g.map((l) => l); if (dir === 'cote' && i) g = g.map((l) => l.slice(0, 5)); t.texte(x, y + (m.yeux === 'amande' ? 1 : 0), g, V); }
  });
  if (m.adulte) { const [a, b] = dir === 'cote' ? [24.6, 35] : [17.6, 31.4]; for (const [x, rx] of [[a, 5.6], [b, dir === 'cote' ? 4.2 : 5.6]]) { const v = t.forme().ovale(x, y + 3, rx, 5, 2.4); t.peint(v.copie().sauf(t.forme().ovale(x, y + 3, rx - 1, 4, 2.4)), '#15121a'); t.px(x - 3 | 0, y, '#ffffff'); } t.rect(a + 5 | 0, y + 1, dir === 'cote' ? 1 : 3, 1, '#15121a'); t.rect(dir === 'cote' ? 17 : 11, y + 2, dir === 'cote' ? 2 : 1, 1, '#15121a'); if (dir !== 'cote') t.px(37, y + 2, '#15121a'); }
  if (m.adulte && e !== 'mal') { xs.forEach((x, i) => { const w = dir === 'cote' && i ? 4 : 5; t.rect(x + (i && dir !== 'cote' ? 0 : 0), y - 5, w, 1, CH[1]); t.px(x + (i ? w : -1), y - 4, CH[1]); t.px(x + (i ? w - 1 : 0), y - 4, CH[1]); }); return; } // sourcils fins, en arc : l'air doux
  const s = y - (m.adulte ? 5 : e === 'joie' ? 2 : e === 'mal' ? 0 : 2); // sourcils épais, bien droits
  t.rect(xs[0] - 1, s + (e === 'mal' ? -1 : 0), 6, 2, CH[0]); t.rect(xs[1] + (dir === 'cote' ? 0 : 1), s + (e === 'mal' ? -1 : 0), dir === 'cote' ? 5 : 6, 2, CH[0]);
  if (e === 'mal') { t.px(xs[0] + 4, s + 1, CH[0]); t.px(xs[1] + 1, s + 1, CH[0]); }
}
function sourire(t, e, cx, y, m) {
  if (e === 'bisou') t.texte(cx - 2, y - 1, ['.RR.', 'RKKr', '.rr.'], { R: '#c4505c', r: '#f08a94', K: '#8a2c3e' }); // petite bouche en rond
  else if (e === 'mal') { t.rect(cx - 2, y, 4, 2, '#6a2230'); t.px(cx - 3, y + 1, C.bouche); }
  else if (e === 'joie') { t.rect(cx - 3, y - 1, 7, 1, '#6a2230'); t.rect(cx - 3, y, 6, 1, '#ffffff'); t.rect(cx - 2, y + 1, 4, 1, '#c4505c'); }
  else if (m.adulte) { t.rect(cx - 2, y, 4, 1, '#96404a'); t.px(cx - 3, y - 1, '#96404a'); t.px(cx + 2, y - 1, '#96404a'); t.rect(cx - 1, y + 1, 2, 1, '#dc9486'); } // vrai sourire
  else { t.rect(cx - 2, y, 4, 1, '#a8505a'); t.px(cx + 2, y - 1, '#a8505a'); t.px(cx + 3, y - 1, C.peau[0]); } // petit sourire en coin
}

// Barbe légère (la version des stickers) : un fin liseré châtain clair le long de la mâchoire, une ombre à peine visible sur les joues.
const POIL = { e: '#87583f', D: '#916341', Z: '#a7714d', c: '#bd8965', R: '#dfae91', M: '#6a4433' };
function barbe(t, visage, cx, cote) {
  const bord = (n) => (x, y) => { for (let i = 1; i <= n; i++) if (!visage.a(x - i, y) || !visage.a(x + i, y)) return true; return false; }, b2 = bord(2), b3 = bord(3);
  t.peint(t.forme().si((x, y) => visage.a(x, y) && y > 26 && y < 33 && (y > 31 ? b3 : b2)(x, y) && (!cote || x < 24 || y > 28)), POIL.R);
  if (cote) t.texte(17, 33, ['.DZZ..............ZD', '..DZZZ.R.......R.ZD.', '...DDZZRZ......cRZD.', '.....eDZcZZZZZZcDe..', '.......DDcDDDDDD....'], POIL);
  else t.texte(13, 33, ['DZZ................ZZD', '.DZZZ.R........R.ZZZD.', '..DDZZRZ......cRZZDD..', '....eDZcZZZZZZZcDe....', '......DDcDDDDDDD......'], POIL);
}

export function teteMax(n, dir = 'bas', e = 'normal') {
  const m = MODELES[n], t = new Toile(48, 46), cote = dir === 'cote', dos = dir === 'haut', [a, b, rx, ry] = m.crane, k = m[cote ? 'cote' : 'bas'], fx = cote ? 28 : 24, bas = m.long2 || 0;
  const crane = t.forme().ovale(cote ? a - 1 : a, b, rx, ry, 2.2);
  if (m.adulte && !dos) { const x = cote ? 10 : 27; t.ombre(t.forme().ovale(x, cote ? 12 : 7.4, 4.8, 4.2), CH); t.px(x - 2 | 0, cote ? 10 : 6, CH[2]); }
  if (!dos) boucles(t, k.sous); else boucles(t, m.bas.sous);
  t.ombre(crane, m.ras ? RAS : CH, { bas: 2, droite: 2, haut: 1 });
  if (m.oreilles && !cote) { t.ombre(t.forme().ovale(m.adulte ? 10 : 11.6, 26 + bas, 2.4, 3.2).ovale(m.adulte ? 38 : 36.4, 26 + bas, 2.4, 3.2), C.peau); }
  if (dos) {
    if (m.adulte) { t.peint(t.forme().trait(13, 27, 21, 14).trait(35, 27, 27, 14).trait(18, 31, 23, 17).trait(30, 31, 26, 17), CH[0]); t.peint(t.forme().trait(15, 24, 20, 14).trait(32, 22, 28, 13), CH[2]); t.ombre(t.forme().ovale(24.5, 11.5, 5.6, 4.8), CH); t.peint(t.forme().trait(21, 11, 27, 9), CH[2]); t.rect(20, 16, 9, 1, '#1d1418'); }
    else if (m.long) { t.ombre(t.forme().ovale(24, 23, 15, 14.5, 2.4), CH, { bas: 3, droite: 3 }); boucles(t, [[14, 34, 3], [20, 35.5, 3], [27, 35.5, 3], [33.5, 34, 3]]); for (const [x, y, x2, y2] of [[22, 9, 14, 28], [26, 9, 34, 28], [24, 12, 23, 30]]) t.peint(t.forme().trait(x, y, x2, y2), CH[0]); t.peint(t.forme().trait(18, 11, 12, 22), CH[2]); }
    else if (m.casquette) { boucles(t, [[13, 21, 3.2], [19, 21, 3.2], [25, 21, 3.2], [31, 21, 3.2], [36, 21, 3], [12, 26, 3], [17, 26, 3.2], [23, 26, 3.2], [29, 26, 3.2], [35, 26, 3], [14, 31, 2.8], [19.5, 32, 3], [25, 32.4, 3], [30.5, 32, 3], [35, 30.6, 2.6]]); casquette(t, 'haut'); }
    else if (m.ras) boucles(t, [[14, 14, 3.4], [34, 14, 3.4], [18.5, 9.5, 4], [29.5, 9.5, 4], [24, 8, 4], [20, 15, 3.8], [28, 15, 3.8], [24, 19, 3]]);
    else { const r = n === '1' || n === 1 ? 4 : 2.9, l = []; for (let y = 10 + (r > 3 ? 0 : -1); y < 32; y += r * 1.75) { const w = 12.5 * Math.sqrt(Math.max(0, 1 - ((y - 20) / 14) ** 2)); let i = 0; for (let x = 24 - w + (((y / r) | 0) % 2 ? r * 0.8 : 0); x <= 24 + w + 0.5; x += r * 1.75) l.push([x, y + (i++ % 2), r]); } boucles(t, l); }
    return t.contour(C.trait);
  }
  // visage : ovale, menton net
  const R = m.rond, visage = R ? t.forme().ovale(fx, R[0], R[1] - (cote ? 1.3 : 0), R[2], R[3]) : t.forme().ovale(fx, 25.5, cote ? 10.5 : 11.6, 11.6 + bas, 2.35).plus(t.forme().ovale(cote ? 30 : 24, 34 + bas, 6.5, 4, 2.2).si((x, y) => y > 38 + bas, 0));
  const front = m.long ? (x) => { const d = x + 0.5 - fx; return (d < 7 ? 16 + 7 * ((7 - d) / 18) ** 0.8 : 16 + (d - 7) * 1.8) + [0, 1, 2, 1, 0][x % 5]; } : m.adulte ? (x) => 12.6 + (Math.abs(x + 0.5 - fx) / 12.8) ** 3 * 7 : m.long2 ? () => 14 : () => 12;
  visage.si((x, y) => y < front(x), 0); t.ombre(visage, C.peau, { bas: 1, droite: 1, haut: 0 });
  if (cote && m.oreilles) { t.ombre(t.forme().ovale(17.5, 27 + bas, 2.4, 3.2), C.peau); t.px(17, 27 + bas, C.peau[0]); }
  if (cote && !m.oreilles && !m.long) t.peint(t.forme().rect(16, 20, 3, 6), CH[0]);
  if (m.ras) { t.peint(t.forme().rect(cote ? 18 : 12, 18, 2, 6), RAS[1]); if (!cote) t.peint(t.forme().rect(34, 18, 2, 6), RAS[1]); }
  if (m.adulte) { // cheveux tirés, barbe courte, moustache
    const o = fx - 24, cx = cote ? 30 : 24; t.peint(t.forme().trait(21 + o, 9, 14 + o, 17).trait(27 + o, 9, 34 + o, 16).dans(crane).sauf(visage), CH[0]); t.peint(t.forme().trait(24 + o, 9, 17 + o, 13).trait(29 + o, 9, 33 + o, 13).dans(crane).sauf(visage), CH[2]);
    barbe(t, visage, cx, cote);
  } else if (m.long) { // longue mèche ondulée, balayée depuis la raie
    const o = fx - 24, tr = (c, ...l) => l.forEach(([x, y, x2, y2, w = 1]) => t.peint(t.forme().trait(x + o, y, x2 + o, y2, w).dans(crane).sauf(visage), c));
    tr(CH[0], [30, 9, 21, 14], [21, 14, 13, 22], [31, 9, 35, 15], [26, 9, 15, 14]); tr(CH[2], [28, 8, 19, 12], [29, 11, 20, 16], [20, 16, 14, 23], [34, 10, 37, 17]);
    if (!cote) boucles(t, [[11.6, 29, 2.8, 4], [36.6, 28.5, 2.6, 4.4], [12, 34, 2.4], [36.6, 34, 2.2]]); else boucles(t, [[17, 27, 3, 4.6], [17.5, 33, 2.6]]);
  } else for (const [x, y, r] of k.sur) { t.peint(t.forme().ovale(x + 0.4, y + 1.6, r, r).dans(visage), C.peau[0]); }
  boucles(t, k.sur); if (m.casquette) casquette(t, dir);
  regard(t, m, e, dir); const cx = cote ? 30 : 24;
  t.px(cx - 1, 30 + bas, '#ecb39a'); t.px(cx, 30 + bas, C.peau[0]); // tout petit nez
  if (m.adulte) t.texte(cx - 5, 32, ['.DDMMMMDD.', 'DD......DD'], POIL); // moustache fine
  sourire(t, e, cx, 34 + bas, m); if (e === 'joie' || e === 'bisou' || m.adulte) for (const x of cote ? [21, 22, 36] : (m.adulte ? [13, 14, 34, 35] : [15, 16, 32, 33])) t.px(x, 31 + bas, C.joue + 'aa');
  return t.contour(C.trait);
}
// Casquette à visière plate, toute rouge comme ses chaussures. La petite tête de taureau est inventée, ton sur ton.
function casquette(t, dir) {
  const cote = dir === 'cote', x = cote ? 22.5 : 24, f = t.forme().ovale(x, 14.5, 14, 11.5, 2.5).si((a, b) => b > 15, 0); t.ombre(f, CASQ, { bas: 1, droite: 3, haut: 2 }); t.rect(x - 1.5 | 0, 2, 4, 2, CASQ[0]);
  if (dir === 'haut') { t.peint(t.forme().trait(24, 4, 24, 9).trait(17, 5, 13, 14).trait(31, 5, 35, 14), CASQ[0]); t.ombre(t.forme().ovale(24, 15, 6, 5).si((a, b) => b > 14, 0), CH); t.rect(17, 14, 15, 2, CASQ[1]); t.rect(17, 14, 15, 1, CASQ[2]); for (const a of [20, 23, 26]) t.px(a, 15, CASQ[0]); t.rect(11, 15, 27, 1, CASQ[0]); return; }
  if (cote) { t.peint(t.forme().trait(18, 4, 15, 14).trait(27, 4, 30, 14), CASQ[0]); t.texte(31, 8, ['D.D', 'DDD', '.D.'], { D: CASQ[0] }); t.ombre(t.forme().poly([[29, 14], [45, 15], [46, 18], [30, 18]]), CASQ, { bas: 1, droite: 1, haut: 1 }); t.rect(9, 15, 21, 2, CASQ[0]); t.peint(t.forme().rect(31, 18, 7, 1), C.peau[0]); return; }
  t.peint(t.forme().trait(19, 4, 15, 13).trait(29, 4, 33, 13), CASQ[0]); t.texte(20, 7, ['D.....D', 'DD...DD', '.DDDDD.', '..DDD..', '..DDD..', '...D...'], { D: CASQ[0] });
  t.ombre(t.forme().ovale(24, 16.5, 15, 3.6, 3), CASQ, { bas: 2, droite: 1, haut: 1 }); t.rect(11, 13, 26, 1, CASQ[0]); t.peint(t.forme().rect(14, 20, 20, 1), C.peau[0]);
}
