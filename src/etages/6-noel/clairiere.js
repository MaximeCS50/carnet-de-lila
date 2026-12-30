// La clairière du sapin géant : le Grand Paquet tombe du ciel, un cœur est offert, puis le combat… et il s'ouvre enfin.
import { Paquet } from '../../boss/paquet.js';
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique, apaise } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { partie, sauve } from '../../moteur/sauvegarde.js';
import { posePage, majPage } from '../suite.js';
const T = TEXTES.paquet, r = (a, b) => a + Math.random() * (b - a);
// La ronde des anciens boss, à la fin : [image, x, y]
const RONDE = [['jc', 76, 172], ['jury', 158, 148], ['conducteur', 352, 150], ['durian', 436, 164], ['poulet', 452, 264]];
const ronde = (s, jeu) => RONDE.map(([n, x, y], i) => { const o = s.garde(jeu.add.image(s.ox + x, s.oy + y, 'ombre').setDepth(3).setAlpha(0.3).setScale(1.7, 1.2)), im = s.garde(jeu.add.image(s.ox + x, s.oy + y + 3, `surprise-${n}`, 2).setOrigin(0.5, 1).setScale(0.86).setDepth(100 + y)); return Object.assign(im, { o, y0: s.oy + y + 3, k: i * 1.3, z: 0 }); });

export const clairiere = {
  fond: 'clairiere', boss: true, sansNord: true,
  monte(s, jeu) { const b = s.boss = new Paquet(jeu, s); if (s.data.gagne) { Object.assign(b, { mort: true, pose: 8, sansCouvercle: true, phase: 5, y: s.oy + 172 }); s.fete = true; s.amis = ronde(s, jeu); posePage(s, jeu, 240); } else b.cache = true; },
  entre(s, jeu) {
    if (s.data.gagne) return; s.fermePortes(true); musique(null); const b = s.boss, l = jeu.lila, f = jeu.effets, X = s.ox + 257, Y = s.oy; new Cine(jeu, 'paquet').joue(async (c) => {
      c.anims.add((dt) => { b.t += dt; b.anime(dt, l); }); await c.attendre(0.6); c.camera(X, Y + 130, 1.3, 0.9); jeu.max?.pantin.regarde('haut'); l.pantin.regarde('haut'); await c.attendre(0.4); son('fusee');
      // Il tombe du ciel, et s'enfonce dans la neige
      Object.assign(b, { cache: false, z: 260, x: X, y: Y + 172, pose: 1 }); await c.bouge(b, { z: 0 }, 0.75, 'Quad.in'); b.ex = 1.3; b.ey = 0.6; son('impact'); f.secousse(6, 520); f.eclat(X, b.y, { n: 46, image: [P.fumee, P.rond], teinte: [0xffffff, 0xcfe6fa], z: 4, v: 210, haut: 110, vie: 1, profondeur: 1500 }); f.anneau(X, b.y, 110, 0xffffff, 0.6); await c.attendre(0.9); if (jeu.max) await c.dire(T.avant, 'max-adulte');
      // Deux yeux s'ouvrent dans le papier
      c.camera(X, Y + 128, 1.55, 0.7); for (const p of [0, 1, 0]) { b.pose = p; son('papier'); await c.attendre(0.28); } b.pose = 2; await c.dire(T.intro[0], 'paquet'); b.pose = 3; await c.dire(T.intro[1], 'paquet'); b.pose = 0; if (jeu.max) await c.dire(T.max, 'max-adulte'); b.pose = 1; await c.attendre(0.35); b.pose = 2; b.tremble = true; await c.attendre(0.4); b.pose = 3; b.ey = 1.18; await c.dire(T.intro[2], 'paquet'); b.tremble = false; c.versus(T.nom, T.titre); son('gong'); son('grelots'); f.secousse(3, 400); await c.attendre(1.9); b.pose = 0;
    }).then(() => { Object.assign(b, { cache: false, tremble: false, x: X, y: Y + 172, z: 0, pose: 0 }); l.soigne(2); son('ramasse'); f.eclat(l.x, l.y, { n: 12, image: P.coeur, teinte: 0xff9aa8, z: 26 }); f.mot(l.x, l.y - 66, '+ ♥', 0xff9aa8); musique('paquet'); apaise(false); s.ennemis.push(b); b.lance(); jeu.max?.dit('boss', true); });
  },
  maj(s, jeu, dt) { const b = s.boss; if (!s.ennemis.includes(b)) { b.t += dt; b.anime(dt, jeu.lila); } majPage(s, jeu, dt); },
  // Appelé à chaque image, même pendant la scène : les anciens boss dansent.
  danse(s) { for (const q of s.amis || []) { const h = Math.abs(Math.sin(s.ta * 4.2 + q.k)) * 9; q.y = q.y0 - h - q.z; q.setScale(0.86, 0.86 * (h < 1.5 ? 0.94 : 1)); q.o.setAlpha(q.z > 60 ? 0 : 0.3); } },
  gagne(s, jeu, b) {
    const f = jeu.effets, l = jeu.lila, m = jeu.max, L = l.pantin, M = m?.pantin; s.data.gagne = s.data.nettoyee = true; s.ennemis = []; musique(null); son('bossMort'); f.arret(0.25); f.secousse(5, 700); l.inv = 99; jeu.ui.majBoss(b); for (let i = 0; i < 7; i++) jeu.time.delayedCall(i * 140, () => f.eclat(b.x + r(-50, 50), b.y, { n: 12, image: [P.papier, P.etoile], teinte: [0xe8304a, 0xffd24a, 0xffffff], z: r(20, 90), v: 130, haut: 120, vie: 1 }));
    jeu.time.delayedCall(1900, () => new Cine(jeu, 'paquet-fin').joue(async (c) => {
      c.anims.add((dt) => { b.t += dt; b.anime(dt, l); }); const X = s.ox + 257, Y = s.oy + 172; b.pose = 7; c.camera(X, Y - 40, 1.4, 0.9); await c.bouge(b, { x: X, y: Y }, 0.7); if (m) { m.x = X + 56; m.y = Y + 46; m.dir = 'haut'; c.marche(M, m.x, m.y, 0.9); } await c.marche(L, X - 14, Y + 34, 0.9); l.x = X - 14; l.y = Y + 34; L.regarde('haut'); M?.regarde('haut'); musique('tendre');
      await c.dire(T.fin[0], 'paquet'); await c.dire(T.fin[1], 'paquet'); L.expression('joie'); await c.dire(T.lila, 'lila-adulte'); b.pose = 0; await c.attendre(0.4); await c.dire(T.fin2, 'paquet');
      // Elle tire sur le ruban, tout doucement
      b.pose = 1; L.pose(4); son('papier'); for (let i = 0; i < 5; i++) { await c.bouge(b, { penche: i % 2 ? -0.8 : 0.8 }, 0.16); son('papier'); } b.penche = 0; L.pose(null); await c.attendre(0.4); son('ressort'); son('minuit'); b.ey = 1.16; f.secousse(3, 400); await c.bouge(b, { ouvre: 1 }, 0.5, 'Back.out'); const lum = s.garde(jeu.add.image(X, Y - 92, 'lueur').setTint(0xffe0a0).setBlendMode('ADD').setScale(1).setDepth(700).setAlpha(0.8)); c.bouge(lum, { scale: 7, alpha: 0.45 }, 1); f.eclat(X, Y, { n: 60, image: [P.etoile, P.papier, P.coeur], teinte: [0xffe08a, 0xff9aa8, 0xffffff, 0x9aee8a], z: 96, v: 190, haut: 180, vie: 1.6, profondeur: 1500 }); b.pose = 8; b.sansCouvercle = true; s.fete = true; await c.attendre(0.8); await c.dire(T.fin3, 'paquet-content');
      // Les anciens boss sortent faire la fête
      musique('noel'); apaise(true); c.camera(X, s.oy + 158, 1, 0.9); s.amis = ronde(s, jeu); for (const q of s.amis) { const x = q.x; q.x = X; q.z = 60; q.setVisible(false); q.o.setVisible(false); void (async () => { await c.attendre(q.k * 0.16); son('ressort'); q.setVisible(true); c.bouge(q, { x }, 0.7, 'Sine.out'); await c.bouge(q, { z: 130 }, 0.3, 'Quad.out'); await c.bouge(q, { z: 0 }, 0.4, 'Quad.in'); q.o.setVisible(true); son('neige'); })(); } await c.attendre(2.5);
      // Et tout au fond, le vrai cadeau
      c.camera(X, Y - 68, 1.4, 1); const p = s.garde(jeu.add.image(X, Y - 80, 'plaid').setOrigin(0.5, 1).setDepth(299).setScale(0.5)); son('objet'); p.setDepth(99 + 172); await c.bouge(p, { y: Y - 104, scale: 1 }, 0.9, 'Back.out'); p.setDepth(800); await c.bouge(p, { y: Y - 98 }, 0.3); if (m) await c.dire(T.max2, 'max-adulte'); L.regarde('droite'); M?.regarde('gauche'); L.expression('joie'); await c.dire(T.lila2, 'lila-adulte'); M?.expression('joie'); f.eclat(X + 20, Y + 40, { n: 9, image: P.coeur, teinte: [0xff9aa8, 0xffc0cc], z: 66, v: 34, haut: 40, grav: 6, vie: 1.5, profondeur: 1500 }); L.regarde('haut'); M?.regarde('haut'); await c.dire(T.fin4, 'paquet-content'); await c.bouge(p, { x: L.boite.x, y: L.boite.y - 20, scale: 0.5 }, 0.6, 'Cubic.inOut'); p.setVisible(false); son('cadeau'); c.bouge(lum, { alpha: 0 }, 0.6); c.camera(X, s.oy + 158, 1, 0.8); await c.attendre(0.8); L.expression('normal'); M?.expression('normal');
    }).then(() => {
      Object.assign(b, { pose: 8, sansCouvercle: true, faible: false, ouvre: 0, penche: 0 }); s.amis ??= ronde(s, jeu); s.amis.forEach((q, i) => { q.z = 0; q.setVisible(true).setX(s.ox + RONDE[i][1]); q.o.setVisible(true); }); s.fete = true; son('victoire'); apaise(true); musique('noel'); l.inv = 0; s.fermePortes(false); if (!partie.souvenirs.includes('souvenir-paquet')) { partie.souvenirs.push('souvenir-paquet'); sauve(); jeu.brandit('souvenir-paquet', ...TEXTES.souvenirs['souvenir-paquet'], () => jeu.max?.dit('victoire', true)); } else m?.dit('victoire', true); posePage(s, jeu, 240); jeu.ui.carte();
    }));
  },
  demonte(s) { s.boss.detruit(); },
};
