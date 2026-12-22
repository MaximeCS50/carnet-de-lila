// Fonds de salles de l'étage 1 : Livry-Gargan, l'adolescence.
import { S, Toile, hasard, briques, lattes, dalles, grain, herbe, fissure, murs, lumiere, vignette, colleBas, panneau, melange, trame } from './decor.mjs';
import { ecris, centre } from './police.mjs';
import * as A from './accessoires-livry.mjs';
const { L, H, x0, y0, x1, y1, cx } = S, l = x1 - x0, h = y1 - y0;
const NUIT = ['#1c1428', '#2a1f3a', '#40304f'], PL = ['#2a1a2c', '#5c4058', '#8a6680'];
const neuve = () => new Toile(L, H);
const coeurCraie = (t, x, y, c) => t.texte(x, y, ['.C.C.', 'C.C.C', 'C...C', '.C.C.', '..C..'], { C: c });
const neon = (t, x, c = '#ffe9b0') => { t.rect(x - 18, 10, 36, 4, '#3a2a44'); t.rect(x - 16, 11, 32, 2, '#fff6d8'); lumiere(t, x, 60, 120, 110, c, 0.26); };

export function couloir(v = 0) { const t = neuve();
  dalles(t, x0, y0, l, h, ['#3d5a5e', '#5a8280', '#7ba39a'], ['#8d7f70', '#c0b096', '#dccfb2']);
  murs(t, { dessus: NUIT, plinthe: PL, cote: ['#4a3350', '#6a4a68'], face: (t, x, y, a, b) => { t.rect(x, y, a, b, '#8a5a6a'); t.rect(x, y, a, 14, '#d8b88e'); t.rect(x, y + 14, a, 2, '#5c3a4e'); grain(t, x, y, a, b, ['#7a4c5e', '#c8a47c'], 260); } });
  for (const X of v ? [60, 94, 128, 386, 420] : [94, 128, 162, 330, 364, 398]) t.colle(A.casier(), X - 18, 0);
  const al = hasard(3 + v); for (let i = 0; i < 6; i++) fissure(t, x0 + al() * l, y0 + 20 + al() * (h - 40), 16, '#3d3a44', al);
  for (let i = 0; i < 9; i++) { const x = x0 + 20 + al() * (l - 50) | 0, y = y0 + 24 + al() * (h - 50) | 0; t.rect(x, y, 9, 7, '#f2e8da'); t.rect(x + 1, y + 2, 6, 1, '#8aa2c4'); t.rect(x + 1, y + 4, 4, 1, '#8aa2c4'); t.rect(x, y + 7, 9, 1, '#4d3f4a'); }
  t.rect(v ? 176 : 206, 14, 15, 19, '#fff0c8'); t.rect(v ? 178 : 208, 17, 11, 7, '#e05a6a'); t.rect(v ? 178 : 208, 27, 9, 1, '#6a4a58');
  neon(t, 150); neon(t, 364); vignette(t); return t; }

export function classe() { const t = neuve();
  lattes(t, x0, y0, l, h, ['#6a3e34', '#a5694c', '#c98a60']);
  murs(t, { dessus: NUIT, plinthe: ['#3a2420', '#7a4a38', '#a87050'], cote: ['#7a6248', '#a08260'], face: (t, x, y, a, b) => { t.rect(x, y, a, b, '#c9a878'); grain(t, x, y, a, b, ['#b8966a', '#dcbf90'], 300); t.rect(x, y + 20, a, 1, '#a08260'); } });
  for (const X of [62, 296]) { t.rect(X, 11, 150, 26, '#6a4030'); t.rect(X + 2, 13, 146, 20, '#28483e'); t.rect(X + 2, 13, 146, 1, '#3c6a58'); t.rect(X + 10, 33, 60, 2, '#d8c8b0'); t.rect(X + 20, 32, 6, 2, '#fff'); }
  ecris(t, 'Lundi : contrôle !', 72, 18, '#cfe0d0'); coeurCraie(t, 188, 20, '#f2a0ac'); ecris(t, 'a² + b² = ?'.replace(/²/g, '2'), 306, 18, '#cfe0d0'); t.peint(t.forme().poly([[410, 30], [430, 30], [420, 16]]).sauf(t.forme().poly([[412, 29], [428, 29], [420, 18]])), '#cfe0d0');
  const al = hasard(17); for (let i = 0; i < 12; i++) { const x = x0 + 16 + al() * (l - 40) | 0, y = y0 + 20 + al() * (h - 40) | 0; t.rect(x, y, 6, 1, '#e9ddcf'); t.rect(x + 1, y + 1, 3, 1, '#c6a890'); }
  lumiere(t, 140, 120, 150, 130, '#ffe0a0', 0.3); lumiere(t, 374, 120, 150, 130, '#ffe0a0', 0.3); vignette(t); return t; }

export function cour() { const t = neuve();
  t.rect(x0, y0, l, h, '#645c70'); grain(t, x0, y0, l, h, ['#584f64', '#736a80', '#4e4659'], 5200); 
  murs(t, { dessus: NUIT, plinthe: PL, cote: ['#5a3038', '#84464a'], face: (t, x, y, a, b) => briques(t, x, y, a, b, ['#5c2f3a', '#9a5250', '#c47a68']) });
  // marelle et tracés à la craie
  const c = '#cfc8d8'; for (let i = 0; i < 6; i++) { const X = 92 + i * 24, w = i % 2 ? [-13, 11] : [0]; for (const d of w) { const f = t.forme().rect(X, 214 + d, 22, 22), g = t.forme().rect(X + 1, 215 + d, 20, 20); t.peint(f.sauf(g), c + 'cc'); ecris(t, String(i + 1), X + 9, 222 + d, c); } }
  t.peint(t.forme().ovale(392, 130, 44, 30).sauf(t.forme().ovale(392, 130, 42, 28)), c + '99'); coeurCraie(t, 380, 122, '#f2a0ac'); ecris(t, 'M+L', 390, 122, '#f2a0ac');
  const al = hasard(12); for (let i = 0; i < 9; i++) fissure(t, x0 + al() * l, y0 + 20 + al() * (h - 40), 22, '#443c50', al);
  for (let i = 0; i < 34; i++) { const x = (al() < 0.5 ? x0 + al() * 150 : x1 - al() * 150) | 0; t.rect(x, 9, 3, 6 + al() * 18 | 0, al() < 0.5 ? '#3c7a4c' : '#5c9a54'); }
  for (let i = 0; i < 26; i++) { const x = x0 + al() * l | 0, y = y0 + 10 + al() * (h - 14) | 0; t.rect(x, y, 3, 2, ['#c4633c', '#e8a83c', '#a84a3c'][al() * 3 | 0]); }
  lumiere(t, cx, 150, 230, 130, '#ffb888', 0.24); vignette(t); return t; }

const haie = (t, x, y, a, b) => { const al = hasard(31); t.rect(x, y, a, b, '#2c5a3c'); for (let i = 0; i < a * b / 14; i++) { const X = x + al() * (a - 3) | 0, Y = y + al() * (b - 2) | 0, c = al() < 0.4 ? '#1e4430' : al() < 0.6 ? '#4a8a50' : '#3a7046'; t.rect(X, Y, 3, 1, c); t.px(X + 1, Y + 1, c); } for (let i = 0; i < 12; i++) { const X = x + al() * (a - 4) | 0, Y = y + 3 + al() * (b - 9) | 0; t.rect(X, Y, 3, 3, '#f7a8b8'); t.px(X + 1, Y + 1, '#ffe08a'); } };
const MURPARC = { dessus: ['#142a24', '#1e3c30', '#2e5840'], plinthe: ['#1a2c24', '#2e4a36', '#5a8a54'], cote: ['#24482f', '#336440'], face: haie };
export function parc() { const t = neuve();
  herbe(t, x0, y0, l, h, ['#3a6a4a', '#5a8f58', '#86b86a']);
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const a = Math.abs(y - 163 - Math.sin(x / 40) * 7), b = Math.abs(x - 257 - Math.sin(y / 30) * 6), d = Math.min(a, b); if (d < 25 + trame(x, y) * 3) t.px(x, y, d > 23 ? '#8a7450' : (x * 7 + y * 13) % 41 === 0 ? '#a08a60' : (x * 5 + y * 3) % 53 === 0 ? '#dcc696' : '#c4ac7c'); }
  const al = hasard(14); for (let i = 0; i < 40; i++) { const x = x0 + 6 + al() * (l - 12) | 0, y = y0 + 10 + al() * (h - 16) | 0, c = t.lit(x, y); if (c[1] > c[0]) { const k = ['#fff3a8', '#f7a8b8', '#cfe0ff'][al() * 3 | 0]; t.px(x, y - 1, k); t.px(x - 1, y, k); t.px(x + 1, y, k); t.px(x, y + 1, k); t.px(x, y, '#ffb03a'); } }
  murs(t, MURPARC); lumiere(t, cx, 160, 240, 130, '#ffd890', 0.24); vignette(t, '#0c1420'); return t; }

export function college() { const t = neuve();
  t.rect(x0, y0, l, h, '#8a7f8c'); dalles(t, x0, y0, l, h, ['#6c6272', '#948898', '#b0a4b0'], ['#6c6272', '#9c90a0', '#b8acb8'], 22);
  t.rect(x0, 196, l, 86, '#4c465a'); grain(t, x0, 196, l, 86, ['#423c50', '#5a5468'], 1500); t.rect(x0, 192, l, 5, '#c8bcc4'); t.rect(x0, 197, l, 2, '#332c40'); for (let x = 60; x < 470; x += 46) t.rect(x, 238, 24, 3, '#e8dca8');
  murs(t, { dessus: NUIT, plinthe: PL, cote: ['#5a3038', '#84464a'], face: (t, x, y, a, b) => briques(t, x, y, a, b, ['#8a5a40', '#d09a6a', '#eabf90'], 16, 7) });
  // façade qui descend dans la salle, avec grille, fenêtres et fronton
  briques(t, x0, y0, l, 46, ['#8a5a40', '#d09a6a', '#eabf90'], 16, 7); t.rect(x0, 88, l, 5, '#5c4058'); t.rect(x0, 86, l, 2, '#e8d8b8'); for (let y = 0; y < 8; y++) t.rect(x0, 93 + y, l, 1, y < 4 ? '#160c2066' : '#160c2033');
  for (const X of [52, 96, 140, 334, 378, 422]) for (const Y of [14, 53]) { t.rect(X - 2, Y - 2, 36, 27, '#6a4238'); t.rect(X, Y, 32, 23, '#fff0d8'); t.rect(X + 2, Y + 2, 13, 19, (X + Y) % 3 ? '#ffd878' : '#4c6a90'); t.rect(X + 17, Y + 2, 13, 19, (X + Y) % 3 ? '#ffd878' : '#4c6a90'); t.rect(X + 2, Y + 11, 28, 1, '#fff0d8'); t.rect(X + 3, Y + 3, 3, 4, '#fff6cc'); }
  t.rect(190, 4, 134, 84, '#e8d8b8'); t.rect(190, 4, 3, 84, '#fff6e0'); t.rect(321, 4, 3, 84, '#a88a70'); t.peint(t.forme().poly([[184, 14], [330, 14], [257, 0]]), '#a04c52'); 
  t.rect(198, 18, 118, 26, '#3a4a78'); t.rect(199, 19, 116, 24, '#4a5e98'); centre(t, 'COLLÈGE', 257, 22, '#ffe9b0'); centre(t, 'Edouard Herriot', 257, 33, '#ffffff');
  t.rect(226, 50, 62, 38, '#3a2a3c'); t.rect(230, 52, 26, 36, '#5a7a88'); t.rect(258, 52, 26, 36, '#5a7a88'); t.rect(232, 54, 22, 16, '#ffe9b0'); t.rect(260, 54, 22, 16, '#ffe9b0'); t.rect(252, 70, 2, 5, '#ffd24a'); t.rect(260, 70, 2, 5, '#ffd24a');
  t.rect(222, 88, 70, 4, '#cfc0b8'); t.rect(216, 92, 82, 4, '#b0a0a0');
  const g = '#3c5a4c'; for (const [a, b] of [[36, 206], [308, 478]]) { t.rect(a, 100, b - a, 2, g); t.rect(a, 118, b - a, 2, g); for (let x = a + 3; x < b; x += 7) { t.rect(x, 97, 2, 26, g); t.px(x, 96, '#8ab09a'); } }
  colleBas(t, A.arbre(false), 68, 188); colleBas(t, A.arbre(true), 446, 188);
  lumiere(t, cx, 150, 240, 140, '#ffc078', 0.3); lumiere(t, 257, 70, 60, 50, '#fff0c0', 0.3); vignette(t); return t; }

export function lac() { const t = neuve();
  herbe(t, x0, y0, l, h, ['#345a58', '#4e8068', '#7cb07c']);
  murs(t, { ...MURPARC, face: (t, x, y, a, b) => { for (let j = 0; j < b; j++) t.rect(x, y + j, a, 1, melange('#3a2c5c', '#f08a78', j / b)); const al = hasard(6); for (let i = 0; i < a; i++) { const n = 9 + Math.sin(i / 17) * 5 + Math.sin(i / 7) * 3; t.rect(x + i, y + b - n | 0, 1, n + 1 | 0, '#2c3a50'); } for (let i = 0; i < 20; i++) t.rect(x + al() * a | 0, y + b - 6 + al() * 4 | 0, 2, 2, '#ffd878'); } });
  // l'eau : reflets du couchant
  const eau = t.forme().ovale(257, 104, 196, 62, 2.8).sauf(t.forme().rect(0, 0, L, y0)); t.peint(t.forme().ovale(257, 106, 202, 65, 2.8).sauf(t.forme().rect(0, 0, L, y0)), '#b89a70');
  t.peint(eau, (x, y) => { const d = Math.floor((y - 44) / 22 + trame(x, y) * 0.8) / 5; return melange(melange('#e88a80', '#5a5a98', Math.min(1, d * 1.5)), '#34467c', Math.max(0, d - 0.5)); });
  const al = hasard(44); for (let i = 0; i < 150; i++) { const x = 70 + al() * 374 | 0, y = 50 + al() * 112 | 0, n = 4 + al() * 14 | 0; if (eau.a(x, y) && eau.a(x + n, y)) t.rect(x, y, n, 1, al() < 0.5 ? '#ffc8a0' : '#8a86c0'); }
  for (let i = 0; i < 26; i++) { const w = 26 - i * 0.7, y = 48 + i * 4; if (y < 158) t.rect(257 - w / 2 + Math.sin(i) * 4 | 0, y, w | 0, 1, '#ffe9b0'); }
  for (const [X, Y, d] of [[150, 96, 1], [176, 108, 1], [352, 92, -1]]) { t.ombre(t.forme().ovale(X, Y, 8, 4), ['#c0b0b8', '#fff8ee', '#ffffff']); t.rect(X + d * 6, Y - 9, 3, 8, '#fff8ee'); t.rect(X + d * 6 + (d > 0 ? 2 : -2), Y - 9, 3, 2, '#f2a33a'); t.rect(X - 9, Y + 4, 18, 1, '#ffd8b8'); }
  for (const [X, Y] of [[96, 130], [110, 138], [400, 132], [414, 124]]) { t.peint(t.forme().ovale(X, Y, 7, 3), '#5c9a64'); t.px(X, Y - 2, '#f7a8b8'); t.rect(X - 1, Y - 3, 3, 2, '#ffd0dc'); }
  // chemin puis barrière tout autour du bord
  for (let y = 176; y < 236; y++) for (let x = x0; x < x1; x++) if (y > 180 + Math.sin(x / 30) * 3 && y < 232 + Math.sin(x / 24) * 4) t.px(x, y, (x * 7 + y * 13) % 41 === 0 ? '#9a8468' : (x * 5 + y * 3) % 47 === 0 ? '#e0ca9c' : '#c8b084');
  const b = ['#3a2a30', '#7a5240', '#b07c58']; for (let x = 40; x < 476; x += 2) { const u = (x - 257) / 216, y = 172 - Math.max(0, Math.abs(u) - 0.72) * 220; if (y < 88) continue; for (const d of [-14, -6]) { t.rect(x, y + d | 0, 2, 3, b[1]); t.rect(x, y + d | 0, 2, 1, b[2]); t.rect(x, y + d + 3 | 0, 2, 1, b[0]); } if (x % 26 === 0) { t.rect(x - 1, y - 18 | 0, 5, 20, b[1]); t.rect(x - 1, y - 18 | 0, 1, 20, b[2]); t.rect(x + 3, y - 18 | 0, 1, 20, b[0]); t.rect(x - 2, y - 19 | 0, 7, 2, b[2]); } }
  colleBas(t, A.banc(), 112, 208); colleBas(t, A.banc(), 402, 208); colleBas(t, A.banc(), 160, 276); colleBas(t, A.banc(), 354, 276);
  colleBas(t, A.lampadaire(), 62, 206); colleBas(t, A.lampadaire(), 452, 206); colleBas(t, A.buisson(), 60, 274); colleBas(t, A.buisson(), 454, 274);
  lumiere(t, 62, 130, 70, 80, '#ffd878', 0.4); lumiere(t, 452, 130, 70, 80, '#ffd878', 0.4); lumiere(t, cx, 190, 170, 80, '#ffb090', 0.24); vignette(t, '#140c28'); return t; }

export function gymnase() { const t = neuve();
  lattes(t, x0, y0, l, h, ['#8a4a30', '#c47c48', '#e8a868'], 8, hasard(3));
  const trait = (f, c) => t.peint(f, c); trait(t.forme().ovale(cx, 163, 56, 56).sauf(t.forme().ovale(cx, 163, 53, 53)), '#fff0d8bb'); trait(t.forme().rect(cx - 1, y0, 3, h), '#fff0d8bb'); trait(t.forme().rect(x0 + 10, y0 + 10, l - 20, h - 20).sauf(t.forme().rect(x0 + 13, y0 + 13, l - 26, h - 26)), '#5a86c0bb');
  for (const s of [0, 1]) { const X = s ? x1 - 70 : x0 + 13; trait(t.forme().rect(X, 118, 57, 90).sauf(t.forme().rect(X + 3, 121, 51, 84)), '#d8505abb'); }
  murs(t, { dessus: NUIT, plinthe: ['#2a1a2c', '#4a5a8c', '#7a90c4'], cote: ['#4a3350', '#6a4a68'], face: (t, x, y, a, b) => { t.rect(x, y, a, b, '#7a86a8'); grain(t, x, y, a, b, ['#6c789a', '#8c98b8'], 300); } });
  for (const X of [60, 120, 340, 400]) { for (let y = 12; y < 40; y += 5) t.rect(X, y, 48, 2, '#d8a060'); t.rect(X, 10, 3, 30, '#9a6238'); t.rect(X + 45, 10, 3, 30, '#9a6238'); }
  t.rect(182, 10, 34, 20, '#fff8ee'); t.rect(190, 18, 18, 12, '#d8505a'); t.rect(192, 20, 14, 10, '#fff8ee'); 
  t.rect(296, 11, 38, 20, '#1e1420'); ecris(t, 'JC', 301, 17, '#ff6a5a'); ecris(t, '-', 313, 17, '#ff6a5a'); ecris(t, 'L', 319, 17, '#ffd24a');
  t.ombre(t.forme().ovale(66, 262, 9, 9), ['#a8501c', '#e8843a', '#ffb868']); t.rect(65, 253, 1, 18, '#5a2c14'); t.rect(57, 262, 18, 1, '#5a2c14');
  t.ombre(t.forme().rect(416, 252, 50, 20), ['#2a4a7a', '#3e6aa8', '#6c98d0']); t.rect(424, 252, 1, 20, '#2a4a7a');
  neon(t, 150); neon(t, 364); vignette(t); return t; }

export function bonus() { const t = neuve();
  lattes(t, x0, y0, l, h, ['#5a3040', '#8a4e54', '#b07468']);
  const tapis = t.forme().ovale(cx, 166, 120, 62); t.peint(tapis, '#a83a50'); t.peint(tapis.copie().sauf(t.forme().ovale(cx, 166, 114, 57)), '#ffd98a'); t.peint(t.forme().ovale(cx, 166, 96, 46).sauf(t.forme().ovale(cx, 166, 93, 43)), '#e8788a');
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; coeurCraie(t, cx - 2 + Math.cos(a) * 104 | 0, 164 + Math.sin(a) * 50 | 0, '#ffd98a'); }
  murs(t, { dessus: NUIT, plinthe: ['#3a2420', '#8a5a38', '#c8905a'], cote: ['#6a3a58', '#8c5070'], face: (t, x, y, a, b) => { t.rect(x, y, a, b, '#a85c78'); for (let i = 0; i < a; i += 12) for (let j = 0; j < b; j += 10) t.rect(x + i + ((j / 10) % 2) * 6, y + j + 2, 2, 2, '#d08a98'); } });
  for (let i = 0; i < 30; i++) { const x = 40 + i * 15, y = 14 + Math.abs(Math.sin(i * 0.6)) * 9 | 0; if (Math.abs(x - 257) < 30) continue; t.rect(x - 7, y - 2, 15, 1, '#3a2030'); t.rect(x, y, 3, 4, ['#ffd24a', '#7ad0ff', '#ff8aa2', '#a8e07a'][i % 4]); lumiere(t, x, y + 2, 12, 12, '#fff0c0', 0.5, 3); }
  for (const X of [60, 454]) colleBas(t, A.pot(), X, 78); lumiere(t, cx, 160, 200, 120, '#ffe0a0', 0.42); vignette(t); return t; }

export function secret() { const t = neuve();
  t.rect(x0, y0, l, h, '#4c3a5c'); grain(t, x0, y0, l, h, ['#423250', '#5a476c', '#3a2a48'], 4200);
  murs(t, { dessus: NUIT, plinthe: PL, cote: ['#6a4a34', '#94683e'], face: (t, x, y, a, b) => { t.rect(x, y, a, b, '#b8864e'); for (let i = 0; i < a; i += 56) { t.rect(x + i, y, 1, b, '#7a5430'); t.rect(x + i + 1, y, 1, b, '#dcae74'); } for (let j = 6; j < b; j += 12) t.rect(x, y + j, a, 1, '#a07040'); } });
  const al = hasard(9); for (let i = 0; i < 70; i++) { const x = x0 + al() * l | 0, y = y0 + 12 + al() * (h - 20) | 0, c = ['#fff3a8', '#cfe0ff', '#ffb0c0'][al() * 3 | 0]; t.px(x, y, c); if (al() < 0.35) { t.px(x - 1, y, c); t.px(x + 1, y, c); t.px(x, y - 1, c); t.px(x, y + 1, c); } }
  ecris(t, 'CABANE', 70, 18, '#5a3418'); ecris(t, 'interdite aux profs', 322, 18, '#5a3418'); t.peint(t.forme().ovale(cx, 170, 90, 44), '#6a5a94'); t.peint(t.forme().ovale(cx, 168, 84, 40), '#8474b0');
  lumiere(t, cx, 160, 160, 110, '#ffd890', 0.45); vignette(t, '#0c0614', 0.8); return t; }
export const FONDS = { couloir: () => couloir(0), couloir2: () => couloir(1), classe, cour, parc, college, lac, gymnase, bonus, secret };
