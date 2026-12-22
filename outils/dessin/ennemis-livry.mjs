// Ennemis de l'étage 1 : les petites contrariétés du collège. Chaque fonction reçoit le numéro d'image.
import { Toile } from './toile.mjs';
import { C } from './couleurs.mjs';
const K = C.trait, N = '#1b1420', W = '#ffffff', T = (l, h) => new Toile(l, h);
const oeil = (t, x, y, col = N) => { t.rect(x, y, 4, 5, W); t.rect(x + 1, y + 1, 2, 4, col); t.px(x + 1, y + 1, W); };
const rale = (t, x, y, d) => { for (let i = 0; i < 5; i++) t.rect(x + i, y + (d > 0 ? i * 0.5 : 2 - i * 0.5) | 0, 1, 2, N); };

export const ENNEMIS = {
  // Contrôle surprise : une feuille qui saute
  controle: { l: 34, h: 38, n: 2, f(t, i) { const y = i ? 0 : 2; const p = t.forme().poly([[5, 3 + y], [25, 3 + y], [30, 8 + y], [30, 30 + y], [4, 30 + y]]); t.ombre(p, ['#c9b9b4', '#fff8ee', '#ffffff'], { bas: 2, droite: 2 }); t.peint(t.forme().poly([[25, 3 + y], [30, 8 + y], [25, 8 + y]]), '#d8c8c4');
    for (const j of [6, 26]) t.rect(8, j + y, j === 6 ? 12 : 17, 1, '#9ab4d8'); t.rect(6, 4 + y, 1, 25, '#f0a0a0'); t.texte(21, 4 + y, ['.RR', 'R.R', 'R.R', 'RR.'], { R: '#d83a4c' });
    oeil(t, 10, 13 + y); oeil(t, 20, 13 + y); rale(t, 9, 9 + y, 1); rale(t, 20, 9 + y, -1); t.rect(13, 21 + y, 8, i ? 4 : 2, '#8a2c3e'); t.rect(14, 21 + y, 2, 1, W); t.rect(18, 21 + y, 2, 1, W);
    t.rect(10, 31 + y, 3, i ? 5 : 3, N); t.rect(21, 31 + y, 3, i ? 5 : 3, N); } },
  // Réveil de 7 h : rebondit et sonne
  reveil: { l: 36, h: 38, n: 2, f(t, i) { const r = ['#a83244', '#ee5a6a', '#ff9aa0']; t.ombre(t.forme().ovale(9, 8, 6, 5).ovale(27, 8, 6, 5), ['#c99a1c', '#ffd24a', '#fff3a8']); t.rect(17, 2 + (i ? 0 : 1), 2, 6, '#767a90'); t.ombre(t.forme().trait(10, 30, 7, 35, 3).trait(26, 30, 29, 35, 3), r); t.ombre(t.forme().ovale(18, 20, 14, 13), r, { bas: 2, droite: 2 }); t.peint(t.forme().ovale(18, 20, 10.5, 9.5), '#fff8ee');
    oeil(t, 11, 15); oeil(t, 21, 15); rale(t, 10, 11, 1); rale(t, 21, 11, -1); if (i) { t.rect(14, 23, 8, 4, '#8a2c3e'); t.rect(15, 23, 6, 1, W); } else t.rect(14, 24, 8, 2, '#8a2c3e'); if (i) { t.rect(1, 3, 2, 1, '#ffd24a'); t.rect(33, 3, 2, 1, '#ffd24a'); } } },
  // Chewing-gum sous la table : colle et souffle des bulles
  gum: { l: 38, h: 34, n: 2, f(t, i) { const r = ['#c84a86', '#ff8ac0', '#ffc4e0'], h = i ? 11 : 13; t.ombre(t.forme().ovale(19, 32 - h, 15, h, 2.5).ovale(6, 28, 5, 3).ovale(32, 28, 5, 3), r, { bas: 3, droite: 3, haut: 2 }); t.rect(11, 13 + (i ? 3 : 0), 4, 2, W); oeil(t, 12, 17 + i); oeil(t, 22, 17 + i); t.peint(t.forme().ovale(19, 26, 3, i ? 3 : 1.5), '#8a2c5e'); } },
  // Cartable trop lourd : charge en ligne droite
  cartable: { l: 40, h: 42, n: 3, f(t, i) { const r = ['#2a4a7a', '#4a78b8', '#7aa8dc']; t.ombre(t.forme().ovale(20, 6, 7, 4), r); t.peint(t.forme().ovale(20, 7, 4, 2), '#00000000'); t.ombre(t.forme().rect(9, 36, 6, 4).rect(25, 36, 6, 4), ['#4a2c28', '#74473a', '#9c6a50']); t.ombre(t.forme().ovale(20, 23, 16, 15, 4), r, { bas: 3, droite: 3 });
    t.ombre(t.forme().ovale(20, 14, 16, 7, 4), ['#a8501c', '#f2a33a', '#ffd08a'], { bas: 2, droite: 2 }); if (i === 1) { t.rect(7, 23, 26, 10, '#3a1424'); for (let x = 8; x < 32; x += 5) { t.texte(x, 23, ['WWWW', '.WW.'], { W }); t.texte(x, 31, ['.WW.', 'WWWW'], { W }); } } else { t.rect(8, 25, 24, 3, '#3a1424'); for (let x = 9; x < 32; x += 6) t.rect(x, 25, 3, 2, W); t.rect(11, 30, 18, 5, r[0]); t.rect(12, 30, 16, 1, r[2]); }
    if (i === 2) { t.texte(10, 14, ['N..N', '.NN.', 'N..N'], { N }); t.texte(26, 14, ['N..N', '.NN.', 'N..N'], { N }); } else { oeil(t, 11, 14); oeil(t, 25, 14); rale(t, 10, 11, 1); rale(t, 25, 11, -1); } } },
  // Avion en papier : plane en cercles
  avion: { l: 36, h: 28, n: 2, f(t, i) { const d = i ? 2 : 0; t.peint(t.forme().poly([[2, 5 + d], [34, 15], [12, 17]]), '#fff8ee'); t.peint(t.forme().poly([[12, 17], [34, 15], [14, 24 - d]]), '#c9bccb'); t.peint(t.forme().poly([[6, 12 + d], [12, 17], [14, 20]]), '#a89ab0'); t.rect(12, 13, 10, 1, '#9ab4d8'); t.rect(18, 11, 3, 4, W); t.rect(19, 12, 2, 3, N); t.rect(24, 12, 3, 4, W); t.rect(25, 13, 2, 3, N); t.rect(17, 9, 4, 1, N); t.rect(24, 10, 4, 1, N); } },
  // Heure de colle : un tube planté là, qui crache de la colle
  colle: { l: 28, h: 46, n: 2, f(t, i) { const y = i ? 3 : 0; t.ombre(t.forme().rect(5, 17 + y, 18, 26 - y), ['#c9a83c', '#ffe06a', '#fff6b8'], { bas: 2, droite: 3 }); t.rect(5, 34, 18, 5, '#e05a6a'); t.rect(5, 34, 18, 1, '#ff9aa0'); t.ombre(t.forme().poly([[7, 17 + y], [21, 17 + y], [17, 7 + y], [11, 7 + y]]), ['#c43c50', '#ee5a6a', '#ff9aa0']); t.ombre(t.forme().ovale(14, 6 + y, i ? 6 : 4, i ? 5 : 3), ['#d8d0dc', '#ffffff', '#ffffff']);
    oeil(t, 7, 21 + y); oeil(t, 17, 21 + y); t.rect(7, 19 + y, 4, 1, N); t.rect(17, 19 + y, 4, 1, N); t.rect(11, 29, 6, i ? 3 : 1, '#8a4a20'); } },
};
export const imagesEnnemi = (e) => Array.from({ length: e.n }, (_, i) => { const t = T(e.l, e.h); e.f(t, i); return t.contour(K); });
