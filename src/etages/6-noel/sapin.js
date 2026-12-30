// La salle obligatoire : le coin du sapin, chez nous. Max offre à Lila leur toute première boule de Noël, et ils l'accrochent ensemble.
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { partie, sauve } from '../../moteur/sauvegarde.js';
const T = TEXTES.sapin, PIED = [232, 170], BRANCHE = [239, 69], OMBRE = 0x8c94b4; // le pied du sapin, l'endroit où la boule s'accroche, sa teinte quand il est éteint
const TONS = [0xffd24a, 0xff6a7a, 0x7ad0ff, 0x9aee8a, 0xffa050];
// Les petites lampes du sapin, de bas en haut : [x, y]
const LAMPES = Array.from({ length: 26 }, (_, i) => { const v = 1 - (i / 26) * 0.94, y = PIED[1] - 14 - 146 * (1 - v), w = 50 * v ** 0.86; return [PIED[0] + Math.sin(i * 2.4) * w * 0.86, y]; });

export const sapin = {
  fond: 'coin-sapin', sansNord: true, solides: [[190, 152, 86, 20], [64, 128, 58, 30], [327, 128, 140, 22]],
  monte(s, jeu) {
    const a = jeu.add, pose = (n, x, y, i = 0) => s.garde(a.image(s.ox + x, s.oy + y, n, i)); s.ecran = pose('meuble-ecran-sorcier', 354, 60).setOrigin(0).setDepth(1); s.arbre = pose('meuble-grand-sapin', ...PIED).setOrigin(66 / 128, 176 / 178).setDepth(100 + PIED[1]); pose('meuble-cadeaux-sapin', PIED[0] - 2, PIED[1] + 14).setOrigin(0.5, 1).setDepth(101 + PIED[1]);
    s.boule = pose('meuble-petite-boule', ...BRANCHE).setOrigin(0.5, 0.06).setDepth(100.5 + PIED[1]).setVisible(!!s.data.fait); s.lampes = LAMPES.map(([x, y], i) => { const q = pose('lueur', x, y).setTint(TONS[i % 5]).setBlendMode('ADD').setScale(0.5).setDepth(100.6 + PIED[1]).setAlpha(0); q.on = !!s.data.fait; q.k = i * 1.7; return q; }); s.lampes.push(Object.assign(pose('lueur', BRANCHE[0], BRANCHE[1] + 12).setTint(0xfff0b0).setBlendMode('ADD').setScale(0.95).setDepth(100.4 + PIED[1]).setAlpha(0), { on: !!s.data.fait, k: 0 })); s.halo = pose('lueur', PIED[0], 96).setTint(0xffc870).setBlendMode('ADD').setScale(5).setDepth(99 + PIED[1]).setAlpha(s.data.fait ? 0.3 : 0);
    if (!s.data.fait) { s.arbre.setTint(OMBRE); s.rdv = { x: s.ox + 257, y: s.oy + 214 }; }
  },
  // Appelé à chaque image, même pendant la scène (voir ambiances de l'étage).
  brille(s, jeu, dt) {
    s.ecran.setFrame([0, 0, 0, 1, 2, 1, 2, 0][Math.floor(s.ta * 1.6) % 8]); for (const q of s.lampes) if (q.on) q.setAlpha(0.45 + Math.sin(s.ta * 3 + q.k) * 0.3);
    if (s.halo.alpha > 0.1) { s.halo.setAlpha(0.28 + Math.sin(s.ta * 1.6) * 0.05); if (Math.random() < dt * 4) jeu.effets.eclat(s.ox + PIED[0] + (Math.random() - 0.5) * 90, s.oy + 30 + Math.random() * 120, { n: 1, image: P.etoile, teinte: 0xfff3a8, z: 0, v: 0, haut: 0, grav: 0, vie: 0.7, taille: 0.6, profondeur: 300 }); }
  },
  entre(s, jeu, premiere) { if (!s.data.fait && premiere) jeu.time.delayedCall(700, () => { if (jeu.salle === s && jeu.mode === 'jeu') jeu.ui.dire(T.indice, null, null, 3.2); }); },
  maj(s, jeu) {
    if (s.data.fait || jeu.mode !== 'jeu' || Math.hypot(jeu.lila.x - s.rdv.x, jeu.lila.y - s.rdv.y) > 34) return; s.data.fait = true; musique('tendre');
    new Cine(jeu, 'sapin').joue((c) => accroche(c, s, jeu)).then(() => { allume(s, true); if (!partie.souvenirs.includes('souvenir-boule')) { partie.souvenirs.push('souvenir-boule'); sauve(); } jeu.prendObjet('boule-sapin', () => { s.data.nettoyee = true; s.lache('coeur', s.ox + 330, s.oy + 222); jeu.ui.carte(); }); });
  },
};
function allume(s, tout) { s.arbre.clearTint(); s.boule.clearTint().setVisible(true).setPosition(s.ox + BRANCHE[0], s.oy + BRANCHE[1]).setAngle(0); if (tout) { s.lampes.forEach((q) => { q.on = true; }); s.halo.setAlpha(0.3); } }

async function accroche(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, M = m?.pantin, f = jeu.effets, X = s.ox + 257, Y = s.oy + 216, va = (p, x, y, t) => c.marche(p, s.ox + x, s.oy + y, t), coeurs = (x, y, n) => f.eclat(x, y, { n, image: P.coeur, teinte: [0xff9aa8, 0xffc0cc], z: 60, v: 36, haut: 40, grav: 6, vie: 1.5, profondeur: 1500 });
  c.camera(X, s.oy + 160, 1.25, 1); await Promise.all([va(L, 236, 216, 0.6), M && va(M, 284, 216, 0.7)]); L.regarde('haut'); M?.regarde('haut'); await c.attendre(0.6); await c.dire(T.debut); L.regarde('droite'); M?.regarde('gauche'); c.camera(X + 4, Y - 34, 1.9, 0.8); await c.dire(T.max1, 'max-adulte');
  // La petite boîte passe d'une main à l'autre
  L.expression('cligne'); const b = s.garde(jeu.add.image(X + 20, Y - 14, 'meuble-petite-boite', 0).setOrigin(0.5, 1).setDepth(2000).setScale(0)); son('cadeau'); await c.bouge(b, { scale: 0.9 }, 0.3, 'Back.out'); await c.bouge(b, { x: X - 6 }, 0.5); for (let i = 0; i < 4; i++) { son('papier'); await c.bouge(b, { angle: i % 2 ? -7 : 7 }, 0.12); } await c.bouge(b, { angle: 0 }, 0.08); L.expression('normal'); await c.dire(T.lila1, 'lila-adulte'); await c.dire(T.max2, 'max-adulte');
  // Elle ouvre : la boule en grand, comme dans un écrin
  son('papier'); b.setFrame(1); f.eclat(b.x, b.y, { n: 16, image: [P.etoile, P.papier], teinte: [0xffe08a, 0xffffff], z: 20, v: 80, haut: 70, vie: 0.9, profondeur: 2100 }); await c.attendre(0.35); const voile = s.garde(jeu.add.rectangle(s.ox - 400, s.oy - 300, 1400, 1000, 0x0c1a2c, 0).setOrigin(0).setDepth(2900)), cx = X + 4, cy = Y - 50, aura = s.garde(jeu.add.image(cx, cy, 'lueur').setTint(0xffd890).setBlendMode('ADD').setScale(0).setAlpha(0.7).setDepth(2950)), grande = s.garde(jeu.add.image(b.x, b.y - 20, 'meuble-grande-boule').setDepth(3000).setScale(0.1)); let rayonne = true;
  c.anims.add((dt) => { if (!rayonne) return; grande.setAngle(Math.sin(s.ta * 1.3) * 4); if (Math.random() < dt * 9) f.eclat(cx + (Math.random() - 0.5) * 110, cy + (Math.random() - 0.5) * 90, { n: 1, image: P.etoile, teinte: [0xfff3a8, 0xffffff], z: 0, v: 6, haut: 10, grav: 0, vie: 0.9, taille: 0.7, profondeur: 3001 }); });
  son('coupDeFoudre'); c.bouge(voile, { fillAlpha: 0.72 }, 0.7); c.bouge(aura, { scale: 5 }, 0.8); await c.bouge(grande, { x: cx, y: cy, scale: 0.86 }, 0.8, 'Back.out'); await c.attendre(0.7); await c.dire(T.boule); await c.dire(T.lila2, 'lila-adulte'); await c.dire(T.max3, 'max-adulte'); rayonne = false; b.setVisible(false); c.bouge(voile, { fillAlpha: 0 }, 0.6); c.bouge(aura, { scale: 0, alpha: 0 }, 0.5); await c.bouge(grande, { x: X - 6, y: Y - 34, scale: 0.2, angle: 0 }, 0.6, 'Cubic.inOut'); grande.setVisible(false);
  const p = s.boule.setVisible(true).setPosition(X - 6, Y - 46).setDepth(2000); son('tinte'); L.expression('joie'); await c.dire(T.lila3, 'lila-adulte'); L.expression('normal');
  // Trop haut ? Max la prend sur ses épaules
  let tient = true; const mains = () => { if (tient) p.setPosition(L.boite.x - 10, L.boite.y - 68); }; c.anims.add(mains); c.camera(s.ox + 246, s.oy + 116, 1.55, 1.2); if (M) await Promise.all([va(M, 262, 200, 0.6), va(L, 262, 202, 0.7)]); else await va(L, 262, 190, 0.7); L.regarde('haut').pose(4); if (M) { M.regarde('haut').pose(4); son('rebond'); L.boite.setDepth(299); M.boite.setDepth(300); L.ombre.setVisible(false); await c.bouge(L.boite, { y: s.oy + 160 }, 0.5, 'Back.out'); await c.bouge(L.boite, { x: s.ox + 256 }, 0.25); await c.bouge(L.boite, { x: s.ox + 259 }, 0.25); }
  await c.attendre(0.3); tient = false; await c.bouge(p, { x: s.ox + BRANCHE[0], y: s.oy + BRANCHE[1] }, 0.8, 'Sine.inOut'); p.setDepth(100.5 + PIED[1]).setTint(OMBRE); son('tinte'); for (const a of [9, -6, 3, 0]) await c.bouge(p, { angle: a }, 0.16);
  // Le sapin s'allume, de bas en haut
  await c.attendre(0.4); son('grelots'); for (const q of s.lampes) { q.on = true; if (Math.random() < 0.5) son('tinte'); f.eclat(q.x, q.y, { n: 1, image: P.etoile, teinte: q.tintTopLeft ?? 0xffe08a, z: 0, v: 30, haut: 20, vie: 0.6, profondeur: 400 }); await c.attendre(0.055); } allume(s); son('minuit'); f.eclat(s.ox + 232, s.oy + 18, { n: 26, image: [P.etoile, P.carre], teinte: [0xffe08a, 0xffffff, 0xff9aa8], z: 0, v: 110, haut: 40, vie: 1.2, profondeur: 1500 }); f.anneau(s.ox + 232, s.oy + 90, 120, 0xffe9a8, 0.9); c.bouge(s.halo, { alpha: 0.3 }, 1.2); await c.attendre(0.9);
  L.pose(null); if (M) { await c.bouge(L.boite, { x: s.ox + 234, y: s.oy + 204 }, 0.4, 'Quad.in'); M.pose(null); son('ploc'); L.ombre.setVisible(true); L.boite.setDepth(304); await va(M, 278, 206, 0.3); L.regarde('haut'); M.regarde('haut'); } c.camera(s.ox + 250, s.oy + 138, 1.45, 1); await c.attendre(0.9); L.regarde('droite'); M?.regarde('gauche'); await c.dire(T.lila4, 'lila-adulte'); await c.dire(T.max4, 'max-adulte'); L.expression('joie'); await c.dire(T.lila5, 'lila-adulte');
  // Le bisou
  if (M) { await Promise.all([c.bouge(L.boite, { x: s.ox + 243 }, 0.4), c.bouge(M.boite, { x: s.ox + 267 }, 0.4)]); L.expression('bisou'); M.expression('bisou'); son('bisou'); son('coeur'); coeurs(s.ox + 255, s.oy + 204, 14); await c.attendre(1.3); L.expression('joie'); M.expression('joie'); L.regarde('haut'); M.regarde('haut'); L.boite.setAngle(5); M.boite.setAngle(-4); } c.camera(X, s.oy + 158, 1, 1.8); await c.attendre(1.2); await c.dire(T.fin);
  L.expression('normal').pose(null).regarde('bas'); L.ombre.setVisible(true); L.boite.setAngle(0); l.x = s.ox + 243; l.y = s.oy + 206; if (m) { M.expression('normal').pose(null).regarde('bas'); M.boite.setAngle(0); m.x = s.ox + 271; m.y = s.oy + 206; } [b, grande, voile, aura].forEach((o) => o.setVisible(false)); jeu.cortege.oublie();
}
