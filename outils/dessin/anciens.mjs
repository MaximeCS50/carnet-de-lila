// Étage 6, la fin : les anciens boss en entier, en bonnet de Noël. Chacun a trois images : au repos, en fête, et la pose pour la photo.
import { Toile } from './toile.mjs';
import { K, W, NEIGE, ROUGE, OR, BOIS, bourrelet } from './noel.mjs';
import { boule, ruban, VERT } from './noel-nuit.mjs';
import { bonnetNoel } from './ennemis-noel.mjs';
import { centre } from './police.mjs';
import * as JC from './jc.mjs';
import * as Ju from './jury.mjs';
import * as G from './gare.mjs';
import * as Du from './durian.mjs';
import * as Po from './poulet.mjs';
const T = (l, h) => new Toile(l, h), o1 = { bas: 1, droite: 1 }, o2 = { bas: 2, droite: 2 };
// Une petite pancarte tenue en l'air
const pancarte = (t, x, y, mot, c = ROUGE[0], w = mot.length * 6 + 12) => { t.rect(x - 1, y + 8, 3, 16, BOIS[1]); t.ombre(t.forme().rect(x - w / 2, y - 8, w, 17), ['#d8c8b0', '#fff8ea', W], o1); centre(t, mot, x, y - 4, c); };

// JC : les bras ballants, puis les deux poings en l'air
const jc = () => [[5, 0], [5, 1], [5, 2]].map(([e, p]) => { const t = T(132, 146), X = 66, B = p ? [[-42, 34], [42, 34]] : [[-38, 100], [38, 100]]; if (p === 2) B[0] = [-36, 102]; for (const [dx, y] of B) for (let i = 1; i < 4; i++) t.colle(JC.mancheJC(), Math.round(X + dx * (0.62 + i * 0.1) - 10), Math.round(94 + (y - 94) * (i * 0.24) - 10)); t.colle(JC.corpsJC(), X - 36, 80); B.forEach(([dx, y], i) => t.colle(JC.poingJC(i), X + dx - 19, y - 18)); t.colle(JC.teteJC(e), X - 28, 36); bonnetNoel(t, X, 47, 44, 1, 30); return t.contour(K); });
// Le jury, tassé à trois dans un traîneau, avec ses cartons de notes
const jury = () => [0, 1, 2].map((p) => { const t = T(216, 132); [[1, 72], [0, 36], [2, 108]].forEach(([n, x]) => { const y = n === 1 ? 14 : 24, u = T(76, 74), im = Ju.examinateur(n, 4); u.colle(im, 0, 0); t.colle(u, x, y); let h = 0; while (h < 40 && !im.lit(38, h)[3]) h++; bonnetNoel(t, x + 38, y + h + 9, n === 1 ? 34 : 32, n === 2 ? -1 : 1, 24); }); if (p) for (const [x, y, m, c] of [[42, p === 2 ? 20 : 26, '20', VERT[0]], [178, p === 2 ? 22 : 28, '20', VERT[0]]]) pancarte(t, x, y, m, c); if (p === 2) pancarte(t, 110, 14, '19,5', ROUGE[0]);
  t.ombre(t.forme().poly([[16, 66], [30, 66], [36, 82], [184, 82], [190, 60], [206, 56], [202, 100], [186, 112], [34, 112], [20, 96]]), ROUGE, { bas: 4, droite: 4, haut: 2 }); t.rect(36, 84, 150, 3, OR[1]); t.rect(36, 84, 150, 1, OR[2]); t.rect(30, 106, 160, 2, OR[1]); for (let i = 0; i < 6; i++) t.texte(50 + i * 22, 92, ['...J...', '.J.J.J.', '..JJJ..', 'JJJJJJJ', '..JJJ..', '.J.J.J.', '...J...'], { J: OR[2] }); ruban(t, 111, 84, 0.8, OR); for (const x of [56, 160]) t.ombre(t.forme().rect(x, 111, 5, 11), OR, o1); t.ombre(t.forme().trait(18, 124, 192, 124, 4).trait(192, 124, 208, 112, 4).trait(208, 112, 204, 104, 4), OR, o1); bourrelet(t, 34, 188, 82, 3); return t.contour(K); });
// Le conducteur : à l'heure, pour une fois
const conducteur = () => [0, 7, 7].map((e, p) => { const t = T(156, 150); t.colle(G.conducteur(e), 26, 38); if (p) pancarte(t, 122, 50, 'À L\'HEURE', VERT[0], 58); bonnetNoel(t, 76, 56, 46, -1, 30); return t.contour(K); });
const durian = () => [0, 10, 11].map((e) => { const t = T(184, 200); t.colle(Du.durian(3, e), 0, 24); bonnetNoel(t, 92, 72, 54, 1, 36); return t.contour(K); });
const poulet = () => [0, 10, 11].map((e) => { const t = T(180, 184); t.colle(Po.poulet(3, e), 0, 32); bonnetNoel(t, 99, 74, 36, -1, 28); return t.contour(K); });
export const ANCIENS = { jc, jury, conducteur, durian, poulet };
