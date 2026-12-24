// Étage 2 : les retrouvailles à Paris, des années plus tard, et la fin du master.
// Toutes les salles sont dans Paris ; seule la dernière, la soutenance, est à la fac.
import { PLANS } from '../plans.js';
import { depart } from './depart.js';
import { saintMichel } from './saint-michel.js';
import { studio } from './studio.js';
import { salleJury } from './salle-jury.js';
import { AMBIANCES } from './ambiances.js';

const COUT = { pigeon: 1, rat: 1, baguette: 1.5, tasse: 1.5, camembert: 2, rame: 2 };
// Chaque lieu a ses habitants : pas de métro dans un restaurant.
const HABITANTS = { rue: ['pigeon', 'rat', 'baguette', 'tasse'], quai: ['pigeon', 'rat', 'camembert'], metro: ['rat', 'rame', 'pigeon'], cafe: ['tasse', 'baguette', 'rat'], bistrot: ['camembert', 'baguette', 'tasse'], boulangerie: ['baguette', 'pigeon', 'rat'], montmartre: ['pigeon', 'tasse', 'baguette'], jardin: ['pigeon', 'rat', 'camembert'], universite: ['pigeon', 'tasse', 'rat', 'camembert'] };
export const RETROUVAILLES = {
  ado: false, maxDebut: 0, icone: 10, musique: 'paris', plans: PLANS, // maxDebut 0 : Lila commence seule
  chemin: ['depart', 'combat', 'combat', 'saintmichel', 'combat', 'studio', 'combat', 'combat', 'boss'],
  jalons: ['saintmichel', 'studio'], annexes: ['bonus', 'bonus', 'combat', 'combat'],
  // « tour » : des lieux tous différents, tirés au sort ; « toujours » : ceux qui sortent à chaque partie (ils cachent une mosaïque) ; « dernier » : juste avant la soutenance. « sansHaut » : une porte y cacherait le paysage.
  tour: ['quai', 'metro', 'cafe', 'bistrot', 'boulangerie', 'montmartre', 'jardin'], toujours: ['quai', 'metro', 'montmartre', 'jardin'], dernier: 'universite', sansHaut: ['quai', 'metro', 'montmartre', 'jardin'],
  // Hauteur où s'arrête le mur du fond de chaque décor.
  hauteurs: { rue: 106, quai: 102, metro: 98, cafe: 94, bistrot: 92, boulangerie: 94, montmartre: 104, jardin: 100, universite: 104, fleuriste: 92 },
  lieux: { depart, saintmichel: saintMichel, studio, boss: salleJury, bonus: { fond: 'fleuriste' }, secret: { fond: 'cave', monte: (s, jeu) => { if (!s.data.rempli) { s.data.rempli = true; const x = s.ox + 257, y = s.oy + 178; s.lache(jeu.tireSouvenir() || 'doudou', x, y, false); s.lache('coeur', x - 46, y + 6, false); s.lache('doudou', x + 46, y + 6, false); } } } },
  fonds: () => ['cafe', 'bistrot', 'boulangerie'],
  mobilier: {
    quai: { '#': 'platane', o: 'boite-livres', x: ['livres', 'gobelets'] }, metro: { '#': 'sieges-metro', o: 'sieges-metro', x: ['valise', 'gobelets'] }, cafe: { '#': 'gueridon', o: 'gueridon', x: ['gobelets', 'bouteilles'] }, bistrot: { '#': 'table-nappe', o: 'table-nappe', x: ['bouteilles'] },
    boulangerie: { '#': 'pain-panier', o: 'pain-panier', x: ['farine'] }, montmartre: { '#': 'chevalet', o: 'velo', x: ['gobelets', 'valise'] }, jardin: { '#': 'buis', o: 'chaises', x: ['livres', 'gobelets'] }, universite: { '#': 'platane', o: 'velo', x: ['livres', 'copies'] },
  },
  // Ce qui est dessiné dans le décor et qu'on ne traverse pas : [x, y, largeur, hauteur]
  reliefs: {
    rue: [[46, 100, 120, 28], [198, 120, 11, 9], [306, 120, 11, 9], [48, 178, 88, 20], [420, 170, 32, 14], [350, 246, 58, 12]], quai: [[191, 108, 11, 9], [295, 108, 11, 9]], cafe: [[39, 90, 192, 15], [288, 90, 186, 14]], boulangerie: [[288, 90, 188, 15]],
    montmartre: [[204, 112, 22, 9]], universite: [[59, 123, 11, 9], [445, 123, 11, 9]], fleuriste: [[292, 88, 136, 15], [44, 106, 54, 13], [436, 104, 22, 11], [44, 250, 102, 30], [368, 250, 102, 30]], cave: [[46, 88, 90, 24], [378, 88, 90, 24], [48, 250, 90, 20], [376, 250, 90, 20]],
  },
  // Meubles et objets de la rue posés à la main : [image, x, y du bas]
  meubles: { rue: [['meuble-bouche-metro', 92, 200], ['meuble-colonne', 436, 184], ['meuble-banc-paris', 379, 258]], montmartre: [['obs-chevalet', 215, 122]], 'saint-michel': [['meuble-banc-paris', 435, 170]] },
  // Les gens du décor (voir src/etages/gens.js).
  gens: {
    rue: [['garcon', 184, 126, { solide: true }], ['parisienne', 394, 194, { solide: true }], ['monsieur_baguette', 402, 130, { solide: true }]], quai: [['bouquiniste', 325, 114]], metro: [['accordeoniste', 189, 122, { solide: true }], ['etudiante', 330, 122, { solide: true }]],
    cafe: [['garcon', 146, 86, { comptoir: 66, rayon: 80 }]], bistrot: [['chef', 176, 81, { comptoir: 58, store: 19, rayon: 86, haut: 56 }]], boulangerie: [['boulangere', 350, 83, { comptoir: 63, rayon: 86 }], ['boulanger', 189, 108]], montmartre: [['peintre', 189, 118]],
    jardin: [['dame_chien', 306, 114], ['chien', 332, 116]], universite: [['etudiante', 204, 122]], 'saint-michel': [['accordeoniste', 86, 142, { solide: true }]], fleuriste: [['fleuriste', 360, 86, { comptoir: 66, rayon: 84 }]],
  },
  ambiances: AMBIANCES,
  souvenirs: ['souvenir-photomaton', 'souvenir-marque', 'souvenir-plan'],
  groupe(etape, fond) {
    let budget = 3 + etape * 4; const choix = [...HABITANTS[fond]].sort(() => Math.random() - 0.5).slice(0, etape < 0.3 ? 2 : 3), g = []; let i = 0;
    while (budget >= 1 && g.length < 5) { const t = choix[i++ % choix.length]; g.push(t); budget -= COUT[t]; } return g;
  },
};
