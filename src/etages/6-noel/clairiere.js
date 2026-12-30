// La clairière du sapin géant : le Grand Paquet tombe du ciel, un cœur est offert, puis le combat… et il s'ouvre enfin.
// C'est la fin du jeu : pas de page vers un autre chapitre. Le plaid, un coup de neige, et on est dans le salon (voir ../fin.js).
import { Paquet } from '../../boss/paquet.js';
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique, apaise } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { partie, sauve } from '../../moteur/sauvegarde.js';
import { amene, danse, retour, photo } from './retour.js';
const T = TEXTES.paquet, r = (a, b) => a + Math.random() * (b - a);

export const clairiere = {
  fond: 'clairiere', boss: true, sansNord: true,
  monte(s, jeu) { const b = s.boss = new Paquet(jeu, s); b.cache = true; },
  entre(s, jeu) {
    // La page a été fermée juste après le combat : on reprend ici
    if (partie.victoire) { s.fermePortes(true); Object.assign(s.boss, { cache: false, mort: true, phase: 5, x: s.ox + 257, y: s.oy + 172, z: 0 }); fete(s, jeu); return; }
    s.fermePortes(true); musique(null); const b = s.boss, l = jeu.lila, f = jeu.effets, X = s.ox + 257, Y = s.oy; new Cine(jeu, 'paquet').joue(async (c) => {
      c.anims.add((dt) => { b.t += dt; b.anime(dt, l); }); await c.attendre(0.6); c.camera(X, Y + 130, 1.3, 0.9); jeu.max?.pantin.regarde('haut'); l.pantin.regarde('haut'); await c.attendre(0.4); son('fusee');
      // Il tombe du ciel, et s'enfonce dans la neige
      Object.assign(b, { cache: false, z: 260, x: X, y: Y + 172, pose: 1 }); await c.bouge(b, { z: 0 }, 0.75, 'Quad.in'); b.ex = 1.3; b.ey = 0.6; son('impact'); f.secousse(6, 520); f.eclat(X, b.y, { n: 46, image: [P.fumee, P.rond], teinte: [0xffffff, 0xcfe6fa], z: 4, v: 210, haut: 110, vie: 1, profondeur: 1500 }); f.anneau(X, b.y, 110, 0xffffff, 0.6); await c.attendre(0.9); if (jeu.max) await c.dire(T.avant, 'max-adulte');
      // Deux yeux s'ouvrent dans le papier
      c.camera(X, Y + 128, 1.55, 0.7); for (const p of [0, 1, 0]) { b.pose = p; son('papier'); await c.attendre(0.28); } b.pose = 2; await c.dire(T.intro[0], 'paquet'); b.pose = 3; await c.dire(T.intro[1], 'paquet'); b.pose = 0; if (jeu.max) await c.dire(T.max, 'max-adulte'); b.pose = 1; await c.attendre(0.35); b.pose = 2; b.tremble = true; await c.attendre(0.4); b.pose = 3; b.ey = 1.18; await c.dire(T.intro[2], 'paquet'); b.tremble = false; c.versus(T.nom, T.titre); son('gong'); son('grelots'); f.secousse(3, 400); await c.attendre(1.9); b.pose = 0;
    }).then(() => { Object.assign(b, { cache: false, tremble: false, x: X, y: Y + 172, z: 0, pose: 0 }); l.soigne(2); son('ramasse'); f.eclat(l.x, l.y, { n: 12, image: P.coeur, teinte: 0xff9aa8, z: 26 }); f.mot(l.x, l.y - 66, '+ ♥', 0xff9aa8); musique('paquet'); apaise(false); s.ennemis.push(b); b.lance(); jeu.max?.dit('boss', true); });
  },
  maj(s, jeu, dt) { const b = s.boss; if (!s.ennemis.includes(b)) { b.t += dt; b.anime(dt, jeu.lila); } },
  danse,
  gagne(s, jeu, b) {
    const f = jeu.effets, l = jeu.lila; s.data.gagne = s.data.nettoyee = true; partie.victoire = 1; sauve(); s.ennemis = []; musique(null); son('bossMort'); f.arret(0.25); f.secousse(5, 700); l.inv = 99; jeu.ui.majBoss(b); for (let i = 0; i < 7; i++) jeu.time.delayedCall(i * 140, () => f.eclat(b.x + r(-50, 50), b.y, { n: 12, image: [P.papier, P.etoile], teinte: [0xe8304a, 0xffd24a, 0xffffff], z: r(20, 90), v: 130, haut: 120, vie: 1 }));
    jeu.time.delayedCall(1900, () => fete(s, jeu));
  },
  demonte(s) { s.boss.detruit(); },
};

// La fête, le plaid, puis la maison
function fete(s, jeu) {
  const f = jeu.effets, l = jeu.lila, m = jeu.max, L = l.pantin, M = m?.pantin, b = s.boss, blanc = jeu.add.rectangle(s.ox - 2500, s.oy - 2000, 5600, 4400, 0xf4faff, 0).setOrigin(0).setDepth(5000); l.inv = 99;
  new Cine(jeu, 'paquet-fin').joue(async (c) => {
    c.anims.add((dt) => { b.t += dt; b.anime(dt, l); }); const X = s.ox + 257, Y = s.oy + 172; b.pose = 7; c.camera(X, Y - 20, 1.35, 0.9); await c.bouge(b, { x: X, y: Y }, 0.7); if (m) { m.x = X + 56; m.y = Y + 46; m.dir = 'haut'; c.marche(M, m.x, m.y, 0.9); } await c.marche(L, X - 14, Y + 34, 0.9); l.x = X - 14; l.y = Y + 34; L.regarde('haut'); M?.regarde('haut'); musique('tendre');
    await c.dire(T.fin[0], 'paquet'); await c.dire(T.fin[1], 'paquet'); L.expression('joie'); await c.dire(T.lila, 'lila-adulte'); b.pose = 0; await c.attendre(0.4); await c.dire(T.fin2, 'paquet');
    // Elle tire sur le ruban, tout doucement
    b.pose = 1; L.pose(4); son('papier'); for (let i = 0; i < 5; i++) { await c.bouge(b, { penche: i % 2 ? -0.8 : 0.8 }, 0.16); son('papier'); } b.penche = 0; L.pose(null); await c.attendre(0.4); son('ressort'); son('minuit'); b.ey = 1.16; f.secousse(3, 400); await c.bouge(b, { ouvre: 1 }, 0.5, 'Back.out'); const lum = s.garde(jeu.add.image(X, Y - 92, 'lueur').setTint(0xffe0a0).setBlendMode('ADD').setScale(1).setDepth(700).setAlpha(0.8)); c.bouge(lum, { scale: 7, alpha: 0.45 }, 1); f.eclat(X, Y, { n: 60, image: [P.etoile, P.papier, P.coeur], teinte: [0xffe08a, 0xff9aa8, 0xffffff, 0x9aee8a], z: 96, v: 190, haut: 180, vie: 1.6, profondeur: 1500 }); b.pose = 8; b.sansCouvercle = true; s.fete = true; await c.attendre(0.8); await c.dire(T.fin3, 'paquet-content');
    // Les anciens boss reviennent un par un, puis la photo de famille
    musique('noel'); apaise(true); s.amis = amene(s, jeu, false); const nous = [L, M].filter(Boolean); await retour(c, s, jeu, X, Y, nous); await photo(c, s, jeu, nous); if (souvenirPhoto() && !c.saute) { son('objet'); const im = s.garde(jeu.add.image(L.boite.x, L.boite.y - 62, 'souvenir-paquet').setOrigin(0.5, 1).setDepth(3000).setScale(0)); L.pose(4); f.mot(L.boite.x, L.boite.y - 98, TEXTES.souvenirs['souvenir-paquet'][0]); await c.bouge(im, { scale: 1 }, 0.3, 'Back.out'); await c.attendre(1); c.bouge(im, { scale: 0 }, 0.2).then(() => im.setVisible(false)); L.pose(null); } await Promise.all([c.marche(L, X - 14, Y + 34, 0.6), M && c.marche(M, X + 16, Y + 38, 0.6)]); L.regarde('haut'); M?.regarde('haut');
    // Et tout au fond, le vrai cadeau
    musique('tendre'); await c.dire(T.fond, 'paquet-content'); c.camera(X, Y - 34, 1.25, 1); const p = s.garde(jeu.add.image(X, Y - 80, 'plaid').setOrigin(0.5, 1).setDepth(299).setScale(0.5)); son('objet'); p.setDepth(99 + 172); await c.bouge(p, { y: Y - 104, scale: 1 }, 0.9, 'Back.out'); p.setDepth(800); await c.bouge(p, { y: Y - 98 }, 0.3); if (m) await c.dire(T.max2, 'max-adulte'); L.regarde('droite'); M?.regarde('gauche'); L.expression('joie'); await c.dire(T.lila2, 'lila-adulte'); M?.expression('joie'); f.eclat(X + 20, Y + 40, { n: 9, image: P.coeur, teinte: [0xff9aa8, 0xffc0cc], z: 66, v: 34, haut: 40, grav: 6, vie: 1.5, profondeur: 1500 }); L.regarde('haut'); M?.regarde('haut'); await c.dire(T.fin4, 'paquet-content'); 
    // Le plaid sur les épaules, un coup de neige… et tout devient blanc : la suite se passe dans le salon (fin.js)
    L.regarde('bas').expression('joie'); M?.regarde('bas').expression('normal'); c.bouge(lum, { alpha: 0 }, 0.8); c.camera(X, Y, 1.5, 0.9); await c.bouge(p, { x: X + 1, y: Y - 40 }, 0.35, 'Sine.inOut'); await c.bouge(p, { y: Y + 41, scale: 0.84 }, 0.35, 'Quad.in'); son('cadeau'); f.eclat(X, Y + 38, { n: 8, image: P.coeur, teinte: [0xff9aa8, 0xffc0cc], z: 50, v: 40, haut: 40, grav: 6, vie: 1.3, profondeur: 1500 }); if (m) await c.dire(T.rentre1, 'max-adulte'); L.regarde('droite', 'bas'); M?.regarde('gauche', 'bas'); await c.dire(T.rentre2, 'lila-adulte'); M?.expression('joie');
    let neige = 30; c.anims.add((dt) => { for (let n = neige * dt; n > Math.random(); n--) f.eclat(s.ox + 40 + Math.random() * 436, s.oy + 60 + Math.random() * 210, { n: 1, image: P.rond, teinte: 0xffffff, z: 60 + Math.random() * 90, v: 90, haut: 6, grav: 14, vie: 1.8, taille: 0.3 + Math.random() * 0.6, profondeur: 2500 }); }); musique('feerie'); son('souffle'); son('givre'); f.secousse(1.4, 1500); neige = 120; c.camera(X, Y - 10, 2.1, 1.9); await c.attendre(0.7); son('minuit'); await c.bouge(blanc, { fillAlpha: 1 }, 1.1, 'Quad.in');
  }).then(() => { blanc.setFillStyle(0xf4faff, 1); jeu.ui.bandes(true); souvenirPhoto(); jeu.finEtage(true); });
}
const souvenirPhoto = () => { if (partie.souvenirs.includes('souvenir-paquet')) return false; partie.souvenirs.push('souvenir-paquet'); sauve(); return true; };
