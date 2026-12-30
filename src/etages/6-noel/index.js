// Étage 6, le dernier : Noël. On tombe dans une boule à neige : village, forêt, lac gelé, château des sorciers, atelier, le quai du 31, et le Grand Paquet.
import { PLANS } from '../plans.js';
import { resistance } from '../../moteur/objets.js';
import { depart } from './depart.js';
import { sapin } from './sapin.js';
import { quai31 } from './quai31.js';
import { clairiere } from './clairiere.js';
import { chocolat, avent, igloo } from './haltes.js';
import { AMBIANCES } from './ambiances.js';

// Chaque lieu a ses habitants, et chaque ennemi son « prix » : plus il est gênant, moins il y en a.
const HABITANTS = { village: ['bonhomme', 'pain-epice', 'boule-rouge'], foret: ['flocon', 'boule-rouge', 'bonhomme'], 'lac-gele': ['pingouin', 'flocon', 'bonhomme'], 'grande-salle': ['grimoire', 'bougie', 'casse-noisette'], atelier: ['lutin', 'cadeau-piege', 'pain-epice', 'casse-noisette'] };
const COUT = { bonhomme: 1.9, 'pain-epice': 1.3, 'boule-rouge': 1.6, flocon: 1.8, pingouin: 1.6, grimoire: 1.8, bougie: 1.6, 'casse-noisette': 2.4, lutin: 1.7, 'cadeau-piege': 1.9 };
const UN_SEUL = ['casse-noisette'], halte = (s) => (s.data.fond === 'avent' ? avent : chocolat);

export const NOEL = {
  ado: false, maxDebut: 2, icone: 12, vigueur: resistance(28, 2), musique: 'tendre', plans: PLANS,
  chemin: ['depart', 'combat', 'combat', 'combat', 'sapin', 'combat', 'combat', 'quai31', 'boss'],
  jalons: ['sapin', 'quai31'], annexes: ['bonus', 'bonus'],
  // Les lieux, toujours dans le même ordre. « sansHaut » : une porte y cacherait le paysage.
  parcours: ['village', 'foret', 'lac-gele', 'grande-salle', 'atelier'], sansHaut: ['lac-gele', 'grande-salle'],
  musiques: { 'salon-noel': 'tendre', village: 'noel', foret: 'feerie', 'lac-gele': 'feerie', 'grande-salle': 'feerie', atelier: 'noel', chocolat: 'noel', avent: 'noel', igloo: 'noel', quai31: 'tendre', 'coin-sapin': 'tendre' },
  // Hauteur où s'arrête le mur du fond de chaque décor.
  hauteurs: { village: 110, foret: 106, 'lac-gele': 112, 'grande-salle': 116, atelier: 108, chocolat: 104, avent: 132, igloo: 96, quai31: 112, clairiere: 104, 'coin-sapin': 128 },
  lieux: { depart, sapin, quai31, boss: clairiere, bonus: { fond: ['chocolat', 'avent'], sans: ['haut'], monte: (s, jeu) => halte(s).monte?.(s, jeu), entre: (s, jeu, p) => halte(s).entre?.(s, jeu, p), maj: (s, jeu, dt) => halte(s).maj?.(s, jeu, dt) }, secret: igloo },
  fonds: () => ['village'],
  mobilier: { village: { '#': 'caisse-marche', o: 'tonneau-bonbons', x: ['tas-neige', 'paquet-rouge'] }, foret: { '#': 'sapin-neige', o: 'souche-neige', x: ['tas-neige', 'rondins'] }, 'lac-gele': { '#': 'roches-glace', o: 'luge', x: ['bloc-glace', 'tas-neige'] }, 'grande-salle': { '#': 'table-banquet', o: 'chevalier', x: ['pile-livres', 'chaudron'] }, atelier: { '#': 'pile-cadeaux', o: 'cheval-bois', x: ['caisse-jouets', 'paquet-rouge'] } },
  // Ce qui est dessiné dans le décor et qu'on ne traverse pas : [x, y, largeur, hauteur]
  reliefs: { chocolat: [[278, 104, 176, 22]] },
  // Où poser le cadeau d'une salle de halte, quand le milieu est pris.
  places: { chocolat: [340, 206], avent: [257, 226] },
  // Règle de Maxime : pas un personnage dans chaque salle à monstres. Ici : derrière un comptoir, ou dans une salle sans ennemis.
  gens: {
    village: [['marchande_noel', 150, 118, { store: 71, comptoir: 91, rayon: 70 }], ['marchand_epices', 409, 118, { store: 71, comptoir: 91, rayon: 60 }]],
    chocolat: [['chocolatiere', 440, 103, { comptoir: 81, rayon: 84 }]], igloo: [['pere_noel', 257, 168, { solide: true, rayon: 80 }]],
  },
  ambiances: AMBIANCES, trouvailles: {}, souvenirs: [],
  groupe(etape, fond) { let budget = 4.4 + etape * 2.8; const choix = HABITANTS[fond], g = []; let i = (Math.random() * choix.length) | 0, n = 0; while (budget >= 1 && g.length < 6 && n++ < 24) { const t = choix[i++ % choix.length]; if (UN_SEUL.includes(t) && g.includes(t)) continue; g.push(t); budget -= COUT[t]; } return g; },
};
