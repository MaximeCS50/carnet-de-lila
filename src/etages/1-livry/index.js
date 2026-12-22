// Étage 1 : l'adolescence à Livry-Gargan. Ordre des salles, décors, ennemis, objets.
import { PLANS } from '../plans.js';
import { college } from './college.js';
import { lac } from './lac.js';
import { salonJC } from './salon-jc.js';
import { depart } from './depart.js';

const COUT = { avion: 1, controle: 1, reveil: 1.5, gum: 1.5, colle: 1.5, cartable: 2 };
export const LIVRY = {
  ado: true, maxDebut: 0, musique: 'livry', plans: PLANS,
  chemin: ['depart', 'combat', 'combat', 'college', 'combat', 'combat', 'lac', 'combat', 'boss'],
  jalons: ['college', 'lac'], // moments d'histoire obligatoires, dans cet ordre
  annexes: ['bonus', 'bonus', 'combat'],
  lieux: { depart, college, lac, boss: salonJC, bonus: { fond: 'bonus' }, secret: { fond: 'secret', monte: (s, jeu) => { if (!s.data.rempli) { s.data.rempli = true; const x = s.ox + 257, y = s.oy + 178; s.lache(jeu.tireSouvenir() || 'doudou', x, y, false); s.lache('coeur', x - 46, y + 6, false); s.lache('doudou', x + 46, y + 6, false); } } } },
  fonds: (etape) => (etape < 0.36 ? ['couloir', 'couloir2', 'classe'] : etape < 0.8 ? ['cour', 'parc', 'parc'] : ['couloir2', 'classe', 'cour']),
  mobilier: { couloir: { '#': 'casier', o: 'bureau', x: ['copies', 'poubelle'] }, couloir2: { '#': 'casier', o: 'pot', x: ['poubelle', 'copies'] }, classe: { '#': 'bureau', o: 'bureau', x: ['copies'] }, cour: { '#': 'rocher', o: 'buisson', x: ['poubelle', 'pot'] }, parc: { '#': 'buisson', o: 'rocher', x: ['pot'] } },
  souvenirs: ['souvenir-carnet', 'souvenir-casquette', 'souvenir-plume'],
  // Plus on avance, plus le groupe est fourni ; jamais plus de 6 ennemis.
  groupe(etape) {
    let budget = 2.6 + etape * 4; const types = etape < 0.3 ? ['controle', 'avion', 'reveil', 'gum'] : Object.keys(COUT), choix = [...types].sort(() => Math.random() - 0.5).slice(0, etape < 0.3 ? 2 : 3), g = []; let i = 0;
    while (budget >= 1 && g.length < 6) { const t = choix[i++ % choix.length]; g.push(t); budget -= COUT[t]; } return g;
  },
};
