// Objets à ramasser : ils se cumulent, changent les cœurs lancés et l'apparence de Lila.
// « effet » modifie les statistiques ; « porte » nomme l'accessoire dessiné sur Lila.
import { LILA, TIR } from './reglages.js';
export const OBJETS = {
  baladeur: { porte: 'ecouteurs', effet: (s) => { s.cadence *= 0.72; } },
  sweat: { porte: 'sweat', effet: (s) => { s.taille += 0.4; s.degats *= 1.2; } },
  scoubidou: { effet: (s) => { s.courbe += 7; s.couleur = 2; } },
  mot: { effet: (s) => { s.double += 1; s.degats *= 0.8; } },
  baskets: { porte: 'baskets', effet: (s) => { s.vitesseLila *= 1.16; s.paillettes = true; } },
  gomme: { effet: (s) => { s.rebonds += 1; s.portee *= 1.3; s.couleur = 3; } },
  bracelet: { porte: 'bracelet', effet: (s) => { s.vieMax += 2; }, soin: 4 },
  stylo: { effet: (s) => { s.arcenciel = true; s.degats *= 1.1; s.perce += 1; } },
  // Étage 2
  cafe: { etage: 2, effet: (s) => { s.cadence *= 0.78; } },
  surligneur: { etage: 2, effet: (s) => { s.degats *= 1.3; s.perce += 1; s.couleur = 4; } },
  ticket: { etage: 2, effet: (s) => { s.vitesseLila *= 1.14; } },
  echarpe: { etage: 2, porte: 'echarpe', effet: (s) => { s.vieMax += 2; }, soin: 4 },
  freud: { etage: 2, effet: (s) => { s.taille += 0.4; s.degats *= 1.25; s.couleur = 5; } },
  papillons: { etage: 2, effet: (s) => { s.double += 1; s.degats *= 0.85; } },
  cle: { etage: 2, effet: (s) => { s.courbe += 6; s.portee *= 1.15; } },
  totebag: { etage: 2, porte: 'totebag', effet: (s) => { s.portee *= 1.35; s.vitesse *= 1.12; } },
  // Étage 3 : le cabinet de Lila, psychologue
  divan: { etage: 3, effet: (s) => { s.vieMax += 2; }, soin: 4 },
  carnet: { etage: 3, effet: (s) => { s.cadence *= 0.8; } },
  mouchoirs: { etage: 3, effet: (s) => { s.double += 1; s.degats *= 0.88; } },
  encre: { etage: 3, effet: (s) => { s.rebonds += 1; s.degats *= 1.15; s.couleur = 5; } },
  pendule: { etage: 3, effet: (s) => { s.portee *= 1.25; s.vitesse *= 1.15; s.cadence *= 0.92; } },
  tasse: { etage: 3, effet: (s) => { s.degats *= 1.3; s.taille += 0.25; } },
  plante: { etage: 3, effet: (s) => { s.courbe += 6; s.degats *= 1.1; s.couleur = 3; } },
  lunettes: { etage: 3, porte: 'lunettes', effet: (s) => { s.perce += 1; s.degats *= 1.12; } },
  // Étage 4 : les trouvailles de Bangkok
  pantalon: { etage: 4, porte: 'pantalon', effet: (s) => { s.vitesseLila *= 1.13; s.cadence *= 0.95; } },
  malai: { etage: 4, porte: 'malai', effet: (s) => { s.vieMax += 2; }, soin: 4 },
  thethai: { etage: 4, effet: (s) => { s.cadence *= 0.82; } },
  coco: { etage: 4, effet: (s) => { s.double += 1; s.degats *= 0.9; } },
  baume: { etage: 4, effet: (s) => { s.degats *= 1.2; s.perce += 1; s.couleur = 4; } },
  ventilo: { etage: 4, effet: (s) => { s.portee *= 1.25; s.vitesse *= 1.18; s.cadence *= 0.95; } },
  minituktuk: { etage: 4, effet: (s) => { s.rebonds += 1; s.degats *= 1.1; s.couleur = 2; } },
  // Étage 5 : les souvenirs du voyage en Chine
  perles: { etage: 5, effet: (s) => { s.vieMax += 2; }, soin: 4 },
  eventail: { etage: 5, effet: (s) => { s.double += 1; s.degats *= 0.9; } },
  baguettes: { etage: 5, effet: (s) => { s.perce += 1; s.degats *= 1.15; } },
  cerfvolant: { etage: 5, effet: (s) => { s.portee *= 1.3; s.vitesse *= 1.2; s.cadence *= 0.92; } },
  panda: { etage: 5, effet: (s) => { s.courbe += 6; s.degats *= 1.1; s.couleur = 3; } },
  piment: { etage: 5, effet: (s) => { s.degats *= 1.35; s.taille += 0.2; s.couleur = 1; } },
  chapeau: { etage: 5, porte: 'chapeau', effet: (s) => { s.rebonds += 1; s.degats *= 1.15; } },
  noeud: { etage: 5, effet: (s) => { s.cadence *= 0.8; } },
  // Étage 6 : les trouvailles de Noël
  'bonnet-noel': { etage: 6, porte: 'bonnet', effet: (s) => { s.cadence *= 0.87; s.degats *= 1.12; } },
  pull: { etage: 6, porte: 'pull', effet: (s) => { s.vieMax += 2; }, soin: 4 },
  'chocolats-chauds': { etage: 6, effet: (s) => { s.cadence *= 0.78; } },
  'sucre-orge': { etage: 6, effet: (s) => { s.courbe += 6; s.degats *= 1.12; s.couleur = 1; } },
  'guirlande-lumineuse': { etage: 6, effet: (s) => { s.double += 1; s.degats *= 0.92; s.arcenciel = true; } },
  epice: { etage: 6, effet: (s) => { s.degats *= 1.3; s.taille += 0.25; } },
  baguette: { etage: 6, effet: (s) => { s.perce += 1; s.degats *= 1.18; } },
  grelot: { etage: 6, effet: (s) => { s.portee *= 1.3; s.vitesse *= 1.2; s.cadence *= 0.94; } },
  patins: { etage: 6, effet: (s) => { s.vitesseLila *= 1.15; s.paillettes = true; } },
  'flocon-porte': { etage: 6, effet: (s) => { s.double += 1; s.degats *= 0.9; } },
  // Hors tirage : donnés par l'histoire. « compagnon » : ne quitte pas l'étage.
  minette: { special: true, compagnon: true },
  curry: { special: true, compagnon: true },
  diplome: { special: true, effet: (s) => { s.arcenciel = true; s.degats *= 1.35; s.taille += 0.2; } },
  plaque: { special: true, effet: (s) => { s.vieMax += 2; s.degats *= 1.2; }, soin: 8 },
  billets: { special: true, effet: (s) => { s.vitesseLila *= 1.1; }, soin: 20 },
  mongkol: { special: true, porte: 'mongkol', effet: (s) => { s.degats *= 1.2; s.taille += 0.2; } },
  sai: { special: true, porte: 'sai', effet: (s) => { s.vieMax += 2; }, soin: 20 },
  'boule-sapin': { special: true, effet: (s) => { s.vieMax += 2; s.degats *= 1.15; }, soin: 20 },
  photo: { special: true, effet: (s) => { s.vieMax += 2; s.degats *= 1.15; }, soin: 20 },
};
// Force de tir de Lila, par seconde : la vie des deux derniers boss s'adapte aux objets ramassés, le combat garde la même durée.
export const puissance = (s) => (s.degats * (1 + (s.double - 1) * 0.8)) / s.cadence;
// Résistance des monstres dans les derniers étages : elle suit un peu la force de Lila, pour que les salles restent vivantes. Jamais plus dur pour une Lila peu équipée.
// repere : la force à partir de laquelle ils durcissent (9,7 au départ du jeu, 20 à 60 à la fin) ; max : le plus résistant possible.
export const resistance = (repere, max) => (s) => Math.max(1, Math.min(max, (puissance(s) / repere) ** 0.65));
export function statistiques(objets) {
  const s = { cadence: TIR.cadence, vitesse: TIR.vitesse, portee: TIR.portee, degats: TIR.degats, taille: 1, couleur: 0, courbe: 0, rebonds: 0, perce: 0, double: 1, arcenciel: false, paillettes: false, vitesseLila: LILA.vitesse, vieMax: LILA.vie };
  objets.forEach((o) => OBJETS[o]?.effet?.(s)); s.taille = Math.min(2.2, s.taille); s.cadence = Math.max(0.13, s.cadence); return s;
}
