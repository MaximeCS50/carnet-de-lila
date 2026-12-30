// Le début du dernier chapitre : notre salon décoré. Lila secoue une boule à neige… et on tombe dedans.
// Pour ajouter une chose à regarder : une ligne dans CHOSES (sa place), et sa phrase dans textes.js, partie « noel ».
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { poseRegards, majRegards, resteARegarder } from '../regards.js';
const T = TEXTES.noel, POUF = [110, 187];
// nom : [x, y de l'étincelle, x, y où se placer, distance]
const CHOSES = { calendrier: [74, 34, 108, 154, 24], sapin: [166, 92, 176, 196, 24], tele: [397, 226, 397, 246, 26], chocolats: [324, 176, 324, 236, 26], plaid: [438, 160, 392, 208, 24] };

export const depart = {
  fond: 'salon-noel', sans: ['gauche', 'haut', 'bas'], sansSecret: true, porteY: 234, debut: [262, 246],
  solides: [[54, 118, 64, 22], [120, 114, 22, 12], [134, 160, 66, 18], [206, 96, 272, 58], [402, 150, 76, 54], [228, 176, 24, 12], [282, 192, 84, 18], [314, 262, 164, 20], [36, 150, 46, 88], [84, 186, 52, 24]],
  monte(s, jeu) {
    const pose = (n, x, y, i = 0) => s.garde(jeu.add.image(s.ox + x, s.oy + y, n, i).setOrigin(0.5, 1).setDepth(100 + y)); pose('table', 324, 214); pose('meuble-tele', 397, 281); pose('meuble-plante-salon', 240, 190); pose('meuble-sapin-sans-boule', 166, 178); pose('meuble-bol-chocolats', 306, 197).setDepth(315); s.globe = pose('meuble-boule-neige', ...POUF).setDepth(100 + 211); poseRegards(s, jeu, CHOSES);
    if (s.data.fait) return; s.caches = s.portes; for (const o of Object.values(s.portes)) o.im.setVisible(false); s.portes = {}; // pas encore de passage : il faut secouer la boule
    s.rdv = { x: s.ox + 152, y: s.oy + 216 }; s.eclat = s.garde(jeu.add.image(s.ox + POUF[0], s.oy + POUF[1] - 60, 'particules', P.etoile).setTint(0x9ae0ff).setDepth(900)); jeu.tweens.add({ targets: s.eclat, scale: { from: 0.8, to: 1.7 }, angle: 90, yoyo: true, repeat: -1, duration: 700, ease: 'Sine.inOut' });
  },
  entre(s, jeu) { if (s.data.dit) return; s.data.dit = true; jeu.time.delayedCall(2700, () => { if (jeu.salle === s && jeu.mode === 'jeu') jeu.ui.dire(T.debut, null, null, 3.4); }); jeu.time.delayedCall(6500, () => { if (jeu.salle === s && jeu.mode === 'jeu' && !s.data.vus.length) jeu.max?.raconte(T.bienvenue, 4); }); },
  maj(s, jeu, dt) {
    if (majRegards(s, jeu, dt, T, { tele: 'sort', chocolats: 'miam', sapin: 'grelots' }) && !resteARegarder(s)) jeu.time.delayedCall(1200, () => { if (jeu.salle === s) s.lache('doudou', s.ox + 226, s.oy + 236); });
    if (s.data.fait || jeu.mode !== 'jeu' || Math.hypot(jeu.lila.x - s.rdv.x, jeu.lila.y - s.rdv.y) > 24) return; s.data.fait = s.data.nettoyee = true; jeu.tweens.killTweensOf(s.eclat); s.eclat.setVisible(false);
    const blanc = jeu.add.rectangle(s.ox - 2500, s.oy - 2000, 5600, 4400, 0xf4faff, 0).setOrigin(0).setDepth(5000), [[sens, o]] = Object.entries(s.caches);
    new Cine(jeu, 'boule-neige').joue((c) => secoue(c, s, jeu, blanc)).then(() => { blanc.setFillStyle(0xf4faff, 1); for (const p of [jeu.lila.pantin, jeu.max?.pantin]) p?.boite.setScale(p.echelle).setAngle(0).setAlpha(1); jeu.passe(sens, o.p.vers); jeu.tweens.add({ targets: blanc, fillAlpha: 0, delay: 500, duration: 900, onComplete: () => blanc.destroy() }); });
  },
};

async function secoue(c, s, jeu, blanc) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, M = m?.pantin, f = jeu.effets, g = s.globe, X = s.ox + 257, Y = s.oy + 146; let neige = 0; g.setDepth(100 + 212);
  c.anims.add((dt) => { if (Math.random() < neige * dt) f.eclat(s.ox + 40 + Math.random() * 436, s.oy + 90 + Math.random() * 190, { n: 1, image: P.rond, teinte: 0xffffff, z: 90 + Math.random() * 60, v: 30, haut: -10, grav: 20, vie: 2.4, taille: 0.3 + Math.random() * 0.4, profondeur: 2500 }); });
  c.camera(s.ox + 150, s.oy + 176, 1.6, 0.9); const deux = [c.marche(L, s.ox + 154, s.oy + 218, 0.5)]; if (m) { m.x = s.ox + 192; m.y = s.oy + 220; m.dir = 'gauche'; deux.push(c.marche(M, m.x, m.y, 0.8)); } await Promise.all(deux); L.regarde('gauche'); M?.regarde('gauche'); await c.dire(T.boule1, 'max-adulte'); await c.bouge(g, { y: g.y - 6 }, 0.2, 'Quad.out'); await c.dire(T.boule2, 'lila-adulte'); L.regarde('droite'); await c.dire(T.boule3, 'max-adulte');
  // Elle la prend à deux mains, et elle secoue
  L.regarde('bas').pose(4); g.setDepth(2000); await c.bouge(g, { x: L.boite.x, y: L.boite.y - 52 }, 0.4, 'Back.out'); L.expression('joie'); for (let i = 0; i < 6; i++) { son(i % 2 ? 'neige' : 'grelots'); g.setFrame(1 + (i % 2)); f.eclat(g.x, g.y + 40, { n: 3, image: P.etoile, teinte: 0xcff0ff, z: 66, v: 50, profondeur: 2100 }); await c.bouge(g, { x: L.boite.x + (i % 2 ? -7 : 7), angle: i % 2 ? -10 : 10 }, 0.13); } await c.bouge(g, { x: L.boite.x, angle: 0 }, 0.1); await c.attendre(0.5);
  neige = 26; musique('feerie'); son('givre'); f.secousse(1.2, 900); c.camera(X, s.oy + 158, 1.05, 1.4); await c.attendre(1.3); L.regarde('haut').expression('normal'); M?.regarde('haut'); await c.attendre(0.7); M?.regarde('gauche'); await c.dire(T.boule4, 'max-adulte'); neige = 80; son('souffle'); f.secousse(2.4, 1400); await c.attendre(0.5); L.regarde('droite').pose(null); await c.dire(T.boule5, 'lila-adulte');
  // La boule grandit, grandit… et nous avale, minuscules
  neige = 60; const voile = s.garde(jeu.add.rectangle(s.ox - 400, s.oy - 300, 1400, 1000, 0x0a1030, 0).setOrigin(0).setDepth(2600)), grand = s.garde(jeu.add.image(g.x, g.y - 26, 'meuble-globe').setDepth(2700).setScale(0.24)); g.setVisible(false); son('minuit'); c.bouge(voile, { fillAlpha: 0.62 }, 1); await c.bouge(grand, { x: X, y: Y, scale: 1.12 }, 1.1, 'Back.out');
  for (const [p, dx] of [[L, -24], [M, 24]]) { if (!p) continue; const b = p.boite.setDepth(2800); p.expression('joie'); son('glisse'); c.bouge(b, { x: X + dx * 0.8, y: Y + 58, scale: 0.4, angle: dx < 0 ? 720 : -720 }, 1.5, 'Cubic.inOut'); await c.attendre(0.22); } await c.attendre(1.5); f.eclat(X, Y + 30, { n: 18, image: [P.etoile, P.rond], teinte: [0xffffff, 0xcff0ff], z: 10, v: 90, haut: 60, vie: 1, profondeur: 2900 }); son('coupDeFoudre'); await c.dire(T.dehors);
  son('souffle'); c.camera(X, Y + 20, 3.4, 1.2); await c.bouge(blanc, { fillAlpha: 1 }, 1.1, 'Quad.in'); neige = 0; L.expression('normal'); M?.expression('normal'); void c;
}
