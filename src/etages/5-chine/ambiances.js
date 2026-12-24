// Les décors vivants de la Chine : tout ce qui bouge dans le paysage, au-dessus du sol.
// Pour chaque décor : monte(s, jeu) pose les images une fois, maj(s, jeu, dt) les anime.
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { radeau } from './radeau.js';
import { feuArtifice } from './marmite.js';
const G = 29, D = 485; // bords de la fenêtre où l'on voit le paysage
const R = (a, b) => a + Math.random() * (b - a), au = (a) => a[(Math.random() * a.length) | 0], parfois = (dt, parSeconde) => Math.random() < dt * parSeconde;
const pose = (s, jeu, n, x, y, p = 1, i = 0) => s.garde(jeu.add.image(s.ox + x, s.oy + y, n, i).setDepth(p));
// Une lampe ou un néon : une lueur qui s'ajoute à l'image.
export const lueur = (s, jeu, x, y, c, e = 1, a = 0.4, p = 1.4) => { const l = pose(s, jeu, 'lueur', x, y, p).setTint(c).setScale(e).setBlendMode('ADD').setAlpha(a); l.a0 = a; l.k = Math.random() * 6; return l; };
export const respire = (ls, t, v = 2, force = 0.25) => ls.forEach((l) => l.setAlpha(l.a0 * (1 + Math.sin(t * v + l.k) * force)));
// Vapeur qui monte derrière les personnages.
export const vapeur = (s, jeu, x, y, o = {}) => jeu.effets.eclat(s.ox + x + R(-3, 3), s.oy + y, { n: 1, image: P.fumee, teinte: 0xfff4e8, z: 0, v: 5, haut: 15, grav: -6, vie: 1.7, taille: 0.6, alpha: 0.42, profondeur: 1.6, ...o });
// Fait passer une image devant le paysage, coupée net aux bords de la fenêtre.
function passe(s, im, x) { const g = x - im.width * im.originX, a = Math.max(0, G - g), b = Math.min(im.width, D - g); im.setVisible(b > a).setX(s.ox + x); if (b > a) im.setCrop(a, 0, b - a, im.height); }

// Les formes dessinées par les drones lumineux de Shenzhen (36 points chacune).
const N = 36, LETTRES = { L: ['#...', '#...', '#...', '#...', '####'], I: ['#', '#', '#', '#', '#'], A: ['.##.', '#..#', '####', '#..#', '#..#'], M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'], X: ['#..#', '#..#', '.##.', '#..#', '#..#'] };
function ecrit(mot, pas = 7) { const p = []; let x = 0; for (const c of mot) { const g = LETTRES[c]; g.forEach((l, j) => [...l].forEach((q, i) => { if (q === '#') p.push([x + i * pas, j * pas]); })); x += g[0].length * pas + pas; } const l = x - pas * 2; return p.map(([a, b]) => [a - l / 2, b - pas * 2]); }
const COEUR = Array.from({ length: N }, (_, i) => { const t = (i / N) * 6.283; return [16 * Math.sin(t) ** 3 * 1.35, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 1.1 - 2]; });
const ETOILE = Array.from({ length: N }, (_, i) => { const k = (i / N) * 10, a = Math.floor(k), f = k - a, q = (n) => { const r = n % 2 ? 7.5 : 19, b = (n / 10) * 6.283 - 1.571; return [Math.cos(b) * r, Math.sin(b) * r]; }, [x, y] = q(a), [X, Y] = q(a + 1); return [x + (X - x) * f, y + (Y - y) * f]; });
const FORMES = [ecrit('LILA'), COEUR, ecrit('MAX'), COEUR, ETOILE], COULEURS = [0xfff08a, 0xff5a8a, 0x8af0ff, 0xff5a8a, 0xffffff];

export const AMBIANCES = {
  avion: {
    monte(s, jeu) { s.nuages = s.garde(jeu.add.tileSprite(s.ox + G, s.oy + 46, D - G, 40, 'meuble-nuages-hublot').setOrigin(0).setDepth(-1)); s.veilleuse = lueur(s, jeu, 410, 31, 0x4ac0ff, 1.6, 0.25); },
    maj(s, jeu, dt) { s.nuages.tilePositionX += dt * 24; s.nuages.y = s.oy + 46 + Math.sin(s.ta * 0.7) * 1.5; s.veilleuse.setAlpha(0.2 + Math.sin(s.ta * 1.7) * 0.08); if (parfois(dt, 1.6)) vapeur(s, jeu, 367, 62, { taille: 0.4 }); },
  },
  // ---------- Hong Kong ----------
  ruelle: {
    monte(s, jeu) { s.neons = [[71, 31, 0x4adcf0, 1], [105, 36, 0xffa03c, 0.7], [141, 32, 0xff4a8a, 1], [174, 41, 0x4af0c0, 0.6], [206, 31, 0xa07aff, 1], [233, 43, 0xffd84a, 0.6], [261, 19, 0xff4a8a, 0.6], [293, 31, 0xffd23c, 1], [328, 40, 0xff6ab0, 0.7], [359, 31, 0x3af08a, 1], [396, 35, 0xffa03c, 0.7], [428, 31, 0xff4a2c, 1]].map(([x, y, c, e]) => lueur(s, jeu, x, y, c, e, 0.42)); s.noir = pose(s, jeu, 'lueur', 359, 31, 1.3).setTint(0x100820).setScale(1.15).setAlpha(0); },
    maj(s, jeu, dt) { respire(s.neons, s.ta, 1.6, 0.18); for (const l of s.neons) { if (l.bug > 0) { l.bug -= dt; l.setAlpha(Math.random() < 0.5 ? 0 : l.a0 * 1.5); } else if (parfois(dt, 0.05)) l.bug = R(0.15, 0.5); } if (parfois(dt, 3.4)) vapeur(s, jeu, au([77, 450]), 58); if (parfois(dt, 1.2)) vapeur(s, jeu, 233, 38, { taille: 0.4, vie: 1.1 }); },
  },
  baie: {
    monte(s, jeu) { s.faisceaux = s.garde(jeu.add.graphics().setDepth(0.5).setBlendMode('ADD')); s.bateaux = [Object.assign(pose(s, jeu, 'meuble-ferry', 0, 91, 1).setOrigin(0.5, 1), { X: R(120, 420), v: -12, y0: 91 }), Object.assign(pose(s, jeu, 'meuble-jonque', 0, 95, 1.1).setOrigin(0.5, 1), { X: R(80, 200), v: 7, y0: 95 })]; s.lampes = [60, 146, 370, 456].map((x) => lueur(s, jeu, x, 73, 0xffe0a0, 0.8, 0.4)); },
    maj(s, jeu, dt) {
      for (const b of s.bateaux) { b.X += b.v * dt; if (b.v > 0 && b.X > D + 46) b.X = G - 46; else if (b.v < 0 && b.X < G - 40) b.X = D + 40; b.y = s.oy + b.y0 + Math.round(Math.sin(s.ta * 1.3 + b.v)); passe(s, b, b.X); } respire(s.lampes, s.ta, 2.2, 0.15);
      // Le spectacle des lumières au-dessus du port
      const g = s.faisceaux.clear(); [[118, 0x5af0ff, 0], [236, 0xff6ad0, 1.7], [330, 0x6affb0, 3.1], [420, 0xffd84a, 4.4]].forEach(([x, c, k]) => { for (const q of [0, 1]) { const a = Math.sin(s.ta * 0.6 + k + q * 2.2) * 0.75, h = 66, X = x + Math.tan(a) * h; g.fillStyle(c, 0.1).fillPoints([[x, 76], [Math.max(G, Math.min(D, X - 9)), 10], [Math.max(G, Math.min(D, X + 9)), 10]].map(([p, r]) => ({ x: s.ox + p, y: s.oy + r })), true); } });
      if (parfois(dt, 6)) jeu.effets.eclat(s.ox + R(40, 474), s.oy + R(82, 93), { n: 1, image: P.carre, teinte: au([0xffe0a0, 0xff9ad0, 0x9af0ff]), z: 0, v: 0, haut: 0, grav: 0, vie: 0.7, taille: 0.3, profondeur: 0.8 });
    },
  },
  // ---------- Shenzhen ----------
  tours: {
    monte(s, jeu) { s.nuee = Array.from({ length: N }, () => { const x = R(170, 344), y = R(14, 60); return { x, y, k: Math.random() * 6, im: pose(s, jeu, 'meuble-drone-lumiere', x, y, 1.2) }; }); s.forme = 0; s.duree = 3.4; s.coeurs = [lueur(s, jeu, 142, 62, 0xff5a8a, 0.8, 0.35), lueur(s, jeu, 48, 62, 0x5af0ff, 0.8, 0.3), lueur(s, jeu, 374, 62, 0x6a9aff, 0.8, 0.3)]; },
    maj(s, jeu, dt) {
      s.duree -= dt; if (s.duree <= 0) { s.forme = (s.forme + 1) % FORMES.length; s.duree = 5.2; s.nuee.sort(() => Math.random() - 0.5); } const f = FORMES[s.forme], pret = s.duree < 3.6, c = COULEURS[s.forme];
      s.nuee.forEach((d, i) => { const [a, b] = f[i % f.length], k = 1 - Math.exp(-dt * (1.5 + (i % 5) * 0.35)); d.x += (257 + a - d.x) * k; d.y += (34 + b - d.y) * k; d.im.setPosition(s.ox + d.x + Math.sin(s.ta * 1.9 + d.k) * 0.5, s.oy + d.y + Math.cos(s.ta * 2.3 + d.k) * 0.5).setTint(pret ? c : i % 2 ? 0x9af0ff : 0xffffff).setAlpha(0.75 + Math.sin(s.ta * 5 + d.k) * 0.25); }); respire(s.coeurs, s.ta, 3, 0.4);
    },
  },
  ecrans: {
    monte(s, jeu) { const r = (x, y, l, h) => s.garde(jeu.add.rectangle(s.ox + x, s.oy + y, l, h, 0xffffff, 0).setOrigin(0).setDepth(1)); s.dalles = [[38, 20, 24, 18], [66, 20, 20, 18], [89, 20, 31, 18], [124, 20, 21, 18], [150, 20, 18, 16], [350, 20, 31, 18], [384, 20, 21, 18], [409, 20, 27, 18], [440, 20, 19, 18], [42, 45, 20, 19], [65, 45, 31, 18], [100, 45, 20, 18], [124, 45, 28, 18], [353, 45, 32, 18], [389, 45, 21, 19], [414, 45, 27, 18], [445, 45, 19, 18]].map(([x, y, l, h]) => Object.assign(r(x, y, l, h), { k: R(0, 3) })); s.balai = [r(179, 18, 42, 3), r(293, 18, 42, 3)]; s.enseigne = lueur(s, jeu, 257, 25, 0xff5a9a, 1.5, 0.45); },
    maj(s, jeu, dt) { for (const d of s.dalles) { d.k -= dt; if (d.k <= 0) { d.k = R(0.3, 3); d.setFillStyle(au([0xffffff, 0x4af0ff, 0xff5ab0, 0xffe04a, 0x100a30, 0x100a30]), Math.random() < 0.5 ? 0 : R(0.15, 0.5)); } } s.balai.forEach((b, i) => { b.y = s.oy + 18 + ((s.ta * 16 + i * 20) % 40); b.setFillStyle(0xffffff, 0.16); }); s.enseigne.setAlpha(Math.random() < 0.03 ? 0.1 : 0.4 + Math.sin(s.ta * 3) * 0.1); },
  },
  // ---------- Guilin ----------
  riviere: {
    monte(s, jeu) { brume(s, jeu, [[80, 84, 6], [360, 74, -4]]); s.lampes = [lueur(s, jeu, 358, 93, 0xffc45a, 0.7, 0.5)]; vole(s, jeu); },
    maj(s, jeu, dt) { derive(s, dt); respire(s.lampes, s.ta, 5, 0.2); volette(s, dt); if (parfois(dt, 5)) jeu.effets.eclat(s.ox + 151 + R(-26, 26), s.oy + R(82, 108), { n: 1, image: P.carre, teinte: 0xfffbe0, z: 0, v: 0, haut: 0, grav: 0, vie: 0.6, taille: 0.3, profondeur: 0.8 }); },
  },
  rizieres: {
    monte(s, jeu) { brume(s, jeu, [[140, 52, 5], [390, 44, -3.5]]); vole(s, jeu); },
    maj(s, jeu, dt) { derive(s, dt); volette(s, dt); if (parfois(dt, 2.2)) vapeur(s, jeu, au([112, 422]), 48, { taille: 0.45, vie: 2, teinte: 0xe8e8f0 }); },
  },
  // ---------- Chongqing ----------
  escaliers: {
    monte(s, jeu) { const g = s.garde(jeu.add.graphics().setDepth(1.1)); g.lineStyle(1, 0x1a1024, 0.9).beginPath().moveTo(s.ox + G, s.oy + 11).lineTo(s.ox + 257, s.oy + 15).lineTo(s.ox + D, s.oy + 11).strokePath(); s.cabines = [{ X: 90, v: 15 }, { X: 380, v: 15 }].map((o) => Object.assign(pose(s, jeu, 'meuble-telecabine', o.X, 12, 1.2).setOrigin(0.5, 0), o)); s.feux = [[207, 50, 0xff5a4a, 0.8], [306, 48, 0xff5a4a, 0.8], ...[127, 171, 216, 260].flatMap((y) => [[50, y, 0xffa04a, 1.1], [465, y, 0xffa04a, 1.1]])].map(([x, y, c, e]) => lueur(s, jeu, x, y, c, e, 0.3)); },
    maj(s, jeu, dt) { for (const c of s.cabines) { c.X += c.v * dt; if (c.X > D + 20) c.X = G - 20; c.y = s.oy + 11 + 4 * (1 - Math.abs(c.X - 257) / 228); passe(s, c, c.X); } respire(s.feux, s.ta, 2.4, 0.3); braises(s, jeu, dt, 1.6); },
  },
  fondue: {
    monte(s, jeu) { pose(s, jeu, 'meuble-immeuble-metro', 182, -1, 2).setOrigin(0).setCrop(0, 10, 150, 68); s.rame = pose(s, jeu, 'meuble-rame-metro', 0, 46, 1).setOrigin(0.5, 1).setVisible(false); s.rame.X = -999; s.prochain = 1.6; s.feux = [[90, 60, 0xff5a3c], [190, 60, 0xffd84a], [354, 60, 0xff7a3c], [449, 60, 0xff5ab0]].map(([x, y, c]) => lueur(s, jeu, x, y, c, 1.1, 0.3)); },
    maj(s, jeu, dt) { s.prochain -= dt; if (s.prochain <= 0) { s.sens = s.sens === 1 ? -1 : 1; s.rame.X = s.sens > 0 ? G - 80 : D + 80; s.prochain = R(8, 12); if (jeu.mode === 'jeu') son('metro'); } if (s.rame.X > -200) { s.rame.X += (s.sens || 1) * 130 * dt; passe(s, s.rame, s.rame.X); } if (parfois(dt, 6)) vapeur(s, jeu, au([60, 102, 156, 198, 318, 361, 416, 458]), 92, { taille: 0.5 }); respire(s.feux, s.ta, 2, 0.35); },
  },
  marmite: {
    monte(s, jeu) { s.marmite = pose(s, jeu, 'meuble-grande-marmite', 257, 104, 1.5).setOrigin(0.5, 1); s.bouillon = pose(s, jeu, 'bouillon', 257, 52, 1.6); s.feux = [[257, 104, 0xff6a2c, 3, 0.34], [150, 45, 0xff5a3c, 0.7, 0.35], [364, 45, 0xff5a3c, 0.7, 0.35], [70, 40, 0xff5a3c, 0.8, 0.3], [444, 40, 0xff5a3c, 0.8, 0.3]].map(([x, y, c, e, a]) => lueur(s, jeu, x, y, c, e, a)); },
    maj(s, jeu, dt) { s.bouillon.setFrame(((s.ta * 6) | 0) % 4); respire(s.feux, s.ta, 3, 0.25); if (parfois(dt, 5)) vapeur(s, jeu, 257 + R(-60, 60), 46, { profondeur: 1.7, vie: 2, taille: 0.8, haut: 22 }); braises(s, jeu, dt, 3); feuArtifice(s, jeu, dt); },
  },
  // ---------- Haltes ----------
  radeau: { maj: (s, jeu, dt) => radeau.coule(s, jeu, dt) },
  'maison-the': {
    monte(s, jeu) { s.lampes = [lueur(s, jeu, 128, 22, 0xffa04a, 1.2, 0.4), lueur(s, jeu, 385, 22, 0xffa04a, 1.2, 0.4)]; },
    maj(s, jeu, dt) { respire(s.lampes, s.ta, 1.6, 0.2); if (parfois(dt, 1.3)) jeu.effets.eclat(s.ox + R(80, 470), s.oy + R(150, 250), { n: 1, image: P.goutte, teinte: au([0xff9ab8, 0xffd0dc]), z: R(60, 100), v: 14, haut: -4, grav: 14, vie: 3, taille: 0.45, profondeur: 900 }); },
  },
  'marche-nuit': {
    monte(s, jeu) { s.lampes = [48, 86, 124, 160, 196, 318, 356, 392, 428, 464].map((x, i) => lueur(s, jeu, x, 29 + (i % 5 === 2 ? 5 : 2), au([0xff6a4a, 0xffb84a, 0xff7ab0]), 0.6, 0.4)); s.lampes.push(lueur(s, jeu, 257, 52, 0xffd84a, 1.1, 0.35)); },
    maj(s, jeu, dt) { respire(s.lampes, s.ta, 2.6, 0.35); if (parfois(dt, 2.4)) vapeur(s, jeu, au([150, 440]), 78, { taille: 0.4 }); if (parfois(dt, 2)) jeu.effets.eclat(s.ox + R(60, 460), s.oy + R(120, 260), { n: 1, image: P.carre, teinte: au([0xffd84a, 0xff7ab0, 0x8af0ff, 0xffffff]), z: R(60, 90), v: 12, haut: -2, grav: 16, vie: 2.6, taille: 0.34, profondeur: 900 }); },
  },
  grotte: {
    monte(s, jeu) { s.cristaux = [[66, 128, 0x3af0ff, 1.5], [446, 144, 0xff5ad0, 1.5], [74, 250, 0x9a7aff, 1.4], [438, 254, 0x4af08a, 1.4], [190, 60, 0xff4ad0, 2], [300, 60, 0xffc43c, 2], [390, 60, 0x3af0a0, 1.8], [100, 56, 0x3ac8ff, 1.8]].map(([x, y, c, e]) => lueur(s, jeu, x, y, c, e, 0.32)); s.goutte = 1; },
    maj(s, jeu, dt) { respire(s.cristaux, s.ta, 1.2, 0.5); s.goutte -= dt; if (s.goutte <= 0) { s.goutte = R(1.2, 2.6); const [x, y, c] = au([[160, 213, 0x7af0ff], [350, 187, 0xff9ae0], [300, 255, 0xffe08a]]); jeu.effets.eclat(s.ox + x, s.oy + y, { n: 3, image: P.goutte, teinte: c, z: 1, v: 26, haut: 50, vie: 0.5, taille: 0.5, profondeur: 4 }); jeu.effets.anneau(s.ox + x, s.oy + y, 24, c, 0.8); if (jeu.mode === 'jeu') son('tinte'); } if (parfois(dt, 3)) jeu.effets.eclat(s.ox + R(50, 464), s.oy + R(110, 268), { n: 1, image: P.etoile, teinte: au([0x7af0ff, 0xff9ae0, 0xffe08a, 0x9affc0]), z: 6, v: 4, haut: 12, grav: -4, vie: 1.4, taille: 0.5, profondeur: 700 }); },
  },
};

// Nappes de brume qui glissent : [x, y, vitesse]
function brume(s, jeu, l) { s.brumes = l.map(([X, y, v]) => Object.assign(pose(s, jeu, 'meuble-nappe-brume', X, y, 1.3).setAlpha(0.55), { X, v })); }
function derive(s, dt) { for (const b of s.brumes) { b.X += b.v * dt; if (b.X > D + 112) b.X = G - 110; else if (b.X < G - 112) b.X = D + 110; passe(s, b, b.X); } }
// Libellules au-dessus de l'eau
function vole(s, jeu) { s.libellules = [0, 1].map((i) => Object.assign(pose(s, jeu, 'libellule', 200 + i * 100, 80, 2.2), { k: R(0, 9), x0: i ? 340 : 180 })); }
function volette(s, dt) { for (const l of s.libellules) { l.k += dt; const x = l.x0 + Math.sin(l.k * 0.6) * 90 + Math.sin(l.k * 2.3) * 12, y = 70 + Math.cos(l.k * 0.9) * 22 + Math.sin(l.k * 5) * 2; l.setFlipX(x < l.x - s.ox).setPosition(s.ox + x, s.oy + y).setFrame(((l.k * 20) | 0) % 2); } }
// Petites braises qui montent dans la nuit de Chongqing
function braises(s, jeu, dt, n) { if (parfois(dt, n)) jeu.effets.eclat(s.ox + R(44, 470), s.oy + R(120, 274), { n: 1, image: P.carre, teinte: au([0xffb04a, 0xff6a3c, 0xffe08a]), z: 4, v: 12, haut: 26, grav: -10, vie: 1.8, taille: 0.3, profondeur: 800 }); }
