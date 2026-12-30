// JC, le boss de l'étage 1, en pièces détachées pour l'animer : jambes, buste, tête, poing, manche.
import { Toile, hasard } from './toile.mjs';
import { C } from './couleurs.mjs';
const VERT = ['#1f5a36', '#2f8050', '#4fa86c'], PEAU = ['#c47862', '#eeb091', '#ffd0b2'], ROUGI = ['#c4584e', '#f08a74', '#ffb89c'], CH = ['#2b2a30', '#4c4a52', '#8d8b94'], G = C.marine;

export function corpsJC() { const t = new Toile(72, 62);
  t.ombre(t.forme().poly([[16, 36], [56, 36], [58, 55], [39, 55], [36, 45], [33, 55], [14, 55]]), ['#4a4538', '#6d6650', '#8d8568']); t.ombre(t.forme().ovale(24, 56, 10, 4, 3).ovale(48, 56, 10, 4, 3), C.tee, { bas: 1 });
  t.ombre(t.forme().poly([[8, 4], [64, 4], [66, 24], [60, 42], [12, 42], [6, 24]]), VERT, { bas: 3, droite: 3 });
  const d = t.forme().poly([[8, 3], [25, 3], [29, 42], [11, 42], [5, 22]]).poly([[64, 3], [47, 3], [43, 42], [61, 42], [67, 22]]); t.ombre(d, G); for (const y of [10, 17, 24, 31, 38]) { t.peint(t.forme().rect(0, y, 72, 1).dans(d), G[0]); t.peint(t.forme().rect(0, y + 1, 72, 1).dans(d), G[2]); }
  t.peint(t.forme().trait(25, 4, 29, 41).trait(47, 4, 43, 41), '#d9dbe6'); t.ombre(t.forme().ovale(36, 5, 12, 4), [VERT[0], VERT[0], VERT[1]]); return t.contour(C.trait); }
// expression : 0 normal, 1 cri, 2 essoufflé, 3 touché, 4 effort, 5 content (à Noël)
export function teteJC(e) { const t = new Toile(56, 56), ox = -28, p = e === 1 || e === 4 ? ROUGI : PEAU, X = (x) => x + ox;
  t.ombre(t.forme().ovale(7.5, 31, 4, 5.5).ovale(48.5, 31, 4, 5.5), p); const tete = t.forme().ovale(28, 28, 20, 22, 3); t.ombre(tete, CH, { bas: 3, droite: 3 });
  const f = t.forme().ovale(28, 31, 18.5, 19.5, 3); f.si((x, y) => y < 17 + (Math.abs(x - 27.5) / 18) ** 5 * 9 + ((x * 5) % 3 === 0 ? 1 : 0), 0); t.ombre(f, p, { bas: 2, droite: 2, haut: 0 });
  const al = hasard(7); for (let y = 6; y < 29; y++) for (let x = 6; x < 50; x++) if (tete.a(x, y) && !f.a(x, y) && al() < (x < 12 || x > 43 ? 0.6 : 0.16)) t.px(x, y, '#a9a7b2');
  t.peint(t.forme().si((x, y) => f.a(x, y) && (y > 41 || ((x < 13 || x > 42) && y > 32) || (y > 36 && Math.abs(x - 27.5) < 10 && Math.abs(x - 27.5) > 6))), () => { const v = al(); return v < 0.4 ? '#a7a0a4' : v < 0.5 ? '#6f666c' : '#8c8288'; });
  t.rect(19, 36, 18, 3, '#4f474d'); t.rect(20, 35, 7, 1, '#4f474d'); t.rect(29, 35, 7, 1, '#4f474d');
  if (e === 1) { t.peint(t.forme().ovale(28, 44, 9, 6.5, 2.6), '#5a1a26'); t.rect(21, 39, 14, 2, '#fff8ee'); t.peint(t.forme().ovale(28, 48, 5, 2), '#e8707a'); }
  else if (e === 2) { t.peint(t.forme().ovale(28, 43, 6, 4.5), '#5a1a26'); t.peint(t.forme().ovale(29, 47, 4, 4), '#f08a94'); t.rect(29, 45, 1, 4, '#c4545e'); }
  else if (e === 3) { t.peint(t.forme().ovale(28, 43, 4, 3), '#5a1a26'); }
  else if (e === 4) { t.rect(19, 40, 18, 4, '#fff8ee'); for (let x = 21; x < 37; x += 3) t.rect(x, 40, 1, 4, '#cfc4c0'); t.rect(19, 42, 18, 1, '#cfc4c0'); }
  else { t.peint(t.forme().poly([[20, 39], [36, 39], [33, 44], [23, 44]]), '#6b2430'); t.rect(21, 39, 14, 2, '#fff8ee'); }
  for (const x of [15, 32]) { if (e === 5) { t.texte(x, 27, ['...KKK...', '..KKKKK..', '.KK...KK.', 'KK.....KK'], { K: C.trait }); continue; } if (e === 3) { t.texte(x + 1, 27, x < 20 ? ['K....', '.KK..', '...KK', '.KK..', 'K....'] : ['....K', '..KK.', 'KK...', '..KK.', '....K'], { K: C.trait }); continue; } if (e === 2) { t.rect(x, 30, 9, 1, C.trait); t.rect(x + 1, 31, 7, 1, p[0]); continue; } t.rect(x, 27, 9, 5, '#ffffff'); t.rect(x + 3, 27, 4, 5, '#5a4a34'); t.rect(x + 4, 28, 2, 2, '#fff'); t.rect(x, 26, 9, 1, C.trait); t.rect(x + 1, 32, 7, 1, p[0]); }
  if (e === 2) t.peint(t.forme().poly([[13, 25], [25, 22], [25, 25], [13, 28]]).poly([[43, 25], [31, 22], [31, 25], [43, 28]]), '#35313a'); else if (e === 5) t.peint(t.forme().poly([[13, 23], [18, 20], [25, 21], [25, 24], [18, 23], [13, 26]]).poly([[43, 23], [38, 20], [31, 21], [31, 24], [38, 23], [43, 26]]), '#35313a'); else t.peint(t.forme().poly([[13, 20], [25, 24], [25, 27], [13, 23]]).poly([[43, 20], [31, 24], [31, 27], [43, 23]]), '#35313a');
  t.ombre(t.forme().ovale(28, 33, 4, 2.6), [p[0], '#e39c80', p[2]], { bas: 1, droite: 1 });
  const v = t.forme().ovale(18, 14, 9, 4.6, 4).ovale(38, 14, 9, 4.6, 4).rect(25, 11, 6, 3); t.ombre(v, C.ecaille, { bas: 1, droite: 1 }); t.peint(t.forme().ovale(18, 14, 7, 2.9, 4).ovale(38, 14, 7, 2.9, 4), '#2c2230'); t.rect(13, 12, 4, 1, '#8d7f98'); t.rect(33, 12, 4, 1, '#8d7f98');
  if (e === 2) for (const [x, y] of [[5, 18], [50, 22], [10, 46]]) { t.rect(x, y, 2, 4, '#8ad0f0'); t.px(x, y - 1, '#c8ecff'); } return t.contour(C.trait); }
export function poingJC(i) { const t = new Toile(38, 36), p = i ? ROUGI : PEAU; t.ombre(t.forme().rect(12, 2, 14, 5), [VERT[0], VERT[0], VERT[1]]); t.rect(11, 7, 16, 3, '#37b3b0'); t.ombre(t.forme().ovale(18, 21, 15, 12.5, 2.7), p, { bas: 3, droite: 3, haut: 2 }); for (const x of [9, 14.5, 20, 25.5]) t.peint(t.forme().trait(x, 23, x, 31), p[0]); t.rect(7, 20, 21, 1, p[0]); t.ombre(t.forme().ovale(29, 17, 4.5, 6), p, { bas: 2, droite: 2 }); return t.contour(C.trait); }
export function mancheJC() { const t = new Toile(20, 20); t.ombre(t.forme().ovale(10, 10, 8.5, 8.5), VERT, { bas: 3, droite: 3 }); return t.contour(VERT[0]); }
