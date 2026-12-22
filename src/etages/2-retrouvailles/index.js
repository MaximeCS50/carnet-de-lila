// Étage 2 : les retrouvailles à Paris, des années plus tard, et la fin du master.
// Toutes les salles sont dans Paris ; seule la dernière, la soutenance, est à la fac.
import { PLANS } from '../plans.js';
import { depart } from './depart.js';
import { saintMichel } from './saint-michel.js';
import { studio } from './studio.js';
import { salleJury } from './salle-jury.js';

const COUT = { pigeon: 1, rat: 1, baguette: 1.5, tasse: 1.5, camembert: 2, rame: 2 };
// Chaque lieu a ses habitants : pas de métro dans un restaurant.
const HABITANTS = { rue: ['pigeon', 'rat', 'baguette', 'tasse'], quai: ['pigeon', 'rat', 'camembert'], metro: ['rat', 'rame', 'pigeon'], cafe: ['tasse', 'baguette', 'rat'], bistrot: ['camembert', 'baguette', 'tasse'], boulangerie: ['baguette', 'pigeon', 'rat'], montmartre: ['pigeon', 'tasse', 'baguette'], jardin: ['pigeon', 'rat', 'camembert'], universite: ['pigeon', 'tasse', 'rat', 'camembert'] };
export const RETROUVAILLES = {
  ado: false, maxDebut: 0, icone: 10, musique: 'paris', plans: PLANS, // maxDebut 0 : Lila commence seule
  chemin: ['depart', 'combat', 'combat', 'saintmichel', 'combat', 'studio', 'combat', 'combat', 'boss'],
  jalons: ['saintmichel', 'studio'], annexes: ['bonus', 'bonus', 'combat'],
  lieux: { depart, saintmichel: saintMichel, studio, boss: salleJury, bonus: { fond: 'fleuriste' }, secret: { fond: 'cave', monte: (s, jeu) => { if (!s.data.rempli) { s.data.rempli = true; const x = s.ox + 257, y = s.oy + 178; s.lache(jeu.tireSouvenir() || 'doudou', x, y, false); s.lache('coeur', x - 46, y + 6, false); s.lache('doudou', x + 46, y + 6, false); } } } },
  fonds: (etape, annexe) => (etape > 0.8 && !annexe ? ['universite'] : etape < 0.36 ? ['quai', 'metro', 'montmartre', 'boulangerie'] : etape < 0.6 ? ['cafe', 'jardin', 'quai', 'bistrot'] : ['bistrot', 'montmartre', 'jardin', 'metro', 'cafe']),
  mobilier: {
    quai: { '#': 'platane', o: 'boite-livres', x: ['livres', 'gobelets'] }, metro: { '#': 'sieges-metro', o: 'sieges-metro', x: ['valise', 'gobelets'] }, cafe: { '#': 'gueridon', o: 'gueridon', x: ['gobelets', 'bouteilles'] }, bistrot: { '#': 'table-nappe', o: 'table-nappe', x: ['bouteilles'] },
    boulangerie: { '#': 'pain-panier', o: 'pain-panier', x: ['farine'] }, montmartre: { '#': 'chevalet', o: 'velo', x: ['gobelets', 'valise'] }, jardin: { '#': 'buis', o: 'chaises', x: ['livres', 'gobelets'] }, universite: { '#': 'platane', o: 'velo', x: ['livres', 'copies'] },
  },
  // Ce qui est dessiné dans le décor et qu'on ne traverse pas : [x, y, largeur, hauteur]
  reliefs: { montmartre: [[64, 118, 14, 10], [438, 118, 14, 10]], universite: [[56, 122, 14, 10], [446, 122, 14, 10], [137, 80, 18, 12], [359, 80, 18, 12]], fleuriste: [[46, 74, 54, 18], [414, 74, 54, 18], [44, 250, 102, 30], [368, 250, 102, 30]], cave: [[46, 88, 90, 24], [378, 88, 90, 24], [48, 250, 90, 20], [376, 250, 90, 20]] },
  souvenirs: ['souvenir-photomaton', 'souvenir-marque', 'souvenir-plan'],
  groupe(etape, fond) {
    let budget = 3 + etape * 4; const choix = [...HABITANTS[fond]].sort(() => Math.random() - 0.5).slice(0, etape < 0.3 ? 2 : 3), g = []; let i = 0;
    while (budget >= 1 && g.length < 5) { const t = choix[i++ % choix.length]; g.push(t); budget -= COUT[t]; } return g;
  },
};
