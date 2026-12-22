// Une rue de Paris : des années ont passé, Lila est seule.
import { TEXTES } from '../../textes/textes.js';
export const depart = { fond: 'rue', entre(s, jeu, premiere) { if (premiere || !s.data.dit) { s.data.dit = true; jeu.time.delayedCall(2600, () => jeu.ui.dire(TEXTES.retrouvailles.debut, null, null, 3.6)); } } };
