// Étage 4, première ville : Hong Kong. La ruelle aux néons et la baie, la nuit.
import { S, Toile, hasard, grain, murs, lumiere, vignette, melange, trame } from './decor.mjs';
import { rogne } from './jour.mjs';
import { NUIT4, LAQUE, ORC, NEON, neon, neonIcone, lampion, guirlande, tour, reflet, vapeur, fil, etoiles, miroirEau, toitCourbe } from './chine.mjs';
const { L, H, x0, x1, y1, cx } = S, l = x1 - x0, neuve = () => new Toile(L, H), Z = (y0) => ({ ...S, y0 });
export const bordNuit = (dessus = NUIT4, plinthe = ['#1a1236', '#4a3c78', '#8a78b8'], cote = ['#1e1640', '#33285c']) => ({ dessus, plinthe, cote });
const degrade = (t, x, y, a, b, c) => { for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const v = (j / b) * (c.length - 0.2), n = Math.min(c.length - 1, Math.max(0, Math.floor(v + trame(x + i, y + j) - 0.5))); t.px(x + i, y + j, c[n]); } };
const teinte = (t, x, y) => t.lit(x, y);

// Façade d'immeuble ancien : fenêtres, climatiseurs, linge aux perches.
function vieux(t, x, haut, w, bas, c, graine, { fenetre = ['#ffd878', '#ff9a78', '#8ae0f0', '#ffb0e0'], taux = 0.55 } = {}) {
  const al = hasard(graine); t.rect(x, haut, w, bas - haut, c[1]); t.rect(x, haut, 2, bas - haut, c[2]); t.rect(x + w - 3, haut, 3, bas - haut, c[0]); t.rect(x - 1, haut, w + 2, 2, c[2]);
  for (let y = haut + 5; y + 9 < bas; y += 14) { t.rect(x, y + 11, w, 1, c[0]); for (let X = x + 5; X + 9 < x + w; X += 14) { const v = al(), f = fenetre[(al() * fenetre.length) | 0]; t.rect(X - 1, y - 1, 10, 10, c[0]); if (v < taux) { t.rect(X, y, 8, 8, f); t.rect(X, y, 8, 2, melange(f, '#ffffff', 0.4)); if (al() < 0.4) t.rect(X, y + 3, 3, 5, melange(f, c[0], 0.6)); } else t.rect(X, y, 8, 8, melange(c[0], '#0a0618', 0.35)); t.rect(X + 4, y, 1, 8, c[0]);
    if (al() < 0.35) { t.rect(X, y + 7, 8, 4, '#a8a4c0'); t.rect(X, y + 7, 8, 1, '#e0dcf0'); t.rect(X + 1, y + 9, 4, 1, '#6a6488'); } else if (al() < 0.25) { t.rect(X - 2, y + 7, 13, 1, '#d8d0e8'); for (let q = 0; q < 3; q++) t.rect(X - 1 + q * 4, y + 8, 3, 4, ['#f06a8a', '#ffffff', '#5ac0e0', '#ffd24a'][(al() * 4) | 0]); } } }
}
// Sol mouillé : bitume violet, joints discrets, éclats de lumière.
export function mouille(t, y0, [s, m, c], graine = 7) { const al = hasard(graine); for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const u = (x - x0 + (((y - y0) / 26 | 0) % 2) * 26) % 52, v = (y - y0) % 26, r = Math.sin(((x - x0) / 52 | 0) * 12.9 + ((y - y0) / 26 | 0) * 78.2) * 43758.5, q = r - Math.floor(r); t.px(x, y, u === 0 || v === 0 ? s : u === 1 || v === 1 ? melange(m, c, 0.4) : melange(m, q < 0.5 ? s : c, Math.abs(q - 0.5) * 0.35)); } grain(t, x0, y0, l, y1 - y0, [s, melange(m, c, 0.5), m], 2600, al); }
// Flaque : miroir sombre, liseré clair, éclats colorés.
export function flaque(t, x, y, a, b, cs, fond = '#1c1650') { const f = t.forme().ovale(x, y, a, b).ovale(x + a * 0.5, y + b * 0.4, a * 0.5, b * 0.6).ovale(x - a * 0.6, y - b * 0.2, a * 0.4, b * 0.55); t.peint(f, (X, Y) => { const i = Math.floor((X - x + a) / (a * 2) * cs.length), c = cs[Math.max(0, Math.min(cs.length - 1, i))]; const w = Math.sin(Y * 1.5 + Math.sin(X * 0.16) * 1.3) + (trame(X, Y) - 0.5) * 0.9; return melange(fond, c, w > 0.45 ? 0.78 : w > -0.3 ? 0.46 : 0.18); }); t.peint(f.copie().si((X, Y) => f.a(X, Y - 1), 0), '#b0a0f0'); t.peint(f.copie().si((X, Y) => f.a(X, Y + 1), 0), '#0c0828'); }

export function ruelle() {
  const y0 = 100, t = neuve(); mouille(t, y0, ['#1d1638', '#2f2654', '#4e4080']);
  murs(t, { ...bordNuit(), face: (t, x, y, a, b) => {
    degrade(t, x, y, a, 60, ['#160e34', '#2a1658', '#4e2278', '#8a3088', '#d04a90']); etoiles(t, x + 190, y, 80, 30, 14);
    // au loin, la rue qui s'enfonce entre deux rangées d'enseignes
    [[212, 30, 26, 5], [238, 22, 20, 8], [258, 26, 22, 3], [282, 20, 28, 9]].forEach(([X, h, w, g]) => tour(t, X, h, w, 74, ['#2a1650', '#4a2270', '#7a3a90'], { vitres: ['#ffd878', '#ff8ab8', '#8ae0f0'], taux: 0.6, u: 2, v: 2, pu: 4, pv: 5, al: hasard(g) }));
    vieux(t, x, 9, 74, y + b, ['#201440', '#382660', '#5c4490'], 5); vieux(t, x + 74, 18, 58, y + b, ['#2c1440', '#542460', '#8a4088'], 9); vieux(t, x + 132, 28, 48, y + b, ['#16204a', '#2a3a70', '#4e6aa0'], 12);
    vieux(t, x + 392, 9, 64, y + b, ['#16204a', '#2a3870', '#4c62a4'], 15); vieux(t, x + 332, 20, 60, y + b, ['#2c1440', '#4e2260', '#843c88'], 22); vieux(t, x + 280, 30, 52, y + b, ['#201440', '#3a2862', '#604894'], 31);
    // les boutiques du rez-de-chaussée
    const boutique = (X, w, c, f) => { t.rect(X, 66, w, 34, '#120a24'); t.rect(X, 62, w, 5, c); t.rect(X, 62, w, 1, melange(c, '#ffffff', 0.5)); f(X, w); lumiere(t, X + w / 2, 86, w * 0.62, 26, c, 0.34); };
    boutique(34, 74, '#ffb84a', (X, w) => { t.rect(X + 3, 69, w - 6, 31, '#8a4a24'); t.rect(X + 3, 69, w - 6, 12, '#ffd890'); for (let i = 0; i < 6; i++) { t.rect(X + 8 + i * 11, 70, 1, 4, '#4a2418'); t.ombre(t.forme().ovale(X + 8.5 + i * 11, 78, 3, 4.4), ['#8a3a18', '#c8642c', '#ffa860'], { bas: 1, droite: 1 }); } t.rect(X + 3, 86, w - 6, 3, '#f0c070'); t.rect(X + 3, 89, w - 6, 11, '#5a2c1c'); for (let i = 0; i < 4; i++) { t.ombre(t.forme().ovale(X + 13 + i * 16, 85, 6, 3.4), ['#a8a0b8', '#f0ecf4', '#ffffff'], { bas: 1, droite: 1 }); t.rect(X + 9 + i * 16, 82, 8, 1, '#ffb84a'); } }); // les canards laqués et les bols
    boutique(112, 58, '#3ae0f0', (X, w) => { t.rect(X + 3, 69, w - 6, 31, '#123a54'); for (let j = 0; j < 3; j++) { t.rect(X + 4, 78 + j * 9, w - 8, 1, '#8af0ff'); for (let i = 0; i < 7; i++) t.rect(X + 6 + i * 7, 73 + j * 9, 4, 5, ['#ff6aa0', '#ffe04a', '#8af0a0', '#ffffff'][(i + j) % 4]); } });
    boutique(176, 48, '#ff6aa0', (X, w) => { for (let j = 70; j < 100; j += 3) { t.rect(X + 3, j, w - 6, 2, '#5a4a7a'); t.rect(X + 3, j, w - 6, 1, '#8a78a8'); } neonIcone(t, X + 18, 78, 'coeur', NEON.rose, { lueur: 0.3 }); });
    t.rect(229, 58, 56, 42, '#0e0820'); t.rect(232, 62, 50, 38, '#1c1238'); for (let i = 0; i < 5; i++) t.rect(236 + i * 9, 64, 1, 36, '#2c1e50');
    boutique(290, 50, '#8a6aff', (X, w) => { t.rect(X + 3, 69, w - 6, 31, '#2a1c60'); for (let i = 0; i < 3; i++) { t.rect(X + 6 + i * 14, 72, 11, 16, '#0c0818'); t.rect(X + 7 + i * 14, 73, 9, 12, ['#ff8ac8', '#8af0ff', '#ffe08a'][i]); t.rect(X + 9 + i * 14, 76, 5, 3, '#ffffff'); } t.rect(X + 3, 92, w - 6, 8, '#1c1240'); });
    boutique(344, 62, '#5af0a0', (X, w) => { t.rect(X + 3, 69, w - 6, 31, '#174a3c'); for (let i = 0; i < 9; i++) { t.rect(X + 6 + i * 6, 88 - (i % 3) * 2, 5, 12, ['#ff7a4a', '#ffd24a', '#a8e05a'][i % 3]); t.rect(X + 6 + i * 6, 88 - (i % 3) * 2, 5, 1, '#ffffff'); } t.rect(X + 8, 70, 18, 10, '#f0fff4'); for (let i = 0; i < 3; i++) t.rect(X + 10, 72 + i * 3, 13, 1, '#2a8a5a'); });
    boutique(410, 68, '#ff5a4a', (X, w) => { t.rect(X + 3, 69, w - 6, 31, '#6a1c24'); t.rect(X + 3, 69, w - 6, 14, '#ffc078'); for (let i = 0; i < 4; i++) { const Y = 80, c2 = ['#c88a48', '#eab870', '#ffe0a8']; t.ombre(t.forme().rect(X + 7 + i * 15, Y, 12, 8), c2, { bas: 1, droite: 1 }); t.ombre(t.forme().ovale(X + 13 + i * 15, Y - 1, 5, 3), ['#d8ccd8', '#ffffff', '#ffffff'], { bas: 1, droite: 1 }); } t.rect(X + 3, 89, w - 6, 11, '#4a1420'); t.rect(X + 3, 89, w - 6, 1, '#ff9a6a'); }); // les paniers vapeur
    // les enseignes
    fil(t, x, 24, x + 190, 40, 9); fil(t, x + 270, 38, x + a, 20, 9); fil(t, x + 100, 14, x + 350, 16, 14);
    neon(t, 60, 13, ['香', '茶'], NEON.cyan, { bras: -1 }); neon(t, 95, 26, ['福'], NEON.rouge, { cadre: NEON.jaune }); neon(t, 131, 14, ['米', '面'], NEON.rose, { bras: -1 }); neonIcone(t, 165, 36, 'poisson', NEON.vert); neon(t, 196, 12, ['大', '心'], NEON.violet); neonIcone(t, 226, 38, 'bol', NEON.jaune); neonIcone(t, 254, 14, 'coeur', NEON.rose);
    neon(t, 283, 12, ['香', '港'], NEON.jaune, { cadre: NEON.rose }); neon(t, 318, 30, ['爱'], NEON.rose, { cadre: NEON.cyan }); neon(t, 349, 14, ['好', '面'], NEON.vert, { bras: 1 }); neon(t, 386, 24, ['茶'], NEON.orange); neon(t, 418, 13, ['火', '辣'], NEON.rouge, { cadre: NEON.jaune, bras: 1 }); neonIcone(t, 449, 40, 'the', NEON.cyan);
    vapeur(t, 72, 68, 40, 14, '#ffe8d0', 0.5); vapeur(t, 446, 74, 44, 12, '#ffffff', 0.5); rogne(t, NUIT4, y0);
  } }, Z(y0));
  // reflets des néons sur le sol mouillé
  [[62, 20, '#ffb84a', 78], [92, 14, NEON.cyan, 96], [136, 16, NEON.rose, 110], [170, 12, NEON.vert, 70], [204, 14, NEON.violet, 96], [258, 12, NEON.rose, 60], [292, 14, NEON.jaune, 104], [326, 14, NEON.rose, 84], [358, 14, NEON.vert, 104], [394, 12, NEON.orange, 72], [430, 18, NEON.rouge, 112], [456, 10, NEON.cyan, 78]].forEach(([X, w, c, h]) => reflet(t, X, y0 + 3, w, h, c, 0.62));
  for (const [X, c] of [[90, '#3ac8f0'], [180, '#ff5aa8'], [300, '#ffd04a'], [420, '#ff6a5a']]) lumiere(t, X, y0 + 34, 80, 56, c, 0.2);
  // passage clouté usé, plaque d'égout, flaques, papiers
  for (let i = 0; i < 6; i++) for (let y = 238; y < 280; y++) for (let x = 64 + i * 24; x < 78 + i * 24; x++) if (trame(x, y) < 0.86 - ((x * 7 + (y >> 2) * 13) % 11) * 0.03) t.px(x, y, melange(t.lit(x, y), '#f0e0b8', 0.5));
  t.peint(t.forme().ovale(344, 196, 15, 8), '#141026'); t.peint(t.forme().ovale(344, 195, 14, 7), (x, y) => ((x + y) % 4 < 2 ? '#4a4270' : '#34295a')); t.peint(t.forme().ovale(344, 195, 14, 7).sauf(t.forme().ovale(344, 195, 12, 5.6)), '#6a5e98');
  flaque(t, 154, 176, 42, 10, [NEON.cyan, NEON.rose, NEON.violet]); flaque(t, 408, 232, 46, 11, [NEON.jaune, NEON.rouge, NEON.rose]); flaque(t, 262, 262, 28, 7, [NEON.rose, NEON.violet]); flaque(t, 90, 214, 20, 5, [NEON.cyan, NEON.vert]);
  const al = hasard(19); for (let i = 0; i < 26; i++) { const X = x0 + 8 + al() * (l - 16) | 0, Y = y0 + 16 + al() * 160 | 0; t.rect(X, Y, 4, 2, ['#e0d8f0', '#ff8ab0', '#8ae0f0'][i % 3]); t.px(X + 1, Y + 2, '#1a1238'); } vignette(t, '#0a0620', 0.6); return t;
}

export function baie() {
  const y0 = 108, t = neuve(), P = ['#2a2a5c', '#41427e', '#6466a8']; // la promenade, en dalles bleu nuit
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const j = y - y0, r = j / 22 | 0, i = x - x0 + (r % 2) * 17, u = i % 34, v = j % 22, q = Math.sin((i / 34 | 0) * 12.9 + r * 78.2) * 43758.5, w = q - Math.floor(q); t.px(x, y, u === 33 || v === 21 ? P[0] : u === 0 || v === 0 ? melange(P[1], P[2], 0.6) : melange(P[1], w < 0.5 ? P[0] : P[2], Math.abs(w - 0.5) * 0.4)); } grain(t, x0, y0, l, y1 - y0, [P[0], P[2]], 1200, hasard(5));
  murs(t, { ...bordNuit(NUIT4, ['#1a1a40', '#5a5c98', '#a8acdc'], ['#22224e', '#3c3e74']), face: (t, x, y, a, b) => {
    degrade(t, x, y, a, 66, ['#0c0f3a', '#1a1c5a', '#38307e', '#6e409a', '#b8589e', '#f58a94', '#ffc08a']); etoiles(t, x, y, a, 40, 60);
    // le grand pic derrière la ville
    for (let i = 0; i < a; i++) { const h = 26 + Math.sin(i * 0.013 + 0.6) * 16 + Math.sin(i * 0.041) * 5 + Math.sin(i * 0.11) * 1.6; for (let j = 0; j < h; j++) t.px(x + i, 74 - j, melange('#241c58', '#4a2c70', j / h * 0.5 + trame(x + i, j) * 0.15)); } for (let i = 0; i < 40; i++) { const al = hasard(i + 3); t.px(x + al() * a, 70 - al() * 22, '#ffd890'); }
    // les faisceaux du spectacle de lumières
    const faisceau = (X, Y, ang, c, lg = 90, ou = 0.05) => { for (let j = 0; j < lg; j++) { const w = 1 + j * ou, k = 1 - j / lg; for (let i = -w; i <= w; i++) { const A = Math.round(X + Math.sin(ang) * j + i), B = Math.round(Y - Math.cos(ang) * j); if (B < y || A < x || A >= x + a || trame(A, B) > k * 0.9) continue; t.px(A, B, melange(t.lit(A, B), c, 0.42)); } } }; for (const [X, Y, g, c] of [[118, 44, -0.5, '#5af0ff'], [118, 44, 0.2, '#5af0ff'], [236, 34, -0.42, '#ff7ad0'], [236, 34, 0.5, '#8a9aff'], [330, 36, -0.2, '#8affc0'], [330, 36, 0.62, '#ffe07a'], [420, 46, -0.6, '#ff8ab0'], [420, 46, 0.12, '#5af0ff']]) faisceau(X, Y, g, c);
    // les tours, de loin en près
    const al = hasard(23), base = 78, G1 = ['#1c1a50', '#2c2a70', '#4a489c'], G2 = ['#141440', '#232660', '#4650a0']; for (let i = 0; i < 34; i++) { const w = 10 + al() * 8 | 0, h = 16 + al() * 22 | 0; tour(t, x + i * 13.6 | 0, base - h, w, base, G1, { u: 1, v: 1, pu: 3, pv: 3, taux: 0.5, marge: 2, al, vitres: ['#ffe0a0', '#ff9ac0', '#8ad8ff'] }); }
    [[44, 38, 16], [66, 30, 14], [86, 46, 20], [138, 36, 18], [162, 48, 14], [182, 32, 20], [256, 38, 18], [280, 50, 16], [302, 34, 18], [352, 42, 20], [378, 30, 16], [400, 38, 14], [440, 44, 18], [462, 32, 16]].forEach(([X, h, w], i) => tour(t, X, base - h, w, base, G2, { u: 2, v: 1, pu: 4, pv: 3, marge: 3, taux: 0.66, al: hasard(i * 7), vitres: [['#ffe6a8', '#ffd078'], ['#a8f0ff', '#78c8ff'], ['#ffb0d8', '#ffe6a8']][i % 3] }));
    // trois tours remarquables : la facettée, la fine à flèche, l'arrondie
    t.peint(t.forme().poly([[106, base], [106, 40], [118, 24], [130, 40], [130, base]]), (X, Y) => (X < 118 ? '#3a56a8' : '#24387e')); for (const [p, q, r, s] of [[106, 40, 130, 58], [130, 40, 106, 58], [106, 58, 130, base], [130, 58, 106, base], [118, 24, 106, 40], [118, 24, 130, 40], [106, 58, 130, 58]]) t.peint(t.forme().trait(p, q, r, s), '#d8f0ff'); t.rect(115, 14, 1, 12, '#d8f0ff'); t.rect(121, 14, 1, 12, '#d8f0ff');
    t.ombre(t.forme().poly([[224, base], [225, 40], [230, 30], [242, 30], [247, 40], [248, base]]), ['#241c60', '#4a3c98', '#8a7ae0'], { bas: 0, droite: 4 }); for (let j = 34; j < base; j += 3) t.rect(227, j, 18, 1, j % 2 ? '#ffd8f0' : '#ff9ad8'); t.rect(235, 16, 2, 14, '#ffd8f0'); t.px(235, 14, '#ff5a7a'); t.px(236, 14, '#ff5a7a');
    t.ombre(t.forme().ovale(330, 40, 11, 8).rect(319, 40, 23, base - 40), ['#123a50', '#1f6a7c', '#5ac8c8'], { bas: 0, droite: 4 }); for (let j = 40; j < base; j += 4) t.rect(321, j, 18, 2, '#a8fff0'); for (let i = 0; i < 4; i++) t.rect(324 + i * 4, 29 + (i % 2) * 2, 1, 6, '#5ac8c8');
    t.ombre(t.forme().rect(410, 50, 22, base - 50), ['#4a1c50', '#8a3478', '#e070b0'], { bas: 0, droite: 3 }); neonIcone(t, 414, 53, 'coeur', NEON.rose, { lueur: 0.3 }); for (const [X, Y] of [[52, 40], [190, 46], [310, 44], [470, 46]]) t.rect(X, Y, 1, 4, '#ff5a6a'); t.rect(x, base - 3, a, 3, '#ffd890'); for (let i = 0; i < a; i += 5) t.rect(x + i, base - 3, 2, 2, ['#fff4c8', '#ff9ac0', '#8af0ff'][i % 3]);
    miroirEau(t, x, base, a, b - (base - y), ['#2a2a78', '#22266c', '#1a1c58', '#141648'], { force: 0.42, k: 1.7, onde: 2.4, rides: 1.4 }); rogne(t, NUIT4, y0);
  } }, Z(y0));
  // la balustrade et ses globes lumineux
  t.rect(x0, y0 - 14, l, 2, '#c8ccf0'); t.rect(x0, y0 - 12, l, 1, '#5a5c98'); for (let x = x0 + 2; x < x1; x += 7) { t.rect(x, y0 - 12, 2, 10, '#8a8ec8'); t.rect(x + 1, y0 - 12, 1, 10, '#4a4c88'); } t.rect(x0, y0 - 3, l, 4, '#8a8ec8'); t.rect(x0, y0 - 3, l, 1, '#d8dcff'); t.rect(x0, y0 + 1, l, 2, '#16163a');
  for (const x of [60, 146, 370, 456]) { t.rect(x - 1, y0 - 30, 3, 28, '#2c2e5c'); t.rect(x - 1, y0 - 30, 1, 28, '#6a6ea8'); t.rect(x - 3, y0 - 4, 7, 5, '#3c3e74'); lumiere(t, x + 0.5, y0 - 34, 34, 32, '#ffe0a0', 0.5); t.ombre(t.forme().ovale(x + 0.5, y0 - 34, 5, 5), ['#f0b860', '#fff0c0', '#ffffff'], { bas: 1, droite: 1 }); lumiere(t, x, y0 + 22, 62, 40, '#ffd890', 0.3); }
  // les rails du tramway, en travers de la promenade
  for (const Y of [188, 216]) { t.rect(x0, Y - 5, l, 11, '#33346a'); for (let x = x0; x < x1; x += 12) { t.rect(x, Y - 5, 1, 11, '#22224e'); t.px(x + 1, Y - 4, '#5a5c98'); } t.rect(x0, Y - 1, l, 1, '#e8ecff'); t.rect(x0, Y, l, 1, '#8a90c0'); t.rect(x0, Y + 1, l, 1, '#14142e'); } t.rect(x0, 180, l, 1, '#ffd24a'); t.rect(x0, 224, l, 1, '#ffd24a'); for (let x = x0; x < x1; x++) for (const Y of [180, 224]) if (x % 14 > 9) t.px(x, Y, P[1]);
  for (const [X, c] of [[118, '#5af0ff'], [236, '#ff7ad0'], [330, '#8affc0'], [420, '#ff8ab0']]) reflet(t, X - 8, y0 + 4, 18, 52, c, 0.4); const al = hasard(8); for (let i = 0; i < 18; i++) { const X = x0 + 10 + al() * (l - 20) | 0, Y = y0 + 20 + al() * 150 | 0; t.rect(X, Y, 3, 2, i % 2 ? '#ff9ac0' : '#a8acdc'); } vignette(t, '#080a2a', 0.55); return t;
}
export const VILLES_HK = { ruelle, baie };
