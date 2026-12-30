// Le seul coin de Paris de la boule à neige : la balade du 31 décembre sur les quais de Grenelle, jusqu'au feu d'artifice.
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { texte } from '../../moteur/images.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { partie } from '../../moteur/sauvegarde.js';
const T = TEXTES.quai31;

export const quai31 = {
  fond: 'quai31',
  monte(s) { if (s.data.fait) s.fete = true; else s.rdv = { x: s.ox + 257, y: s.oy + 208 }; },
  entre(s, jeu) { if (!s.data.fait) jeu.max?.tait(); },
  maj(s, jeu) {
    if (s.data.fait || jeu.mode !== 'jeu' || Math.hypot(jeu.lila.x - s.rdv.x, jeu.lila.y - s.rdv.y) > 46) return; s.data.fait = true; s.portes.haut?.im.setVisible(false); // la porte cacherait la Seine
    new Cine(jeu, 'quai31').joue((c) => balade(c, s, jeu)).then(() => { s.portes.haut?.im.setVisible(true); s.fete = true; s.data.nettoyee = true; musique('tendre'); s.lache(partie.souvenirs.includes('souvenir-feu') ? 'doudou' : 'souvenir-feu', s.ox + 206, s.oy + 236); s.lache('coeur', s.ox + 308, s.oy + 236); jeu.ui.carte(); });
  },
};

async function balade(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, M = m?.pantin, f = jeu.effets, X = s.ox, Y = s.oy + 150, deux = (d) => { L.regarde(d); M?.regarde(d); }, pas = (x, t) => Promise.all([c.marche(L, X + x, Y, t), M && c.marche(M, X + x + 26, Y, t)]);
  c.camera(X + 257, s.oy + 158, 1.05, 0.8); await pas(118, 1.1); c.camera(X + 150, s.oy + 104, 1.6, 1); deux('haut'); await c.dire(T.debut); await c.dire(T.max1, 'max-adulte');
  // On marche le long de la Seine, et la caméra nous suit
  c.camera(X + 250, s.oy + 104, 1.6, 2.6); await pas(236, 2.8); L.regarde('droite'); M?.regarde('gauche'); await c.dire(T.lila1, 'lila-adulte'); await c.dire(T.max2, 'max-adulte'); deux('haut'); c.camera(X + 257, s.oy + 150, 1.02, 1.6); await c.attendre(1.2); musique(null);
  for (const n of T.compte) { const t = texte(jeu, X + 257, s.oy + 46, n, { k: 7, teinte: 0xffe9a8 }).setDepth(3000).setAlpha(0); son('decompte'); t.setScale(t.scaleX * 1.5); await c.bouge(t, { alpha: 1, scaleX: t.scaleX / 1.5, scaleY: t.scaleY / 1.5 }, 0.2, 'Back.out'); await c.attendre(0.55); await c.bouge(t, { alpha: 0 }, 0.2); t.destroy(); }
  s.fete = true; s.fusee = 0; son('minuit'); son('petard'); musique('voyage'); f.secousse(1.4, 300); const a = texte(jeu, X + 257, s.oy + 236, T.annee, { k: 4, teinte: 0xffe9a8 }).setDepth(3000).setAlpha(0); c.bouge(a, { alpha: 1, y: s.oy + 228 }, 0.4, 'Back.out');
  const fete = (dt) => { if (Math.random() < dt * 14) f.eclat(X + 60 + Math.random() * 400, s.oy + 130 + Math.random() * 140, { n: 1, image: P.papier, teinte: [0xffd24a, 0xff6a8a, 0x7ad0ff, 0xffffff], z: 110, v: 20, haut: -6, grav: 26, vie: 2.4, taille: 0.6, profondeur: 2000 }); }; c.anims.add(fete); L.expression('joie'); M?.expression('joie'); await c.attendre(2.6); await c.bouge(a, { alpha: 0 }, 0.4); a.destroy();
  c.camera(X + 249, s.oy + 116, 1.5, 1.4); L.regarde('droite'); M?.regarde('gauche'); await c.dire(T.lila2, 'lila-adulte'); if (M) { await c.bouge(M.boite, { x: X + 260 }, 0.3); L.expression('bisou'); M.expression('bisou'); son('bisou'); son('coeur'); f.eclat(X + 248, Y, { n: 14, image: P.coeur, teinte: [0xff9aa8, 0xffc0cc], z: 60, v: 40, haut: 44, grav: 6, vie: 1.6, profondeur: 1500 }); await c.attendre(1.3); L.expression('normal'); M.expression('normal'); await c.dire(T.max3, 'max-adulte'); L.expression('joie'); await c.dire(T.lila3, 'lila-adulte'); M.expression('joie'); }
  deux('haut'); L.boite.setAngle(5); M?.boite.setAngle(-4); c.camera(X + 257, s.oy + 158, 1, 2); await c.attendre(2.4); await c.dire(T.fin); c.anims.delete(fete); L.expression('normal'); M?.expression('normal'); L.boite.setAngle(0); M?.boite.setAngle(0); l.x = X + 236; l.y = Y; if (m) { m.x = X + 262; m.y = Y; } jeu.cortege.oublie();
}
