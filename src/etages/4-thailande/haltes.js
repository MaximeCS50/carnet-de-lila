// Les haltes de Bangkok : le petit restaurant de kra pao, la supérette glacée, et le jardin aux varans (salle secrète).
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { TEXTES } from '../../textes/textes.js';
import { partie } from '../../moteur/sauvegarde.js';
import { poseRegards, majRegards } from '../regards.js';
import { vapeur } from './ambiances.js';
const TK = TEXTES.kraprao, TS = TEXTES.superette, TV = TEXTES.varan, TABLE = [190, 238];

// On s'assoit, on commande toujours la même chose, et on repart en pleine forme.
export const kraprao = {
  monte(s, jeu) {
    const pose = (n, x, y, d = y) => s.garde(jeu.add.image(s.ox + x, s.oy + y, n).setOrigin(0.5, 1).setDepth(100 + d)); pose('meuble-table-krapao', TABLE[0], TABLE[1]); pose('meuble-tabouret-rouge', TABLE[0] - 58, TABLE[1] + 4, 214); pose('meuble-tabouret-bleu', TABLE[0] + 58, TABLE[1] + 4, 214);
    s.dame = s.garde(jeu.add.image(s.ox + 312, s.oy + 150, 'serveuse', 0).setOrigin(0.5, 1).setDepth(100 + 150)); s.solides.push({ x: s.ox + 300, y: s.oy + 136, l: 24, h: 14 }); s.rdv = { x: s.ox + TABLE[0], y: s.oy + TABLE[1] + 16 };
  },
  maj(s, jeu, dt) {
    if (Math.random() < dt * 3) vapeur(s, jeu, TABLE[0] + (Math.random() < 0.5 ? -24 : 22), TABLE[1] - 44, { taille: 0.45, profondeur: 100 + TABLE[1] + 1 }); if (jeu.mode === 'jeu') s.dame.setFrame(Math.hypot(jeu.lila.x - s.dame.x, jeu.lila.y - s.dame.y) < 64 ? 1 : 0);
    if (s.data.fait || jeu.mode !== 'jeu' || Math.hypot(jeu.lila.x - s.rdv.x, (jeu.lila.y - s.rdv.y) * 1.3) > 58) return; s.data.fait = true;
    new Cine(jeu, 'kraprao').joue((c) => mange(c, s, jeu)).then(() => { const l = jeu.lila; l.soigne(20); son('ramasse'); jeu.effets.eclat(l.x, l.y, { n: 12, image: P.coeur, teinte: 0xff9aa8, z: 26 }); jeu.effets.mot(l.x, l.y - 66, TK.effet, 0xff9aa8); s.lache(partie.souvenirs.includes('souvenir-recette') ? 'doudou' : 'souvenir-recette', s.ox + 270, s.oy + 200); });
  },
};
async function mange(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, X = s.ox + TABLE[0], Y = s.oy + TABLE[1]; let assis = false; c.anims.add((dt) => { if (assis) L.anime(dt, 0); });
  c.camera(X + 20, Y - 40, 1.45, 0.9); const deux = [c.marche(L, X - 58, Y - 4, 0.7)]; if (m) { m.x = X + 58; m.y = Y - 4; m.dir = 'gauche'; deux.push(c.marche(m.pantin, m.x, m.y, 0.8)); } await Promise.all(deux); l.x = X - 58; l.y = Y - 4; L.regarde('droite'); m?.pantin.regarde('gauche'); assis = true; L.boite.setDepth(100 + 236); m?.pantin.boite.setDepth(100 + 236); await c.attendre(0.3);
  await c.bouge(s.dame, { x: s.ox + 270, y: s.oy + 176 }, 0.8); s.dame.setDepth(100 + 176).setFrame(1); await c.dire(TK.serveuse, 'serveuse'); if (m) { await c.dire(TK.max1, 'max-adulte'); await c.dire(TK.lila1, 'lila-adulte'); await c.dire(TK.max2, 'max-adulte'); } for (let i = 0; i < 2; i++) { son('miam'); L.expression('joie'); m?.pantin.expression('joie'); await c.attendre(0.45); } L.expression('normal'); m?.pantin.expression('normal'); await c.dire(TK.lila2, 'lila-adulte'); son('cadeau'); await c.attendre(0.3);
  assis = false; await c.bouge(L.boite, { y: Y + 18 }, 0.4); l.y = Y + 18; c.bouge(s.dame, { x: s.ox + 312, y: s.oy + 150 }, 0.8); s.dame.setDepth(100 + 150);
}

// La supérette : on y entre pour la clim, on en sort avec neuf articles.
const RAYONS = { frigos: [134, 24, 134, 118, 30], chips: [304, 26, 304, 118, 28], toasts: [399, 40, 392, 118, 24], caisse: [463, 46, 458, 120, 24] };
export const superette = {
  monte(s, jeu) { poseRegards(s, jeu, RAYONS); if (!s.data.ding) { s.data.ding = true; jeu.time.delayedCall(500, () => son('ascenseur')); s.lache(partie.souvenirs.includes('souvenir-elephant') ? 'coeur' : 'souvenir-elephant', s.ox + 460, s.oy + 150, false); s.lache('coeur', s.ox + 60, s.oy + 250, false); } },
  maj(s, jeu, dt) { const n = majRegards(s, jeu, dt, TS, { frigos: 'givre', chips: 'cadeau', toasts: 'miam' }); if (n === 'frigos') jeu.effets.eclat(jeu.lila.x, jeu.lila.y - 30, { n: 16, image: P.etoile, teinte: 0xc8f8ff, z: 30, v: 60, vie: 1 }); if (n === 'toasts') jeu.lila.soigne(2); },
};

// Le jardin secret : un énorme varan, des pédalos-cygnes et des lucioles.
export const jardinVaran = {
  fond: 'jardin-varan',
  monte(s, jeu) {
    s.varan = s.garde(jeu.add.image(s.ox + 336, s.oy + 184, 'varan', 0).setOrigin(0.5, 1).setDepth(100 + 184)); poseRegards(s, jeu, { varan: [372, 126, 336, 194, 36], cygnes: [120, 56, 120, 116, 28], lotus: [232, 74, 232, 116, 26] });
    if (s.data.rempli) return; s.data.rempli = true; const x = s.ox + 200, y = s.oy + 236; s.lache('coeur', x - 40, y, false); s.lache('doudou', x, y + 6, false); s.lache('doudou', x + 40, y, false);
  },
  maj(s, jeu, dt) { majRegards(s, jeu, dt, TV, { varan: 'miam', cygnes: 'eau', lotus: 'tinte' }); const pres = Math.hypot(jeu.lila.x - s.varan.x, jeu.lila.y - s.varan.y) < 70, t = s.ta % 4; s.varan.setFrame(pres ? 2 : t > 3.2 && t < 3.5 ? 1 : 0).setFlipX(jeu.lila.x < s.varan.x - 10); if (pres && Math.random() < dt * 2) jeu.effets.eclat(s.varan.x + (s.varan.flipX ? -44 : 44), s.varan.y, { n: 1, image: P.coeur, teinte: 0xff9aa8, z: 34, v: 10, haut: 26, grav: -2, vie: 1.1, taille: 0.7 }); },
};
