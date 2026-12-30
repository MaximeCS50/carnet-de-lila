// Les haltes de Noël : la cabane à chocolat, le calendrier de l'avent géant et l'igloo du père Noël (salle secrète).
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { TEXTES } from '../../textes/textes.js';
import { partie } from '../../moteur/sauvegarde.js';
import { vapeur } from '../vivant.js';
const TC = TEXTES.chocolat, TA = TEXTES.avent, TAPIS = [150, 214];

// Assis devant le feu, deux chocolats chauds. Beaucoup de chamallows.
export const chocolat = {
  monte(s) { if (!s.data.fait) s.rdv = { x: s.ox + TAPIS[0], y: s.oy + TAPIS[1] }; },
  maj(s, jeu) { if (s.data.fait || jeu.mode !== 'jeu' || Math.hypot(jeu.lila.x - s.rdv.x, (jeu.lila.y - s.rdv.y) * 1.3) > 50) return; s.data.fait = true; new Cine(jeu, 'chocolat').joue((c) => goute(c, s, jeu)).then(() => { const l = jeu.lila; l.soigne(20); son('ramasse'); jeu.effets.eclat(l.x, l.y, { n: 12, image: P.coeur, teinte: 0xff9aa8, z: 26 }); jeu.effets.mot(l.x, l.y - 66, TC.effet, 0xff9aa8); }); },
};
async function goute(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, M = m?.pantin, X = s.ox + TAPIS[0], Y = s.oy + TAPIS[1], f = jeu.effets, G = X - 24, D = X + 24; c.camera(X + 10, Y - 40, 1.6, 0.9); await Promise.all([c.marche(L, G, Y, 0.6), M && c.marche(M, D, Y, 0.7)]); L.regarde('droite'); M?.regarde('gauche'); if (!M) { son('gorgee'); await c.attendre(0.8); l.x = G; l.y = Y; return; }
  const t = s.garde(jeu.add.image(X, Y - 10, 'objet-chocolats-chauds').setOrigin(0.5, 1).setDepth(400).setScale(0)); son('cadeau'); await c.bouge(t, { scale: 1 }, 0.3, 'Back.out'); const fume = (dt) => { if (Math.random() < dt * 5) vapeur(s, jeu, TAPIS[0], TAPIS[1] - 38, { profondeur: 410, taille: 0.45 }); }; c.anims.add(fume); await c.dire(TC.max1, 'max-adulte'); await c.dire(TC.lila1, 'lila-adulte'); for (let i = 0; i < 2; i++) { son('gorgee'); await c.attendre(0.65); }
  // Il ne sait pas qu'il a de la crème partout
  const creme = [-4, 0, 4].map((dx) => jeu.add.image(dx - 3, -27, 'particules', P.rond).setScale(0.6)); M.boite.add(creme); M.regarde('bas'); creme.forEach((q, i) => q.setX([-5, 0, 5][i])); son('ploc'); await c.attendre(0.5); L.expression('joie'); await c.dire(TC.max2, 'max-adulte'); await c.dire(TC.lila2, 'lila-adulte'); f.eclat(X, Y, { n: 8, image: P.coeur, teinte: [0xff9aa8, 0xffc0cc], z: 60, v: 30, haut: 36, grav: 6, vie: 1.4, profondeur: 900 }); await c.attendre(0.9); creme.forEach((q) => q.destroy()); L.expression('normal'); c.anims.delete(fume); await c.bouge(t, { scale: 0 }, 0.2); l.x = G; l.y = Y; m.x = D; m.y = Y; jeu.cortege.oublie();
}

// Le calendrier : les cases s'ouvrent une à une quand on longe le mur.
const CASES = Array.from({ length: 24 }, (_, i) => [82 + (i % 8) * 50, 34 + ((i / 8) | 0) * 30]);
export const avent = {
  monte(s, jeu) {
    s.data.cases ??= []; s.portillons = CASES.map(([x, y], i) => { const a = (n, k) => s.garde(jeu.add.image(s.ox + x - 14, s.oy + y - 2, n, k).setOrigin(0).setDepth(1.2)), o = s.data.cases.includes(i), c = a('meuble-chocolats-avent', (i * 7 + ((i / 8) | 0)) % 4).setVisible(o), p = a('meuble-portes-avent', i).setDepth(1.3).setVisible(!o); return { c, p }; }); s.patiente = 0;
  },
  entre(s, jeu, premiere) { if (premiere) jeu.time.delayedCall(3600, () => { if (jeu.salle === s && jeu.mode === 'jeu' && s.data.cases.length < 4) jeu.ui.dire(TA.indice, null, null, 3.4); }); },
  maj(s, jeu, dt) {
    s.patiente -= dt; const l = jeu.lila; if (s.patiente > 0 || jeu.mode !== 'jeu' || l.y - s.oy > 186 || s.data.cases.length === 24) return; const col = Math.round((l.x - s.ox - 82) / 50); if (Math.abs(l.x - s.ox - 82 - col * 50) > 24) return; const i = [2, 1, 0].map((r) => r * 8 + col).find((q) => CASES[q] && col >= 0 && col < 8 && !s.data.cases.includes(q)); if (i === undefined) return;
    s.patiente = 0.13; s.data.cases.push(i); const { c, p } = s.portillons[i], x = c.x + 14, y = c.y + 10; son('papier'); son('souvenir'); jeu.tweens.add({ targets: p, scaleX: 0, duration: 160, ease: 'Quad.in', onComplete: () => p.setVisible(false) }); c.setVisible(true); jeu.effets.eclat(x, y, { n: 6, image: [P.etoile, P.coeur], teinte: [0xffe08a, 0xff9aa8, 0xffffff], z: 0, v: 44, haut: 26, vie: 0.7, profondeur: 3 });
    if (s.data.cases.length === 24) jeu.time.delayedCall(500, () => { if (jeu.salle !== s) return; son('minuit'); jeu.max?.raconte(TA.fini, 3.4); s.lache(partie.souvenirs.includes('souvenir-avent') ? 'coeur' : 'souvenir-avent', s.ox + 200, s.oy + 214); s.lache('doudou', s.ox + 314, s.oy + 214); });
  },
};

// L'igloo : le père Noël fait sa pause, et laisse traîner ses cadeaux.
export const igloo = {
  fond: 'igloo',
  monte(s) { if (s.data.rempli) return; s.data.rempli = true; for (const [t, x, y] of [['doudou', 200, 220], ['coeur', 257, 232], ['doudou', 314, 220]]) s.lache(t, s.ox + x, s.oy + y, false); },
  entre(s, jeu, premiere) { if (premiere) son('grelots'); void jeu; },
};
