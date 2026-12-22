// Objets à ramasser : ils se cumulent, changent les cœurs lancés et l'apparence de Lila.
// « effet » modifie les statistiques ; « porte » nomme l'accessoire dessiné sur Lila.
import { LILA, TIR } from './reglages.js';
export const OBJETS = {
  baladeur: { porte: 'ecouteurs', effet: (s) => { s.cadence *= 0.72; } },
  barrette: { porte: 'barrette', effet: (s) => { s.taille += 0.4; s.degats *= 1.2; } },
  scoubidou: { effet: (s) => { s.courbe += 7; s.couleur = 2; } },
  gloss: { porte: 'gloss', effet: (s) => { s.degats *= 1.45; s.couleur = 1; } },
  mot: { effet: (s) => { s.double += 1; s.degats *= 0.8; } },
  baskets: { porte: 'baskets', effet: (s) => { s.vitesseLila *= 1.16; s.paillettes = true; } },
  gomme: { effet: (s) => { s.rebonds += 1; s.portee *= 1.3; s.couleur = 3; } },
  bracelet: { porte: 'bracelet', effet: (s) => { s.vieMax += 2; }, soin: 4 },
  stylo: { effet: (s) => { s.arcenciel = true; s.degats *= 1.1; s.perce += 1; } },
};
export function statistiques(objets) {
  const s = { cadence: TIR.cadence, vitesse: TIR.vitesse, portee: TIR.portee, degats: TIR.degats, taille: 1, couleur: 0, courbe: 0, rebonds: 0, perce: 0, double: 1, arcenciel: false, paillettes: false, vitesseLila: LILA.vitesse, vieMax: LILA.vie };
  objets.forEach((o) => OBJETS[o]?.effet(s)); s.taille = Math.min(2.2, s.taille); s.cadence = Math.max(0.13, s.cadence); return s;
}
