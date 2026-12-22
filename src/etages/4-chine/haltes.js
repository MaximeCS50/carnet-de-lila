// Les haltes du voyage : la maison de thé, le marché de nuit et la grotte aux lumières (salle secrète).
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { TEXTES } from '../../textes/textes.js';
import { partie } from '../../moteur/sauvegarde.js';
import { poseRegards, majRegards } from '../regards.js';
import { vapeur } from './ambiances.js';
const TH = TEXTES.maisonThe, TM = TEXTES.marche, TABLE = [200, 240];
// Les étals : [x, y de l'étincelle, x, y où se placer, distance]
const ETALS = { pandas: [76, 40, 76, 116, 26], eventails: [162, 44, 162, 116, 26], lampions: [354, 40, 354, 116, 26], cerfsvolants: [438, 40, 438, 116, 26] };

// On s'assoit, on boit, Max se brûle, et on repart en pleine forme.
export const maisonThe = {
  monte(s, jeu) {
    const pose = (n, x, y, d = y) => s.garde(jeu.add.image(s.ox + x, s.oy + y, `meuble-${n}`).setOrigin(0.5, 1).setDepth(100 + d)); s.table = pose('table-the', TABLE[0], TABLE[1]); pose('coussin-the', TABLE[0] - 56, TABLE[1] + 2, 214); pose('coussin-the', TABLE[0] + 56, TABLE[1] + 2, 214); pose('paravent', 434, 272); s.solides.push({ x: s.ox + 394, y: s.oy + 254, l: 80, h: 16 });
    s.rdv = { x: s.ox + TABLE[0], y: s.oy + TABLE[1] + 16 };
  },
  maj(s, jeu, dt) {
    if (Math.random() < dt * 3) vapeur(s, jeu, TABLE[0] - 2, TABLE[1] - 34, { taille: 0.45, profondeur: 100 + TABLE[1] + 1 });
    if (s.data.fait || jeu.mode !== 'jeu' || Math.hypot(jeu.lila.x - s.rdv.x, (jeu.lila.y - s.rdv.y) * 1.3) > 58) return; s.data.fait = true; new Cine(jeu, 'the').joue((c) => goute(c, s, jeu)).then(() => { jeu.lila.soigne(20); son('ramasse'); jeu.effets.eclat(jeu.lila.x, jeu.lila.y, { n: 12, image: P.coeur, teinte: 0xff9aa8, z: 26 }); jeu.effets.mot(jeu.lila.x, jeu.lila.y - 66, TH.effet, 0xff9aa8); });
  },
};
async function goute(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, X = s.ox + TABLE[0], Y = s.oy + TABLE[1], f = jeu.effets; c.anims.add((dt) => { if (assis) { L.anime(dt, 0); } }); let assis = false;
  c.camera(X, Y - 34, 1.5, 0.9); const deux = [c.marche(L, X - 56, Y - 2, 0.7)]; if (m) { m.x = X + 56; m.y = Y - 2; m.dir = 'gauche'; deux.push(c.marche(m.pantin, m.x, m.y, 0.8)); } await Promise.all(deux); l.x = X - 56; l.y = Y - 2; L.regarde('droite'); m?.pantin.regarde('gauche'); assis = true; L.boite.setDepth(100 + 238); m?.pantin.boite.setDepth(100 + 238); await c.attendre(0.4);
  if (!m) { son('gorgee'); await c.attendre(0.8); assis = false; return; } await c.dire(TH.max1, 'max-adulte'); await c.dire(TH.lila1, 'lila-adulte'); son('gorgee'); await c.attendre(0.7); m.pantin.expression('mal'); son('pschit'); f.secousse(1.4, 200); for (const k of [-1, 1]) f.eclat(m.x + k * 16, m.y - 30, { n: 5, image: P.fumee, teinte: 0xffffff, z: 6, v: 26, haut: 40, grav: 0, vie: 0.9, taille: 0.6, profondeur: 500 }); await c.attendre(0.5); await c.dire(TH.max2, 'max-adulte'); L.expression('joie'); await c.attendre(0.7); L.expression('normal'); m.pantin.expression('normal'); assis = false; await c.bouge(L.boite, { y: Y + 18 }, 0.4); l.y = Y + 18;
}

export const marcheNuit = {
  monte(s, jeu) { poseRegards(s, jeu, ETALS); if (!s.data.lampion) { s.data.lampion = true; s.lache(partie.souvenirs.includes('souvenir-lampion') ? 'coeur' : 'souvenir-lampion', s.ox + 354, s.oy + 132, false); } },
  maj(s, jeu, dt) { majRegards(s, jeu, dt, TM); },
};

export const grotte = {
  fond: 'grotte',
  monte(s, jeu) { if (s.data.rempli) return; s.data.rempli = true; const x = s.ox + 257, y = s.oy + 200; s.lache(partie.souvenirs.includes('souvenir-cristal') ? 'doudou' : 'souvenir-cristal', x, y, false); s.lache('coeur', x - 46, y + 6, false); s.lache('doudou', x + 46, y + 6, false); void jeu; },
};
