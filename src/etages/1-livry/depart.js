// Salle de départ : la cour, avec les commandes écrites à la craie.
import { texte } from '../../moteur/images.js';
import { TEXTES } from '../../textes/textes.js';
import { cmd } from '../../interface/commandes.js';
export const depart = {
  fond: 'cour',
  monte(s, jeu) { const t = cmd.tactile ? TEXTES.aide.tactile : TEXTES.aide.clavier; t.forEach((l, i) => s.garde(texte(jeu, s.ox + 257, s.oy + 96 + i * 20, l, { k: 4 / 3, bord: false, teinte: 0xf0e8f8 }).setAlpha(0.85).setDepth(1))); },
};
