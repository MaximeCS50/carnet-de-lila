// Le cabinet de Lila : son premier patient est un pigeon parisien au bout du rouleau.
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
const T = TEXTES.cabinet, FAUTEUIL = [344, 226];

export const cabinet = {
  fond: 'cabinet', sansNord: true, porteY: 252, solides: [[144, 196, 136, 26], [314, 196, 58, 24], [282, 200, 26, 16], [424, 138, 44, 18], [44, 254, 30, 18], [424, 260, 48, 16]],
  monte(s, jeu) {
    const pose = (n, x, y) => s.garde(jeu.add.image(s.ox + x, s.oy + y, `meuble-${n}`).setOrigin(0.5, 1).setDepth(100 + y)); pose('divan', 212, 224); pose('fauteuil', 343, 222); pose('gueridon-psy', 294, 218);
    if (!s.data.fait) { s.patient = s.garde(jeu.add.image(s.ox + 214, s.oy + 200, 'patient', 0).setOrigin(0.5, 1).setDepth(100 + 225)); s.rdv = { x: s.ox + FAUTEUIL[0], y: s.oy + FAUTEUIL[1] + 14 }; }
  },
  entre(s, jeu, premiere) { if (!s.data.fait) { musique('tendre'); son('roucoule'); if (premiere) jeu.ui.dire(T.indice, null, null, 2.8); } },
  maj(s, jeu, dt) {
    if (Math.random() < dt * 5) jeu.effets.eclat(s.ox + 348 + (Math.random() - 0.5) * 22, s.oy + 92, { n: 1, image: P.rond, teinte: [0xffa03c, 0xffd878], z: 4, v: 5, haut: 24, grav: 0, vie: 0.6, taille: 0.4, profondeur: 3 });
    if (s.data.fait) return; if (Math.random() < dt * 1.5) jeu.effets.eclat(s.ox + 192, s.oy + 180, { n: 1, image: P.goutte, teinte: 0x8ad0f8, z: 12, v: 24, haut: 20, profondeur: 400 });
    if (jeu.mode === 'jeu' && Math.hypot(jeu.lila.x - s.rdv.x, jeu.lila.y - s.rdv.y) < 48) { s.data.fait = true; new Cine(jeu, 'cabinet').joue((c) => seance(c, s, jeu)).then(() => jeu.prendObjet('plaque', () => { musique(jeu.etage.musique); s.data.nettoyee = true; s.lache('coeur', s.ox + 250, s.oy + 246); })); }
  },
};

async function seance(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, f = jeu.effets, p = s.patient, X = s.ox + 268, Y = s.oy; let assise = false; c.anims.add((dt) => { if (assise) L.anime(dt, 0); });
  const m = jeu.max; if (m) { m.x = s.ox + 410; m.y = Y + 226; m.dir = 'gauche'; c.marche(m.pantin, m.x, m.y, 0.9).then(() => m.pantin.regarde('gauche')); }
  c.camera(X, Y + 176, 1.4, 1.1); await c.marche(L, s.ox + 343, Y + 228, 0.7); L.regarde('gauche'); await c.bouge(L.boite, { y: Y + 214 }, 0.18, 'Quad.out'); assise = true; l.x = s.ox + 343; l.y = Y + 236; L.boite.setDepth(100 + 226); await c.attendre(0.4);
  const parle = async (e, t) => { p.setFrame(e); son('roucoule'); const b = jeu.tweens.add({ targets: p, scaleY: { from: 1, to: 1.05 }, yoyo: true, repeat: -1, duration: 130 }); await c.dire(t, e === 3 ? 'patient-gueri' : 'patient'); b.stop(); p.setScale(1); };
  await parle(1, T.pigeon1); p.setFrame(2); await c.dire(T.lila1, 'lila-adulte'); await parle(1, T.pigeon2); p.setFrame(2); await c.dire(T.lila2, 'lila-adulte'); p.setFrame(0); await c.attendre(0.9);
  // Illumination : il se redresse d'un bond
  son('coupDeFoudre'); f.eclat(p.x - 14, p.y - 22, { n: 16, image: [P.etoile, P.papier], teinte: [0xfff3a8, 0xbcc2d6], z: 16, v: 90, haut: 90, vie: 0.9, profondeur: 420 }); p.setFrame(3); await c.bouge(p, { y: p.y - 16 }, 0.14, 'Quad.out'); await c.bouge(p, { y: p.y + 16 }, 0.16, 'Quad.in'); await parle(3, T.pigeon3); L.expression('joie'); await c.dire(T.lila3, 'lila-adulte'); await parle(3, T.pigeon4);
  son('page'); f.eclat(p.x, p.y, { n: 12, image: P.papier, teinte: 0xbcc2d6, z: 16, v: 70, vie: 0.9, profondeur: 420 }); await c.bouge(p, { x: s.ox + 124, y: Y + 40, alpha: 0 }, 1, 'Quad.in'); p.setVisible(false); await c.dire(T.fin); L.expression('normal'); assise = false; L.regarde('bas'); await c.bouge(L.boite, { y: Y + 236 }, 0.16, 'Quad.in');
}
