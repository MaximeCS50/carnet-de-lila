// Étage 4 : trois semaines à Bangkok. L'hôtel aux papillons, quatre quartiers qui se suivent, puis le Durian royal.
import { PLANS } from '../plans.js';
import { resistance } from '../../moteur/objets.js';
import { hall } from './hall.js';
import { fleuve } from './fleuve.js';
import { ring } from './ring.js';
import { piscine } from './piscine.js';
import { kraprao, superette, jardinVaran } from './haltes.js';
import { AMBIANCES } from './ambiances.js';

// Chaque lieu a ses habitants, et chaque ennemi son « prix » : plus il est gênant, moins il y en a.
const HABITANTS = { soi: ['tuktuk', 'scooter', 'clim'], passerelle: ['soleil', 'scooter', 'mousson'], plantes: ['carnivore', 'cactus', 'coco'], animaux: ['combattant', 'perroquet', 'coco'], arun: ['singe', 'gardien', 'cloche'], palais: ['gardien', 'soleil', 'cloche', 'singe'], yaowarat: ['tuktuk', 'thethai', 'crevette'], cuisine: ['oeuf', 'mangue', 'crevette', 'thethai'] };
const COUT = { tuktuk: 1.9, scooter: 1.7, clim: 1.7, soleil: 2, mousson: 1.8, carnivore: 1.9, cactus: 1.6, coco: 1.6, combattant: 1.3, perroquet: 1.7, singe: 1.4, gardien: 2.2, cloche: 2.1, crevette: 1.6, oeuf: 1.5, thethai: 1.7, mangue: 1.9 };
const UN_SEUL = ['tuktuk', 'cloche', 'mousson'];
const HALTES = { kraprao, superette };

export const THAILANDE = {
  ado: false, maxDebut: 2, icone: 14, vigueur: resistance(34, 1.5), musique: 'siam', plans: PLANS,
  chemin: ['depart', 'combat', 'combat', 'combat', 'combat', 'fleuve', 'combat', 'combat', 'combat', 'ring', 'combat', 'boss'], // la salle avant le boss doit avoir une porte en haut
  jalons: ['fleuve', 'ring'], annexes: ['bonus', 'bonus'],
  // Les quartiers, dans l'ordre du voyage. « sansHaut » : une porte y cacherait le paysage.
  parcours: ['soi', 'passerelle', 'plantes', 'animaux', 'arun', 'palais', 'yaowarat', 'cuisine'], sansHaut: ['soi', 'passerelle', 'plantes', 'arun', 'palais'],
  // Premier lieu de chaque quartier : sa plaque de rue et son nom s'affichent. Puis la musique de chaque lieu.
  arrivees: { soi: 'sk', plantes: 'ck', arun: 'pn', yaowarat: 'yw' },
  musiques: { hall: 'siam', soi: 'siam', passerelle: 'siam', plantes: 'siam', animaux: 'siam', fleuve: 'temple', arun: 'temple', palais: 'siam', yaowarat: 'yaowarat', cuisine: 'yaowarat', kraprao: 'yaowarat', superette: 'siam', 'jardin-varan': 'temple' },
  // Hauteur où s'arrête le mur du fond de chaque décor.
  hauteurs: { hall: 104, soi: 108, passerelle: 104, plantes: 108, animaux: 104, fleuve: 236, arun: 112, palais: 112, yaowarat: 104, cuisine: 100, ring: 92, kraprao: 104, superette: 100, 'jardin-varan': 100, piscine: 122 },
  lieux: { depart: hall, fleuve, ring, boss: piscine, bonus: { fond: ['kraprao', 'superette'], sans: ['haut'], monte: (s, jeu) => HALTES[s.data.fond].monte(s, jeu), maj: (s, jeu, dt) => HALTES[s.data.fond].maj(s, jeu, dt) }, secret: jardinVaran },
  fonds: () => ['soi'],
  mobilier: { soi: { '#': 'etal-fruits', o: 'glaciere', x: ['sac-glace', 'panier-mangues'] }, passerelle: { '#': 'distributeur', o: 'banc-metal', x: ['gobelet-the', 'parapluies'] }, plantes: { '#': 'grande-plante', o: 'sac-terreau', x: ['pot-orchidee', 'pot-cactus'] }, animaux: { '#': 'aquarium-pied', o: 'sac-graines', x: ['seau-poissons', 'caisse-paille'] }, arun: { '#': 'statue-gardien', o: 'vasque-lotus', x: ['offrandes', 'porte-encens'] }, palais: { '#': 'topiaire', o: 'tambour', x: ['ombrelle', 'offrandes'] }, yaowarat: { '#': 'chariot-noix', o: 'caisse-durians', x: ['cageot-mangoustans', 'lampion-pose'] }, cuisine: { '#': 'rechaud', o: 'tabouret-plastique', x: ['bassine', 'pile-assiettes'] } },
  // Bande du sol sans aucun meuble : la route.
  degage: { soi: [172, 244] },
  // Où poser le cadeau d'une salle de halte, quand le milieu est pris.
  places: { kraprao: [372, 214], superette: [257, 200] },
  // Les gens du décor (voir ../gens.js) : [nom, x, y des pieds, options]
  gens: {
    hall: [['receptionniste', 257, 95, { comptoir: 75, rayon: 60 }]], kraprao: [['serveuse', 312, 150, { solide: true }], ['cuisinier', 412, 89, { comptoir: 72, rayon: 76 }]], superette: [['caissier', 445, 84, { comptoir: 67, rayon: 72 }]],
    plantes: [['jardiniere', 200, 116]], animaux: [['animalier', 316, 112]], arun: [['moine', 150, 120]], palais: [['touriste', 330, 120]], yaowarat: [['mamie_thai', 206, 112], ['cuisinier', 312, 112]],
    cuisine: [['cuisinier', 86, 95], ['vendeur_brochettes', 191, 95], ['mamie_thai', 300, 95], ['vendeuse_jus', 425, 95]].map(([n, x, y]) => [n, x, y, { store: 47, comptoir: 79, rayon: 58, haut: 52 }]),
  },
  ambiances: AMBIANCES, souvenirs: [],
  groupe(etape, fond) { let budget = 4.9 + etape * 2.2; const choix = HABITANTS[fond], g = []; let i = (Math.random() * choix.length) | 0, n = 0; while (budget >= 1.2 && g.length < 5 && n++ < 24) { const t = choix[i++ % choix.length]; if (UN_SEUL.includes(t) && g.includes(t)) continue; g.push(t); budget -= COUT[t]; } return g; },
};
