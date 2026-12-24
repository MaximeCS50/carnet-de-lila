// Les décors vivants de Paris, le soir (étage 2). Pour chaque lieu : monte(s, jeu) pose les images une fois, maj(s, jeu, dt) les anime.
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { G, D, R, au, parfois, pose, lueur, respire, vapeur, passe, petales, eclats, flammes, reflets } from '../vivant.js';
const FEUILLES = [0xe8a83c, 0xd8743c, 0xc4633c, 0xb8943c], CUIVRE = 0xffd890;
const automne = (s, jeu, dt, n = 0.9) => petales(s, jeu, dt, n, FEUILLES, { image: P.papier, taille: 0.55, v: 20 });
const cheminees = (s, jeu, dt, pts, n = 2.4) => { if (parfois(dt, n)) { const [x, y] = au(pts); jeu.effets.eclat(s.ox + x + R(-2, 2), s.oy + y, { n: 1, image: P.fumee, teinte: 0xb8a4d0, z: 0, v: 7, haut: 6, grav: 0, vie: 1.5, taille: 0.45, alpha: 0.34, profondeur: 0.6 }); } };
// Une étoile filante de temps en temps, dans le ciel.
const filante = (s, jeu, dt, y0 = 12, y1 = 24) => { if (parfois(dt, 0.09)) { const x = R(80, 420), y = R(y0, y1); for (let i = 0; i < 9; i++) jeu.time.delayedCall(i * 28, () => { if (jeu.salle === s) jeu.effets.eclat(s.ox + x + i * 5, s.oy + y + i * 1.6, { n: 1, image: P.carre, teinte: 0xffffff, z: 0, v: 0, haut: 0, grav: 0, vie: 0.35, taille: 0.35, profondeur: 0.5 }); }); } };
const lampes = (s, jeu, pts, c = CUIVRE, e = 1, a = 0.3) => pts.map(([x, y, k = 1]) => lueur(s, jeu, x, y, c, e * k, a));

// La tour, au bout de l'avenue : elle scintille par moments, et son phare tourne.
const TOUR = { x: 257, haut: 14, bas: 92 };
function scintille(s, jeu, dt) {
  const fete = s.ta % 13 < 4.5 && s.ta > 1.2; if (parfois(dt, fete ? 42 : 3)) { const k = Math.random() ** 0.7, y = TOUR.haut + k * (TOUR.bas - TOUR.haut), l = 1 + k * k * 19; jeu.effets.eclat(s.ox + TOUR.x + R(-l, l), s.oy + y, { n: 1, image: P.etoile, teinte: au([0xffffff, 0xfff6c8, 0xffe9a0]), z: 0, v: 0, haut: 0, grav: 0, vie: 0.32, taille: fete ? 0.62 : 0.45, profondeur: 0.7 }); }
  const g = s.phare.clear(), a = s.ta * 0.75; for (const q of [0, Math.PI]) { const u = Math.cos(a + q), prof = Math.sin(a + q); if (Math.abs(u) < 0.06) continue; for (let i = 1; i < 7; i++) { const l = u * 32 * i; g.fillStyle(0xfff4c8, 0.03 + 0.012 * (prof + 1)).fillTriangle(s.ox + TOUR.x, s.oy + 15, s.ox + TOUR.x + l, s.oy + 15 - i * 0.7, s.ox + TOUR.x + l, s.oy + 15 + i * 1.8); } }
}
// Les phares des voitures, tout au fond : blancs vers nous, rouges qui s'éloignent.
function phares(s, dt) { for (const p of s.voitures) { p.k += dt * 0.13 * p.v; if (p.k > 1) p.k = 0; if (p.k < 0) p.k = 1; const k = p.k ** 1.7, d = (p.v > 0 ? -1 : 1) * (2 + k * 12), e = 0.5 + k * 1.1; p.im.forEach((im, i) => im.setPosition(s.ox + 257 + d + (i ? 1 : -1) * (0.7 + k * 1.8), s.oy + 92 + k * 13).setScale(e)); } }

export const AMBIANCES = {
  rue: {
    monte(s, jeu) {
      s.phare = s.garde(jeu.add.graphics().setDepth(0.4).setBlendMode('ADD')); s.lampes = lampes(s, jeu, [[203, 53], [311, 53]]); s.vitrines = [[72, 88, 0xffa870], [140, 88, 0xffa870], [350, 90, 0xffd890], [434, 90, 0xffd890]].map(([x, y, c]) => lueur(s, jeu, x, y, c, 1.3, 0.13));
      s.voitures = Array.from({ length: 6 }, (_, i) => { const v = i % 2 ? 1 : -1; return { v, k: (i + Math.random() * 0.5) / 6, im: [0, 1].map(() => s.garde(jeu.add.rectangle(0, 0, 1, 1, v > 0 ? 0xfff6d0 : 0xff4a40).setDepth(0.3))) }; });
    },
    maj(s, jeu, dt) { scintille(s, jeu, dt); phares(s, dt); respire(s.lampes, s.ta, 1.6, 0.1); respire(s.vitrines, s.ta, 0.9, 0.2); automne(s, jeu, dt, 1.4); if (parfois(dt, 1.6)) vapeur(s, jeu, au([84, 152]), 112, { taille: 0.35, profondeur: 130 }); },
  },
  quai: {
    monte(s, jeu) { s.bateau = pose(s, jeu, 'meuble-bateau-mouche', 0, 87, 0.6).setOrigin(0.5, 1).setVisible(false); s.reflet = lueur(s, jeu, 0, 88, 0xffe0a0, 2.2, 0.3, 0.55).setVisible(false); pose(s, jeu, 'meuble-quai-devant', 0, 40, 0.9).setOrigin(0); s.X = 999; s.sens = 1; s.prochain = 1.4; s.lampes = lampes(s, jeu, [[196, 56], [300, 56]]); s.guirlande = Array.from({ length: 8 }, (_, i) => lueur(s, jeu, 214 + i * 9, 64 + Math.sin((i / 7) * Math.PI) * 3, [0xffe9a0, 0xff9aa8, 0xa8e0ff][i % 3], 0.22, 0.6)); },
    maj(s, jeu, dt) {
      respire(s.lampes, s.ta, 1.6, 0.1); respire(s.guirlande, s.ta, 3, 0.6); reflets(s, jeu, dt, 7, [32, 482, 68, 86], [0xffe0b0, 0xffffff, 0xe8b0d0]); eclats(s, jeu, dt, 1.2, [[152, 40], [126, 24], [178, 24], [152, 56]], 0xffe9b0, 7); automne(s, jeu, dt, 1.2); filante(s, jeu, dt);
      s.prochain -= dt; if (s.prochain <= 0) { s.sens = -s.sens; s.X = s.sens > 0 ? G - 74 : D + 74; s.bateau.setFlipX(s.sens < 0); s.prochain = R(24, 30); }
      if (s.X > G - 90 && s.X < D + 90) { s.X += s.sens * 27 * dt; s.bateau.y = s.oy + 87 + Math.sin(s.ta * 1.6) * 0.8; passe(s, s.bateau, s.X); s.reflet.setPosition(s.ox + s.X, s.oy + 88).setVisible(s.X > 60 && s.X < 454); if (parfois(dt, 5)) jeu.effets.eclat(s.ox + Math.max(36, Math.min(478, s.X - s.sens * 68)), s.oy + 86, { n: 1, image: P.fumee, teinte: 0xe8e0ff, z: 0, v: 5, haut: 2, grav: 0, vie: 1.1, taille: 0.35, alpha: 0.5, profondeur: 0.7 }); }
    },
  },
  metro: {
    // La rame ralentit devant le quai, repart, et une autre arrive de l'autre côté.
    monte(s, jeu) { s.rame = pose(s, jeu, 'meuble-rame-paris', 0, 92, 0.6).setOrigin(0.5, 1).setVisible(false); s.X = 9999; s.sens = -1; s.prochain = 1.1; s.neons = lampes(s, jeu, [[112, 14, 1.2], [257, 14, 1.8], [402, 14, 1.2]], 0xfff6d0, 1.2, 0.28); },
    maj(s, jeu, dt) {
      respire(s.neons, s.ta, 6, 0.04); if (parfois(dt, 0.12)) au(s.neons).setAlpha(0.02); s.prochain -= dt;
      if (s.prochain <= 0) { s.sens = -s.sens; s.X = s.sens > 0 ? G - 170 : D + 170; s.rame.setFlipX(s.sens < 0); s.prochain = R(15, 19); if (jeu.mode === 'jeu') son('metro'); for (let i = 0; i < 5; i++) jeu.effets.eclat(s.ox + R(60, 450), s.oy + R(120, 150), { n: 1, image: P.papier, teinte: 0xf0ece4, z: 4, v: 46, haut: 30, grav: 40, vie: 1.3, taille: 0.5 }); }
      const d = Math.abs(s.X - 257); if (d < 700) { s.X += s.sens * Math.max(9, Math.min(250, d * 1.5)) * dt; passe(s, s.rame, s.X); s.rame.y = s.oy + 92 + (d > 20 && Math.floor(s.ta * 14) % 5 === 0 ? 0.5 : 0); }
    },
  },
  cafe: {
    monte(s, jeu) { s.globes = lampes(s, jeu, [[76, 18], [172, 18], [282, 18], [404, 18]], 0xffdc90, 1.2, 0.32); },
    maj(s, jeu, dt) { respire(s.globes, s.ta, 1.4, 0.1); if (parfois(dt, 5)) vapeur(s, jeu, au([62, 74, 87]), 58, { taille: 0.5 }); if (parfois(dt, 5)) { const k = Math.random(); jeu.effets.eclat(s.ox + 372 + R(-1, 1) * (1 + k * 6), s.oy + 24 + k * 26, { n: 1, image: P.etoile, teinte: 0xfff6c8, z: 0, v: 0, haut: 0, grav: 0, vie: 0.3, taille: 0.35, profondeur: 0.7 }); } eclats(s, jeu, dt, 0.8, [[110, 24], [150, 24], [190, 44], [206, 58]], 0xffffff, 8); },
  },
  bistrot: {
    monte(s, jeu) { s.globes = lampes(s, jeu, [[92, 17], [176, 17], [338, 17], [420, 17]], 0xffc070, 1.1, 0.34); s.feux = lampes(s, jeu, [[130, 49], [146, 49], [206, 49]], 0x5ab0ff, 0.34, 0.6); },
    maj(s, jeu, dt) { respire(s.globes, s.ta, 1.4, 0.1); s.feux.forEach((l) => l.setAlpha(0.4 + Math.random() * 0.3)); if (parfois(dt, 6)) vapeur(s, jeu, au([130, 146, 206]), 40, { taille: 0.5, vie: 1 }); if (parfois(dt, 1)) vapeur(s, jeu, au([126, 212]), 54, { taille: 0.35, vie: 1 }); },
  },
  boulangerie: {
    monte(s, jeu) { s.four = lueur(s, jeu, 88, 72, 0xff8a2c, 1.9, 0.5); s.sol = lueur(s, jeu, 88, 116, 0xff9a4a, 2.6, 0.22); s.globes = lampes(s, jeu, [[184, 15], [340, 15], [430, 15]], 0xffe0a0, 0.9, 0.3); },
    maj(s, jeu, dt) { s.four.setAlpha(0.42 + Math.random() * 0.14); s.sol.setAlpha(0.18 + Math.sin(s.ta * 7) * 0.03 + Math.random() * 0.03); respire(s.globes, s.ta, 1.4, 0.1); flammes(s, jeu, dt, 80, 78); flammes(s, jeu, dt, 96, 78); if (parfois(dt, 0.8)) jeu.effets.eclat(s.ox + R(70, 106), s.oy + 80, { n: 1, image: P.carre, teinte: 0xffc060, z: 0, v: 16, haut: 40, grav: 30, vie: 1.1, taille: 0.3, profondeur: 3 }); if (parfois(dt, 2.4)) vapeur(s, jeu, R(150, 220), au([22, 34, 66]), { taille: 0.4, vie: 1.2 }); },
  },
  montmartre: {
    monte(s, jeu) { s.ailes = pose(s, jeu, 'meuble-ailes', 404, 35, 0.8); s.lampes = lampes(s, jeu, [[234, 63], [280, 63], [228, 73], [286, 73], [221, 84], [293, 84]], CUIVRE, 0.55, 0.36); s.ampoules = Array.from({ length: 16 }, (_, i) => lueur(s, jeu, 367 + i * 5, i % 2 ? 71 : 85, i % 4 < 2 ? 0xfff0a0 : 0xff9aa8, 0.2, 0.8)); s.enseigne = lueur(s, jeu, 405, 80, 0xff8a5a, 1.7, 0.2); },
    maj(s, jeu, dt) { s.ailes.angle += dt * 24; respire(s.lampes, s.ta, 1.6, 0.14); s.ampoules.forEach((l, i) => l.setAlpha((Math.floor(s.ta * 5) + i) % 3 ? 0.35 : 1)); s.enseigne.setAlpha(0.18 + Math.sin(s.ta * 3) * 0.05); cheminees(s, jeu, dt, [[75, 22], [138, 32], [432, 50]], 2); automne(s, jeu, dt, 1.1); filante(s, jeu, dt); eclats(s, jeu, dt, 1, [[257, 40], [234, 48], [280, 48], [292, 30]], 0xffffff, 6); },
  },
  jardin: {
    monte(s, jeu) { s.voiliers = [0, 1, 2].map((i) => ({ a: i * 2.1 + 0.4, v: [0.11, -0.08, 0.14][i], im: pose(s, jeu, 'meuble-voiliers', 0, 0, 1, i).setOrigin(0.5, 0.82) })); s.soleil = lueur(s, jeu, 257, 60, 0xffd0a0, 4, 0.16, 0.5); },
    maj(s, jeu, dt) {
      for (const v of s.voiliers) { v.a += v.v * dt; const y = 81 + Math.sin(v.a) * 6; v.im.setPosition(s.ox + 257 + Math.cos(v.a) * 60, s.oy + y + Math.sin(s.ta * 2 + v.a) * 0.6).setDepth(0.6 + y * 0.004).setFlipX(-Math.sin(v.a) * v.v < 0).setAngle(Math.sin(s.ta * 1.5 + v.a * 3) * 4); }
      reflets(s, jeu, dt, 6, [190, 324, 72, 90], [0xffffff, 0xffe0b8]); if (parfois(dt, 16)) jeu.effets.eclat(s.ox + 257 + R(-2, 2), s.oy + 53, { n: 1, image: P.goutte, teinte: 0xe8fbff, z: 0, v: 13, haut: 12, grav: 62, vie: 0.8, taille: 0.4, profondeur: 0.95 }); automne(s, jeu, dt, 1.3);
      if (parfois(dt, 0.25)) jeu.effets.eclat(s.ox + R(60, 440), s.oy + R(14, 28), { n: 1, image: P.papier, teinte: 0x5a4a78, z: 0, v: 26, haut: 3, grav: 0, vie: 3, taille: 0.4, profondeur: 0.5 });
    },
  },
  universite: { monte(s, jeu) { s.lampes = lampes(s, jeu, [[64, 61], [450, 61]]); s.vitraux = lampes(s, jeu, [[44, 54], [92, 54], [140, 54], [372, 54], [420, 54]], 0xffc878, 0.8, 0.16); }, maj(s, jeu, dt) { respire(s.lampes, s.ta, 1.6, 0.1); respire(s.vitraux, s.ta, 0.7, 0.5); automne(s, jeu, dt, 1.2); filante(s, jeu, dt, 10, 18); eclats(s, jeu, dt, 0.8, [[257, 20], [246, 26], [268, 26]], 0xffe9a0, 6); } },
  fleuriste: {
    monte(s, jeu) { s.papillons = Array.from({ length: 5 }, (_, i) => ({ X: R(60, 440), Y: R(40, 90), k: R(0, 6), im: pose(s, jeu, 'libellule', 0, 0, i < 2 ? 1.5 : 850).setTint([0xffa0d0, 0xffe04a, 0xc8a0ff, 0xffffff, 0xffb070][i]).setScale(0.7) })); s.loupiotes = Array.from({ length: 13 }, (_, i) => lueur(s, jeu, 44 + i * 35, 14 + Math.abs(Math.sin(i * 1.4)) * 5, 0xffe9a0, 0.4, 0.5)); },
    maj(s, jeu, dt) { for (const p of s.papillons) { p.k += dt; p.X += Math.cos(p.k * 0.7) * 22 * dt; p.Y += Math.sin(p.k * 1.3) * 16 * dt; const bas = p.im.depth > 100 ? 90 : 0; p.im.setPosition(s.ox + Math.max(44, Math.min(470, p.X)), s.oy + Math.max(30, Math.min(100, p.Y)) + bas + Math.sin(p.k * 5) * 2).setFrame(Math.floor(s.ta * 14 + p.k) % 2).setFlipX(Math.cos(p.k * 0.7) < 0); } respire(s.loupiotes, s.ta, 2.2, 0.4); petales(s, jeu, dt, 1, [0xff9ad0, 0xffd0e0, 0xffe08a]); },
  },
  'saint-michel': {
    monte(s, jeu) { s.lampes = lampes(s, jeu, [[117, 66], [130, 58], [144, 66], [371, 66], [384, 58], [398, 66]], CUIVRE, 0.9, 0.26); s.niche = lueur(s, jeu, 257, 72, 0xffd890, 2.4, 0.16); s.ampoules = Array.from({ length: 12 }, (_, i) => lueur(s, jeu, 356 + i * 8, 80, 0xffe08a, 0.2, 0.8)); },
    maj(s, jeu, dt) {
      respire(s.lampes, s.ta, 1.6, 0.1); respire([s.niche], s.ta, 1.1, 0.2); s.ampoules.forEach((l, i) => l.setAlpha((Math.floor(s.ta * 4) + i) % 3 ? 0.3 : 1)); automne(s, jeu, dt, 0.8);
      // la cascade, les jets des chimères et le scintillement des pièces
      for (const [n, y, r] of [[14, 98, 28], [14, 105, 40], [16, 114, 52]]) if (parfois(dt, n)) jeu.effets.eclat(s.ox + 257 + R(-r, r), s.oy + y, { n: 1, image: P.carre, teinte: au([0xffffff, 0xd8f6ff, 0x9ad8f4]), z: 0, v: 2, haut: -8, grav: 26, vie: 0.4, taille: 0.3, profondeur: 1.2 });
      if (parfois(dt, 16)) { const d = Math.random() < 0.5 ? -1 : 1; jeu.effets.eclat(s.ox + 257 - d * 64, s.oy + 98, { n: 1, image: P.goutte, teinte: 0xd8f6ff, z: 0, v: 0, haut: 4, grav: 60, vie: 0.5, taille: 0.4, profondeur: 1.3 }); jeu.effets.eclat(s.ox + 257 - d * R(46, 52), s.oy + 112, { n: 1, image: P.rond, teinte: 0xffffff, z: 0, v: 9, haut: 12, grav: 40, vie: 0.4, taille: 0.35, profondeur: 1.3 }); }
      eclats(s, jeu, dt, 1.2, [[214, 126], [304, 126], [257, 40], [270, 34]], 0xfff0a8, 6);
    },
  },
  cave: { monte(s, jeu) { s.bougies = lampes(s, jeu, [[167, 84], [203, 84], [313, 84], [349, 84]], 0xffb050, 0.8, 0.4); }, maj(s, jeu, dt) { s.bougies.forEach((l) => l.setAlpha(0.32 + Math.random() * 0.14)); if (parfois(dt, 1.4)) jeu.effets.eclat(s.ox + au([167, 203, 313, 349]), s.oy + 80, { n: 1, image: P.fumee, teinte: 0xc8b8b0, z: 0, v: 3, haut: 14, grav: -4, vie: 1.4, taille: 0.3, alpha: 0.35, profondeur: 2 }); } },
};
