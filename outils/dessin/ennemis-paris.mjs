// Ennemis de l'étage 2 : le temps qui passe, le métro bondé, les mails, les notes, le café, les pigeons.
import { C } from './couleurs.mjs';
const N = '#1b1420', W = '#ffffff';
const oeil = (t, x, y, col = N) => { t.rect(x, y, 4, 5, W); t.rect(x + 1, y + 1, 2, 4, col); t.px(x + 1, y + 1, W); };
const rale = (t, x, y, d) => { for (let i = 0; i < 5; i++) t.rect(x + i, y + (d > 0 ? i * 0.5 : 2 - i * 0.5) | 0, 1, 2, N); };
const BOIS = ['#6a3a26', '#a8663c', '#dc9a60'];

export const ENNEMIS2 = {
  // Le temps qui passe : un sablier qui se retourne et sème son sable
  sablier: { l: 34, h: 46, n: 3, f(t, i) { // 0 normal, 1 se prépare, 2 retourné
    t.ombre(t.forme().poly([[7, 7], [27, 7], [25, 16], [18.5, 23], [25, 30], [27, 39], [7, 39], [9, 30], [15.5, 23], [9, 16]]), ['#8ab8cc', '#c8ecf4', '#ffffff'], { bas: 1, droite: 2 });
    const s = '#ffc84a'; if (i === 2) t.peint(t.forme().poly([[9, 9], [25, 9], [23, 16], [17, 21], [11, 16]]), s); else { t.peint(t.forme().poly([[12, 13], [22, 13], [17, 20]]), s); t.peint(t.forme().poly([[17, 27], [25, 38], [9, 38]]), s); t.rect(17, 20, 1, 9, s); }
    for (const y of [3, 38]) t.ombre(t.forme().rect(4, y, 26, 5), BOIS, { bas: 1, droite: 1 }); for (const x of [5, 27]) t.rect(x, 8, 2, 30, BOIS[1]);
    oeil(t, 11, 28); oeil(t, 19, 28); rale(t, 10, 25, 1); rale(t, 19, 25, -1); t.rect(14, 35, 6, i === 1 ? 3 : 1, '#8a2c3e'); t.rect(8, 43, 4, 2, N); t.rect(22, 43, 4, 2, N); } },
  // Le métro bondé : traverse la salle d'un coup
  rame: { l: 46, h: 36, n: 3, f(t, i) { const v = ['#1f6a5a', '#38a088', '#84dcc0'], m = ['#a8a8b8', '#ececf2', '#ffffff']; t.ombre(t.forme().ovale(23, 17, 21, 14, 5), m, { bas: 2, droite: 2 }); t.ombre(t.forme().rect(3, 19, 40, 8), v, { bas: 2, droite: 1 }); t.ombre(t.forme().rect(8, 7, 30, 11), ['#2a3a4c', '#48627c', '#48627c'], { bas: 0, droite: 0 });
    for (const [x, c] of [[8, C.peau[0]], [31, C.peau[1]]]) { t.peint(t.forme().ovale(x + 3, 15, 3, 3.5), c); t.rect(x + 1, 11, 5, 2, '#3a2420'); } // les passagers écrasés contre la vitre
    if (i === 2) { t.texte(16, 10, ['N..N', '.NN.', 'N..N'], { N }); t.texte(26, 10, ['N..N', '.NN.', 'N..N'], { N }); } else { oeil(t, 16, 10); oeil(t, 26, 10); rale(t, 15, 7, 1); rale(t, 26, 7, -1); } if (i === 1) { t.rect(16, 20, 14, 7, '#5a1a26'); for (let x = 17; x < 30; x += 4) t.rect(x, 20, 2, 2, W); } else t.rect(17, 22, 12, 2, '#143c34');
    for (const x of [6, 36]) { t.rect(x, 21, 4, 3, i === 1 ? '#ffffff' : '#ffe08a'); } for (const x of [9, 29]) t.ombre(t.forme().ovale(x + 4, 31, 4, 3), ['#1c1c28', '#3a3c4c', '#6a6e84'], { bas: 1, droite: 1 }); } },
  // Le mail « répondre à tous » : vole et pique en diagonale
  mail: { l: 42, h: 32, n: 2, f(t, i) { const a = i ? 4 : -4; for (const s of [-1, 1]) t.ombre(t.forme().poly([[21 + s * 11, 13], [21 + s * 20, 6 + a + 3], [21 + s * 18, 15 + a / 2], [21 + s * 12, 19]]), ['#b8c8e0', '#eef6ff', '#ffffff'], { bas: 1, droite: 1 }); t.ombre(t.forme().rect(9, 7, 24, 18), ['#c8bcb4', '#fffaf0', '#ffffff'], { bas: 2, droite: 2 }); t.peint(t.forme().trait(9, 8, 21, 16).trait(21, 16, 32, 8), '#d85a68'); oeil(t, 14, 15); oeil(t, 24, 15); t.rect(19, 21, 4, 1, '#8a2c3e'); t.ombre(t.forme().ovale(32, 7, 5, 5), ['#a82438', '#f03a54', '#ff8a98'], { bas: 1, droite: 1 }); t.texte(30, 4, ['.W.', 'WW.', '.W.', '.W.', 'WWW'], { W }); } },
  // La note de bas de page : une étoile qui se dédouble
  note: { l: 34, h: 36, n: 2, f(t, i) { const r = ['#5a3a9a', '#8a62d0', '#c0a0ff'], f = t.forme(); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283 + (i ? 0.5 : 0); f.trait(17, 16, 17 + Math.cos(a) * 12, 16 + Math.sin(a) * 12, 6); } t.ombre(f.ovale(17, 16, 9, 9), r, { bas: 2, droite: 2 }); oeil(t, 11, 13); oeil(t, 19, 13); rale(t, 10, 10, 1); rale(t, 19, 10, -1); t.rect(14, 20, 6, i ? 3 : 2, '#2a1450'); t.rect(12, 28, 3, 5, N); t.rect(20, 28, 3, 5, N); } },
  renvoi: { l: 22, h: 22, n: 2, f(t, i) { const r = ['#8a3a7a', '#d062b0', '#ffa0dc'], f = t.forme(); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283 + (i ? 0.5 : 0); f.trait(11, 11, 11 + Math.cos(a) * 8, 11 + Math.sin(a) * 8, 3); } t.ombre(f.ovale(11, 11, 6, 6), r, { bas: 1, droite: 1 }); t.rect(7, 9, 3, 4, W); t.rect(12, 9, 3, 4, W); t.rect(8, 10, 2, 3, N); t.rect(12, 10, 2, 3, N); } },
  // Le café renversé : saute et éclabousse
  tasse: { l: 36, h: 36, n: 2, f(t, i) { const b = ['#b8a89c', '#f8f0e4', '#ffffff'], y = i ? -2 : 0; t.ombre(t.forme().ovale(17, 32, 14, 3), b); t.ombre(t.forme().ovale(28, 19 + y, 6, 6).sauf(t.forme().ovale(28, 19 + y, 3, 3)), b); t.ombre(t.forme().poly([[5, 11 + y], [28, 11 + y], [25, 30], [8, 30]]), b, { bas: 2, droite: 3 }); t.ombre(t.forme().ovale(16.5, 11 + y, 12, 4), b, { bas: 1 }); t.peint(t.forme().ovale(16.5, 11 + y, 10, 2.8), '#6a3a24'); t.peint(t.forme().ovale(14, 10 + y, 4, 1.2), '#c08a5c'); if (i) { t.ombre(t.forme().ovale(8, 5, 2.5, 3).ovale(24, 3, 2, 2.5), ['#4a2418', '#6a3a24', '#c08a5c'], { bas: 1, droite: 1 }); }
    oeil(t, 10, 17 + y); oeil(t, 19, 17 + y); rale(t, 9, 14 + y, 1); rale(t, 19, 14 + y, -1); t.rect(13, 25 + y, 7, i ? 3 : 2, '#8a2c3e'); } },
  // Le pigeon parisien : flâne, puis fonce
  pigeon: { l: 40, h: 36, n: 3, f(t, i) { const g = ['#5c6078', '#8c92aa', '#bcc2d6'], p = ['#c86a3a', '#f0945a', '#ffc08a']; t.ombre(t.forme().poly([[4, 18], [14, 14], [14, 24]]), g); for (const x of [17, 23]) t.ombre(t.forme().rect(x, 28, 2, 5).rect(x, 32, 4, 2), p, { bas: 0, droite: 0 }); t.ombre(t.forme().ovale(19, 21, 11, 8.5), g, { bas: 3, droite: 2 }); t.ombre(t.forme().ovale(27, 17, 6, 8).ovale(29, 10, 6, 6), g, { bas: 1, droite: 2 }); t.peint(t.forme().ovale(28, 17, 5, 3), '#5a9a8a'); t.peint(t.forme().ovale(28, 20, 5, 2), '#9a6ab0');
    t.ombre(t.forme().poly([[34, 10], [39, 12], [34, 13]]), p, { bas: 0, droite: 0 }); t.rect(29, 7, 4, 4, W); t.rect(31, 8, 2, 3, i === 1 ? '#d8303c' : N); t.rect(29, 6, 4, 1, N); if (i === 2) t.ombre(t.forme().poly([[10, 18], [24, 18], [18, 2], [8, 6]]), g, { bas: 2, droite: 2 }); else { t.ombre(t.forme().ovale(16, 20, 8, 5), ['#4a4e66', '#747a94', '#9aa0b8'], { bas: 1, droite: 2 }); t.rect(11, 22, 9, 1, '#3a3c50'); } } },
};
