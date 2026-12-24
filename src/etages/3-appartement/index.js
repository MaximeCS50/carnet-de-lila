// Étage 3 : l'emménagement à Paris. On part de chez nous, puis chaque salle est une balade dans un lieu différent.
import { PLANS } from '../plans.js';
import { depart } from './depart.js';
import { cabinet } from './cabinet.js';
import { quaiRER } from './quai-rer.js';
import { AMBIANCES } from './ambiances.js';

// Chaque lieu a ses habitants, et chaque ennemi son « prix » : plus il est gênant, moins il y en a.
const HABITANTS = { champ: ['tourette', 'appareil', 'tourette', 'trottinette'], canal: ['canard', 'trottinette', 'pigeon'], marche: ['tomate', 'caddie', 'pigeon'], passage: ['jouet', 'lundi', 'tourette'], toits: ['cheminee', 'pigeon', 'antenne'], musee: ['cadre', 'buste', 'appareil'], magasin: ['carton', 'etagere', 'lundi'] };
const COUT = { tourette: 0.8, appareil: 1.6, trottinette: 1.9, canard: 1.4, pigeon: 1, tomate: 1.2, caddie: 2.1, jouet: 1.5, lundi: 2, cheminee: 1.8, antenne: 1.9, buste: 2.3, cadre: 1.6, carton: 1.6, etagere: 2.2 };

export const EMMENAGEMENT = {
  ado: false, maxDebut: 2, icone: 11, musique: 'soleil', plans: PLANS,
  chemin: ['depart', 'combat', 'combat', 'combat', 'cabinet', 'combat', 'combat', 'combat', 'boss'],
  jalons: ['cabinet'], annexes: ['bonus', 'bonus', 'combat'],
  // « tour » : tous ces lieux sont visités une fois. « sansHaut » : une porte y cacherait le paysage.
  tour: ['champ', 'canal', 'marche', 'passage', 'toits', 'musee', 'magasin'], sansHaut: ['champ', 'canal', 'marche', 'magasin', 'toits'],
  // Hauteur où s'arrête le mur du fond de chaque décor.
  hauteurs: { appartement: 88, cabinet: 96, champ: 104, canal: 100, marche: 104, passage: 88, toits: 96, musee: 96, magasin: 104, puces: 92, fromagerie: 90, grenier: 84, gare: 64 },
  lieux: { depart, cabinet, boss: quaiRER, bonus: { fond: ['puces', 'fromagerie'] }, secret: { fond: 'grenier', monte: (s, jeu) => { if (!s.data.rempli) { s.data.rempli = true; const x = s.ox + 257, y = s.oy + 190; s.lache(jeu.tireSouvenir() || 'doudou', x, y, false); s.lache('coeur', x - 46, y + 6, false); s.lache('doudou', x + 46, y + 6, false); } } } },
  fonds: () => ['marche', 'toits', 'musee', 'magasin', 'passage'],
  mobilier: { champ: { '#': 'cerisier', o: 'banc-vert', x: ['panier-pique', 'cagette-fleurs'] }, canal: { '#': 'platane', o: 'banc-vert', x: ['cagette-fleurs', 'gobelets'] }, marche: { '#': 'petit-etal', o: 'caisses', x: ['cageot-tomates', 'cageot-salades'] }, passage: { '#': 'presentoir', o: 'kentia', x: ['coffre-jouets', 'carton-fragile'] }, toits: { '#': 'souche-toit', o: 'lucarne', x: ['geranium', 'seau-zinc'] }, musee: { '#': 'statue', o: 'banquette', x: ['vase-musee', 'amphore'] }, magasin: { '#': 'gondole', o: 'chariot', x: ['carton-plat', 'carton-fragile'] } },
  // Ce qui est dessiné dans le décor et qu'on ne traverse pas : [x, y, largeur, hauteur]
  reliefs: { puces: [[56, 134, 38, 16], [424, 158, 32, 14], [46, 236, 44, 26], [408, 252, 56, 16]], fromagerie: [[44, 128, 32, 16], [428, 132, 36, 16], [46, 248, 58, 20], [398, 254, 64, 14]], grenier: [[52, 126, 64, 14], [434, 148, 24, 10], [44, 196, 40, 20], [56, 254, 40, 14], [416, 250, 48, 14]] },
  // Les gens et les bêtes du décor (dessin : outils/dessin/pnj.mjs, règles : src/etages/gens.js), et ce qui bouge derrière.
  // Règle de Maxime : pas un personnage dans chaque salle à monstres. Ici : derrière un stand, au fond du décor, ou dans une salle sans ennemis.
  gens: {
    canal: [['accordeoniste', 236, 104, { rayon: 76 }]],
    marche: [['maraicher', 79, 101, { comptoir: 77, store: 48, rayon: 84, haut: 58 }], ['maraichere', 179, 101, { comptoir: 77, store: 48, rayon: 84, haut: 58 }], ['poissonniere', 335, 101, { comptoir: 77, store: 48, rayon: 84, haut: 58 }]],
    puces: [['brocanteur', 189, 110]], fromagerie: [['fromager', 189, 106]],
  },
  ambiances: AMBIANCES,
  souvenirs: ['souvenir-vinyle', 'souvenir-raclette'],
  groupe(etape, fond) { let budget = 4 + etape * 3.6; const choix = HABITANTS[fond], g = []; let i = (Math.random() * choix.length) | 0; while (budget >= 0.8 && g.length < 6) { const t = choix[i++ % choix.length]; g.push(t); budget -= COUT[t]; } return g; },
};
