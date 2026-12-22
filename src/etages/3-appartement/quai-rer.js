// Le quai du RER B : un cœur offert, les annonces, le combat, puis le train de l'aéroport et les deux billets.
import { RER, Train } from '../../boss/rer.js';
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique, apaise } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { posePage, majPage } from '../suite.js';
const T = TEXTES.rer;

export const quaiRER = {
  fond: 'gare', boss: true, sansNord: true,
  monte(s, jeu) { s.boss = new RER(jeu, s); if (s.data.gagne) { s.boss.mort = true; this.calme(s); const t = new Train(s.boss, 0, 1); t.sourit(); t.etat = 'gare'; t.x = 257 + t.long / 2; t.place(); s.boss.trains.push(t); posePage(s, jeu, 244); } },
  calme(s) { const b = s.boss; b.muet = true; b.faible = false; b.expr = 7; b.urgent = 0; b.ecrit(T.fini, 0x8af0a0); b.pan[1].setText(''); s.solides.push({ x: s.ox + 30, y: s.oy + 96, l: 454, h: 30 }); },
  entre(s, jeu) {
    if (s.data.gagne) return; s.fermePortes(true); musique(null); const b = s.boss; new Cine(jeu, 'rer').joue(async (c) => {
      c.anims.add((dt) => { b.t += dt; b.anime(dt, jeu.lila); }); await c.attendre(0.9); await c.camera(b.x, b.y - 36, 1.45, 0.9); b.expr = 2; son('sifflet'); await c.dire(T.intro[0], 'conducteur'); b.expr = 0; await c.dire(T.intro[1], 'conducteur'); b.expr = 4; await c.dire(T.intro[2], 'conducteur'); b.expr = 2; jeu.ui.versus(T.nom, T.titre); son('impact'); son('train'); await c.attendre(1.9); b.expr = 0;
    }).then(() => { const l = jeu.lila; l.soigne(2); son('ramasse'); jeu.effets.eclat(l.x, l.y, { n: 12, image: P.coeur, teinte: 0xff9aa8, z: 26 }); jeu.effets.mot(l.x, l.y - 66, '+ ♥', 0xff9aa8); musique('rer'); apaise(false); s.ennemis.push(b); b.lance(); jeu.max?.dit('boss', true); });
  },
  maj(s, jeu, dt) { const b = s.boss; if (!s.ennemis.includes(b)) { b.t += dt; b.anime(dt, jeu.lila); } majPage(s, jeu, dt); },
  gagne(s, jeu, b) {
    const f = jeu.effets; s.data.gagne = s.data.nettoyee = true; s.ennemis = []; musique(null); son('bossMort'); f.arret(0.25); f.secousse(5, 700); jeu.lila.inv = 99; jeu.ui.majBoss(b); for (let i = 0; i < 7; i++) jeu.time.delayedCall(i * 140, () => f.eclat(b.x + (Math.random() - 0.5) * 60, b.y - Math.random() * 20, { n: 14, image: [P.papier, P.coeur, P.etoile], teinte: [0xf078a8, 0xff6a8a, 0xffd24a], z: 40, v: 130, haut: 120, vie: 1 }));
    jeu.time.delayedCall(1900, () => new Cine(jeu, 'rer-fin').joue(async (c) => {
      c.anims.add((dt) => { b.t += dt; b.anime(dt, jeu.lila); }); b.muet = true; await c.camera(b.x, b.y - 36, 1.4, 0.7); await c.dire(T.fin[0], 'conducteur'); b.faible = false; b.expr = 7; b.x = Math.max(s.ox + 150, Math.min(s.ox + 364, b.x)); // ils viennent à côté de lui, du bon côté des voies
      const l = jeu.lila, m = jeu.max, k = b.x > s.ox + 257 ? -1 : 1, x = b.x + k * 76, y = s.oy + 212; c.camera(s.ox + 257, s.oy + 140, 1.05, 0.7); if (m) { m.x = x + k * 40; m.y = y; m.dir = k > 0 ? 'gauche' : 'droite'; c.marche(m.pantin, m.x, m.y, 0.8); } await c.marche(l.pantin, x, y, 0.75); l.x = x; l.y = y; l.dir = 'bas'; l.pantin.regarde('haut'); m?.pantin.regarde('haut'); const t = new Train(b, 0, 1); b.trains.push(t); b.urgent = 0; this.calme(s); if (c.saute) { t.sourit(); t.etat = 'gare'; t.x = 257 + t.long / 2; t.place(); } else { t.arrive(); await c.attendre(2.5); } l.pantin.regarde('bas'); l.pantin.expression('joie'); m?.pantin.regarde(k > 0 ? 'gauche' : 'droite'); son('annonce'); await c.dire(T.fin[1], 'conducteur'); if (jeu.max) await c.dire(T.max, 'max-adulte');
    }).then(() => { son('victoire'); apaise(true); musique(jeu.etage.musique); jeu.lila.inv = 0; jeu.prendObjet('billets', () => { s.fermePortes(false); s.lache('coeur', s.ox + 200, s.oy + 246); s.lache('coeur', s.ox + 314, s.oy + 246); posePage(s, jeu, 244); jeu.max?.dit('victoire', true); jeu.ui.carte(); }); }));
  },
  demonte(s) { s.boss.detruit(); },
};
