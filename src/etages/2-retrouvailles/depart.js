// L'arrivée à Paris, au crépuscule : une avenue, la tour au bout. Des années ont passé, Lila est seule.
import { TEXTES } from '../../textes/textes.js';
export const depart = { fond: 'rue', sans: ['haut'], debut: [257, 214], entre(s, jeu, premiere) { if (premiere || !s.data.dit) { s.data.dit = true; jeu.time.delayedCall(2600, () => jeu.ui.dire(TEXTES.retrouvailles.debut, null, null, 3.6)); } } };
