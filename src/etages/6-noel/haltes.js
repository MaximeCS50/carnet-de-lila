// Les haltes de Noël : la tour du Choixpeau, le jardin aux boules de neige et l'igloo du père Noël (salle secrète).
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { texte } from '../../moteur/images.js';
import { son } from '../../audio/sons.js';
import { TEXTES } from '../../textes/textes.js';
const TC = TEXTES.chapeau, TB = TEXTES.bataille;
const joueUneFois = (s, jeu, id, rayon, scene, fin) => { if (s.data.fait || jeu.mode !== 'jeu' || Math.hypot(jeu.lila.x - s.rdv.x, (jeu.lila.y - s.rdv.y) * 1.2) > rayon) return; s.data.fait = true; new Cine(jeu, id).joue((c) => scene(c, s, jeu)).then(() => { jeu.cortege.oublie(); s.lache('coeur', s.ox + 160, s.oy + 236); if (fin) jeu.max?.raconte(fin, 3); }); };

// ---------- La tour du Choixpeau : il envoie chacun dans sa maison ----------
const TABOURET = [257, 184], POSE = TABOURET[1] - 20;
export const tour = {
  monte(s, jeu) { const pose = (n, x, y, i = 0) => s.garde(jeu.add.image(s.ox + x, s.oy + y, n, i).setOrigin(0.5, 1).setDepth(100 + TABOURET[1])); pose('meuble-tabouret', ...TABOURET); s.chapeau = pose('meuble-chapeau', TABOURET[0], POSE).setDepth(101 + TABOURET[1]); s.solides.push({ x: s.ox + 236, y: s.oy + 166, l: 42, h: 18 }); if (!s.data.fait) s.rdv = { x: s.ox + 257, y: s.oy + 212 }; },
  maj(s, jeu, dt) { if (jeu.mode === 'jeu' && Math.random() < dt * 1.2) jeu.effets.eclat(s.chapeau.x + 14, s.chapeau.y, { n: 1, image: P.note, teinte: 0xc0b0ff, z: 50, v: 8, haut: 20, grav: 0, vie: 1.6, taille: 0.5, profondeur: 900 }); joueUneFois(s, jeu, 'chapeau', 34, repartit, TC.apres); },
};
async function repartit(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, M = m?.pantin, h = s.chapeau, f = jeu.effets, X = s.ox, Y = s.oy, va = (p, x, y, t) => c.marche(p, X + x, Y + y, t); let parle = false; c.anims.add(() => { if (parle) h.setFrame(Math.floor(s.ta * 7) % 2 ? 2 : 1); });
  const dit = async (t, apres = 1) => { parle = true; await c.dire(t, 'chapeau'); parle = false; h.setFrame(apres); }, sur = (p) => { h.setDepth(2000); son('souffle'); return c.bouge(h, { x: p.boite.x, y: p.boite.y - 40, scale: 0.8 }, 0.6, 'Back.out'); };
  // Il crie le nom : la bannière tombe, l'écharpe s'enroule. n : 0 Poufsouffle, 1 Gryffondor ; cote : où tombe la bannière
  const maison = async (t, p, n, cote) => {
    const teintes = n ? [0xd8283c, 0xf4c02c, 0xffe88a] : [0xf4c02c, 0xffe88a, 0x28242e]; h.setFrame(3); son('fanfare'); f.secousse(2, 300); f.eclat(p.boite.x, p.boite.y, { n: 36, image: [P.papier, P.etoile], teinte: teintes, z: 70, v: 140, haut: 120, vie: 1.3, profondeur: 2100 });
    const b = s.garde(jeu.add.image(X + 257 + cote * 112, Y - 40, 'meuble-banniere-maison', n).setOrigin(0.5, 0).setDepth(1990)); c.bouge(b, { y: Y + 60 }, 0.5, 'Bounce.out'); const e = s.garde(jeu.add.image(0, -21, 'meuble-echarpe-maison', n).setScale(1.5, 0.2)); p.boite.addAt(e, 2); c.bouge(e, { scaleX: 1, scaleY: 1 }, 0.3, 'Back.out');
    const g = texte(jeu, X + 257 - cote * 8, Y + 78, t, { k: 3, teinte: n ? 0xff8a70 : 0xffd84a }).setDepth(3000), q = g.scaleX; g.setScale(q * 0.3); p.expression('joie'); await c.bouge(g, { scaleX: q, scaleY: q }, 0.35, 'Back.out'); await c.attendre(1.4); c.bouge(b, { y: Y - 110 }, 0.4, 'Back.in').then(() => b.setVisible(false)); await c.bouge(g, { alpha: 0 }, 0.25); g.destroy(); h.setFrame(1);
  };
  c.camera(X + 257, Y + 148, 1.45, 0.9); await Promise.all([va(L, 226, 214, 0.6), M && va(M, 290, 214, 0.7)]); L.regarde('haut'); M?.regarde('haut'); await c.attendre(0.3); son('zzz'); await dit(TC.chapeau1, 1); await c.dire(TC.lila1, 'lila-adulte');
  L.regarde('bas'); await sur(L); h.setFrame(4); son('sort'); await c.attendre(0.4); await dit(TC.chapeau2, 4); await c.dire(TC.lila2, 'lila-adulte'); await c.attendre(0.3); await maison(TC.maison, L, 0, 1); await c.dire(TC.lila3, 'lila-adulte'); L.expression('normal');
  if (M) { M.regarde('bas').expression('cligne'); await sur(M); h.setFrame(4); son('sort'); await c.dire(TC.max1, 'max-adulte'); M.expression('normal'); await dit(TC.chapeau3, 4); await dit(TC.chapeau4, 4); await c.attendre(0.5); await maison(TC.maison2, M, 1, -1); L.regarde('droite').expression('mal'); M.regarde('gauche').expression('normal'); await c.dire(TC.lila4, 'lila-adulte'); M.expression('mal'); await dit(TC.chapeau5); }
  son('souffle'); await c.bouge(h, { x: X + TABOURET[0], y: Y + POSE, scale: 1 }, 0.6, 'Sine.inOut'); h.setDepth(101 + TABOURET[1]).setFrame(0); L.expression('normal'); M?.expression('normal'); l.x = X + 226; l.y = Y + 214; if (m) { m.x = X + 290; m.y = Y + 214; }
}

// ---------- Le jardin : la bataille de boules de neige ----------
export const jardin = {
  monte(s) { if (!s.data.fait) s.rdv = { x: s.ox + 257, y: s.oy + 206 }; },
  maj(s, jeu) { if (jeu.max) joueUneFois(s, jeu, 'bataille', 60, bataille); },
};
async function bataille(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, M = m.pantin, f = jeu.effets, X = s.ox, Y = s.oy + 204, G = X + 172, D = X + 342;
  // Une boule vole en cloche de a vers b
  const lance = async (de, vers, { taille = 1, rate = 0, duree = 0.42 } = {}) => { const b = s.garde(jeu.add.image(de, Y - 34, 'meuble-boule-de-neige').setDepth(2000).setScale(taille)), k = { t: 0 }, but = vers + rate, vol = () => b.setPosition(de + (but - de) * k.t, Y - 34 - Math.sin(k.t * Math.PI) * 34 + (rate ? k.t * 30 : 0)).setAngle(k.t * 500); c.anims.add(vol); son('glisse'); await c.bouge(k, { t: 1 }, duree, 'Linear'); c.anims.delete(vol); b.setVisible(false); son('neige'); f.eclat(but, Y, { n: 10 * taille, image: [P.rond, P.fumee], teinte: [0xffffff, 0xcfe0ff], z: rate ? 4 : 34, v: 80 * Math.min(2, taille), haut: 50, vie: 0.6, profondeur: 2100 }); };
  c.camera(X + 257, s.oy + 164, 1.2, 0.8); await Promise.all([c.marche(L, G, Y, 0.8), c.marche(M, D, Y, 0.8)]); L.regarde('droite'); M.regarde('gauche'); await c.dire(TB.max1, 'max-adulte'); await c.dire(TB.lila1, 'lila-adulte'); L.pose(4); await c.attendre(0.25); L.pose(null); await lance(G, D); M.expression('mal'); M.boite.setAngle(8); await c.attendre(0.45); M.boite.setAngle(0); M.expression('normal'); await c.dire(TB.max2, 'max-adulte');
  // Il vise très mal
  for (const [r, d] of [[-90, -14], [70, 12], [-40, -12]]) { M.pose(4); await c.attendre(0.12); M.pose(null); const v = lance(D, G, { rate: r }); await c.attendre(0.14); son('rebond'); await c.bouge(L.boite, { y: Y + d }, 0.14, 'Quad.out'); await v; await c.bouge(L.boite, { y: Y }, 0.12); } L.expression('joie'); await c.dire(TB.lila2, 'lila-adulte');
  // Et elle, elle en prépare une énorme
  L.expression('normal').pose(4); const g = s.garde(jeu.add.image(G, Y - 62, 'meuble-boule-de-neige').setOrigin(0.5, 1).setDepth(2000).setScale(0.6)); for (let i = 1; i < 6; i++) { son('neige'); f.eclat(G, Y - 60, { n: 5, image: P.rond, teinte: 0xffffff, z: 20 + i * 6, v: 60, vie: 0.4, profondeur: 2100 }); await c.bouge(g, { scale: 0.6 + i * 0.95, angle: i * 40 }, 0.2, 'Back.out'); } await c.dire(TB.max3, 'max-adulte'); await c.dire(TB.lila3, 'lila-adulte'); g.setVisible(false); L.pose(null); await lance(G, D, { taille: 5, duree: 0.55 }); son('impact'); f.secousse(5, 420);
  const n = s.garde(jeu.add.image(D, Y + 3, 'meuble-max-neige', 0).setOrigin(0.5, 1).setDepth(100 + Y - s.oy)); M.boite.setVisible(false); c.camera(X + 300, s.oy + 170, 1.6, 0.7); await c.attendre(1); await c.dire(TB.lila4, 'lila-adulte'); n.setFrame(1); son('ploc'); await c.attendre(0.25); n.setFrame(0); await c.dire(TB.max4, 'max-adulte'); L.expression('joie'); await c.dire(TB.lila5, 'lila-adulte'); n.setFrame(1); for (let i = 0; i < 5; i++) await c.bouge(n, { angle: i % 2 ? -4 : 4 }, 0.08); n.setAngle(0).setFrame(2); son('souffle'); await c.attendre(0.18); son('neige'); n.setVisible(false); M.boite.setVisible(true); M.expression('mal'); f.secousse(3, 260); f.eclat(D, Y, { n: 40, image: [P.rond, P.fumee], teinte: [0xffffff, 0xcfe0ff], z: 30, v: 170, haut: 100, vie: 0.9, profondeur: 2100 }); await c.attendre(0.6); M.expression('normal'); await c.dire(TB.max5, 'max-adulte'); await c.dire(TB.lila6, 'lila-adulte');
  L.expression('normal').pose(null); M.expression('normal').pose(null); n.setVisible(false); g.setVisible(false); M.boite.setVisible(true).setAngle(0); l.x = G; l.y = Y; m.x = D; m.y = Y;
}

// ---------- L'igloo : le père Noël fait sa pause, et laisse traîner ses cadeaux ----------
export const igloo = {
  fond: 'igloo',
  monte(s) { if (s.data.rempli) return; s.data.rempli = true; for (const [t, x, y] of [['doudou', 200, 220], ['coeur', 257, 232], ['doudou', 314, 220]]) s.lache(t, s.ox + x, s.oy + y, false); },
  entre(s, jeu, premiere) { if (premiere) son('grelots'); void jeu; },
};
