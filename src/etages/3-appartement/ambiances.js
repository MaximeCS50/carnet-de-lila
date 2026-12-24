// Les décors vivants de Paris, en plein jour (étage 3). Pour chaque lieu : monte(s, jeu) pose les images une fois, maj(s, jeu, dt) les anime.
import { P } from '../../moteur/effets.js';
import { G, D, R, au, parfois, pose, lueur, respire, vapeur, passe, petales, eclats, flammes, reflets } from '../vivant.js';
const CERISE = [0xffc8d8, 0xffa8c0, 0xffffff], VERT = [0x8ad06a, 0xb8e07c, 0x6abc5c];
// Un petit vol d'oiseaux, très haut.
function oiseaux(s, jeu, dt, y0, y1, c = 0x4a5a78) {
  if (!parfois(dt, 0.13)) return; const sens = Math.random() < 0.5 ? 1 : -1, y = R(y0, y1);
  for (let i = 0; i < 4; i++) { const x = (sens > 0 ? G + 40 : D - 40) - sens * [0, 11, 10, 21][i], o = pose(s, jeu, 'meuble-oiseau', x, y + [0, -4, 4, 7][i], 0.45).setTint(c).setAlpha(0), loin = D - G - 80; jeu.tweens.add({ targets: o, x: o.x + sens * loin, y: o.y - R(2, 9), duration: 11000, onUpdate: (t) => { if (o.active) o.setFrame(Math.floor(jeu.time.now / 140 + i * 1.7) % 2).setAlpha(Math.min(1, t.progress * 12, (1 - t.progress) * 12)); }, onComplete: () => o.destroy() }); }
}
// Poussière qui danse dans la lumière.
const poussiere = (s, jeu, dt, n, [a, b, y0, y1], c = 0xfff0c0) => { if (parfois(dt, n)) jeu.effets.eclat(s.ox + R(a, b), s.oy + R(y0, y1), { n: 1, image: P.carre, teinte: c, z: R(20, 60), v: 5, haut: -3, grav: 1, vie: 2.6, taille: 0.22, alpha: 0.7, profondeur: 900 }); };
const fumee = (s, jeu, dt, pts, n = 3, c = 0xf4f0f4) => { if (parfois(dt, n)) { const [x, y] = au(pts); jeu.effets.eclat(s.ox + x + R(-2, 2), s.oy + y, { n: 1, image: P.fumee, teinte: c, z: 0, v: 7, haut: 7, grav: 0, vie: 1.8, taille: 0.55, alpha: 0.5, profondeur: 0.6 }); } };

export const AMBIANCES = {
  champ: {
    monte(s, jeu) { s.ballon = pose(s, jeu, 'meuble-montgolfiere', 0, 0, 0.45); s.X = R(80, 200); s.soleil = lueur(s, jeu, 257, 44, 0xfff0b0, 4, 0.14, 0.4); s.guignol = pose(s, jeu, 'meuble-marionnette', 407, 93, 0.6).setOrigin(0.5, 0); },
    maj(s, jeu, dt) { s.X += dt * 2.4; if (s.X > D + 30) s.X = G - 30; s.ballon.y = s.oy + 34 + Math.sin(s.ta * 0.35) * 5; passe(s, s.ballon, s.X); const h = Math.max(1, Math.min(19, 12 + Math.sin(s.ta * 0.9) * 13)); s.guignol.setPosition(s.ox + 407 + Math.sin(s.ta * 1.7) * 6, s.oy + 93 - h).setFrame(Math.sin(s.ta * 9) > 0 ? 1 : 0).setCrop(0, 0, 40, h); petales(s, jeu, dt, 1.8, CERISE); eclats(s, jeu, dt, 1.4, [[257, 30], [252, 60], [262, 70], [257, 84]], 0xfff6c8, 6); oiseaux(s, jeu, dt, 20, 44); },
  },
  canal: {
    monte(s, jeu) { s.canards = pose(s, jeu, 'meuble-canards', 0, 78, 0.6); s.X = R(150, 260); s.sens = 1; },
    maj(s, jeu, dt) {
      // La famille canard fait des allers-retours entre l'écluse et le pont.
      s.X += s.sens * dt * 11; if (s.X > 300) s.sens = -1; if (s.X < 162) s.sens = 1; s.canards.setPosition(s.ox + s.X, s.oy + 79 + Math.sin(s.ta * 3) * 0.7).setFlipX(s.sens < 0); if (parfois(dt, 4)) jeu.effets.eclat(s.ox + s.X - s.sens * 24, s.oy + 85, { n: 1, image: P.carre, teinte: 0xe8fff8, z: 0, v: 6, haut: 0, grav: 0, vie: 0.8, taille: 0.25, profondeur: 0.55 });
      reflets(s, jeu, dt, 9, [32, 482, 66, 88], [0xffffff, 0xc4f0e4]); petales(s, jeu, dt, 1.2, VERT); if (parfois(dt, 9)) jeu.effets.eclat(s.ox + R(80, 134), s.oy + 92, { n: 1, image: P.goutte, teinte: 0xf0fffa, z: 0, v: 9, haut: 12, grav: 40, vie: 0.5, taille: 0.35, profondeur: 0.6 });
    },
  },
  marche: {
    monte(s, jeu) { s.rotis = lueur(s, jeu, 434, 72, 0xff8a2c, 2.6, 0.3); s.poele = lueur(s, jeu, 434, 116, 0xffa050, 2, 0.12); },
    maj(s, jeu, dt) { s.rotis.setAlpha(0.24 + Math.random() * 0.1); respire([s.poele], s.ta, 6, 0.2); if (parfois(dt, 5)) vapeur(s, jeu, R(396, 472), 58, { taille: 0.5, vie: 1.2 }); flammes(s, jeu, dt * 0.6, 434, 88, { taille: 0.4 }); eclats(s, jeu, dt, 1.6, [[312, 84], [356, 98], [334, 78], [80, 78], [176, 78]], 0xffffff, 12); oiseaux(s, jeu, dt, 26, 36, 0x5a6a88); },
  },
  passage: {
    monte(s, jeu) { s.globes = [128, 226, 290, 386].map((x) => lueur(s, jeu, x, 56, 0xffdc90, 1.1, 0.3)); s.aiguille = s.garde(jeu.add.rectangle(s.ox + 257, s.oy + 33, 1, 9, 0xc43c30).setOrigin(0.5, 1).setDepth(1.2)); },
    maj(s, jeu, dt) { respire(s.globes, s.ta, 1.6, 0.12); s.aiguille.angle = Math.floor(s.ta) * 6; poussiere(s, jeu, dt, 5, [60, 460, 130, 260]); eclats(s, jeu, dt, 1.6, [[70, 62], [104, 78], [176, 62], [426, 62], [340, 70]], 0xfff4c8, 14); },
  },
  toits: {
    monte(s, jeu) { s.soleil = lueur(s, jeu, 420, 60, 0xffb070, 5, 0.14, 0.4); s.fenetres = [[87, 250], [429, 136]].map(([x, y]) => lueur(s, jeu, x, y, 0xffd890, 1.5, 0.22, 1)); },
    maj(s, jeu, dt) { fumee(s, jeu, dt, [[52, 40], [70, 40], [196, 46], [316, 44], [438, 38], [456, 38]], 4); respire(s.fenetres, s.ta, 0.8, 0.25); oiseaux(s, jeu, dt, 18, 40, 0x6a5a78); if (parfois(dt, 0.5)) jeu.effets.eclat(s.ox + R(60, 460), s.oy + R(120, 250), { n: 1, image: P.papier, teinte: 0xffffff, z: R(30, 60), v: 24, haut: 0, grav: 8, vie: 2.6, taille: 0.35, profondeur: 900 }); },
  },
  magasin: {
    monte(s, jeu) { s.neons = [58, 134, 210, 286, 362, 438].map((x) => lueur(s, jeu, x, 24, 0xffffff, 1.2, 0.2)); s.lampes = [[208, 60], [371, 74]].map(([x, y]) => lueur(s, jeu, x, y, 0xffe0a0, 1.1, 0.4)); s.fatigue = 3; },
    // Un néon fatigué clignote, un autre prend le relais.
    maj(s, jeu, dt) { respire(s.neons, s.ta, 1.2, 0.06); respire(s.lampes, s.ta, 1.4, 0.12); s.fatigue -= dt; if (s.fatigue < 0) { if (s.fatigue < -0.7) s.fatigue = R(3, 7); else s.neons[Math.floor(s.ta / 5) % 6].setAlpha(Math.random() < 0.5 ? 0.02 : 0.34); } poussiere(s, jeu, dt, 2.4, [60, 460, 130, 260], 0xffffff); },
  },
  puces: {
    monte(s, jeu) { s.bougies = [[226, 18], [288, 18]].map(([x, y]) => lueur(s, jeu, x, y, 0xffc060, 1.3, 0.34)); s.oiseau = s.garde(jeu.add.rectangle(s.ox + 258, s.oy + 34, 5, 4, 0xffd84a).setDepth(1.3).setVisible(false)); s.coucou = 4; },
    maj(s, jeu, dt) {
      s.bougies.forEach((l) => l.setAlpha(0.28 + Math.random() * 0.1)); poussiere(s, jeu, dt, 4, [60, 460, 130, 260]); if (parfois(dt, 1.5)) jeu.effets.eclat(s.ox + 80, s.oy + 98, { n: 1, image: P.note, teinte: au([0xffd84a, 0xffa8c0, 0xa8e0ff]), z: 0, v: 14, haut: 20, grav: -4, vie: 1.7, taille: 0.7, profondeur: 900 });
      s.coucou -= dt; const dehors = s.coucou < 0 && Math.floor(-s.coucou * 3) % 2 === 0; s.oiseau.setVisible(dehors).setY(s.oy + 35); if (s.coucou < -2) s.coucou = R(9, 14); // le coucou sort trois fois
    },
  },
  fromagerie: {
    // L'odeur, en petits nuages verts : elle vient surtout du côté « Ça sent fort ».
    maj(s, jeu, dt) { if (parfois(dt, 3)) jeu.effets.eclat(s.ox + (Math.random() < 0.75 ? R(300, 470) : R(44, 210)), s.oy + au([54, 72, 90]), { n: 1, image: P.fumee, teinte: au([0xb8e07c, 0xd8e89a, 0x8ac86a]), z: 0, v: 8, haut: 13, grav: 0, vie: 1.8, taille: 0.55, alpha: 0.42, profondeur: 1.6 }); if (parfois(dt, 1.2)) jeu.effets.eclat(s.ox + 446 + R(-10, 10), s.oy + 98, { n: 1, image: P.fumee, teinte: 0xd8e89a, z: 0, v: 8, haut: 16, grav: 0, vie: 1.6, taille: 0.5, alpha: 0.42, profondeur: 900 }); },
  },
  grenier: { maj(s, jeu, dt) { poussiere(s, jeu, dt, 8, [150, 360, 120, 260]); } },
};
