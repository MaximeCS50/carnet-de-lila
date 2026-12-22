// Étage 2 : les retrouvailles à Paris, cinq ans plus tard, et la fin du master.
import { PLANS } from '../plans.js';
import { depart } from './depart.js';
import { saintMichel } from './saint-michel.js';
import { studio } from './studio.js';
import { salleJury } from './salle-jury.js';

const COUT = { pigeon: 1, mail: 1, note: 1.5, tasse: 1.5, sablier: 2, rame: 2 };
export const RETROUVAILLES = {
  ado: false, maxDebut: 0, icone: 10, musique: 'paris', plans: PLANS, // maxDebut 0 : Lila commence seule
  chemin: ['depart', 'combat', 'combat', 'saintmichel', 'combat', 'studio', 'combat', 'combat', 'boss'],
  jalons: ['saintmichel', 'studio'], annexes: ['bonus', 'bonus', 'combat'],
  lieux: { depart, saintmichel: saintMichel, studio, boss: salleJury, bonus: { fond: 'bonus' }, secret: { fond: 'reserve', monte: (s, jeu) => { if (!s.data.rempli) { s.data.rempli = true; const x = s.ox + 257, y = s.oy + 178; s.lache(jeu.tireSouvenir() || 'doudou', x, y, false); s.lache('coeur', x - 46, y + 6, false); s.lache('doudou', x + 46, y + 6, false); } } } },
  fonds: (etape) => (etape < 0.36 ? ['rue', 'quai', 'metro'] : etape < 0.6 ? ['cafe', 'quai', 'biblio'] : ['fac', 'biblio', 'cafe']),
  mobilier: { rue: { '#': 'platane', o: 'velo', x: ['gobelets', 'valise'] }, quai: { '#': 'platane', o: 'boite-livres', x: ['livres', 'gobelets'] }, metro: { '#': 'sieges-metro', o: 'sieges-metro', x: ['valise', 'gobelets'] }, cafe: { '#': 'gueridon', o: 'gueridon', x: ['gobelets'] }, biblio: { '#': 'table-biblio', o: 'table-biblio', x: ['livres'] }, fac: { '#': 'pupitre', o: 'pupitre', x: ['livres', 'copies'] } },
  souvenirs: ['souvenir-photomaton', 'souvenir-marque', 'souvenir-plan'],
  groupe(etape) {
    let budget = 3 + etape * 4; const types = etape < 0.3 ? ['pigeon', 'mail', 'tasse', 'sablier'] : Object.keys(COUT), choix = [...types].sort(() => Math.random() - 0.5).slice(0, etape < 0.3 ? 2 : 3), g = []; let i = 0;
    while (budget >= 1 && g.length < 5) { const t = choix[i++ % choix.length]; g.push(t); budget -= COUT[t]; } return g;
  },
};
