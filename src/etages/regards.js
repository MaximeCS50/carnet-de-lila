// Des objets à regarder de près : une étincelle au-dessus de chacun, et une phrase de Max quand Lila s'approche.
// choses : { nom: [x, y de l'étincelle, x, y où se placer, distance] } ; textes : une phrase par nom.
import { P } from '../moteur/effets.js';
import { son } from '../audio/sons.js';

export function poseRegards(s, jeu, choses) {
  s.data.vus ??= []; s.etoiles = {}; s.choix = choses;
  for (const [n, [x, y]] of Object.entries(choses)) if (!s.data.vus.includes(n)) { const e = s.etoiles[n] = s.garde(jeu.add.image(s.ox + x, s.oy + y, 'particules', P.etoile).setTint(0xfff3a8).setDepth(900)); jeu.tweens.add({ targets: e, scale: { from: 0.5, to: 1.15 }, angle: 90, alpha: { from: 0.45, to: 1 }, yoyo: true, repeat: -1, duration: 620 + Math.random() * 300, ease: 'Sine.inOut' }); }
}
// Renvoie le nom de la chose que Lila vient de regarder, sinon null.
export function majRegards(s, jeu, dt, textes, bruits = {}) {
  s.attente = (s.attente || 0) - dt; if (jeu.mode !== 'jeu' || s.attente > 0) return null; const l = jeu.lila, n = Object.keys(s.etoiles).find((k) => { const [, , x, y, r] = s.choix[k]; return Math.hypot(l.x - s.ox - x, (l.y - s.oy - y) * 1.1) < r; }); if (!n) return null;
  const e = s.etoiles[n]; delete s.etoiles[n]; s.data.vus.push(n); s.attente = 1.8; jeu.tweens.killTweensOf(e); jeu.effets.eclat(e.x, e.y + 14, { n: 9, image: [P.etoile, P.coeur], teinte: [0xfff3a8, 0xff9aa8], z: 14, v: 60, vie: 0.7, profondeur: 901 }); e.destroy(); son(bruits[n] || 'cadeau'); if (textes[n]) jeu.max?.raconte(textes[n], 3.4); return n;
}
export const resteARegarder = (s) => Object.keys(s.etoiles).length;
