// Place Saint-Michel : Lila retrouve Max devant la fontaine. Il devient « Max V2 » et la suit de nouveau.
import { Pantin } from '../../personnages/lila.js';
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
const T = TEXTES.retrouvailles;

export const saintMichel = {
  fond: 'saint-michel', sansNord: true, porteY: 206, bornes: { y0: 134 }, solides: [[46, 256, 32, 18], [436, 256, 32, 18], [125, 130, 12, 10], [379, 130, 12, 10]],
  monte(s, jeu) { if (!s.data.fait) { s.max = new Pantin(jeu, 'max-adulte', s.ox + 257, s.oy + 158); s.max.regarde('haut'); s.max.boite.setDepth(100 + 158); } },
  entre(s, jeu, premiere) { if (!s.data.fait) { musique('tendre'); if (premiere) jeu.ui.dire(T.indice, null, null, 2.6); } },
  maj(s, jeu, dt) {
    for (const d of [-1, 1]) if (Math.random() < dt * 7) jeu.effets.eclat(s.ox + 257 + d * (30 + Math.random() * 26), s.oy + 114, { n: 1, image: P.rond, teinte: 0xd8f4ff, z: 6, v: 16, haut: 34, vie: 0.6, taille: 0.6, profondeur: 5 });
    if (s.data.fait) return; s.max.anime(dt, 0); if (Math.hypot(jeu.lila.x - s.max.boite.x, jeu.lila.y - s.max.boite.y) < 62) { s.data.fait = true; new Cine(jeu, 'saint-michel').joue((c) => retrouve(c, s, jeu)).then(() => jeu.gagneMaxAvecPanneau(2)); }
  },
  demonte(s) { s.max?.detruit(); },
};

async function retrouve(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, M = s.max, X = s.ox + 257, Y = s.oy + 172, f = jeu.effets; let bouge = false; c.anims.add((dt) => { if (!bouge) { L.anime(dt, 0); M.anime(dt, 0); } });
  const coeurs = (p) => f.eclat(p.boite.x, p.boite.y, { n: 1, image: P.coeur, teinte: 0xff8aa2, z: 64, v: 4, haut: 26, grav: 4, vie: 1.5 });
  c.camera(X, Y - 22, 1.4, 1.2); bouge = true; await c.marche(L, X - 58, Y, 0.9); l.x = X - 58; l.y = Y; bouge = false; L.regarde('droite'); await c.dire(T.place);
  // Il attend en regardant l'eau. Elle hésite, puis il se retourne.
  await c.attendre(0.6); L.expression('cligne'); await c.attendre(0.15); L.expression('normal'); await c.attendre(0.4); M.regarde('gauche'); await c.attendre(0.5); son('coeur'); coeurs(M); await c.attendre(0.35); son('coeur'); coeurs(L); c.camera(X - 16, Y - 34, 2, 1.4); await c.attendre(0.8);
  await c.dire(T.max1, 'max-adulte'); await c.dire(T.lila1, 'lila-adulte'); M.expression('joie'); await c.dire(T.max2, 'max-adulte'); L.expression('joie'); await c.dire(T.lila2, 'lila-adulte');
  bouge = true; await Promise.all([c.marche(L, X - 17, Y, 0.9), c.marche(M, X + 15, Y - 1, 0.9)]); L.regarde('droite'); M.regarde('gauche'); L.expression('cligne'); M.expression('cligne'); await Promise.all([c.bouge(L.boite, { x: X - 12 }, 0.3), c.bouge(M.boite, { x: X + 11 }, 0.3)]); bouge = false;
  son('coupDeFoudre'); jeu.ui.teinte(0xffb090, 0.2); L.expression('cligne'); M.expression('cligne'); for (let i = 0; i < 3; i++) f.anneau(X, Y - 36, 40 + i * 34, 0xffd8b0, 0.7 + i * 0.3); f.eclat(X, Y + 2, { n: 34, image: [P.coeur, P.coeur, P.etoile], teinte: [0xff6a8a, 0xffc0cc, 0xfff3a8], z: 46, v: 120, haut: 110, grav: 70, vie: 1.7 }); await c.attendre(1.7);
  await c.dire(T.fin); jeu.ui.teinte(0, 0); l.x = X - 12; L.expression('normal'); M.detruit(); s.max = null;
}
