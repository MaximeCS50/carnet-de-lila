// La page lumineuse qui mène au chapitre suivant, commune à tous les étages.
import { P } from '../moteur/effets.js';
import { son } from '../audio/sons.js';
// Elle apparaît du côté opposé à Lila, pour ne pas partir sans le vouloir.
export function posePage(s, jeu, y = 238) { s.pageY = y; s.page = s.garde(jeu.add.image(s.ox + (jeu.lila?.x > s.ox + 257 ? 140 : 374), s.oy + y, 'page').setDepth(6)); jeu.effets.anneau(s.page.x, s.page.y, 70, 0xfff3a8, 0.6); }
export function majPage(s, jeu, dt) {
  if (!s.page) return; s.page.y = s.oy + s.pageY + Math.sin(s.t * 2.4) * 3; if (Math.random() < dt * 8) jeu.effets.eclat(s.page.x, s.page.y + 14, { n: 1, image: [P.etoile, P.coeur][(Math.random() * 2) | 0], teinte: [0xfff3a8, 0xff9aa8], z: 10, v: 30, haut: 50, grav: 20, vie: 0.9 });
  if (jeu.mode === 'jeu' && Math.hypot(jeu.lila.x - s.page.x, jeu.lila.y - s.oy - s.pageY - 10) < 24) { s.page = null; son('page'); jeu.finEtage(); }
}
