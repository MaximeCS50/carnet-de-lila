// La chambre de Lila, le soir : Minette et Curry attendent sur leurs coussins. On les ramasse comme des objets.
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { TEXTES } from '../../textes/textes.js';
const PLACES = { minette: 242, curry: 322 };
export const studio = {
  fond: 'studio', sansNord: true, porteY: 240, bornes: { y0: 104 }, solides: [[42, 114, 110, 82], [153, 112, 22, 18], [394, 104, 36, 22], [446, 108, 32, 96], [416, 200, 24, 14], [134, 268, 62, 14], [334, 268, 78, 14]],
  monte(s, jeu) { s.data.chats ??= ['minette', 'curry']; s.chats = s.data.chats.map((nom) => ({ nom, x: s.ox + PLACES[nom], y: s.oy + 186, im: s.garde(jeu.add.image(s.ox + PLACES[nom], s.oy + 184, nom).setOrigin(0.5, 1).setDepth(100 + 186)) })); },
  entre(s, jeu, premiere) { if (premiere) { son('chat'); jeu.ui.dire(TEXTES.retrouvailles.studio, null, null, 3); } },
  maj(s, jeu, dt) {
    s.chats.forEach((c, i) => { c.im.setScale(1, 1 + Math.sin(s.t * 2.4 + i * 2) * 0.04).setFlipX(jeu.lila.x < c.x); if (Math.random() < dt * 1.6) jeu.effets.eclat(c.x, c.y, { n: 1, image: P.coeur, teinte: 0xff9aa8, z: 30, v: 10, haut: 24, grav: 4, vie: 1.1, taille: 0.67 }); });
    if (jeu.mode !== 'jeu') return; const c = s.chats.find((q) => Math.hypot(jeu.lila.x - q.x, jeu.lila.y - q.y) < 25); if (!c) return; s.chats.splice(s.chats.indexOf(c), 1); s.data.chats = s.chats.map((q) => q.nom); c.im.destroy(); son('chat'); jeu.prendObjet(c.nom);
  },
};
