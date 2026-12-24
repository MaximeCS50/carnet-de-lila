// Étage 2 : les pavés de Paris, la chambre de Lila et la salle de soutenance. Les autres lieux : paris-rue, paris-fontaine, paris-dehors et paris-dedans.
import { S, Toile, hasard, lattes, mosaique, murs, lumiere, vignette, colleBas, melange, trame } from './decor.mjs';
import { centre } from './police.mjs';
import * as A from './accessoires-livry.mjs';
import { studio } from './chambre.mjs';
const { L, H, x0, y0, x1, y1, cx } = S, l = x1 - x0, h = y1 - y0;
export const NUIT = ['#141830', '#1e2442', '#303860'], PIERRE = ['#a08c78', '#d8c4a4', '#f0e0c4'], BOIS = ['#4a2a1e', '#7a4a30', '#a87048'];
const neuve = () => new Toile(L, H);

// Petits pavés parisiens posés en arcs
export const paves = (t, x, y, a, b, [s, m, c], al = hasard(31)) => { t.rect(x, y, a, b, s); for (let j = 0; j < b; j += 8) for (let i = -12; i < a; i += 11) { const X = x + i + ((j / 8) % 2) * 5, Y = y + j + Math.round(Math.sin((X - x) / 27) * 3), v = al(), col = melange(m, v < 0.5 ? s : c, Math.abs(v - 0.5) * 0.6); for (let q = 0; q < 7; q++) for (let p = 0; p < 10; p++) { const PX = X + p, PY = Y + q; if (PX < x || PY < y || PX >= x + a || PY >= y + b || ((p === 0 || p === 9) && (q === 0 || q === 6))) continue; t.px(PX, PY, q === 0 ? melange(col, c, 0.6) : q === 6 ? melange(col, s, 0.5) : col); } } };
// La salle de soutenance : boiseries, estrade, grandes fenêtres. Le bureau et le jury sont posés par-dessus.
export function salleJury() { const t = neuve(); mosaique(t, x0, y0, l, h, ['#4a2a22', '#7a4834', '#9c6648'], 28);
  murs(t, { dessus: ['#1c1216', '#2c1c22', '#46303a'], plinthe: BOIS, cote: ['#4a2c20', '#6a4230'], face: (t, x, y, a, b) => t.rect(x, y, a, b, BOIS[1]) });
  for (let X = x0; X < x1; X += 34) { t.ombre(t.forme().rect(X, 9, 34, 77), BOIS, { bas: 1, droite: 1 }); t.ombre(t.forme().rect(X + 5, 48, 24, 32), ['#a87048', '#6a3e28', '#4a2a1e'], { bas: 1, droite: 1 }); } t.rect(x0, 44, l, 3, BOIS[2]); t.rect(x0, 47, l, 1, BOIS[0]);
  for (const X of [62, 392]) { const f = t.forme().rect(X, 24, 60, 52).ovale(X + 30, 24, 30, 13); t.peint(t.forme().rect(X - 3, 24, 66, 55).ovale(X + 30, 24, 33, 16), PIERRE[1]); for (let y = 10; y < 78; y++) t.peint(t.forme().rect(X, y, 60, 1).dans(f), melange('#8ab8e0', '#ffe8c8', (y - 10) / 66)); t.peint(t.forme().rect(X + 28, 10, 4, 68).rect(X, 32, 60, 3).rect(X, 54, 60, 3).dans(f), '#f4ece0'); }
  t.rect(150, 14, 214, 26, '#d8b060'); t.rect(152, 16, 210, 22, '#7a1c30'); t.rect(154, 18, 206, 18, '#94283c'); centre(t, 'Soutenance de mémoire', 257, 20, '#ffe9b0'); centre(t, 'Master de psychologie', 257, 29, '#ffc8b8');
  t.rect(x0, 84, l, 3, BOIS[2]); t.rect(x0, 87, l, 2, BOIS[0]); // l'estrade
  lattes(t, x0, 89, l, 34, ['#5a3426', '#94603e', '#b88058'], 9); t.rect(x0, 123, l, 3, '#d8a070'); t.rect(x0, 126, l, 7, '#5a3022'); t.rect(x0, 133, l, 4, '#160c2066');
  const tapis = t.forme().poly([[222, 133], [292, 133], [304, 282], [210, 282]]); t.peint(tapis, '#94283c'); t.peint(tapis.copie().sauf(t.forme().poly([[227, 133], [287, 133], [298, 282], [216, 282]])), '#d8b060');
  for (const X of [92, 422]) t.peint(t.forme().poly([[X - 34, 138], [X + 34, 138], [X + 50, 240], [X - 50, 240]]).si((x, y) => trame(x, y) < (y - 138) / 100, 0), '#fff0c855');
  for (const X of [52, 462]) colleBas(t, A.pot(), X, 276); lumiere(t, cx, 110, 190, 80, '#ffe0a0', 0.3); vignette(t, '#12080e', 0.5); return t; }

export const FONDS2 = { studio, jury: salleJury };
