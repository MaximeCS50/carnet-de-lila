// La salle obligatoire du milieu : chez nous, tout le mois de décembre en une minute. Une case par jour, un voleur de chocolats, et une vraie boîte rien que pour Lila.
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { texte } from '../../moteur/images.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { partie } from '../../moteur/sauvegarde.js';
const T = TEXTES.avent, CHOCO = 0x3c1a10;
// Les 24 portes : [x, y] du milieu de chacune, et le jour écrit dessus (même ordre que « portesAvent » dans outils/dessin/noel-dedans.mjs)
const CASES = Array.from({ length: 24 }, (_, i) => [145 + (i % 8) * 32, 47 + ((i / 8) | 0) * 24]), JOURS = [7, 16, 3, 21, 12, 1, 18, 9, 14, 5, 22, 10, 19, 2, 24, 13, 4, 17, 8, 20, 11, 23, 6, 15];
const VIDE = 4, MOT = 5; // images : une case vide, la case 24 et son petit mot

export const avent = {
  fond: 'avent', sansNord: true, solides: [[132, 124, 250, 20], [44, 110, 58, 26], [420, 116, 60, 16]],
  monte(s, jeu) {
    const pose = (n, x, y, i, d) => s.garde(jeu.add.image(s.ox + x, s.oy + y, n, i).setOrigin(0).setDepth(d)), fait = s.data.fait; s.ciel = pose('meuble-fenetre-avent', 44, 28, fait ? 2 : 0, 1.1);
    s.cases = CASES.map(([x, y], i) => ({ jour: JOURS[i], x: s.ox + x, y: s.oy + y, c: pose('meuble-chocolats-avent', x - 14, y - 10, fait ? (JOURS[i] === 24 ? MOT : VIDE) : (i * 7 + ((i / 8) | 0)) % 4, 1.2).setVisible(!!fait), p: pose('meuble-portes-avent', x - 14, y - 10, i, 1.3).setVisible(!fait) }));
    if (!fait) s.rdv = { x: s.ox + 257, y: s.oy + 200 };
  },
  entre(s, jeu, premiere) { if (!s.data.fait && premiere) jeu.time.delayedCall(700, () => { if (jeu.salle === s && jeu.mode === 'jeu') jeu.ui.dire(T.indice, null, null, 3.2); }); },
  maj(s, jeu) {
    if (s.data.fait || jeu.mode !== 'jeu' || Math.hypot(jeu.lila.x - s.rdv.x, jeu.lila.y - s.rdv.y) > 40) return; s.data.fait = true;
    new Cine(jeu, 'avent').joue((c) => decembre(c, s, jeu)).then(() => { for (const q of s.cases) { q.p.setVisible(false); q.c.setVisible(true).setFrame(q.jour === 24 ? MOT : VIDE); } s.ciel.setFrame(2); s.data.nettoyee = true; const l = jeu.lila; l.soigne(20); son('ramasse'); jeu.effets.eclat(l.x, l.y, { n: 12, image: P.coeur, teinte: 0xff9aa8, z: 26 }); jeu.effets.mot(l.x, l.y - 66, T.effet, 0xff9aa8); s.lache(partie.souvenirs.includes('souvenir-avent') ? 'doudou' : 'souvenir-avent', s.ox + 330, s.oy + 226); jeu.ui.carte(); });
  },
};

async function decembre(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, M = m?.pantin || L, a = jeu.add, f = jeu.effets, X = s.ox, Y = s.oy, va = (p, x, y, t) => c.marche(p, X + x, Y + y, t), G = 232, D = 282, SOL = 172, deux = (d) => { L.regarde(d); M.regarde(d); };
  const nuit = s.garde(a.rectangle(X - 400, Y - 300, 1400, 1000, 0x0a0e3c, 0).setOrigin(0).setDepth(1500)), jours = []; let date = null; const ecrit = (t) => { date?.destroy(); date = t ? texte(jeu, X + 257, Y + 210, t, { k: 2.6, teinte: 0xffe9a8 }).setDepth(1600) : null; if (date) jours.push(date); };
  // Une case s'ouvre, et le chocolat file dans la bouche de quelqu'un
  const saute = (p) => { if (!c.saute) jeu.tweens.add({ targets: p.boite, y: p.boite.y - 7, yoyo: true, duration: 90, ease: 'Quad.out' }); };
  const ouvre = async (jour, p, vite, vide = false) => {
    const q = s.cases.find((k) => k.jour === jour); son('papier'); if (jour % 3 === 0 || !vite) son('souvenir'); q.c.setVisible(true); if (vide) q.c.setFrame(VIDE); c.bouge(q.p, { scaleX: 0 }, vite ? 0.09 : 0.24, 'Quad.in'); f.eclat(q.x, q.y, { n: vite ? 4 : 9, image: [P.etoile, P.coeur], teinte: [0xffe08a, 0xff9aa8, 0xffffff], z: 0, v: 46, haut: 24, vie: 0.6, profondeur: 1550 });
    if (vide) return; if (!vite) await c.attendre(0.45); const b = s.garde(a.image(q.x, q.y, 'meuble-chocolat').setDepth(1560)), vol = c.bouge(b, { x: p.boite.x, y: p.boite.y - 32, angle: 200 }, vite ? 0.2 : 0.42, 'Quad.in').then(() => { b.setVisible(false); q.c.setFrame(VIDE); if (!vite || jour % 2) son('miam'); }); if (!vite) await vol;
  };
  const file = async (n) => { for (const j of n) { ecrit(T.jour(j)); s.ciel.setFrame(0); const p = j % 2 ? L : M; p.pose(4); saute(p); await ouvre(j, p, true); await c.attendre(0.13); p.pose(null); s.ciel.setFrame(1); await c.bouge(nuit, { fillAlpha: 0.4 }, 0.07); s.ciel.setFrame(2); await c.bouge(nuit, { fillAlpha: 0 }, 0.08); } s.ciel.setFrame(0); };

  // Le premier jour
  musique('noel'); c.camera(X + 257, Y + 124, 1.25, 1); await Promise.all([va(L, G, SOL, 0.7), m && va(M, D, SOL, 0.8)]); deux('haut'); await c.dire(T.debut); L.regarde('droite'); M.regarde('gauche'); await c.dire(T.max1, 'max-adulte'); await c.dire(T.lila1, 'lila-adulte'); await c.dire(T.max2, 'max-adulte'); deux('haut'); ecrit(T.jour(1)); L.pose(4); await ouvre(1, L); L.pose(null).expression('joie'); await c.attendre(0.4); L.expression('normal'); ecrit(T.jour(2)); M.pose(4); await ouvre(2, M); M.pose(null).expression('joie'); await c.attendre(0.35); M.expression('normal'); deux('haut'); await file([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);

  // Trois heures du matin
  if (m) {
    ecrit(null); musique(null); s.ciel.setFrame(2); await c.bouge(nuit, { fillAlpha: 0.7 }, 0.5); L.boite.setVisible(false); M.boite.setPosition(X + 462, Y + 206).setVisible(false); ecrit(T.nuit); await c.attendre(0.9); M.boite.setVisible(true); c.camera(X + 300, Y + 130, 1.6, 1.8); for (const x of [420, 378, 336, 292]) { son('neige'); await va(M, x, 206 - (462 - x) * 0.2, 0.42); await c.attendre(0.13); } for (const d of ['gauche', 'droite', 'gauche', 'haut']) { M.regarde(d); await c.attendre(0.3); }
    M.pose(4); await ouvre(14, M); M.pose(null).regarde('bas').expression('joie'); await c.attendre(0.5); L.boite.setPosition(X + 400, Y + 186).setVisible(true); L.regarde('gauche'); son('bouton'); nuit.fillAlpha = 0.16; f.eclat(M.boite.x, M.boite.y, { n: 5, image: P.etoile, teinte: 0xffe08a, z: 70, v: 40, haut: 40, vie: 0.5, profondeur: 1700 }); M.expression('mal'); await c.attendre(0.5); await c.dire(T.nuit1, 'lila-adulte'); M.regarde('droite').expression('normal'); await c.dire(T.nuit2, 'max-adulte'); await c.dire(T.nuit3, 'lila-adulte'); await c.dire(T.nuit4, 'max-adulte');
    ecrit(null); await c.bouge(nuit, { fillAlpha: 0 }, 0.4); musique('noel'); c.camera(X + 257, Y + 124, 1.25, 0.7); await Promise.all([va(L, D, SOL, 0.7), va(M, G, SOL, 0.5)]);
  } deux('haut'); await file([15, 16, 17, 18, 19, 20, 21, 22]);

  // La case vingt-trois
  ecrit(T.jour(23)); L.pose(4); await ouvre(23, L, false, true); await c.attendre(0.5); son('vide'); L.pose(null); ecrit(null); await c.dire(T.vide1, 'lila-adulte'); L.regarde('gauche'); M.regarde('bas'); const traces = m ? [[-12, -29, 0.9], [-9, -25, 1.3], [-3, -21, 1.2], [4, -21, 1.4], [9, -25, 1.1], [12, -30, 0.8]].map(([x, y, e]) => a.image(x, y, 'particules', P.rond).setTint(CHOCO).setScale(e)) : []; if (m) M.boite.add(traces); c.camera(X + 250, Y + 146, 2.1, 0.6); await c.attendre(0.8); await c.dire(T.vide2, 'max-adulte'); await c.dire(T.vide3, 'lila-adulte'); M.regarde('droite'); await c.dire(T.vide4, 'max-adulte'); await c.attendre(0.3); await c.dire(T.boite1, 'max-adulte');

  // Et de derrière son dos, il sort une vraie boîte
  const voile = s.garde(a.rectangle(X - 400, Y - 300, 1400, 1000, 0x1c0a14, 0).setOrigin(0).setDepth(2900)), cx = X + 257, cy = Y + 128, aura = s.garde(a.image(cx, cy, 'lueur').setTint(0xffd890).setBlendMode('ADD').setScale(0).setAlpha(0.6).setDepth(2950)), b = s.garde(a.image(M.boite.x, M.boite.y - 14, 'meuble-boite-chocolats', 0).setDepth(3000).setScale(0.12)); son('cadeau'); M.pose(4); c.camera(X + 257, Y + 130, 1.25, 0.7); c.bouge(voile, { fillAlpha: 0.72 }, 0.6); c.bouge(aura, { scale: 6 }, 0.8); await c.bouge(b, { x: cx, y: cy, scale: 1.05 }, 0.7, 'Back.out'); await c.dire(T.boite2, 'max-adulte'); for (let i = 0; i < 4; i++) { son('papier'); await c.bouge(b, { angle: i % 2 ? -3 : 3 }, 0.09); } b.setAngle(0).setFrame(1); son('minuit'); f.eclat(cx, cy, { n: 30, image: [P.etoile, P.coeur], teinte: [0xffe08a, 0xff9aa8, 0xffffff], z: 20, v: 150, haut: 90, vie: 1.1, profondeur: 3100 }); await c.attendre(0.7); await c.dire(T.boite3, 'lila-adulte'); await c.dire(T.boite4, 'max-adulte');
  const pioche = (n, x, y, vers) => { b.setFrame(n); const q = s.garde(a.image(cx + x, cy + y, 'meuble-chocolat').setDepth(3050).setScale(1.3)); return c.bouge(q, { x: cx + vers, y: cy + 120, scale: 0.8 }, 0.4, 'Quad.in').then(() => q.setVisible(false)); }; son('tinte'); await pioche(2, -10, 4, 40); son('miam'); await c.dire(T.boite5, 'lila-adulte'); son('tinte'); await Promise.all([pioche(3, 10, 4, -50), pioche(3, 10, 26, -40)]); son('miam'); await c.attendre(0.3); await c.dire(T.boite6, 'lila-adulte'); await c.dire(T.boite7, 'max-adulte');
  c.bouge(voile, { fillAlpha: 0 }, 0.5); c.bouge(aura, { alpha: 0 }, 0.4); await c.bouge(b, { y: Y + 420, scale: 0.6 }, 0.5, 'Back.in'); b.setVisible(false); M.pose(null); traces.forEach((q) => q.destroy()); if (m) { L.regarde('gauche'); await c.bouge(L.boite, { x: X + 262 }, 0.3); L.expression('bisou'); son('bisou'); f.eclat(X + 248, Y + SOL, { n: 9, image: P.coeur, teinte: [0xff9aa8, 0xffc0cc], z: 62, v: 34, haut: 40, grav: 6, vie: 1.4, profondeur: 1500 }); await c.attendre(0.9); L.expression('normal'); }

  // La vingt-quatre : un petit mot
  ecrit(T.jour(24)); deux('haut'); son('grelots'); await c.attendre(0.4); const q = s.cases.find((k) => k.jour === 24); q.c.setFrame(MOT); L.pose(4); son('papier'); q.c.setVisible(true); await c.bouge(q.p, { scaleX: 0 }, 0.3, 'Quad.in'); L.pose(null); const mot = s.garde(a.image(q.x, q.y, 'meuble-mot-avent').setDepth(3000).setScale(0.16)); son('objet'); c.bouge(voile, { fillAlpha: 0.6 }, 0.5); ecrit(null); await c.bouge(mot, { x: cx, y: cy - 6, scale: 1.2, angle: -3 }, 0.6, 'Back.out'); await c.attendre(1); await c.dire(T.mot1, 'lila-adulte'); await c.dire(T.mot2, 'max-adulte'); c.bouge(voile, { fillAlpha: 0 }, 0.4); await c.bouge(mot, { scale: 0 }, 0.3, 'Back.in');
  jours.forEach((o) => o.destroy()); [nuit, voile, aura, b, mot].forEach((o) => o.setVisible(false)); traces.forEach((o) => o.destroy()); L.boite.setVisible(true); L.expression('normal').pose(null).regarde('bas'); M.expression('normal').pose(null); l.x = X + 262; l.y = Y + SOL; if (m) { M.boite.setVisible(true); m.x = X + G; m.y = Y + SOL; } jeu.cortege.oublie();
}
