// Notre appartement, le jour de l'emménagement : pas d'ennemi, des objets à regarder de près et les bulles de Max.
// Pour ajouter un objet : une ligne dans CHOSES (sa place), et sa phrase dans textes.js, partie « appartement ».
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { TEXTES } from '../../textes/textes.js';
import { partie } from '../../moteur/sauvegarde.js';
const T = TEXTES.appartement;
// nom : [x, y de l'étincelle, x, y où se placer, distance]
const CHOSES = { affiche: [74, 62, 80, 158, 34], platine: [80, 100, 84, 158, 30], canape: [222, 116, 226, 160, 34], fenetre: [288, 60, 280, 160, 30], penderie: [384, 74, 364, 184, 22], plante: [394, 112, 396, 186, 24], etagere: [449, 100, 448, 190, 26], boule: [372, 176, 366, 202, 22], tele: [140, 236, 140, 250, 40], raclette: [330, 226, 330, 236, 34], cartons: [440, 192, 412, 240, 34], valise: [60, 216, 78, 214, 26] };
const FAMILLES = 6; // nombre d'objets regardés avant que Max sorte les clés
const MEUBLES = [['tele', 142, 281, 281], ['pile-cartons', 446, 272, 272], ['carton-cuisine', 398, 281, 281], ['raclette', 330, 270, 270], ['valise-affiche', 58, 268, 268]];

export const depart = {
  fond: 'appartement', sans: ['gauche', 'droite', 'haut'], debut: [300, 204], solides: [[48, 122, 64, 22], [120, 114, 24, 12], [150, 100, 206, 44], [296, 140, 60, 24], [378, 146, 32, 15], [425, 120, 48, 50], [360, 178, 24, 10], [62, 262, 160, 18], [196, 192, 60, 18], [410, 240, 72, 32], [374, 262, 56, 18], [296, 250, 68, 20], [38, 244, 40, 24]],
  monte(s, jeu) {
    s.data.vus ??= []; MEUBLES.forEach(([n, x, y, p]) => s.garde(jeu.add.image(s.ox + x, s.oy + y, `meuble-${n}`).setOrigin(0.5, 1).setDepth(100 + p))); s.garde(jeu.add.image(s.ox + 226, s.oy + 214, 'table').setOrigin(0.5, 1).setDepth(100 + 210));
    s.etoiles = {}; for (const [n, [x, y]] of Object.entries(CHOSES)) if (!s.data.vus.includes(n)) { const e = s.etoiles[n] = s.garde(jeu.add.image(s.ox + x, s.oy + y, 'particules', P.etoile).setTint(0xfff3a8).setDepth(900)); jeu.tweens.add({ targets: e, scale: { from: 0.5, to: 1.15 }, angle: 90, alpha: { from: 0.45, to: 1 }, yoyo: true, repeat: -1, duration: 620 + Math.random() * 300, ease: 'Sine.inOut' }); }
  },
  entre(s, jeu, premiere) { if (s.data.dit) return; s.data.dit = true; jeu.time.delayedCall(2700, () => jeu.ui.dire(T.debut, null, null, 3.4)); jeu.time.delayedCall(6500, () => { if (jeu.salle === s && !s.data.vus.length) jeu.max?.raconte(T.bienvenue, 4); }); },
  maj(s, jeu, dt) {
    if (Math.random() < dt * 1.6) jeu.effets.eclat(s.ox + 80, s.oy + 96, { n: 1, image: P.note, teinte: [0xffd24a, 0xff9aa8, 0x8ad0f0], z: 8, v: 10, haut: 30, grav: 2, vie: 1.6, profondeur: 300 }); // la platine tourne
    if (Math.random() < dt * 5) jeu.effets.eclat(s.ox + 200 + Math.random() * 150, s.oy + 170 + Math.random() * 80, { n: 1, image: P.rond, teinte: 0xfff0d0, z: 30, v: 5, haut: 4, grav: -2, vie: 1.8, taille: 0.3 }); // poussière dans le soleil
    s.attente = (s.attente || 0) - dt; if (jeu.mode !== 'jeu' || s.attente > 0) return; const l = jeu.lila, n = Object.keys(s.etoiles).find((k) => { const [, , x, y, r] = CHOSES[k]; return Math.hypot(l.x - s.ox - x, (l.y - s.oy - y) * 1.1) < r; }); if (!n) return;
    const e = s.etoiles[n]; delete s.etoiles[n]; s.data.vus.push(n); s.attente = 1.8; jeu.tweens.killTweensOf(e); jeu.effets.eclat(e.x, e.y + 14, { n: 9, image: [P.etoile, P.coeur], teinte: [0xfff3a8, 0xff9aa8], z: 14, v: 60, vie: 0.7, profondeur: 901 }); e.destroy(); son(n === 'platine' ? 'coupDeFoudre' : 'cadeau'); jeu.max?.raconte(T[n], 3.4);
    if (s.data.vus.length === FAMILLES) jeu.time.delayedCall(2600, () => { if (jeu.salle !== s) return; jeu.max?.raconte(T.cles, 3); s.lache(partie.souvenirs.includes('souvenir-cles') ? 'doudou' : 'souvenir-cles', s.ox + 262, s.oy + 232); });
    if (!Object.keys(s.etoiles).length) jeu.time.delayedCall(2600, () => { if (jeu.salle !== s) return; s.lache('doudou', s.ox + 250, s.oy + 236); jeu.max?.raconte(T.sortie, 3.4); });
  },
};
