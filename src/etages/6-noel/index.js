// Étage 6, le dernier : Noël. On tombe dans une boule à neige : village, pain d'épice, forêt, grand rangement, gare, château des sorciers, lac, sapin, vitrines, atelier, le quai du 31, et le Grand Paquet.
import { PLANS } from '../plans.js';
import { resistance } from '../../moteur/objets.js';
import { depart } from './depart.js';
import { rangement } from './rangement.js';
import { sapin } from './sapin.js';
import { quai31 } from './quai31.js';
import { clairiere } from './clairiere.js';
import { tour, jardin, igloo } from './haltes.js';
import { AMBIANCES } from './ambiances.js';

// Chaque lieu a ses habitants, et chaque ennemi son « prix » : plus il est gênant, moins il y en a.
const HABITANTS = { village: ['bonhomme', 'pain-epice', 'boule-rouge'], 'pain-epice': ['pain-epice', 'boule-rouge', 'cadeau-piege'], 'lac-gele': ['pingouin', 'flocon', 'bonhomme'], 'gare-noel': ['cadeau-piege', 'casse-noisette', 'flocon'], 'grande-salle': ['grimoire', 'bougie', 'casse-noisette'], foret: ['flocon', 'boule-rouge', 'bonhomme'], vitrines: ['boule-rouge', 'cadeau-piege', 'pingouin'], atelier: ['lutin', 'cadeau-piege', 'pain-epice', 'casse-noisette'], manege: ['casse-noisette', 'pain-epice', 'lutin', 'boule-rouge'] };
const COUT = { bonhomme: 1.9, 'pain-epice': 1.3, 'boule-rouge': 1.6, flocon: 1.8, pingouin: 1.6, grimoire: 1.8, bougie: 1.6, 'casse-noisette': 2.4, lutin: 1.7, 'cadeau-piege': 1.9 };
const UN_SEUL = ['casse-noisette'], halte = (s) => (s.data.fond === 'tour' ? tour : jardin);

export const NOEL = {
  ado: false, maxDebut: 2, icone: 12, portes: 'noel', vigueur: resistance(28, 2), musique: 'tendre', plans: PLANS,
  chemin: ['depart', 'combat', 'combat', 'combat', 'rangement', 'combat', 'combat', 'combat', 'sapin', 'combat', 'combat', 'quai31', 'boss'],
  jalons: ['rangement', 'sapin', 'quai31'], annexes: ['bonus', 'bonus', 'combat'],
  // Les lieux, toujours dans le même ordre. « sansHaut » : une porte y cacherait le paysage. « fondAnnexe » : le lieu de la salle de combat en plus.
  parcours: ['village', 'pain-epice', 'lac-gele', 'gare-noel', 'grande-salle', 'foret', 'vitrines', 'atelier'], sansHaut: ['lac-gele', 'grande-salle', 'vitrines', 'manege'], fondAnnexe: 'manege', zigzag: true,
  musiques: { 'salon-noel': 'tendre', village: 'noel', 'pain-epice': 'noel', 'lac-gele': 'feerie', rangement: 'noel', 'gare-noel': 'feerie', 'grande-salle': 'feerie', foret: 'feerie', 'coin-sapin': 'tendre', vitrines: 'noel', atelier: 'noel', manege: 'noel', tour: 'feerie', 'jardin-neige': 'noel', igloo: 'noel', quai31: 'tendre' },
  // Hauteur où s'arrête le mur du fond de chaque décor.
  hauteurs: { village: 116, 'pain-epice': 112, 'lac-gele': 114, rangement: 128, 'gare-noel': 118, 'grande-salle': 118, foret: 112, 'coin-sapin': 128, vitrines: 118, atelier: 110, manege: 116, tour: 112, 'jardin-neige': 108, igloo: 100, quai31: 112, clairiere: 104 },
  lieux: { depart, rangement, sapin, quai31, boss: clairiere, bonus: { fond: ['tour', 'jardin-neige'], sans: ['haut'], monte: (s, jeu) => halte(s).monte?.(s, jeu), entre: (s, jeu, p) => halte(s).entre?.(s, jeu, p), maj: (s, jeu, dt) => halte(s).maj?.(s, jeu, dt) }, secret: igloo },
  fonds: () => ['manege'],
  mobilier: {
    village: { '#': 'caisse-marche', o: 'tonneau-bonbons', x: ['tas-neige', 'paquet-rouge'] }, 'pain-epice': { '#': 'gateau', o: 'sucette-geante', x: ['macarons', 'guimauves'] }, 'lac-gele': { '#': 'roches-glace', o: 'luge', x: ['bloc-glace', 'tas-neige'] },
    'gare-noel': { '#': 'chariot-gare', o: 'horloge-gare', x: ['valise-noel', 'sac-courrier'] }, 'grande-salle': { '#': 'table-banquet', o: 'chevalier', x: ['pile-livres', 'chaudron'] }, foret: { '#': 'sapin-neige', o: 'souche-neige', x: ['tas-neige', 'rondins'] },
    vitrines: { '#': 'banc-neige', o: 'sapin-pot', x: ['sacs', 'paquet-rouge'] }, atelier: { '#': 'pile-cadeaux', o: 'cheval-bois', x: ['caisse-jouets', 'paquet-rouge'] }, manege: { '#': 'barbe-a-papa', o: 'cheval-fete', x: ['ballons', 'popcorn'] },
  },
  // Pas de meuble devant les vitrines : [y de début, y de fin]
  degage: { vitrines: [100, 168] },
  // Ce qui est dessiné dans le décor et qu'on ne traverse pas : [x, y, largeur, hauteur]
  reliefs: { 'jardin-neige': [[54, 244, 44, 22], [420, 242, 44, 22]], igloo: [[60, 132, 76, 34], [392, 118, 80, 34]] },
  // Où poser le cadeau d'une salle de halte, quand le milieu est pris.
  places: { tour: [366, 226], 'jardin-neige': [257, 246] },
  // Règle de Maxime : pas un personnage dans chaque salle à monstres. Ici : derrière un comptoir, ou dans une salle sans ennemis.
  gens: {
    village: [['marchande_noel', 143, 124, { store: 77, comptoir: 94, rayon: 70 }], ['marchand_epices', 410, 124, { store: 77, comptoir: 94, rayon: 60 }]],
    igloo: [['pere_noel', 257, 168, { solide: true, rayon: 80 }]],
  },
  ambiances: AMBIANCES, trouvailles: {}, souvenirs: [],
  groupe(etape, fond) { let budget = 4.2 + etape * 2.8; const choix = HABITANTS[fond], g = []; let i = (Math.random() * choix.length) | 0, n = 0; while (budget >= 1 && g.length < 6 && n++ < 24) { const t = choix[i++ % choix.length]; if (UN_SEUL.includes(t) && g.includes(t)) continue; g.push(t); budget -= COUT[t]; } return g; },
};
