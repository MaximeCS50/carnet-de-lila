// Notre appartement, le jour de l'emménagement : pas d'ennemi, des objets à regarder de près et les bulles de Max.
// Pour ajouter un objet : une ligne dans CHOSES (sa place), et sa phrase dans textes.js, partie « appartement ».
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { TEXTES } from '../../textes/textes.js';
import { partie } from '../../moteur/sauvegarde.js';
const T = TEXTES.appartement;
// nom : [x, y de l'étincelle, x, y où se placer, distance]
const CHOSES = { affiche: [74, 58, 104, 162, 32], platine: [86, 98, 112, 160, 34], penderie: [176, 74, 176, 142, 28], fenetre: [324, 58, 300, 178, 26], canape: [372, 100, 372, 226, 20], plante: [240, 158, 240, 210, 24], boule: [208, 160, 206, 192, 22], etagere: [66, 176, 96, 196, 26], tele: [394, 238, 300, 250, 24], raclette: [168, 184, 168, 232, 30], cartons: [116, 226, 118, 214, 22], valise: [56, 238, 84, 236, 18] };
const FAMILLES = 6; // nombre d'objets regardés avant que Max sorte les clés
// Les meubles posés dans la pièce : image, x, y du bas. La télé reste dans l'angle en bas à droite, les cartons à gauche.
const MEUBLES = [['tele', 397, 281], ['pile-cartons', 116, 280], ['carton-cuisine', 184, 281], ['raclette', 168, 218], ['valise-affiche', 58, 279], ['plante-salon', 240, 190]], TABLE = [324, 214];

export const depart = {
  fond: 'appartement', sans: ['gauche', 'droite', 'haut'], debut: [257, 234],
  // Ce qu'on ne traverse pas : [x, y, largeur, hauteur]
  solides: [[54, 118, 64, 22], [120, 114, 22, 12], [148, 96, 56, 16], [206, 96, 272, 58], [402, 150, 76, 54], [196, 158, 26, 12], [228, 176, 24, 12], [282, 192, 84, 18], [314, 262, 164, 20], [36, 150, 46, 88], [42, 262, 34, 18], [82, 256, 68, 26], [156, 264, 56, 18], [138, 200, 60, 16]],
  monte(s, jeu) {
    s.data.vus ??= []; const pose = (n, x, y) => s.garde(jeu.add.image(s.ox + x, s.oy + y, n).setOrigin(0.5, 1).setDepth(100 + y)); MEUBLES.forEach(([n, x, y]) => pose(`meuble-${n}`, x, y)); pose('table', TABLE[0], TABLE[1]);
    s.etoiles = {}; for (const [n, [x, y]] of Object.entries(CHOSES)) if (!s.data.vus.includes(n)) { const e = s.etoiles[n] = s.garde(jeu.add.image(s.ox + x, s.oy + y, 'particules', P.etoile).setTint(0xfff3a8).setDepth(900)); jeu.tweens.add({ targets: e, scale: { from: 0.5, to: 1.15 }, angle: 90, alpha: { from: 0.45, to: 1 }, yoyo: true, repeat: -1, duration: 620 + Math.random() * 300, ease: 'Sine.inOut' }); }
  },
  entre(s, jeu, premiere) { if (s.data.dit) return; s.data.dit = true; jeu.time.delayedCall(2700, () => jeu.ui.dire(T.debut, null, null, 3.4)); jeu.time.delayedCall(6500, () => { if (jeu.salle === s && !s.data.vus.length) jeu.max?.raconte(T.bienvenue, 4); }); },
  maj(s, jeu, dt) {
    if (Math.random() < dt * 1.6) jeu.effets.eclat(s.ox + 82, s.oy + 94, { n: 1, image: P.note, teinte: [0xffd24a, 0xff9aa8, 0x8ad0f0], z: 8, v: 10, haut: 30, grav: 2, vie: 1.6, profondeur: 300 }); // la platine tourne
    if (Math.random() < dt * 5) jeu.effets.eclat(s.ox + 210 + Math.random() * 180, s.oy + 170 + Math.random() * 80, { n: 1, image: P.rond, teinte: 0xfff0d0, z: 30, v: 5, haut: 4, grav: -2, vie: 1.8, taille: 0.3 }); // poussière dans le soleil
    s.attente = (s.attente || 0) - dt; if (jeu.mode !== 'jeu' || s.attente > 0) return; const l = jeu.lila, n = Object.keys(s.etoiles).find((k) => { const [, , x, y, r] = CHOSES[k]; return Math.hypot(l.x - s.ox - x, (l.y - s.oy - y) * 1.1) < r; }); if (!n) return;
    const e = s.etoiles[n]; delete s.etoiles[n]; s.data.vus.push(n); s.attente = 1.8; jeu.tweens.killTweensOf(e); jeu.effets.eclat(e.x, e.y + 14, { n: 9, image: [P.etoile, P.coeur], teinte: [0xfff3a8, 0xff9aa8], z: 14, v: 60, vie: 0.7, profondeur: 901 }); e.destroy(); son(n === 'platine' ? 'coupDeFoudre' : 'cadeau'); jeu.max?.raconte(T[n], 3.4);
    if (s.data.vus.length === FAMILLES) jeu.time.delayedCall(2600, () => { if (jeu.salle !== s) return; jeu.max?.raconte(T.cles, 3); s.lache(partie.souvenirs.includes('souvenir-cles') ? 'doudou' : 'souvenir-cles', s.ox + 250, s.oy + 226); });
    if (!Object.keys(s.etoiles).length) jeu.time.delayedCall(2600, () => { if (jeu.salle !== s) return; s.lache('doudou', s.ox + 262, s.oy + 236); jeu.max?.raconte(T.sortie, 3.4); });
  },
};
