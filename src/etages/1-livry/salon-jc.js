// Le salon de JC : un cœur offert, la présentation, le combat, puis la page vers la suite.
import { JC } from '../../boss/jc.js';
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique, apaise } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
const T = TEXTES.jc;

export const salonJC = {
  fond: 'salon-jc', boss: true, bornes: { y0: 76 }, solides: [[36, 262, 24, 18], [454, 262, 24, 18]],
  monte(s, jeu) { if (!s.data.gagne) { s.boss = new JC(jeu, s.ox + 257, s.oy + 150); } else this.page(s, jeu); },
  entre(s, jeu) {
    if (s.data.gagne) return; s.fermePortes(true); musique(null); new Cine(jeu, 'jc').joue(async (c) => {
      c.anims.add((dt) => { s.boss.t += dt; s.boss.anime(dt, jeu.lila); }); await c.attendre(0.4); await c.camera(s.boss.x, s.boss.y - 42, 1.6, 0.8); s.boss.expr = 1; son('impact'); jeu.effets.secousse(3, 260); await c.dire(T.intro[0], 'jc'); s.boss.expr = 0; await c.dire(T.intro[1], 'jc'); jeu.ui.versus(T.nom, T.titre); son('claque'); await c.attendre(1.9);
    }).then(() => { const l = jeu.lila; l.soigne(2); son('ramasse'); jeu.effets.eclat(l.x, l.y, { n: 12, image: P.coeur, teinte: 0xff9aa8, z: 26 }); jeu.effets.mot(l.x, l.y - 66, '+ ♥', 0xff9aa8); musique('boss'); apaise(false); s.ennemis.push(s.boss); s.boss.lance(); jeu.max?.dit('boss', true); });
  },
  maj(s, jeu, dt) {
    if (s.boss?.mort) { s.boss.t += dt; s.boss.anime(dt, jeu.lila); }
    if (s.page) { s.page.y = s.oy + 238 + Math.sin(s.t * 2.4) * 3; if (Math.random() < dt * 8) jeu.effets.eclat(s.page.x, s.page.y + 14, { n: 1, image: [P.etoile, P.coeur][(Math.random() * 2) | 0], teinte: [0xfff3a8, 0xff9aa8], z: 10, v: 30, haut: 50, grav: 20, vie: 0.9 }); if (jeu.mode === 'jeu' && Math.hypot(jeu.lila.x - s.page.x, jeu.lila.y - s.oy - 248) < 24) { s.page = null; son('page'); jeu.finEtage(); } }
  },
  gagne(s, jeu, boss) {
    const f = jeu.effets; s.data.gagne = s.data.nettoyee = true; musique(null); son('bossMort'); f.arret(0.25); f.secousse(5, 700); jeu.lila.inv = 99; for (let i = 0; i < 6; i++) jeu.time.delayedCall(i * 140, () => f.eclat(boss.x + (Math.random() - 0.5) * 60, boss.y - Math.random() * 20, { n: 14, image: [P.coeur, P.etoile, P.fumee], teinte: [0xff6a8a, 0xffd24a, 0xffffff], z: 40, v: 130, haut: 110, vie: 0.9 }));
    jeu.time.delayedCall(1500, () => new Cine(jeu, 'jc-fin').joue(async (c) => { c.anims.add((dt) => { boss.t += dt; boss.anime(dt, jeu.lila); }); await c.camera(boss.x, boss.y - 40, 1.5, 0.7); await c.dire(T.fin[0], 'jc'); boss.expr = 0; if (jeu.max) await c.dire(T.fin[1], 'jc'); }).then(() => { son('victoire'); apaise(true); musique(jeu.etage.musique); jeu.lila.inv = 0; s.fermePortes(false); s.lache('coeur', s.ox + 200, s.oy + 236); s.lache('coeur', s.ox + 314, s.oy + 236); this.page(s, jeu); jeu.max?.dit('victoire', true); jeu.ui.carte(); }));
  },
  // La page apparaît du côté opposé à Lila, pour ne pas partir sans le vouloir.
  page(s, jeu) { s.page = s.garde(jeu.add.image(s.ox + (jeu.lila?.x > s.ox + 257 ? 130 : 384), s.oy + 238, 'page').setDepth(6)); jeu.effets.anneau(s.page.x, s.page.y, 70, 0xfff3a8, 0.6); },
  demonte(s) { if (s.boss && !s.ennemis.includes(s.boss)) s.boss.detruit(); },
};
