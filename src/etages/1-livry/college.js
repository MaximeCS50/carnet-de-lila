// Devant le collège : la première fois qu'on s'est vus.
import { Pantin } from '../../personnages/lila.js';
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
const T = TEXTES.college;

export const college = {
  fond: 'college', sansNord: true, bornes: { y0: 126 }, solides: [[58, 172, 22, 16], [436, 172, 22, 16]],
  monte(s, jeu) { if (!s.data.fait) { s.max = new Pantin(jeu, 'max-ado', s.ox + 318, s.oy + 150); s.max.boite.setDepth(100 + 150); s.max.regarde('bas'); } },
  entre(s, jeu) { if (!s.data.fait) { s.data.fait = true; new Cine(jeu, 'college').joue((c) => rencontre(c, s, jeu)); } },
  maj(s, jeu, dt) { s.max?.anime(dt, 0); },
  demonte(s) { s.max?.detruit(); },
};

async function rencontre(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, M = s.max, X = s.ox, Y = s.oy, f = jeu.effets; musique('tendre'); c.anims.add((dt) => { if (!c.marcheM) M.anime(dt, 0); if (!c.marcheL) L.anime(dt, 0); });
  const lila = async (x, y, t) => { c.marcheL = true; await c.marche(L, x, y, t); c.marcheL = false; l.x = x; l.y = y; };
  c.camera(X + 257, Y + 132, 1, 0.6); c.dire(T.debut); await c.attendre(0.4); await lila(X + 196, Y + 172, 1.9); L.regarde('bas'); await c.attendre(1.4); jeu.ui.tait();
  await c.camera(M.boite.x, M.boite.y - 34, 1.75, 1); M.regarde('gauche'); await c.attendre(0.6); son('coupDeFoudre'); jeu.ui.teinte(0xff8aa8, 0.16); M.expression('joie'); f.mot(M.boite.x, M.boite.y - 74, '!', 0xff8aa8); f.eclat(M.boite.x, M.boite.y - 6, { n: 14, image: P.coeur, teinte: [0xff6a8a, 0xffc0cc], z: 60, v: 70, haut: 90, grav: 90, vie: 1.1 }); await c.dire(T.vu);
  c.camera(L.boite.x, L.boite.y - 34, 1.9, 1.4); const scintille = jeu.time.addEvent({ delay: 170, loop: true, callback: () => f.eclat(L.boite.x + (Math.random() - 0.5) * 70, L.boite.y - Math.random() * 20, { n: 1, image: [P.etoile, P.coeur][(Math.random() * 2) | 0], teinte: [0xfff3a8, 0xffc0cc, 0xffffff], z: 20 + Math.random() * 40, v: 10, haut: 26, grav: 6, vie: 1.3 }) }); son('coeur'); await c.attendre(0.8); L.regarde('droite').expression('joie'); await c.dire(T.silence); scintille.remove();
  await c.camera(X + 257, Y + 140, 1.55, 0.9); M.expression('normal'); await c.dire(T.max, 'max-ado'); L.expression('normal'); await c.dire(T.lila, 'lila-ado'); jeu.ui.teinte(0, 0); son('sonnerie'); f.secousse(1.5, 700); f.mot(X + 257, Y + 60, T.sonnerie, 0xffd24a); M.expression('mal'); await c.attendre(0.7); await c.dire(T.fuite, 'max-ado');
  c.marcheM = true; await c.marche(M, X + 257, Y + 118, 0.7); await c.marche(M, X + 257, Y + 92, 0.45); await c.bouge(M.boite, { alpha: 0 }, 0.2); M.detruit(); s.max = null; c.anims.clear(); await c.camera(X + 257, Y + 134, 1, 0.8); L.regarde('haut'); await c.dire(T.fin); c.camera(X + 257, Y + 158, 1, 0.3); await c.attendre(0.3); L.regarde('bas').expression('normal'); musique(jeu.etage.musique);
}
