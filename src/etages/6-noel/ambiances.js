// Les décors vivants de Noël : la neige, les guirlandes, les fumées, l'aurore, le métro sur son pont.
// Pour chaque décor : monte(s, jeu) pose les images une fois, maj(s, jeu, dt) les anime.
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { G, D, R, au, parfois, pose, lueur, respire, vapeur, eclats, flammes, reflets } from '../vivant.js';
import { sapin } from './sapin.js';
import { clairiere } from './clairiere.js';
import { feuArtifice } from '../5-chine/marmite.js';
const GUIRLANDE = [0xffd24a, 0xff6a7a, 0x7ad0ff, 0x9aee8a];
// La neige qui tombe. De temps en temps, quelqu'un secoue la boule : une rafale.
function neige(s, jeu, dt, n) {
  s.rafale = (s.rafale ?? R(12, 22)) - dt; const fort = s.rafale < 0; if (s.rafale < -1.6) s.rafale = R(16, 30); if (fort && !s.secoue && jeu.mode === 'jeu') { son('souffle'); jeu.effets.secousse(0.8, 700); } s.secoue = fort;
  if (parfois(dt, fort ? n * 5 : n)) jeu.effets.eclat(s.ox + R(40, 474), s.oy + R(120, 276), { n: 1, image: P.rond, teinte: au([0xffffff, 0xe4f0ff]), z: R(80, 130), v: fort ? 70 : 14, haut: -8, grav: 14, vie: 2.8, taille: R(0.22, 0.5), profondeur: 900 });
  if (parfois(dt, fort ? 20 : 7)) jeu.effets.eclat(s.ox + R(G + 6, D - 6), s.oy + R(20, 60), { n: 1, image: P.carre, teinte: 0xffffff, z: 0, v: fort ? 30 : 6, haut: -14, grav: 6, vie: 1.8, taille: 0.3, profondeur: 0.7 });
}
const lampions = (s, jeu, l) => l.map(([x, y], i) => lueur(s, jeu, x, y, GUIRLANDE[i % 4], 0.5, 0.45));

export const AMBIANCES = {
  'salon-noel': {
    monte(s, jeu) { s.lampes = [lueur(s, jeu, 208, 162, 0xff9a4a, 1.6, 0.4), ...lampions(s, jeu, [[146, 98], [186, 112], [156, 126], [180, 146], [148, 152], [166, 84]]).map((q) => q.setDepth(290))]; },
    maj(s, jeu, dt) { respire(s.lampes, s.ta, 2.2, 0.5); if (parfois(dt, 8)) jeu.effets.eclat(s.ox + R(234, 414), s.oy + 24, { n: 1, image: P.carre, teinte: 0xffffff, z: 0, v: 5, haut: -16, grav: 3, vie: 1.9, taille: 0.3, profondeur: 0.6 }); if (parfois(dt, 1)) jeu.effets.eclat(s.ox + 86, s.oy + 88, { n: 1, image: P.note, teinte: 0xffe0b0, z: 0, v: 10, haut: 22, grav: 0, vie: 1.5, taille: 0.5, profondeur: 300 }); },
  },
  village: {
    monte(s, jeu) { s.lampes = [...[77, 150, 328, 409].map((x) => lueur(s, jeu, x, 82, 0xffc060, 1.3, 0.28)), ...lampions(s, jeu, [[214, 26], [204, 46], [226, 56], [198, 68], [232, 80], [212, 88], [194, 92]])]; s.lampes[4].setScale(1.1); },
    maj(s, jeu, dt) { respire(s.lampes, s.ta, 2.6, 0.45); neige(s, jeu, dt, 8); if (parfois(dt, 2)) vapeur(s, jeu, au([150, 160]), 80, { taille: 0.4 }); },
  },
  foret: {
    monte(s, jeu) { s.voiles = [[130, 34, 0x3af0a0], [220, 30, 0x5ac8ff], [330, 32, 0xa06aff], [420, 26, 0x3af0c0]].map(([x, y, c]) => lueur(s, jeu, x, y, c, 3.2, 0.2, 0.4)); s.lampes = [lueur(s, jeu, 364, 78, 0xffb04a, 1.1, 0.5)]; },
    maj(s, jeu, dt) { s.voiles.forEach((v, i) => v.setX(v.x0 = s.ox + [130, 220, 330, 420][i] + Math.sin(s.ta * 0.4 + i * 2) * 26)); respire(s.voiles, s.ta, 0.9, 0.6); respire(s.lampes, s.ta, 5, 0.15); neige(s, jeu, dt, 7); if (parfois(dt, 4)) vapeur(s, jeu, 387, 44, { taille: 0.5, vie: 2 }); eclats(s, jeu, dt, 1.4, [[60, 30], [180, 20], [260, 44], [300, 18], [440, 24]]); },
  },
  'lac-gele': {
    monte(s, jeu) { s.glisse = 0.34; s.lampes = [lueur(s, jeu, 257, 82, 0xffc060, 1.8, 0.3), ...lampions(s, jeu, [[100, 72], [150, 74], [196, 68], [316, 68], [360, 74], [420, 70]])]; }, // glisse : la prise des chaussures sur la glace (1 = normal)
    maj(s, jeu, dt) { respire(s.lampes, s.ta, 2.4, 0.45); neige(s, jeu, dt, 6); reflets(s, jeu, dt, 4, [90, 430, 140, 262]); const l = jeu.lila; if (l && jeu.mode === 'jeu' && Math.hypot(l.vx, l.vy) > 60 && parfois(dt, 14)) jeu.effets.eclat(l.x, l.y, { n: 1, image: P.carre, teinte: 0xe8f8ff, z: 1, v: 20, haut: 16, vie: 0.4, taille: 0.35 }); },
  },
  'grande-salle': {
    monte(s, jeu) { s.bougies = [[112, 30], [150, 42], [182, 24], [226, 40], [290, 36], [330, 22], [364, 40], [402, 26], [70, 44], [446, 42]].map(([x, y], i) => ({ im: pose(s, jeu, 'meuble-bougie-volante', x, y, 1.3, i % 3), l: lueur(s, jeu, x, y - 5, 0xffb84a, 0.7, 0.4), y, k: i * 1.3 })); },
    maj(s, jeu, dt) { for (const b of s.bougies) { const y = s.oy + b.y + Math.sin(s.ta * 1.1 + b.k) * 3; b.im.setY(y).setFrame(Math.floor(s.ta * 6 + b.k * 3) % 3); b.l.setY(y - 5).setAlpha(0.34 + Math.sin(s.ta * 7 + b.k) * 0.08); } if (parfois(dt, 6)) jeu.effets.eclat(s.ox + R(60, 460), s.oy + R(130, 270), { n: 1, image: P.etoile, teinte: au([0xfff3a8, 0xffffff]), z: R(60, 110), v: 6, haut: -6, grav: 4, vie: 1.6, taille: 0.4, profondeur: 900 }); },
  },
  atelier: {
    // Les cadeaux défilent sur le tapis roulant
    monte(s, jeu) { s.colis = Array.from({ length: 6 }, (_, i) => Object.assign(pose(s, jeu, 'tirs-noel', 0, 91, 1.2, i % 2 ? 1 : 5).setOrigin(0.5, 1).setScale(1.6), { X: G + i * 78 })); s.lampes = lampions(s, jeu, [[60, 22], [110, 20], [170, 22], [220, 18], [294, 18], [350, 22], [404, 20], [452, 22]]); },
    maj(s, jeu, dt) { for (const c of s.colis) { c.X += dt * 24; if (c.X > D + 10) c.X = G - 10; c.setX(s.ox + c.X).setVisible(c.X > G + 14 && c.X < D - 14); c.y = s.oy + 91 - (Math.floor(s.ta * 8 + c.X) % 5 === 0 ? 1 : 0); } respire(s.lampes, s.ta, 3, 0.5); if (parfois(dt, 1.2)) jeu.effets.eclat(s.ox + au([116, 398]), s.oy + 104, { n: 2, image: P.papier, teinte: au([0xff6a7a, 0x9aee8a, 0xffd24a]), z: 16, v: 30, haut: 40, vie: 0.8, taille: 0.6, profondeur: 3 }); },
  },
  chocolat: {
    monte(s, jeu) { s.lampes = [lueur(s, jeu, 97, 92, 0xff8a3c, 2, 0.5), lueur(s, jeu, 150, 190, 0xff9a4a, 4, 0.16, 2.6), ...lampions(s, jeu, [[80, 20], [160, 22], [240, 20], [320, 22], [400, 20], [450, 18]])]; },
    maj(s, jeu, dt) { respire(s.lampes, s.ta, 4, 0.3); flammes(s, jeu, dt, 97, 100, { profondeur: 1.7 }); if (parfois(dt, 3)) vapeur(s, jeu, au([348, 366, 384, 310]), 62, { taille: 0.4 }); },
  },
  avent: {
    monte(s, jeu) { s.lampes = lampions(s, jeu, Array.from({ length: 14 }, (_, i) => [60 + i * 30, 122])); },
    maj(s, jeu, dt) { respire(s.lampes, s.ta, 3, 0.6); neige(s, jeu, dt, 7); },
  },
  igloo: {
    monte(s, jeu) { s.voiles = [lueur(s, jeu, 257, 38, 0x4af0c0, 1.6, 0.35)]; },
    maj(s, jeu, dt) { respire(s.voiles, s.ta, 1, 0.5); reflets(s, jeu, dt, 3, [50, 464, 100, 270]); eclats(s, jeu, dt, 2, [[96, 24], [176, 24], [338, 24], [418, 24]]); if (parfois(dt, 1.4) && s.gens[0]) jeu.effets.eclat(s.gens[0].x + 12, s.gens[0].y, { n: 1, image: P.note, teinte: 0x7ab0e0, z: 60, v: 10, haut: 22, grav: 0, vie: 1.6, taille: 0.6, profondeur: 900 }); },
  },
  'coin-sapin': {
    monte(s, jeu) { s.bougies = [[339, 97], [453, 97]].map(([x, y]) => lueur(s, jeu, x, y, 0xffb04a, 0.8, 0.4)); },
    maj(s, jeu, dt) { respire(s.bougies, s.ta, 6, 0.2); sapin.brille(s, jeu, dt); if (parfois(dt, 5)) jeu.effets.eclat(s.ox + au([R(59, 86), R(94, 121)]), s.oy + 24, { n: 1, image: P.carre, teinte: 0xffffff, z: 0, v: 3, haut: -16, grav: 3, vie: 1.7, taille: 0.3, profondeur: 0.6 }); },
  },
  // ---------- Le quai du 31 : la tour scintille, le métro passe sur son pont ----------
  quai31: {
    monte(s, jeu) { s.lampes = [64, 232, 282, 448].map((x) => lueur(s, jeu, x, 48, 0xffd890, 1.3, 0.4)); s.rame = pose(s, jeu, 'meuble-metro-aerien', 0, 58, 0.9).setOrigin(0.5, 1).setVisible(false); s.rame.X = 9999; s.prochain = 2.5; },
    maj(s, jeu, dt) {
      respire(s.lampes, s.ta, 1.4, 0.12); neige(s, jeu, dt, 4); reflets(s, jeu, dt, 9, [40, 476, 80, 92], [0xffe08a, 0xff9a6a, 0x9ad0ff]); eclats(s, jeu, dt, s.fete ? 26 : 9, [[150, 20], [150, 34], [149, 48], [148, 60], [152, 66], [144, 74], [157, 74]], 0xfff8d8, 5); feuArtifice(s, jeu, dt);
      s.prochain -= dt; if (s.prochain <= 0) { s.prochain = R(9, 14); s.rame.X = 545; if (jeu.mode === 'jeu') son('metro'); } if (s.rame.X < 600) { s.rame.X -= dt * 92; const l = s.rame.width, g = s.rame.X - l / 2, a = Math.max(0, 301 - g), b = Math.min(l, D - 7 - g); s.rame.setVisible(b > a).setX(s.ox + s.rame.X); if (b > a) s.rame.setCrop(a, 0, b - a, 20); if (s.rame.X < 230) s.rame.X = 9999; }
    },
  },
  clairiere: {
    monte(s, jeu) { s.lampes = lampions(s, jeu, [[230, 34], [280, 38], [256, 54], [214, 58], [300, 62], [240, 78], [318, 82], [196, 82], [284, 84], [257, 20]]); s.lampes.forEach((q) => q.setScale(0.8)); },
    maj(s, jeu, dt) { respire(s.lampes, s.ta, s.fete ? 7 : 2.4, 0.6); neige(s, jeu, dt, 7); clairiere.danse(s); if (s.fete && parfois(dt, 12)) jeu.effets.eclat(s.ox + R(50, 464), s.oy + R(120, 274), { n: 1, image: P.papier, teinte: au([0xffd24a, 0xff6a7a, 0x7ad0ff, 0x9aee8a]), z: 120, v: 24, haut: -6, grav: 24, vie: 2.6, taille: 0.7, profondeur: 900 }); },
  },
};
