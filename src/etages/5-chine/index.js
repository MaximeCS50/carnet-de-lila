// Étage 5 : notre voyage en Chine. L'avion, quatre villes qui se suivent, puis le Poulet de Chongqing.
import { PLANS } from '../plans.js';
import { resistance } from '../../moteur/objets.js';
import { depart } from './depart.js';
import { radeau } from './radeau.js';
import { marmite } from './marmite.js';
import { maisonThe, marcheNuit, grotte } from './haltes.js';
import { AMBIANCES } from './ambiances.js';

// Chaque lieu a ses habitants, et chaque ennemi son « prix » : plus il est gênant, moins il y en a.
const HABITANTS = { ruelle: ['bao', 'enseigne', 'bagage'], baie: ['dingding', 'bagage', 'bao'], tours: ['drone', 'livreur', 'batterie'], ecrans: ['ecran', 'batterie', 'drone'], riviere: ['grenouille', 'cormoran', 'moustique'], rizieres: ['buffle', 'moustique', 'grenouille'], escaliers: ['piment', 'lanterne', 'pince'], fondue: ['fonduelle', 'piment', 'pince'] };
const COUT = { bao: 1.9, enseigne: 1.9, dingding: 1.8, bagage: 1.8, drone: 1.9, ecran: 1.9, livreur: 1.8, batterie: 1.2, buffle: 2.6, grenouille: 1.6, cormoran: 1.9, moustique: 0.7, piment: 1.6, fonduelle: 2.2, pince: 1.6, lanterne: 1.7 };
const UN_SEUL = ['dingding', 'buffle'];

export const CHINE = {
  ado: false, maxDebut: 2, icone: 12, vigueur: resistance(28, 2), musique: 'voyage', plans: PLANS,
  chemin: ['depart', 'combat', 'combat', 'combat', 'combat', 'combat', 'radeau', 'combat', 'combat', 'combat', 'boss'],
  jalons: ['radeau'], annexes: ['bonus', 'bonus'],
  // Les villes, dans l'ordre du voyage. « sansHaut » : une porte y cacherait le paysage.
  parcours: ['ruelle', 'baie', 'tours', 'ecrans', 'riviere', 'rizieres', 'escaliers', 'fondue'], sansHaut: ['baie', 'tours', 'riviere'],
  // Premier lieu de chaque ville : son sceau et son nom s'affichent. Puis la musique de chaque lieu.
  arrivees: { ruelle: 'hk', tours: 'sz', riviere: 'gl', escaliers: 'cq' },
  musiques: { avion: 'voyage', ruelle: 'neon', baie: 'neon', tours: 'neon', ecrans: 'neon', riviere: 'guilin', rizieres: 'guilin', radeau: 'guilin', escaliers: 'chongqing', fondue: 'chongqing', 'maison-the': 'voyage', 'marche-nuit': 'voyage', grotte: 'guilin' },
  // Hauteur où s'arrête le mur du fond de chaque décor.
  hauteurs: { ruelle: 100, baie: 108, tours: 108, ecrans: 100, riviere: 116, rizieres: 112, escaliers: 112, fondue: 112, marmite: 92, avion: 100, 'maison-the': 104, 'marche-nuit': 100, grotte: 92 },
  lieux: { depart, radeau, boss: marmite, bonus: { fond: ['maison-the', 'marche-nuit'], sans: ['haut'], monte: (s, jeu) => (s.data.fond === 'maison-the' ? maisonThe : marcheNuit).monte(s, jeu), entre: (s, jeu, p) => (s.data.fond === 'maison-the' ? maisonThe : marcheNuit).entre?.(s, jeu, p), maj: (s, jeu, dt) => (s.data.fond === 'maison-the' ? maisonThe : marcheNuit).maj?.(s, jeu, dt) }, secret: grotte },
  fonds: () => ['ruelle'],
  mobilier: { ruelle: { '#': 'chariot-bao', o: 'tabourets', x: ['panier-vapeur', 'caisse-bouteilles'] }, baie: { '#': 'jumelles', o: 'bitte-corde', x: ['panier-poisson', 'bouee'] }, tours: { '#': 'bac-arbre', o: 'borne-info', x: ['colis-drone', 'plot-lumineux'] }, ecrans: { '#': 'vitrine-tel', o: 'pile-ecrans', x: ['carton-puces', 'bobine'] }, riviere: { '#': 'rocher-mousse', o: 'touffe-bambou', x: ['nasse', 'jarre'] }, rizieres: { '#': 'meule', o: 'sechoir-riz', x: ['panier-riz', 'jarre'] }, escaliers: { '#': 'lion-pierre', o: 'lanterne-pierre', x: ['pot-bonsai', 'jarre'] }, fondue: { '#': 'table-fondue', o: 'tabourets', x: ['caisse-piments', 'pile-bols'] } },
  // Bande du sol sans aucun meuble : les rails du tramway.
  degage: { baie: [176, 234] },
  // Ce qui est dessiné dans le décor et qu'on ne traverse pas : [x, y, largeur, hauteur]
  reliefs: { 'maison-the': [[166, 210, 68, 22]], grotte: [[46, 128, 40, 14], [426, 144, 40, 14], [58, 252, 34, 12], [418, 254, 42, 14]] },
  // Où poser le cadeau d'une salle de halte, quand le milieu est pris.
  places: { 'maison-the': [322, 204] },
  // Les gens du décor (voir ../gens.js) : [nom, x, y des pieds, options]
  // Règle de Maxime : pas un personnage dans chaque salle à monstres. Ici : derrière un stand, au fond du décor, ou dans une salle sans ennemis.
  gens: {
    avion: [['hotesse', 434, 176, { rayon: 60 }]], 'maison-the': [['maitre_the', 340, 116]], rizieres: [['fermiere', 116, 106, { rayon: 76 }]],
    'marche-nuit': [['vendeur_pandas', 101, 98], ['vendeuse_eventails', 162, 98], ['vendeuse_lampions', 370, 98], ['papi_cerfs', 437, 98]].map(([n, x, y]) => [n, x, y, { store: 52, comptoir: 81, rayon: 50 }]),
  },
  ambiances: AMBIANCES,
  trouvailles: { escaliers: 'souvenir-telepherique' }, souvenirs: [],
  groupe(etape, fond) { let budget = 4.4 + etape * 2.6; const choix = HABITANTS[fond], g = []; let i = (Math.random() * choix.length) | 0, n = 0; while (budget >= 0.7 && g.length < 6 && n++ < 24) { const t = choix[i++ % choix.length]; if (UN_SEUL.includes(t) && g.includes(t)) continue; g.push(t); budget -= COUT[t]; } return g; },
};
