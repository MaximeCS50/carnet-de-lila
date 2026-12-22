// Le lac Sévigné : le premier bisou. Max y est posé comme un objet spécial ; ensuite il suit Lila.
import { Pantin } from '../../personnages/lila.js';
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
const T = TEXTES.lac;
const banc = (x, y) => [x - 28, y - 16, 56, 13];

export const lac = {
  fond: 'lac', sansNord: true, porteY: 210, bornes: { y0: 176 }, solides: [banc(112, 208), banc(402, 208), banc(160, 276), banc(354, 276), [42, 254, 36, 18], [436, 254, 36, 18]],
  monte(s, jeu) {
    if (s.data.fait) return; const x = s.ox + 257, y = s.oy + 206; s.rayons = s.garde(jeu.add.graphics().setDepth(5)); s.socle = s.garde(jeu.add.image(x, y + 7, 'socle').setOrigin(0.5, 1).setDepth(100 + y - s.oy - 1)); s.max = new Pantin(jeu, 'max-ado', x, y - 9, 2 / 3); s.max.boite.setDepth(100 + y - s.oy);
  },
  entre(s, jeu, premiere) { if (!s.data.fait) { musique('tendre'); if (premiere) jeu.ui.dire(T.indice, null, null, 2.6); } },
  maj(s, jeu, dt) {
    if (Math.random() < dt * 3) jeu.effets.eclat(s.ox + 60 + Math.random() * 400, s.oy + 175 + Math.random() * 90, { n: 1, image: P.rond, teinte: 0xffe9a0, z: 10 + Math.random() * 40, v: 14, haut: 12, grav: -4, vie: 2.2, taille: 0.67 });
    if (s.data.fait) return; const x = s.ox + 257, y = s.oy + 206, g = s.rayons.clear(); for (let i = 0; i < 8; i++) { const a = s.t * 0.5 + (i * Math.PI) / 4; g.fillStyle(0xfff3c0, 0.13).fillTriangle(x, y - 26, x + Math.cos(a) * 62, y - 26 + Math.sin(a) * 50, x + Math.cos(a + 0.28) * 62, y - 26 + Math.sin(a + 0.28) * 50); }
    s.max.anime(dt, 0); s.max.boite.y = y - 10 + Math.sin(s.t * 2.6) * 2; if (Math.hypot(jeu.lila.x - x, jeu.lila.y - y) < 27) { s.data.fait = true; new Cine(jeu, 'lac').joue((c) => bisou(c, s, jeu)).then(() => jeu.gagneMaxAvecPanneau()); }
  },
  demonte(s) { s.max?.detruit(); },
};

async function bisou(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, M = s.max, X = s.ox + 257, Y = s.oy + 196, f = jeu.effets, b = M.boite; s.rayons.clear(); jeu.ui.teinte(0x281850, 0.18); let bouge = false; c.anims.add((dt) => { if (!bouge) { L.anime(dt, 0); M.anime(dt, 0); } });
  await Promise.all([c.camera(X, Y - 26, 1.5, 1), c.bouge(b, { scaleX: 1, scaleY: 1, x: X + 34, y: Y }, 0.8, 'Back.out')]); s.socle.setVisible(false); b.setDepth(100 + Y - s.oy); bouge = true; await c.marche(L, X - 34, Y, 0.7); bouge = false; l.x = X - 34; l.y = Y; L.regarde('haut'); M.regarde('haut'); await c.dire(T.debut);
  M.regarde('gauche'); await c.dire(T.max, 'max-ado'); L.regarde('droite'); await c.attendre(0.3); await c.dire(T.lila, 'lila-ado'); L.expression('joie'); c.camera(X, Y - 34, 2.3, 2); son('coeur'); await c.attendre(0.9); son('coeur');
  bouge = true; await Promise.all([c.bouge(L.boite, { x: X - 14 }, 1.3), c.bouge(b, { x: X + 14 }, 1.3)]); L.expression('cligne'); M.expression('cligne'); await c.attendre(0.35); L.expression('bisou'); M.expression('bisou'); await Promise.all([c.bouge(L.boite, { x: X - 11 }, 0.2), c.bouge(b, { x: X + 11 }, 0.2)]);
  son('coupDeFoudre'); son('coeur'); jeu.ui.teinte(0xff8aa8, 0.2); L.expression('cligne'); M.expression('cligne'); for (let i = 0; i < 3; i++) f.anneau(X, Y - 36, 40 + i * 34, 0xffc0cc, 0.7 + i * 0.3); f.eclat(X, Y + 2, { n: 34, image: [P.coeur, P.coeur, P.etoile], teinte: [0xff6a8a, 0xffc0cc, 0xfff3a8], z: 46, v: 120, haut: 110, grav: 70, vie: 1.7 }); await c.attendre(1.5); await c.dire(T.bisou);
  await Promise.all([c.bouge(L.boite, { x: X - 20 }, 0.5), c.bouge(b, { x: X + 20 }, 0.5)]); L.expression('joie'); M.expression('joie'); await c.dire(T.fin); jeu.ui.teinte(0, 0); l.x = X - 20; L.expression('normal'); M.detruit(); s.max = null;
}
