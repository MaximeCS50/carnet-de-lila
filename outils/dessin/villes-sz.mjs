// Étage 4, deuxième ville : Shenzhen. L'esplanade des tours de verre et le marché de l'électronique.
import { S, Toile, hasard, grain, murs, lumiere, vignette, melange, trame } from './decor.mjs';
import { rogne, arbre, ciel, nuage, zoneCiel } from './jour.mjs';
import { tete, QUI } from './personnages.mjs';
import { NEON, neon, neonIcone, tour, verre, reflet, miroirEau, fil } from './chine.mjs';
const { L, H, x0, x1, y1, cx } = S, l = x1 - x0, neuve = () => new Toile(L, H), Z = (y0) => ({ ...S, y0 });
export const TURQ = ['#0c3a4c', '#135468', '#2a8494'], VERRE = ['#1c6a88', '#3a9cb8', '#8ae0e8', '#ffffff'];
const FEUILLU = ['#1c6a58', '#3aa470', '#a0e07c'];

export function tours() {
  const y0 = 108, t = neuve(), P = ['#8ab4c0', '#c4dfe2', '#f0fbf8'];
  // esplanade : grandes dalles claires, lignes de lumière encastrées
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = x - x0, j = y - y0, u = i % 44, v = j % 29, q = Math.sin((i / 44 | 0) * 12.9 + (j / 29 | 0) * 78.2) * 43758.5, r = q - Math.floor(q), g = ((i + j * 1.6) % 190) / 190; let c = melange(P[1], r < 0.5 ? P[0] : P[2], Math.abs(r - 0.5) * 0.4); if (g < 0.16) c = melange(c, '#ffffff', 0.35); if (u === 43 || v === 28) c = P[0]; else if (u === 0 || v === 0) c = P[2]; t.px(x, y, melange(c, '#ffc8b0', Math.max(0, 0.22 - j / 420) * (trame(x, y) < 0.6 ? 1 : 0.6))); }
  murs(t, { dessus: TURQ, plinthe: ['#2a6a7c', '#8ac4cc', '#eafcfa'], cote: ['#2a7488', '#4a9cac'], face: (t, x, y, a, b) => {
    ciel(t, x, y, a, 78, ['#1c5c94', '#2f86b4', '#54b4c8', '#94dcd4', '#e4f0cc', '#ffd8a8', '#ffb48c']); const zc = zoneCiel(t, x, y, a, 60); for (const [X, Y, w] of [[96, 34, 58], [410, 26, 74], [196, 22, 34]]) nuage(t, X, Y, w, zc, ['#ff9c94', '#ffd0b0', '#fff4d8']);
    const base = 94, al = hasard(12); for (let i = 0; i < 30; i++) { const w = 12 + al() * 9 | 0, h = 14 + al() * 24 | 0; tour(t, x + i * 15.4 | 0, base - h, w, base, ['#5a9cb4', '#7ab8c4', '#b4e0dc'], { u: 1, v: 2, pu: 3, pv: 4, taux: 0.4, marge: 3, al, vitres: ['#ffffff', '#fff0c8'], eteinte: '#4a88a4' }); }
    verre(t, 34, 34, 28, base, VERRE, { sommet: 8 }); verre(t, 66, 50, 24, base, ['#2a5a94', '#4a86c4', '#a0d0f4', '#fff'], { sommet: 0 }); verre(t, 94, 28, 26, base, ['#1c7a7c', '#36aca4', '#94ecd4', '#fff'], { sommet: 14 }); verre(t, 126, 44, 34, base, VERRE, { sommet: 4 }); verre(t, 164, 24, 22, base, ['#2a4a8c', '#4a78bc', '#a0c4f4', '#fff'], { sommet: 6 }); verre(t, 192, 48, 30, base, ['#a85a6c', '#e08c88', '#ffd0b0', '#fff'], { sommet: 0 });
    verre(t, 294, 40, 30, base, VERRE, { sommet: 12 }); verre(t, 328, 26, 24, base, ['#2a5a94', '#4a86c4', '#a0d0f4', '#fff'], { sommet: 3 }); verre(t, 356, 46, 36, base, ['#1c7a7c', '#36aca4', '#94ecd4', '#fff'], { sommet: 0 }); verre(t, 396, 32, 26, base, ['#a85a6c', '#e08c88', '#ffd0b0', '#fff'], { sommet: 10 }); verre(t, 426, 48, 24, base, VERRE, { sommet: 5 }); verre(t, 454, 30, 30, base, ['#2a4a8c', '#4a78bc', '#a0c4f4', '#fff'], { sommet: 8 });
    // la tour en aiguille : arêtes d'acier, pointe effilée
    const A = 257; for (let Y = 10; Y < base; Y++) { const k = (Y - 10) / (base - 10), w = Y < 24 ? 0.6 + (Y - 10) * 0.12 : 2.4 + (Y - 24) * 0.17; for (let X = -w; X <= w; X++) { const u = X / w; let c = u < -0.45 ? '#e8fcfc' : u < 0.1 ? '#94d0dc' : u < 0.6 ? '#5a9cb8' : '#3a6c94'; if (Y % 5 === 0 && Y > 26) c = melange(c, '#2a5a84', 0.45); if (Math.abs(Math.abs(u) - 0.42) < 0.12 && Y > 24) c = '#ffffff'; t.px(Math.round(A + X), Y, melange(c, '#ffb890', k * 0.18)); } } t.rect(A, 9, 1, 6, '#ffffff'); t.px(A, 9, '#ff5a6a');
    // écrans géants sur les façades
    const ecran = (X, Y, w, h, c) => { t.rect(X - 1, Y - 1, w + 2, h + 2, '#12303e'); t.rect(X, Y, w, h, c); for (let j = 0; j < h; j += 2) t.rect(X, Y + j, w, 1, melange(c, '#ffffff', 0.22)); }; ecran(131, 54, 24, 17, '#ff5a94'); neonIcone(t, 137, 57, 'coeur', '#ffffff', { lueur: 0 }); ecran(361, 54, 26, 17, '#3a4ad0'); neonIcone(t, 366, 57, 'poisson', '#8af0ff', { lueur: 0 }); ecran(38, 52, 20, 24, '#1c2a4a'); neon(t, 38, 52, ['好'], NEON.cyan, { lueur: 0.2, fond: '#1c2a4a' });
    // parc subtropical et métro aérien
    t.rect(x, base - 6, a, b - (base - 6 - y), '#2f8a70'); t.rect(x, 84, a, 3, '#eefaf6'); t.rect(x, 87, a, 2, '#8ab8bc'); for (let i = 8; i < a; i += 38) { t.rect(x + i, 89, 5, 14, '#c8e0dc'); t.rect(x + i + 4, 89, 1, 14, '#8ab8bc'); } rogne(t, TURQ, y0);
  } }, Z(y0));
  const zf = t.forme().rect(x0, 9, l, y0 - 12), al = hasard(6); for (let i = 0; i < 21; i++) { const X = x0 + 8 + i * 21.4; arbre(t, X, y0 - 3, 6.5 + al() * 3, { g: i % 5 === 2 ? ['#c04a7c', '#f27aa0', '#ffc4d0'] : FEUILLU, tronc: 3, dans: zf, trait: i % 5 === 2 ? '#7a2a54' : '#12483c' }); }
  t.rect(x0, y0 - 4, l, 5, '#a8d0d0'); t.rect(x0, y0 - 4, l, 1, '#f4fffc'); t.rect(x0, y0 + 1, l, 2, '#4a8494');
  // le miroir d'eau et ses jets, au premier plan de la perspective
  t.peint(t.forme().poly([[196, y0 + 6], [318, y0 + 6], [330, y0 + 30], [184, y0 + 30]]), '#6aa0ac'); miroirBassin(t, y0);
  // lignes lumineuses façon circuit
  const L2 = '#2ad0d8', trait = (X, Y, w, h) => { t.rect(X - 1, Y - 1, w + 2, h + 2, '#7ac0c8'); t.rect(X, Y, w, h, L2); }; trait(60, 160, 120, 2); trait(180, 160, 2, 62); trait(180, 220, 160, 2); trait(338, 164, 2, 58); trait(338, 164, 116, 2); trait(96, 160, 2, 92); trait(96, 250, 70, 2); trait(414, 164, 2, 84); trait(360, 248, 56, 2); for (const [X, Y] of [[60, 161], [97, 251], [166, 251], [181, 161], [339, 165], [454, 165], [360, 249], [415, 249], [257, 221]]) { t.peint(t.forme().ovale(X, Y, 5, 4), '#7ac0c8'); t.peint(t.forme().ovale(X, Y, 3.6, 2.8), '#f4fffc'); t.peint(t.forme().ovale(X, Y, 2, 1.5), L2); lumiere(t, X, Y, 18, 12, '#5af0f0', 0.4); }
  lumiere(t, 257, 150, 220, 70, '#ffe0c0', 0.24); vignette(t, '#0c3450', 0.42); return t;
}
const miroirBassin = (t, y0) => { const f = t.forme().poly([[199, y0 + 8], [315, y0 + 8], [325, y0 + 27], [189, y0 + 27]]); t.peint(f, (x, y) => { const j = y - y0 - 8, d = Math.abs(x - 257), w = 3 + j * 0.5; const c = d < w ? '#c8f0f0' : melange('#ffc8a4', '#4ab0bc', Math.min(1, j / 16 + trame(x, y) * 0.3)); return (y * 3 + (x >> 4)) % 7 === 0 ? melange(c, '#ffffff', 0.5) : c; }); };

export function ecrans() {
  const y0 = 100, t = neuve(), P = ['#8a86c4', '#bab6e4', '#e6e4fc'];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = x - x0, j = y - y0, u = i % 34, v = j % 26, d = (i / 34 | 0) + (j / 26 | 0); let c = d % 2 ? P[1] : melange(P[1], P[2], 0.45); if (u === 33 || v === 25) c = P[0]; else if (u === 0 || v === 0) c = P[2]; const g = ((i - j * 0.8 + 600) % 130) / 130; if (g < 0.2) c = melange(c, '#ffffff', 0.3); t.px(x, y, c); }
  murs(t, { dessus: ['#1a1548', '#28206a', '#4438a0'], plinthe: ['#2c2474', '#6a5cc8', '#c0b4ff'], cote: ['#2c2474', '#43389c'], face: (t, x, y, a, b) => {
    t.rect(x, y, a, b, '#241c5c'); for (let i = 0; i < a; i += 20) t.rect(x + i, y, 1, b, '#322878'); t.rect(x, y, a, 7, '#3c3290'); for (let i = 6; i < a; i += 46) { t.rect(x + i, y + 2, 34, 3, '#ffffff'); t.rect(x + i, y + 5, 34, 1, '#b4a8ff'); lumiere(t, x + i + 17, y + 8, 30, 16, '#c8c0ff', 0.4); }
    // le mur d'écrans : chacun montre quelque chose
    const al = hasard(31), cadre = (X, Y, w, h) => { t.rect(X - 2, Y - 2, w + 4, h + 4, '#0e0a30'); t.rect(X - 2, Y - 2, w + 4, 1, '#6a5cc8'); };
    const mire = (X, Y, w, h, n) => { cadre(X, Y, w, h); const F = [
      () => { ['#ff5a8a', '#ffb03c', '#ffe85a', '#5ae08a', '#4ab8ff', '#a87aff'].forEach((c, i) => t.rect(X + Math.floor(i * w / 6), Y, Math.ceil(w / 6), h, c)); },
      () => { t.rect(X, Y, w, h, '#ff6a9c'); t.peint(t.forme().ovale(X + w * 0.36, Y + h * 0.4, w * 0.17, h * 0.2).ovale(X + w * 0.64, Y + h * 0.4, w * 0.17, h * 0.2).poly([[X + w * 0.2, Y + h * 0.48], [X + w * 0.8, Y + h * 0.48], [X + w * 0.5, Y + h * 0.86]]), '#ffffff'); },
      () => { for (let j = 0; j < h; j++) t.rect(X, Y + j, w, 1, melange('#1c4a94', '#ffb08a', j / h)); t.peint(t.forme().poly([[X, Y + h], [X + w * 0.3, Y + h * 0.4], [X + w * 0.5, Y + h * 0.7], [X + w * 0.74, Y + h * 0.3], [X + w, Y + h]]), '#1c2a5c'); },
      () => { t.rect(X, Y, w, h, '#0c2a3c'); for (let i = 0; i < w; i++) t.rect(X + i, Y + h / 2 + Math.sin(i * 0.5) * h * 0.28 | 0, 1, 2, '#5af0c0'); },
      () => { t.rect(X, Y, w, h, '#ffe04a'); t.rect(X + w * 0.28 | 0, Y + h * 0.28 | 0, 2, 4, '#3a2a1c'); t.rect(X + w * 0.66 | 0, Y + h * 0.28 | 0, 2, 4, '#3a2a1c'); for (let i = 0; i < w * 0.44; i++) t.px(X + w * 0.28 + i, Y + h * 0.6 + Math.sin(i / (w * 0.44) * Math.PI) * h * 0.18, '#3a2a1c'); },
      () => { for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 2) t.rect(X + i, Y + j, 2, 2, ['#e8e8ff', '#8a8ab8', '#4a4a78', '#c8c8f0'][(al() * 4) | 0]); },
      () => { t.rect(X, Y, w, h, '#2a1c60'); for (let i = 0; i < 5; i++) { const n = h * (0.25 + al() * 0.6); t.rect(X + 2 + i * (w - 4) / 5 | 0, Y + h - n | 0, Math.max(2, (w - 8) / 5 | 0), n, ['#ff7ad0', '#8a7aff', '#4ad8ff', '#5af0a0', '#ffe04a'][i]); } },
      () => { t.rect(X, Y, w, h, '#e84a4a'); t.peint(t.forme().poly([[X + w * 0.36, Y + h * 0.24], [X + w * 0.74, Y + h * 0.5], [X + w * 0.36, Y + h * 0.76]]), '#ffffff'); }][n % 8]; F(); t.peint(t.forme().poly([[X, Y], [X + w * 0.34, Y], [X, Y + h * 0.6]]), '#ffffff2c'); lumiere(t, X + w / 2, Y + h / 2, w, h, '#b0a0ff', 0.12); };
    let X = 40, n = 0; const lot = [[24, 16], [18, 24], [30, 20], [20, 14], [26, 18], [18, 16], [28, 22]]; for (const [xa, xb] of [[38, 168], [350, 476]]) for (let Y = 20, r = 0; Y < 70; r++) { X = xa + (r % 2) * 5; const hh = 21; while (X + 14 < xb) { const w = Math.min(lot[(n + r * 3) % 7][0], xb - X), h = lot[(n * 3 + r) % 7][1] > 19 ? hh - 3 : 15; mire(X, Y + (hh - 3 - h >> 1), w - 1, h, n * 5 + r); X += w + 5; n++; } Y += hh + 4; }
    // Lila et Max filmés par une caméra d'exposition
    const portrait = (X, qui, d, e, c) => { cadre(X, 18, 40, 42); t.rect(X, 18, 40, 42, c); for (let j = 0; j < 42; j += 3) t.rect(X, 18 + j, 40, 1, melange(c, '#ffffff', 0.25)); const g = tete(QUI[qui], d, e), z = new Toile(40, 42); z.colle(g, 20 - (g.l >> 1), 1); t.colle(z, X, 18); t.rect(X + 33, 21, 4, 4, '#ff3a4a'); t.rect(X, 18, 40, 1, '#ffffff66'); }; portrait(180, 'lila-adulte', 'bas', 'joie', '#ff9ac4'); portrait(294, 'max-adulte', 'bas', 'joie', '#7ac8ff');
    neon(t, 239, 14, ['爱', '心'], NEON.rose, { horizontal: true, cadre: NEON.cyan });
    // comptoirs remplis de composants
    t.rect(x, 74, a, b - (74 - y), '#1c1650'); for (const [xa, w] of [[34, 192], [290, 190]]) { t.rect(xa, 74, w, 3, '#e8e4ff'); t.rect(xa, 77, w, 2, '#8a7ce0'); t.rect(xa, 79, w, 21, '#4a3cae'); t.rect(xa, 79, w, 14, '#2a2080'); for (let i = 0; i < w / 7 - 1; i++) { const k = al() * 5 | 0, A = xa + 4 + i * 7, B = 82 + (i % 2) * 4; if (k === 0) { t.rect(A, B, 5, 4, '#1c1c2c'); t.rect(A, B + 4, 5, 1, '#d8d8e8'); } else if (k === 1) t.rect(A, B, 4, 4, '#3ad08a'); else if (k === 2) { t.rect(A, B, 2, 5, '#ff5a6a'); t.rect(A + 3, B + 1, 2, 4, '#ffe04a'); } else if (k === 3) t.peint(t.forme().ovale(A + 2, B + 2, 2.6, 2.6), '#ff9a3c'); else t.rect(A, B + 1, 5, 3, '#8ae0ff'); } t.rect(xa, 93, w, 1, '#8a7ce0'); } rogne(t, ['#1a1548', '#28206a', '#4438a0'], y0);
  } }, Z(y0));
  // reflets colorés des écrans sur le sol ciré, câbles, autocollants
  [[52, '#ff6a9c'], [84, '#ffe04a'], [118, '#5ae08a'], [150, '#4ab8ff'], [196, '#ff9ac4'], [310, '#7ac8ff'], [364, '#ff8ad0'], [400, '#a87aff'], [434, '#ffb03c'], [462, '#5af0c0']].forEach(([X, c]) => reflet(t, X - 8, y0 + 4, 18, 58, c, 0.5));
  for (const [X, Y, w, c] of [[60, 208, 92, '#ff5a8a'], [352, 188, 100, '#3ac0ff'], [210, 262, 120, '#ffd24a']]) for (let i = 0; i < w; i++) { const Y2 = Y + Math.sin(i * 0.09) * 6 + Math.sin(i * 0.23) * 2; t.rect(X + i, Y2 + 2, 1, 1, '#6a66a466'); t.rect(X + i, Y2, 1, 2, c); t.px(X + i, Y2, melange(c, '#ffffff', 0.5)); }
  for (const [X, Y] of [[60, 208], [152, 214], [352, 188], [451, 190], [210, 262], [329, 258]]) { t.ombre(t.forme().rect(X - 3, Y - 2, 7, 6), ['#3a3478', '#5c54a8', '#a8a0e8'], { bas: 1, droite: 1 }); t.rect(X - 1, Y - 5, 1, 3, '#e8e8ff'); t.rect(X + 1, Y - 5, 1, 3, '#e8e8ff'); }
  const al = hasard(44); for (let i = 0; i < 22; i++) { const X = x0 + 10 + al() * (l - 20) | 0, Y = y0 + 40 + al() * 130 | 0; if (i % 3) { t.rect(X, Y, 4, 3, '#2c2c44'); t.rect(X, Y + 3, 4, 1, '#e8d080'); } else { t.peint(t.forme().ovale(X, Y, 3.4, 2.4), '#ff8ab0'); t.px(X, Y, '#ffffff'); } } lumiere(t, cx, 190, 230, 90, '#ffffff', 0.14); vignette(t, '#140e40', 0.5); return t;
}
export const VILLES_SZ = { tours, ecrans };
