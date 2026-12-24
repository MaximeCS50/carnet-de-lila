// Dans l'avion : pas d'ennemi, des passagers et des objets à regarder de près, et l'hôtesse qui offre du lait.
// Pour ajouter une chose à regarder : une ligne dans CHOSES (sa place), et sa phrase dans textes.js, partie « avion ».
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { TEXTES } from '../../textes/textes.js';
import { partie } from '../../moteur/sauvegarde.js';
import { poseRegards, majRegards, resteARegarder } from '../regards.js';
const T = TEXTES.avion;
// nom : [x, y de l'étincelle, x, y où se placer, distance]
const CHOSES = { dormeur: [66, 80, 66, 172, 26], panda: [123, 78, 123, 172, 26], enfants: [180, 80, 180, 172, 26], guide: [236, 80, 236, 172, 26], hublot: [324, 56, 318, 166, 26], film: [84, 214, 84, 226, 24], passeports: [142, 214, 142, 226, 24], coussin: [254, 214, 254, 226, 24], carte: [410, 20, 452, 128, 26], lait: [392, 118, 384, 188, 34] };
const FAMILLES = 6; // nombre de choses regardées avant que Max sorte le carnet de voyage

export const depart = {
  fond: 'avion', sans: ['haut', 'bas'], sansSecret: true, porteY: 196, debut: [300, 200], solides: [[40, 96, 272, 54], [348, 96, 126, 16], [380, 156, 72, 18], [62, 244, 262, 40]],
  monte(s, jeu) {
    s.garde(jeu.add.image(s.ox + 206, s.oy + 281, 'meuble-sieges-avion').setOrigin(0.5, 1).setDepth(100 + 278)); s.garde(jeu.add.image(s.ox + 400, s.oy + 176, 'meuble-chariot-avion').setOrigin(0.5, 1).setDepth(100 + 176)); s.hotesse = s.garde(jeu.add.image(s.ox + 432, s.oy + 175, 'hotesse', 0).setOrigin(0.5, 1).setDepth(100 + 175)); poseRegards(s, jeu, CHOSES);
  },
  entre(s, jeu) { if (s.data.dit) return; s.data.dit = true; jeu.time.delayedCall(2700, () => { if (jeu.salle === s) jeu.ui.dire(T.debut, null, null, 3.4); }); jeu.time.delayedCall(6500, () => { if (jeu.salle === s && !s.data.vus.length) jeu.max?.raconte(T.bienvenue, 4); }); },
  maj(s, jeu, dt) {
    s.hotesse.setFrame(Math.floor(s.t * 1.6) % 5 === 0 ? 1 : 0).setFlipX(jeu.lila.x < s.hotesse.x); if (Math.random() < dt * 0.9) jeu.effets.eclat(s.ox + 66, s.oy + 98, { n: 1, image: P.note, teinte: 0xffffff, z: 8, v: 8, haut: 22, grav: 0, vie: 1.5, taille: 0.5, profondeur: 300 }); // il ronfle
    s.nuage = (s.nuage ?? 9) - dt; if (s.nuage <= 0 && jeu.mode === 'jeu') { s.nuage = 15 + Math.random() * 8; son('turbulence'); jeu.effets.secousse(1, 1300); jeu.time.delayedCall(900, () => son('cabine')); if (!s.data.secoue) { s.data.secoue = true; jeu.time.delayedCall(1400, () => { if (jeu.salle === s) jeu.max?.raconte(T.turbulence, 3.2); }); } }
    const n = majRegards(s, jeu, dt, T, { hublot: 'coupDeFoudre', lait: 'gorgee' }); if (!n) return; if (n === 'lait') { s.hotesse.setFrame(1); jeu.lila.soigne(20); jeu.effets.eclat(jeu.lila.x, jeu.lila.y, { n: 8, image: P.goutte, teinte: 0xffffff, z: 30, v: 50 }); }
    if (s.data.vus.length === FAMILLES) jeu.time.delayedCall(2600, () => { if (jeu.salle !== s) return; jeu.max?.raconte(T.carnet, 3); s.lache(partie.souvenirs.includes('souvenir-voyage') ? 'doudou' : 'souvenir-voyage', s.ox + 250, s.oy + 196); });
    if (!resteARegarder(s)) jeu.time.delayedCall(2800, () => { if (jeu.salle !== s) return; s.lache('doudou', s.ox + 300, s.oy + 200); jeu.max?.raconte(T.sortie, 3.4); });
  },
};
