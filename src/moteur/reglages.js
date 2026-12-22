// TOUS les réglages de sensations du jeu. Distances en pixels de jeu, temps en secondes.
export const ECH = 3;            // un pixel de jeu = 3 pixels d'image (ne pas changer)
export const VUE_H = 320;        // hauteur visible
export const SALLE = { L: 514, H: 316, x0: 36, y0: 44, x1: 478, y1: 282, cx: 257, cy: 163, T: 34, COLS: 13, LIGNES: 7, PASX: 960, PASY: 380 };

export const LILA = {
  vitesse: 152,        // vitesse maximale
  elan: 11,            // plus grand = démarre plus vite
  glisse: 7.5,         // plus petit = glisse plus longtemps
  rayon: 9,
  vie: 8,              // en demi-cœurs (8 = 4 cœurs)
  invincible: 1.5,     // après un coup
};
export const TIR = {
  cadence: 0.36,       // temps entre deux cœurs
  vitesse: 245,
  portee: 185,
  degats: 3.5,
  heritage: 0.38,      // part du mouvement de Lila transmise au cœur
  recul: 105,          // recul des ennemis touchés
};
// portee : Lila pousse le mur à moins de cette distance d'une porte ouverte ? Elle glisse vers l'ouverture (vitesse « glisse »).
export const PORTES = { glissement: 0.42, delaiFermeture: 0.18, portee: 54, glisse: 120 };
export const RECOMPENSE = { chance: 0.42 };     // chance d'un petit cadeau quand une salle est vidée
export const ENNEMIS = { delaiReveil: 0.75, vitesse: 1, degats: 1 };
// tremblement : de combien de points l'écran bouge pour une secousse de force 1 (0 = jamais)
export const EFFETS = { tremblement: 2.2, arretImage: 0.045, particules: 160 };
// Le cortège derrière Lila : places = distance de chacun sur son chemin (Max, Minette, Curry).
export const CORTEGE = { places: [44, 80, 111], placesSansMax: [40, 71], depart: 9, vitesse: 270, souplesse: 11, gabaritLila: [21, 11] };
export const MAX = { pauseBulles: 9, dureeBulle: 2.8, tirV2: 1.6, degatsV2: 2 };
