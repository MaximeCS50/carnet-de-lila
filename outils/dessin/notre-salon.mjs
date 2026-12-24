// Notre salon, dessiné une seule fois : le jour de l'emménagement (étage 3) et la nuit de Noël (la fin).
// Disposition : grand canapé dans l'angle en haut à droite, télé en bas à droite, armoire au milieu du mur de gauche.
import { S, Toile, hasard, grain, mosaique, murs, lumiere, vignette, melange, trame, colleBas } from './decor.mjs';
import { C } from './couleurs.mjs';
import { lampadaireNoir, lampeBoule, platine, pouf } from './scenes.mjs';
import { JOUR, FER, ciel, arbre } from './jour.mjs';
const { L, H, x0, x1, y1 } = S, l = x1 - x0, y0 = 88, K = C.trait;
const PETROLE = ['#123a5a', '#1c5078', '#2f6c98'], TISSU = ['#23232f', '#3c3d4e', '#5a5b70'], LISERE = '#787a92', GRIS = ['#5a5c66', '#82848e', '#aaacb4'];
const F = { x: 226, l: 196 }; // la fenêtre : bord gauche et largeur (la neige de fin.js tombe au même endroit)

// ---------- Les grands meubles ----------
// Le canapé d'angle : trois places sous la fenêtre, et la méridienne qui descend le long du mur de droite.
export function grandCanape() {
  const t = new Toile(274, 132), gros = { bas: 5, droite: 3, haut: 2, gauche: 1 };
  for (const [x, y] of [[20, 74], [104, 74], [192, 74], [208, 126], [250, 126]]) t.rect(x, y, 5, 5, '#6a4626');
  t.ombre(t.forme().ovale(137, 23, 135, 21, 7), TISSU, { bas: 3, droite: 3, haut: 2 }); t.rect(10, 5, 250, 1, LISERE);
  t.ombre(t.forme().rect(12, 56, 190, 19), TISSU, { bas: 8, droite: 2 });
  t.ombre(t.forme().ovale(230, 84, 34, 45, 7), TISSU, { bas: 12, droite: 3, haut: 2 });
  t.ombre(t.forme().ovale(262, 50, 11, 47, 5), TISSU, { bas: 5, droite: 3, haut: 2, gauche: 2 });
  for (const x of [45, 104, 163]) { t.ombre(t.forme().ovale(x, 25, 28, 16, 3.6), TISSU, { bas: 4, droite: 3, haut: 2, gauche: 1 }); t.peint(t.forme().trait(x - 16, 30, x - 9, 27), TISSU[0]); t.peint(t.forme().trait(x + 9, 33, x + 16, 29), TISSU[0]); t.rect(x - 14, 12, 24, 1, LISERE); }
  for (const x of [59, 152]) { t.ombre(t.forme().ovale(x, 50, 46, 14, 7), TISSU, gros); t.rect(x - 40, 59, 80, 1, LISERE); }
  t.ombre(t.forme().ovale(230, 74, 31, 36, 7), TISSU, { bas: 4, droite: 2, haut: 2, gauche: 1 }); t.rect(204, 106, 52, 1, LISERE);
  t.ombre(t.forme().ovale(10, 48, 10, 28, 4.5), TISSU, { bas: 6, droite: 2, haut: 3, gauche: 2 }); t.rect(5, 22, 9, 1, LISERE);
  // les coussins, et le plaid jeté au bout
  t.ombre(t.forme().ovale(228, 24, 14, 13, 3), ['#a8701c', '#e0a02c', '#ffd070'], { bas: 3, droite: 2, haut: 1 }); t.ombre(t.forme().poly([[238, 20], [258, 28], [252, 50], [232, 43]]), TISSU, { bas: 3, droite: 2, haut: 2, gauche: 2 }); t.ombre(t.forme().poly([[208, 32], [228, 36], [226, 55], [206, 51]]), ['#2c2d3c', '#4a4b60', '#6c6e86'], { bas: 3, droite: 2, haut: 2, gauche: 2 });
  const plaid = t.forme().poly([[214, 78], [240, 72], [262, 80], [264, 104], [262, 124], [214, 127], [210, 104]]); t.ombre(plaid, ['#c9b48c', '#ecdcb6', '#fff3d6'], { bas: 4, droite: 3, haut: 1, gauche: 1 }); for (const [a, b, c, d] of [[222, 82, 218, 122], [234, 78, 232, 122], [247, 78, 250, 121]]) t.peint(t.forme().trait(a, b, c, d).dans(plaid), '#d6c39a'); for (let x = 215; x < 262; x += 5) t.rect(x, 124, 2, 6, '#ecdcb6');
  return t.contour(K);
}
// L'armoire grise, contre le mur de gauche : le dessus, la façade tournée vers la pièce, et le côté.
// u : le long du mur (0 au fond, 1 vers nous). v : la hauteur (0 au sol, 1 en haut). Le haut penche vers le mur.
export function armoire() {
  const W = 86, P = 46, dx = 34, dy = 48, h0 = dy + 20, t = new Toile(P + 6, h0 + W + 4), pt = (u, v, r = 0) => [P - dx * v - r, h0 + W * u - dy * v];
  const face = t.forme().poly([pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)]), cote = t.forme().poly([pt(1, 0), pt(1, 1), [0, h0 + W - dy], [0, h0 + W]]), dessus = t.forme().poly([[0, h0 - dy], pt(0, 1), pt(1, 1), [0, h0 + W - dy]]);
  t.peint(cote, (x, y) => (y > h0 + W - 3 ? '#3c3e48' : melange(GRIS[0], '#3c3e48', trame(x, y) < (y - h0 - W + dy) / dy * 0.8 ? 0.5 : 0)));
  // la façade : quatre rangées, deux colonnes ; les niches ouvertes montrent nos affaires
  const JEUX = ['#7a5ac0', '#7a5ac0', '#e08a4a', '#e08a4a', '#8ad0f0', '#3a8a6a', '#3a8a6a', '#f4ede4', '#c43c50', '#e0b048'], PHOTOS = ['#8ab0d8', '#fff8ee', '#8ab0d8', '#c89a68', '#fff8ee', '#c89a68', '#6ac4e8', '#f0a0b0', '#fff8ee', '#4a7a5a'];
  t.peint(face, (x, y) => { const v = Math.min(0.999, Math.max(0, (P - x - 0.5) / dx)), u = Math.min(0.999, Math.max(0, (y - h0 + dy * v) / W)), r = Math.floor(v * 4), dv = v * 4 - r, c = u < 0.5 ? 0 : 1, du = u * 2 - c;
    if (dv < 0.12 || du < 0.045 || du > 0.955) return du > 0.955 || (dv < 0.12 && r === 0) ? GRIS[0] : GRIS[2]; if (r % 2 === 0) return dv > 0.42 && dv < 0.6 && Math.abs(du - (c ? 0.2 : 0.8)) < 0.07 ? '#3c3e48' : dv > 0.86 ? GRIS[2] : GRIS[1];
    const o = (r === 1 ? JEUX : PHOTOS)[Math.floor(u * 9.99)], haut = 0.55 + ((Math.floor(u * 9.99) * 37) % 10) / 28; if ((u * 9.99) % 1 < 0.16) return '#20222c'; if (dv < 0.16 + haut * 0.72 && (Math.floor(u * 9.99) * 7 + r) % 9 !== 4) return dv > haut * 0.72 + 0.02 ? melange(o, '#ffffff', 0.45) : o; return dv > 0.8 ? '#20222c' : '#2c2e3a'; });
  t.peint(dessus, (x, y) => (x < 2 ? GRIS[1] : trame(x, y) < 0.12 ? '#b8bac2' : GRIS[2])); t.peint(t.forme().trait(...pt(0, 1), ...pt(1, 1)), '#d0d2da');
  // dessus : la plante dans son pot bleu et le classeur
  t.ombre(t.forme().rect(1, h0 - dy + 8, 9, 26), ['#2a4a9a', '#3f66c4', '#7a9ae8'], { bas: 2, droite: 2 }); t.rect(3, h0 - dy + 13, 4, 8, '#f4ede4');
  const py = h0 + W - dy - 16; t.ombre(t.forme().ovale(8, py + 6, 6, 5), PETROLE, { bas: 2, droite: 2 }); t.ombre(t.forme().ovale(8, py - 2, 8, 7), ['#3c6a3c', '#6a9a50', '#c8e0a0'], { bas: 2, droite: 2, haut: 1 }); for (const [a, b] of [[4, -5], [9, -7], [12, -2], [6, 0], [2, -1]]) t.rect(a, py + b, 2, 1, '#e0f0b8');
  return t.contour(K);
}

// ---------- Ce qu'on voit par la fenêtre ----------
function cour(t, X, y, w, h) {
  const v = t.forme().rect(X, y, w, h), al = hasard(51); ciel(t, X, y, w, h, ['#7cc4ec', '#a0daf4', '#c8ecf8', '#eaf8f4']); t.rect(X, y + 15, 112, h - 15, '#f2e4c8'); t.rect(X, y + 12, 113, 4, '#c8785a'); t.rect(X, y + 12, 113, 1, '#f0a884'); t.rect(X + 111, y + 16, 2, h - 16, '#d0bc98');
  for (const [a, b] of [[12, 23], [42, 23], [72, 23], [12, 43], [42, 43], [72, 43]]) { t.rect(X + a - 1, y + b - 1, 14, 14, '#ffffff'); t.rect(X + a, y + b, 12, 12, '#6aa4c4'); t.peint(t.forme().poly([[X + a, y + b], [X + a + 7, y + b], [X + a, y + b + 8]]), '#c0e4f2'); t.rect(X + a + 6, y + b, 1, 12, '#ffffff'); }
  for (let i = 0; i < 250; i++) { const a = al(), X2 = X + 88 + a * 28 | 0, Y2 = y + 16 + Math.pow(al(), 0.6) * (h - 18) | 0; if ((X2 - X - 86) * 1.6 + (Y2 - y) < 38) continue; t.rect(X2, Y2, 3, 2, ['#2c6a44', '#4a9450', '#8cc85c'][al() * 3 | 0]); } for (let i = 0; i < 96; i++) t.rect(X + al() * (w - 4) | 0, y + h - 7 + al() * 6 | 0, 4, 2, ['#2c6a44', '#4a9450', '#8cc85c'][al() * 3 | 0]);
  arbre(t, X + w - 42, y + h, 26, { g: ['#8c2238', '#cc4450', '#ff9482'], tronc: 9, dans: v, trait: '#5a1626', al: hasard(15) });
}
function toitsLaNuit(t, X, y, w, h) {
  const al = hasard(77); for (let j = 0; j < h; j++) t.rect(X, y + j, w, 1, melange('#141a3c', '#4a3c6c', j / h)); for (let i = 0; i < 16; i++) t.px(X + al() * w | 0, y + 12 + al() * 20 | 0, '#f4f0ff');
  for (let i = 0; i * 14 < w; i++) { const a = X + i * 14, hh = 14 + al() * 26 | 0, lg = Math.min(13, X + w - a); t.rect(a, y + h - hh, lg, hh, '#241c3c'); t.rect(a, y + h - hh, lg, 1, '#e4e8f8'); for (let k = 0; k < 6; k++) if (al() < 0.6 && 4 + (k % 3) * 4 < lg) t.rect(a + 2 + (k % 3) * 4, y + h - hh + 4 + (k / 3 | 0) * 7, 2, 3, '#ffd878'); }
}
// Le soleil dessine la fenêtre sur le sol : n carreaux penchés.
export function soleil(t, x, y, w, h, n, pente = -0.42, c = '#fff2c0', force = 0.34) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = i % (w / n); if (q < 4 || Math.abs(j - h * 0.48) < 2) continue; const X = Math.round(x + i + j * pente), Y = y + j; if (X < x0 || X >= x1 || trame(X, Y) > 1.25 - (j / h) * 0.75) continue; const p = t.lit(X, Y); if (p[3]) t.px(X, Y, melange(p, c, force)); } }

// ---------- La pièce ----------
export function salon({ noel = false, portant } = {}) {
  const t = new Toile(L, H), sol = t.forme().rect(x0, y0, l, y1 - y0), al = hasard(77); mosaique(t, x0, y0, l, y1 - y0, ['#7a4426', '#a8683c', '#c88a54'], 28);
  murs(t, { dessus: noel ? ['#120e20', '#1a1430', '#2c2446'] : JOUR, plinthe: ['#8a5a38', '#f4f0e8', '#ffffff'], cote: [PETROLE[0], PETROLE[1]], face: (t, x, y, a, b) => { t.rect(x, y, a, b, '#e8e2d6'); grain(t, x, y, a, b, ['#dcd4c6', '#f4f0e8'], 700); t.rect(x, y, a, 3, '#ffffff'); t.rect(x, y + 3, a, 1, '#c8c0b4'); } }, { ...S, y0 });
  // la grande fenêtre, son volet, son radiateur et ses rideaux
  const { x: X, l: w } = F; t.rect(X - 5, 9, w + 10, 70, '#c8c0b4'); t.rect(X - 4, 10, w + 8, 68, '#ffffff'); (noel ? toitsLaNuit : cour)(t, X, 13, w, 60);
  for (const q of [1 / 3, 2 / 3]) { t.rect(X + w * q - 2 | 0, 11, 4, 64, '#ffffff'); t.rect(X + w * q + 2 | 0, 11, 1, 64, '#d0c8bc'); } t.rect(X, 13, w, 8, '#dcd4c8'); for (let y = 14; y < 21; y += 3) t.rect(X, y, w, 1, '#b0a898'); t.rect(X - 6, 74, w + 12, 4, '#fbf8f2'); t.rect(X - 6, 78, w + 12, 1, '#a89c8c');
  for (const x of [X - 10, X + w - 5]) { t.ombre(t.forme().rect(x, 11, 15, 74), ['#cfc6bc', '#f8f4ee', '#ffffff'], { bas: 0, droite: 3 }); for (const i of [4, 9]) t.rect(x + i, 15, 1, 70, '#dcd4cc'); } t.rect(X - 17, 8, w + 34, 2, FER[1]); for (const x of [X - 19, X + w + 15]) t.ombre(t.forme().ovale(x + 1, 9, 3, 3), FER, { bas: 1, droite: 1 });
  for (const x of [456, 463]) { t.rect(x, 12, 4, 74, '#ffffff'); t.rect(x + 3, 12, 1, 74, '#c8c0b4'); t.rect(x - 1, 46, 6, 3, '#dcd4c8'); } // les deux tuyaux blancs, dans l'angle
  // l'affiche aux cent petites images
  t.rect(48, 13, 56, 66, '#00000022'); t.rect(46, 11, 56, 66, '#141a34'); t.rect(47, 12, 54, 64, '#26305a'); t.rect(53, 16, 28, 3, '#e0b860'); t.rect(53, 21, 18, 1, '#8a94c0'); for (let i = 0; i < 56; i++) { const c = ['#f0803a', '#e86a9a', '#6aa8d8', '#7ab86a', '#f0c84a', '#d84a4a', '#b088d8', '#3e4a78'][al() * 8 | 0], a = 51 + (i % 8) * 6, b = 25 + (i / 8 | 0) * 7; t.rect(a, b, 4, 5, c); if (al() < 0.5) t.rect(a + 1, b + 1, 2, 2, melange(c, '#ffffff', 0.55)); }
  const ombre = (x, y, a, b) => t.peint(t.forme().ovale(x, y, a, b, 3).dans(sol), '#1a102855');
  if (noel) for (let i = 0; i < 37; i++) { const x = 40 + i * 12, y = 3 + Math.abs(Math.sin(i * 0.52)) * 8 | 0; t.rect(x - 6, y - 1, 12, 1, '#2c4a3a'); t.rect(x, y, 3, 4, ['#ffd24a', '#ff6a8a', '#7ad0ff', '#a8e07a'][i % 4]); lumiere(t, x + 1, y + 2, 11, 11, '#fff0c0', 0.55, 3); }
  else soleil(t, 236, 160, 192, 100, 3);
  ombre(340, 152, 136, 9); ombre(438, 202, 40, 7); ombre(86, 140, 33, 5); ombre(62, 239, 32, 6); if (portant) ombre(176, 112, 30, 4);
  if (portant) colleBas(t, portant, 176, 114, false); t.colle(platine(), 54, 70); colleBas(t, lampadaireNoir(), 130, 130); t.colle(grandCanape(), x1 - 273, 74); t.colle(armoire(), x0 - 1, 84);
  lumiere(t, 210, 164, 56, 34, '#ff9a4a', noel ? 0.5 : 0.3); colleBas(t, lampeBoule(), 208, 174);
  lumiere(t, 392, 226, 104, 30, '#58b8ff', 0.4, 5); // le reflet bleu de la télé
  if (!noel) { for (let i = 0; i < 16; i++) { const X2 = x0 + 60 + al() * 200 | 0, Y2 = 200 + al() * 76 | 0; t.rect(X2, Y2, 3, 1, '#f4ead8'); if (al() < 0.4) t.rect(X2 + 1, Y2 + 1, 3, 1, '#e4d4b8'); } vignette(t, '#0e2a44', 0.5); return t; } // un peu de papier bulle échappé
  for (let y = 9; y < y0; y++) for (let x = x0; x < x1; x++) if (x < F.x || x >= F.x + F.l || y < 13 || y > 73) t.px(x, y, melange(t.lit(x, y), '#3c2c5c', 0.34));
  colleBas(t, pouf(), 110, 212); lumiere(t, 166, 104, 104, 92, '#ffd890', 0.5); lumiere(t, 270, 206, 190, 100, '#ffc888', 0.35);
  for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) if (y > y0 || x < x0 || x > x1) { const c = t.lit(x, y), d = Math.hypot((x - 270) / 250, (y - 170) / 165); if (d > 0.55) t.px(x, y, melange(c, '#1a1038', Math.min(0.5, (Math.floor((d - 0.55) * 8 + trame(x, y)) / 8)))); }
  vignette(t, '#0c0a20', 0.6); return t;
}
