// La marmite géante : le Poulet en surgit, un cœur est offert, puis le combat, le verre de lait et le feu d'artifice.
import { Poulet } from '../../boss/poulet.js';
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique, apaise } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { posePage, majPage } from '../suite.js';
const T = TEXTES.poulet, au = (a) => a[(Math.random() * a.length) | 0], r = (a, b) => a + Math.random() * (b - a);

export const marmite = {
  fond: 'marmite', boss: true, sansNord: true,
  monte(s, jeu) { const b = s.boss = new Poulet(jeu, s); if (s.data.gagne) { b.mort = b.calme = true; b.pose = 11; b.x = s.ox + 257; b.y = s.oy + 158; s.fete = true; posePage(s, jeu, 236); } else { b.cache = b.froid = true; } },
  entre(s, jeu) {
    if (s.data.gagne) return; s.fermePortes(true); musique(null); const b = s.boss, l = jeu.lila, f = jeu.effets, X = s.ox + 257, Y = s.oy; new Cine(jeu, 'poulet').joue(async (c) => {
      c.anims.add((dt) => { b.t += dt; b.anime(dt, l); }); await c.attendre(0.7); c.camera(X, Y + 96, 1.55, 1); son('bouillon'); await c.attendre(0.9); if (jeu.max) await c.dire(T.avant, 'max-adulte');
      // Une crête dépasse du bouillon… puis deux yeux
      Object.assign(b, { cache: false, sansOmbre: true, prof: 1.65, x: X, y: Y + 204, face: -1 }); const trempe = () => b.im.setCrop(0, 0, 180, Math.max(0, Y + 202 - b.y)); c.anims.add(trempe); son('bouillon'); f.secousse(1, 500); await c.bouge(b, { y: Y + 162 }, 0.8); await c.attendre(0.5); son('bouillon'); await c.bouge(b, { y: Y + 126 }, 0.7); await c.attendre(0.3); b.face = 1; await c.attendre(0.45); b.face = -1; await c.attendre(0.4); await c.dire(T.intro[0], 'poulet');
      // Il bondit hors de la marmite
      c.anims.delete(trempe); b.im.setCrop(); son('geyser'); son('impact'); f.secousse(5, 420); f.eclat(X, Y + 120, { n: 40, image: [P.goutte, P.carre], teinte: [0xff5a2c, 0xffb04a, 0xe8301c], z: 66, v: 190, haut: 150, vie: 1, profondeur: 1500 }); Object.assign(b, { prof: undefined, sansOmbre: false, pose: 6, y: Y + 118, z: 40 }); await c.bouge(b, { z: 108, y: Y + 146 }, 0.34, 'Quad.out'); await c.bouge(b, { z: 0, y: Y + 176 }, 0.3, 'Quad.in'); b.pose = 5; b.ex = 1.3; b.ey = 0.66; son('impact'); son('gong'); f.secousse(6, 480); f.anneau(b.x, b.y, 90, 0xffb04a, 0.5); await c.attendre(0.4);
      c.camera(X, Y + 128, 1.5, 0.5); b.pose = 9; b.froid = false; b.ey = 1.16; son('cocorico'); son('feu'); f.eclat(b.x, b.y, { n: 24, image: P.carre, teinte: [0xffd84a, 0xff7a2c, 0xff3a1c], z: 90, v: 130, haut: 90, vie: 0.9 }); await c.attendre(1.3); b.pose = 0; await c.dire(T.intro[1], 'poulet'); if (jeu.max) await c.dire(T.max, 'max-adulte'); b.pose = 3; await c.dire(T.intro[2], 'poulet'); b.pose = 9; jeu.ui.versus(T.nom, T.titre); son('gong'); son('cocorico'); f.secousse(3, 400); await c.attendre(1.9); b.pose = 0;
    }).then(() => { Object.assign(b, { cache: false, froid: false, prof: undefined, sansOmbre: false, x: X, y: Y + 176, z: 0, pose: 0 }); b.im.setCrop(); l.soigne(2); son('ramasse'); f.eclat(l.x, l.y, { n: 12, image: P.coeur, teinte: 0xff9aa8, z: 26 }); f.mot(l.x, l.y - 66, '+ ♥', 0xff9aa8); musique('poulet'); apaise(false); s.ennemis.push(b); b.lance(); jeu.max?.dit('boss', true); });
  },
  maj(s, jeu, dt) { const b = s.boss; if (!s.ennemis.includes(b)) { b.t += dt; b.anime(dt, jeu.lila); if (s.data.gagne && Math.floor(b.t * 0.5) % 4 === 3) b.y = s.oy + 158 - Math.abs(Math.sin(b.t * 6)) * 5; } majPage(s, jeu, dt); },
  gagne(s, jeu, b) {
    const f = jeu.effets, l = jeu.lila, m = jeu.max; s.data.gagne = s.data.nettoyee = true; s.ennemis = []; s.ramassables.filter((q) => q.type === 'lait').forEach((q) => { q.im.destroy(); q.om.destroy(); }); s.ramassables = s.ramassables.filter((q) => q.type !== 'lait'); musique(null); son('bossMort'); f.arret(0.25); f.secousse(5, 700); l.inv = 99; jeu.ui.majBoss(b); for (let i = 0; i < 7; i++) jeu.time.delayedCall(i * 140, () => f.eclat(b.x + r(-40, 40), b.y, { n: 14, image: [P.papier, P.fumee, P.etoile], teinte: [0xff5a3c, 0xffb04a, 0xffd84a], z: r(20, 80), v: 130, haut: 120, vie: 1 }));
    jeu.time.delayedCall(1900, () => new Cine(jeu, 'poulet-fin').joue(async (c) => {
      c.anims.add((dt) => { b.t += dt; b.anime(dt, l); }); b.froid = true; const k = b.x > s.ox + 257 ? -1 : 1, x = b.x + k * 84, y = Math.min(s.oy + 262, b.y + 8); b.face = k; c.camera(Math.max(s.ox + 225, Math.min(s.ox + 289, b.x + k * 30)), Math.min(s.oy + 206, b.y - 46), 1.45, 0.8); // la caméra reste dans la salle
      await c.dire(T.fin[0], 'poulet'); if (m) { m.x = x + k * 38; m.y = y; m.dir = k > 0 ? 'gauche' : 'droite'; c.marche(m.pantin, m.x, m.y, 0.8); } await c.marche(l.pantin, x, y, 0.75); l.x = x; l.y = y; l.pantin.regarde(k > 0 ? 'gauche' : 'droite');
      // Lila lui tend un verre de lait
      const v = s.garde(jeu.add.image(x - k * 20, y - 26, 'verre-lait', 0).setDepth(2000).setScale(0)); son('cadeau'); await c.bouge(v, { scale: 0.8 }, 0.25, 'Back.out'); await c.dire(T.lila, 'lila-adulte'); v.setVisible(false); b.pose = 10; b.faible = false; for (let i = 0; i < 3; i++) { son('gorgee'); b.ey = 1.08; await c.attendre(0.6); }
      // La vapeur l'entoure : il redevient tout blanc et tout calme
      son('pschit'); f.eclat(b.x, b.y, { n: 34, image: P.fumee, teinte: [0xffffff, 0xe8f0ff], z: 50, v: 70, haut: 40, grav: -8, vie: 1.4, taille: 1.2, profondeur: 1500 }); for (const q of [110, 70]) f.anneau(b.x, b.y - 6, q, 0xffffff, 0.6); await c.attendre(0.35); b.calme = true; b.pose = 11; son('coupDeFoudre'); f.eclat(b.x, b.y, { n: 16, image: [P.papier, P.coeur], teinte: [0xffffff, 0xffc0cc], z: 60, v: 80, haut: 70, vie: 1.2 }); await c.attendre(1); await c.dire(T.fin[1], 'poulet-calme'); await c.dire(T.fin[2], 'poulet-calme'); b.pose = 0; await c.dire(T.fin[3], 'poulet-calme'); b.pose = 11;
      // Le ciel de Chongqing s'illumine
      s.fete = true; c.camera(s.ox + 257, s.oy + 136, 1, 1.4); musique('voyage'); apaise(true); await c.attendre(1.7); l.pantin.regarde('haut'); m?.pantin.regarde('haut'); await c.attendre(2.2); if (m) { l.pantin.regarde(k > 0 ? 'droite' : 'gauche'); m.pantin.regarde(k > 0 ? 'gauche' : 'droite'); await c.dire(T.max2, 'max-adulte'); l.pantin.expression('joie'); await c.dire(T.lila2, 'lila-adulte'); l.pantin.expression('normal'); }
    }).then(() => { Object.assign(b, { calme: true, pose: 11, faible: false }); s.fete = true; son('victoire'); apaise(true); musique('voyage'); l.inv = 0; s.fermePortes(false); s.lache('coeur', s.ox + 200, s.oy + 256); s.lache('coeur', s.ox + 314, s.oy + 256); posePage(s, jeu, 236); m?.dit('victoire', true); jeu.ui.carte(); }));
  },
  demonte(s) { s.boss.detruit(); },
};

// Le feu d'artifice : une fusée monte, puis s'ouvre en fleur, en couronne ou en cœur au-dessus des toits.
const COULEURS = [[0xff6a8a, 0xffd0d8], [0xffc83a, 0xfff6c0], [0x5ae8ff, 0xdcffff], [0xb48aff, 0xf0e0ff], [0x7dffa0, 0xe8ffe8], [0xff8a4a, 0xffe0b0]];
function etincelles() { // la direction de chaque étincelle, selon la forme tirée au sort
  const d = Math.random(), p = []; if (d < 0.34) for (let i = 0; i < 34; i++) { const a = (i / 34) * Math.PI * 2; p.push([(16 * Math.sin(a) ** 3) / 15, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 15]); } else for (const [n, q] of d < 0.6 ? [[26, 1]] : [[26, 1], [18, 0.68], [9, 0.34]]) for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + q; p.push([Math.cos(a) * q, Math.sin(a) * q]); } return p;
}
export function feuArtifice(s, jeu, dt) {
  if (!s.fete) return; const g = s.cielFeu ??= s.garde(jeu.add.graphics().setDepth(0.6).setBlendMode('ADD')); s.fusees ??= []; s.fusee = (s.fusee ?? 0.1) - dt; g.clear(); const point = (x, y, q, c, a) => { if (x > 30 && x < 484 && y > 10 && a > 0) g.fillStyle(c, a).fillRect(s.ox + Math.round(x - q / 2), s.oy + Math.round(y - q / 2), q, q); };
  if (s.fusee <= 0) { s.fusee = Math.random() < 0.3 ? 0.18 : r(0.5, 1); const x = Math.random() < 0.5 ? r(66, 176) : r(338, 448); s.fusees.push({ x, y: 96, haut: r(32, 58), t: 0, c: au(COULEURS), R: r(36, 54) }); if (Math.random() < 0.6) son('fusee'); }
  for (const q of [...s.fusees]) {
    if (!q.p) { q.y -= 105 * dt; for (let i = 0; i < 6; i++) point(q.x + Math.sin(q.y * 0.5 + i), q.y + i * 3, 2, 0xffe9b0, 0.9 - i * 0.14); if (q.y > q.haut) continue; q.p = etincelles(); son('petard'); const l = s.garde(jeu.add.image(s.ox + q.x, s.oy + q.y, 'lueur').setTint(q.c[0]).setBlendMode('ADD').setDepth(0.5).setScale(1).setAlpha(0.75)), sol = s.garde(jeu.add.image(s.ox + q.x, s.oy + 206, 'lueur').setTint(q.c[0]).setBlendMode('ADD').setDepth(2.6).setScale(4.6, 2.2).setAlpha(0.2)); jeu.tweens.add({ targets: l, scale: 2.6, alpha: 0, duration: 800, ease: 'Cubic.out', onComplete: () => l.destroy() }); jeu.tweens.add({ targets: sol, alpha: 0, duration: 900, onComplete: () => sol.destroy() }); }
    q.t += dt; const k = q.t / 1.9; if (k >= 1) { s.fusees.splice(s.fusees.indexOf(q), 1); continue; }
    for (let e = 6; e >= 0; e--) { const u = Math.max(0, k - e * 0.026), R = q.R * (1 - (1 - u) ** 3.4), a = (1 - k ** 3) * (1 - e * 0.13) * (k > 0.6 && Math.random() < 0.35 ? 0.2 : 1); for (const [dx, dy] of q.p) point(q.x + dx * R, q.y + dy * R + u * u * 16, e ? 2 : 3, k < 0.1 ? 0xffffff : !e && k < 0.35 ? q.c[1] : q.c[0], a); }
  }
}
