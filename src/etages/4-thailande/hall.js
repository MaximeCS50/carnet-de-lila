// Le hall de l'hôtel aux papillons : pas d'ennemi, des choses à regarder de près, et un panneau « durian interdit »…
// Pour ajouter une chose à regarder : une ligne dans CHOSES (sa place), et sa phrase dans textes.js, partie « hall ».
import { son } from '../../audio/sons.js';
import { TEXTES } from '../../textes/textes.js';
import { partie } from '../../moteur/sauvegarde.js';
import { poseRegards, majRegards, resteARegarder } from '../regards.js';
const T = TEXTES.hall;
// nom : [x, y de l'étincelle, x, y où se placer, distance]
const CHOSES = { fresque: [94, 34, 94, 124, 30], reception: [257, 30, 257, 124, 26], ascenseur: [404, 22, 392, 124, 24], interdit: [467, 32, 462, 126, 22], gouter: [414, 212, 414, 224, 28], canape: [98, 206, 98, 212, 30] };

export const hall = {
  fond: 'hall', sans: ['haut', 'bas'], sansSecret: true, porteY: 178, debut: [257, 200], solides: [[52, 236, 92, 34], [380, 240, 68, 26]],
  monte(s, jeu) {
    const pose = (n, x, y) => s.garde(jeu.add.image(s.ox + x, s.oy + y, n).setOrigin(0.5, 1).setDepth(100 + y)); pose('meuble-canape-hall', 98, 272); pose('meuble-table-gouter', 414, 268);
    s.accueil = s.garde(jeu.add.image(s.ox + 257, s.oy + 32, 'receptionniste', 0).setOrigin(0.5, 0).setCrop(0, 0, 44, 43).setDepth(1)); poseRegards(s, jeu, CHOSES);
  },
  entre(s, jeu) { if (s.data.dit) return; s.data.dit = true; jeu.time.delayedCall(2700, () => { if (jeu.salle === s) jeu.ui.dire(T.debut, null, null, 3.4); }); jeu.time.delayedCall(6500, () => { if (jeu.salle === s && !s.data.vus.length) jeu.max?.raconte(T.bienvenue, 4); }); },
  maj(s, jeu, dt) {
    const l = jeu.lila, salue = Math.hypot(l.x - s.ox - 257, l.y - s.oy - 124) < 60; if (salue && !s.salue) son('cadeau'); s.salue = salue; s.accueil.setFrame(salue ? 1 : 0);
    const n = majRegards(s, jeu, dt, T, { ascenseur: 'ascenseur', gouter: 'miam', interdit: 'erreur' }); if (!n) return; if (n === 'gouter') l.soigne(20);
    if (s.data.vus.length === 4) jeu.time.delayedCall(2600, () => { if (jeu.salle !== s) return; jeu.max?.raconte(T.serviette, 3); s.lache(partie.souvenirs.includes('souvenir-serviette') ? 'doudou' : 'souvenir-serviette', s.ox + 257, s.oy + 196); });
    if (!resteARegarder(s)) jeu.time.delayedCall(2800, () => { if (jeu.salle !== s) return; s.lache('doudou', s.ox + 300, s.oy + 204); jeu.max?.raconte(T.sortie, 3.2); });
  },
};
