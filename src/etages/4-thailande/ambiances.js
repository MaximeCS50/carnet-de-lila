// Les décors vivants de Bangkok : tout ce qui bouge dans le paysage.
// Pour chaque décor : monte(s, jeu) pose les images une fois, maj(s, jeu, dt) les anime.
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { fleuve } from './fleuve.js';
import { lanternes } from './piscine.js';
const G = 29, D = 485; // bords de la fenêtre où l'on voit le paysage
const R = (a, b) => a + Math.random() * (b - a), au = (a) => a[(Math.random() * a.length) | 0], parfois = (dt, parSeconde) => Math.random() < dt * parSeconde;
const pose = (s, jeu, n, x, y, p = 1, i = 0) => s.garde(jeu.add.image(s.ox + x, s.oy + y, n, i).setDepth(p));
const lueur = (s, jeu, x, y, c, e = 1, a = 0.4, p = 1.4) => { const l = pose(s, jeu, 'lueur', x, y, p).setTint(c).setScale(e).setBlendMode('ADD').setAlpha(a); l.a0 = a; l.k = Math.random() * 6; return l; };
const respire = (ls, t, v = 2, force = 0.25) => ls.forEach((l) => l.setAlpha(l.a0 * (1 + Math.sin(t * v + l.k) * force)));
export const vapeur = (s, jeu, x, y, o = {}) => jeu.effets.eclat(s.ox + x + R(-3, 3), s.oy + y, { n: 1, image: P.fumee, teinte: 0xfff4e8, z: 0, v: 5, haut: 15, grav: -6, vie: 1.7, taille: 0.6, alpha: 0.42, profondeur: 1.6, ...o });
// Fait passer une image devant le paysage, coupée net aux bords de la fenêtre.
function passe(s, im, x) { const g = x - im.width * im.originX, a = Math.max(0, G - g), b = Math.min(im.width, D - g); im.setVisible(b > a).setX(s.ox + x); if (b > a) im.setCrop(a, 0, b - a, im.height); }
// Pétales qui tombent dans toute la salle.
const petales = (s, jeu, dt, n, c) => { if (parfois(dt, n)) jeu.effets.eclat(s.ox + R(60, 470), s.oy + R(130, 260), { n: 1, image: P.goutte, teinte: au(c), z: R(70, 110), v: 14, haut: -4, grav: 14, vie: 3.2, taille: 0.45, profondeur: 900 }); };
const eclats = (s, jeu, dt, n, pts, c = 0xffffff, e = 5) => { if (parfois(dt, n)) { const [x, y] = au(pts); jeu.effets.eclat(s.ox + x + R(-e, e), s.oy + y + R(-e, e), { n: 1, image: P.etoile, teinte: c, z: 0, v: 0, haut: 0, grav: 0, vie: 0.7, taille: 0.7, profondeur: 1.6 }); } };
const flammes = (s, jeu, dt, x, y) => { if (parfois(dt, 12)) jeu.effets.eclat(s.ox + x + R(-9, 9), s.oy + y, { n: 1, image: P.goutte, teinte: au([0xffd84a, 0xff8a2c, 0xff5a1c]), z: 0, v: 6, haut: 26, grav: -10, vie: 0.5, taille: 0.7, profondeur: 1.7 }); };

export const AMBIANCES = {
  hall: {
    monte(s, jeu) { s.lustres = [[196, 22, 1.4], [236, 20, 1.2], [278, 20, 1.2], [318, 22, 1.4], [184, 60, 0.7], [330, 60, 0.7]].map(([x, y, e]) => lueur(s, jeu, x, y, 0xffdc8a, e, 0.34)); },
    maj(s, jeu, dt) { respire(s.lustres, s.ta, 1.2, 0.12); eclats(s, jeu, dt, 1.4, [[60, 36], [90, 30], [130, 32], [70, 56], [257, 46], [142, 60]], 0xfff0b0, 6); },
  },
  // ---------- Sukhumvit ----------
  soi: {
    monte(s, jeu) { s.rame = pose(s, jeu, 'meuble-rame-bts', 0, 41, 0.6).setOrigin(0.5, 1).setVisible(false); s.rame.X = -999; s.prochain = 1.8; s.lampes = [224, 246, 268, 290].map((x) => lueur(s, jeu, x, 72, 0xffdc8a, 0.7, 0.3)); },
    maj(s, jeu, dt) { s.prochain -= dt; if (s.prochain <= 0) { s.sens = s.sens === 1 ? -1 : 1; s.rame.X = s.sens > 0 ? G - 118 : D + 118; s.rame.setFlipX(s.sens < 0); s.prochain = R(9, 13); if (jeu.mode === 'jeu') son('metro'); } if (s.rame.X > -200 && s.rame.X < 660) { s.rame.X += (s.sens || 1) * 118 * dt; passe(s, s.rame, s.rame.X); } respire(s.lampes, s.ta, 2, 0.15); if (parfois(dt, 4)) vapeur(s, jeu, R(394, 424), 76, { taille: 0.55 }); petales(s, jeu, dt, 0.7, [0xffffff, 0xffe8a0]); },
  },
  passerelle: {
    monte(s, jeu) { s.soleil = lueur(s, jeu, 214, 66, 0xffc060, 2.6, 0.4, 0.5); s.phares = Array.from({ length: 18 }, () => ({ v: Math.random() < 0.5 ? 1 : -1, k: Math.random(), l: Math.random(), im: s.garde(jeu.add.rectangle(0, 0, 2, 1, 0xffffff).setDepth(0.7)) })); s.rame = pose(s, jeu, 'meuble-rame-bts', 0, 0, 0.6).setVisible(false); },
    maj(s, jeu, dt) { s.soleil.setAlpha(0.36 + Math.sin(s.ta * 0.8) * 0.06); for (const p of s.phares) { p.k += dt * 0.1 * p.v * (p.l * 0.5 + 0.6); if (p.k > 1) p.k -= 1; if (p.k < 0) p.k += 1; const y = 81 + p.k ** 1.6 * 6, w = 10 + (y - 80) * 9, x = 214 + (p.v > 0 ? 1 : -1) * (6 + p.l * w); p.im.setPosition(s.ox + x, s.oy + y).setFillStyle(p.v > 0 ? 0xff4a3a : 0xfff0b0, 0.9).setScale(0.6 + p.k); } if (parfois(dt, 0.5)) jeu.effets.eclat(s.ox + R(150, 440), s.oy + R(16, 40), { n: 1, image: P.papier, teinte: 0x3a2448, z: 0, v: 26, haut: 2, grav: 0, vie: 3, taille: 0.4, profondeur: 0.8 }); },
  },
  // ---------- Chatuchak ----------
  plantes: {
    monte(s, jeu) { s.ailes = Array.from({ length: 6 }, (_, i) => ({ X: R(50, 460), Y: R(40, 100), k: R(0, 6), im: pose(s, jeu, 'libellule', 0, 0, i < 3 ? 1.5 : 850).setTint([0xffa0d0, 0xffe04a, 0x8ae0ff][i % 3]).setScale(0.7) })); },
    maj(s, jeu, dt) { for (const a of s.ailes) { a.k += dt; a.X += Math.cos(a.k * 0.7) * 22 * dt; a.Y += Math.sin(a.k * 1.3) * 16 * dt; const bas = a.im.depth > 100 ? 90 : 0; a.im.setPosition(s.ox + Math.max(40, Math.min(474, a.X)), s.oy + Math.max(30, Math.min(100, a.Y)) + bas + Math.sin(a.k * 5) * 2).setFrame(Math.floor(s.ta * 14 + a.k) % 2).setFlipX(Math.cos(a.k * 0.7) < 0); } if (parfois(dt, 2)) jeu.effets.eclat(s.ox + au([52, 116, 176, 342, 404, 466]), s.oy + 58, { n: 1, image: P.goutte, teinte: 0xa8e8ff, z: 0, v: 3, haut: 0, grav: 60, vie: 0.8, taille: 0.4, profondeur: 1.6 }); petales(s, jeu, dt, 0.8, [0xff9ad0, 0xa4dc5c]); },
  },
  animaux: {
    monte(s, jeu) { s.poissons = Array.from({ length: 26 }, (_, i) => { const c = i % 4, l = ((i / 4) | 0) % 3; return { x0: 37 + c * 29, x1: 58 + c * 29, y: 45 + l * 21 + R(0, 9), x: R(38, 57) + c * 29, v: R(5, 14) * (i % 2 ? 1 : -1), k: R(0, 6), im: s.garde(jeu.add.rectangle(0, 0, 4, 2, au([0xff8a3a, 0xff5a7a, 0xffe04a, 0xffffff, 0x8affe0, 0xc08aff])).setDepth(1.2)) }; }); s.neons = [[70, 32], [200, 32], [330, 32], [440, 32]].map(([x, y]) => lueur(s, jeu, x, y, 0xd8ffff, 1.2, 0.3)); s.eau = lueur(s, jeu, 91, 72, 0x5ae0ff, 2.4, 0.25); },
    maj(s, jeu, dt) { for (const p of s.poissons) { p.x += p.v * dt; if (p.x < p.x0) { p.x = p.x0; p.v = Math.abs(p.v); } else if (p.x > p.x1) { p.x = p.x1; p.v = -Math.abs(p.v); } p.im.setPosition(s.ox + p.x, s.oy + p.y + Math.sin(s.ta * 2 + p.k)); } respire(s.neons, s.ta, 2, 0.1); if (parfois(dt, 0.12)) au(s.neons).setAlpha(0); s.eau.setAlpha(0.22 + Math.sin(s.ta * 1.7) * 0.05); if (parfois(dt, 5)) jeu.effets.eclat(s.ox + R(40, 146), s.oy + au([57, 78, 99]), { n: 1, image: P.rond, teinte: 0xd8f8ff, z: 0, v: 1, haut: 9, grav: 0, vie: 1, taille: 0.22, profondeur: 1.3 }); },
  },
  // ---------- Phra Nakhon ----------
  arun: { maj(s, jeu, dt) { eclats(s, jeu, dt, 5, [[257, 40], [257, 60], [240, 90], [276, 88], [104, 70], [410, 70], [172, 84], [342, 84]], 0xffffff, 9); petales(s, jeu, dt, 1.4, [0xffffff, 0xfff0c0, 0xffd0dc]); if (parfois(dt, 1)) jeu.effets.eclat(s.ox + R(30, 480), s.oy + R(91, 98), { n: 1, image: P.carre, teinte: 0xffffff, z: 0, v: 0, haut: 0, grav: 0, vie: 0.6, taille: 0.3, profondeur: 0.8 }); } },
  palais: { maj(s, jeu, dt) { eclats(s, jeu, dt, 5, [[108, 20], [108, 60], [130, 80], [272, 34], [404, 30], [330, 44], [224, 50], [470, 56], [48, 66]], 0xfff4b0, 6); petales(s, jeu, dt, 0.8, [0xffd84a, 0xff9ab0]); } },
  fleuve: { maj: (s, jeu, dt) => fleuve.coule(s, jeu, dt) },
  // ---------- Yaowarat, la nuit ----------
  yaowarat: {
    monte(s, jeu) { s.neons = [[57, 33, 0xff3a3a, 1], [94, 45, 0xffc83a, 1], [130, 28, 0x3aff8a, 0.7], [164, 39, 0xff3a3a, 1], [200, 45, 0x5a8aff, 0.7], [221, 20, 0xffe04a, 0.7], [294, 17, 0x3ae0f0, 0.7], [314, 45, 0xff5ad0, 0.7], [344, 37, 0xffc83a, 1], [384, 31, 0x3aff8a, 1], [420, 40, 0xff3a3a, 0.8], [455, 31, 0xff3a3a, 1]].map(([x, y, c, e]) => lueur(s, jeu, x, y, c, e, 0.36)); },
    maj(s, jeu, dt) { respire(s.neons, s.ta, 1.8, 0.22); for (const l of s.neons) { if (l.bug > 0) { l.bug -= dt; l.setAlpha(Math.random() < 0.5 ? 0 : l.a0 * 1.6); } else if (parfois(dt, 0.05)) l.bug = R(0.15, 0.5); } if (parfois(dt, 5)) vapeur(s, jeu, au([46, 62, 436, 453, 470]), 80); if (parfois(dt, 7)) { const g = Math.random() < 0.5; jeu.effets.eclat(s.ox + 257 + (g ? -1 : 1) * R(4, 34), s.oy + R(76, 100), { n: 1, image: P.carre, teinte: g ? 0xff4a3a : 0xfff4b0, z: 0, v: 0, haut: 0, grav: 0, vie: 0.8, taille: 0.3, profondeur: 0.7 }); } },
  },
  cuisine: {
    monte(s, jeu) { s.ampoules = []; for (const [a, y, b] of [[29, 14, 190], [190, 16, 340], [340, 15, 485]]) for (let i = 8; i < b - a; i += 17) s.ampoules.push(lueur(s, jeu, a + i, y + Math.sin((i / (b - a)) * Math.PI) * 9 + 5, 0xffd878, 0.5, 0.36)); s.feu = lueur(s, jeu, 62, 66, 0xff8a2c, 1.4, 0.4); },
    maj(s, jeu, dt) { respire(s.ampoules, s.ta, 2.4, 0.3); s.feu.setAlpha(0.34 + Math.random() * 0.16); flammes(s, jeu, dt, 62, 64); if (parfois(dt, 5)) vapeur(s, jeu, au([62, 160, 176, 190]), 58, { taille: 0.7 }); },
  },
  ring: {
    monte(s, jeu) { s.faisceaux = s.garde(jeu.add.graphics().setDepth(4).setBlendMode('ADD')); s.colonnes = [99, 179, 337, 417].map((x) => lueur(s, jeu, x, 42, 0xff8a5a, 1.3, 0.3)); },
    maj(s, jeu, dt) { respire(s.colonnes, s.ta, 3, 0.4); const g = s.faisceaux.clear(), feu = s.combat ? 1 : 0.6; [[60, 0x5ac8ff, 0], [132, 0xff7ac8, 1.4], [382, 0xff7ac8, 2.6], [454, 0x5ac8ff, 4]].forEach(([x, c, k]) => { const X = 257 + Math.sin(s.ta * 0.6 + k) * 150, Y = 190 + Math.cos(s.ta * 0.8 + k) * 40; g.fillStyle(c, 0.05 * feu).fillTriangle(s.ox + x, s.oy + 6, s.ox + X - 46, s.oy + Y, s.ox + X + 46, s.oy + Y); g.fillStyle(c, 0.09 * feu).fillEllipse(s.ox + X, s.oy + Y, 104, 50); }); if (parfois(dt, s.combat ? 5 : 2)) jeu.effets.eclat(s.ox + R(10, 504), s.oy + R(18, 62), { n: 1, image: P.etoile, teinte: 0xffffff, z: 0, v: 0, haut: 0, grav: 0, vie: 0.22, taille: 1.3, profondeur: 1.8 }); },
  },
  // ---------- Les haltes ----------
  kraprao: { monte(s, jeu) { s.feu = lueur(s, jeu, 372, 56, 0xff8a2c, 1.8, 0.4); }, maj(s, jeu, dt) { s.feu.setAlpha(0.32 + Math.random() * 0.16); flammes(s, jeu, dt, 372, 56); if (parfois(dt, 4)) vapeur(s, jeu, 372, 40, { taille: 0.8, vie: 1.2 }); } },
  superette: { monte(s, jeu) { s.tubes = [62, 128, 194, 260, 326, 392, 458].map((x) => lueur(s, jeu, x, 26, 0xe8ffff, 1.2, 0.28)); }, maj(s, jeu, dt) { if (parfois(dt, 0.4)) au(s.tubes).setAlpha(0.02); respire(s.tubes, s.ta, 7, 0.05); if (parfois(dt, 4)) jeu.effets.eclat(s.ox + R(40, 226), s.oy + 104, { n: 1, image: P.fumee, teinte: 0xe8fcff, z: 0, v: 14, haut: -2, grav: 4, vie: 1.8, taille: 0.7, alpha: 0.5, profondeur: 3 }); } },
  'jardin-varan': {
    monte(s, jeu) { s.lucioles = Array.from({ length: 16 }, () => ({ X: R(50, 464), Y: R(110, 268), k: R(0, 6), im: pose(s, jeu, 'lueur', 0, 0, 880).setTint(0xd8ff7a).setBlendMode('ADD').setScale(0.22) })); s.lune = lueur(s, jeu, 128, 24, 0xfff4d0, 1.6, 0.35, 0.5); },
    maj(s, jeu, dt) { for (const l of s.lucioles) { l.k += dt; l.X += Math.cos(l.k * 0.5) * 12 * dt; l.Y += Math.sin(l.k * 0.8) * 10 * dt; l.im.setPosition(s.ox + l.X, s.oy + l.Y - 14).setAlpha(Math.max(0, Math.sin(l.k * 1.7)) * 0.9); } if (parfois(dt, 5)) jeu.effets.eclat(s.ox + R(34, 480), s.oy + R(70, 96), { n: 1, image: P.carre, teinte: au([0xffe08a, 0xffffff, 0x8ae0ff]), z: 0, v: 0, haut: 0, grav: 0, vie: 0.7, taille: 0.3, profondeur: 0.8 }); },
  },
  piscine: { maj(s, jeu, dt) { s.eau.setFrame(((s.ta * 4) | 0) % 4); lanternes(s, jeu, dt); if (parfois(dt, 6)) jeu.effets.eclat(s.ox + R(36, 478), s.oy + R(70, 108), { n: 1, image: P.etoile, teinte: 0xffffff, z: 0, v: 0, haut: 0, grav: 0, vie: 0.5, taille: 0.5, profondeur: 1.2 }); } },
};
