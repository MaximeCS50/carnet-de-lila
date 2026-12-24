// Boîte à outils des décors vivants (fichiers ambiances.js de chaque étage) : lumières, vapeur, pétales, choses qui passent.
import { P } from '../moteur/effets.js';
export const G = 29, D = 485; // bords de la fenêtre où l'on voit le paysage
export const R = (a, b) => a + Math.random() * (b - a), au = (a) => a[(Math.random() * a.length) | 0], parfois = (dt, parSeconde) => Math.random() < dt * parSeconde;
export const pose = (s, jeu, n, x, y, p = 1, i = 0) => s.garde(jeu.add.image(s.ox + x, s.oy + y, n, i).setDepth(p));
// Une lampe ou un néon : une lueur qui s'ajoute à l'image.
export const lueur = (s, jeu, x, y, c, e = 1, a = 0.4, p = 1.4) => { const l = pose(s, jeu, 'lueur', x, y, p).setTint(c).setScale(e).setBlendMode('ADD').setAlpha(a); l.a0 = a; l.k = Math.random() * 6; return l; };
export const respire = (ls, t, v = 2, force = 0.25) => ls.forEach((l) => l.setAlpha(l.a0 * (1 + Math.sin(t * v + l.k) * force)));
// Vapeur qui monte derrière les personnages.
export const vapeur = (s, jeu, x, y, o = {}) => jeu.effets.eclat(s.ox + x + R(-3, 3), s.oy + y, { n: 1, image: P.fumee, teinte: 0xfff4e8, z: 0, v: 5, haut: 15, grav: -6, vie: 1.7, taille: 0.6, alpha: 0.42, profondeur: 1.6, ...o });
// Fait passer une image devant le paysage, coupée net aux bords de la fenêtre. (Retournée, une image recadrée est décalée par Phaser : on la remet à sa place.)
export function passe(s, im, x) { const g = x - im.width * im.originX, a = Math.max(0, G - g), b = Math.min(im.width, D - g); im.setVisible(b > a).setX(s.ox + x + (im.flipX ? a + b - im.width : 0)); if (b > a) im.setCrop(a, 0, b - a, im.height); }
// Pétales ou feuilles qui tombent dans toute la salle.
export const petales = (s, jeu, dt, n, c, o = {}) => { if (parfois(dt, n)) jeu.effets.eclat(s.ox + R(60, 470), s.oy + R(130, 260), { n: 1, image: P.goutte, teinte: au(c), z: R(70, 110), v: 14, haut: -4, grav: 14, vie: 3.2, taille: 0.45, profondeur: 900, ...o }); };
// Petits éclats blancs autour de quelques points.
export const eclats = (s, jeu, dt, n, pts, c = 0xffffff, e = 5) => { if (parfois(dt, n)) { const [x, y] = au(pts); jeu.effets.eclat(s.ox + x + R(-e, e), s.oy + y + R(-e, e), { n: 1, image: P.etoile, teinte: c, z: 0, v: 0, haut: 0, grav: 0, vie: 0.7, taille: 0.7, profondeur: 1.6 }); } };
export const flammes = (s, jeu, dt, x, y, o = {}) => { if (parfois(dt, 12)) jeu.effets.eclat(s.ox + x + R(-9, 9), s.oy + y, { n: 1, image: P.goutte, teinte: au([0xffd84a, 0xff8a2c, 0xff5a1c]), z: 0, v: 6, haut: 26, grav: -10, vie: 0.5, taille: 0.7, profondeur: 1.7, ...o }); };
// Reflets qui brillent sur l'eau, entre [x0, x1] et [y0, y1].
export const reflets = (s, jeu, dt, n, [a, b, y0, y1], c = 0xffffff) => { if (parfois(dt, n)) jeu.effets.eclat(s.ox + R(a, b), s.oy + R(y0, y1), { n: 1, image: P.carre, teinte: Array.isArray(c) ? au(c) : c, z: 0, v: 0, haut: 0, grav: 0, vie: 0.7, taille: 0.3, profondeur: 0.5 }); };
