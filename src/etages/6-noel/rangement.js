// La salle obligatoire du milieu : le grand rangement. Max a « tout rangé » dans le placard… qui explose. On glisse chaque chose à sa place, au doigt ou à la souris, et Lila gagne le calendrier de l'avent.
// Pour ajouter un objet : son dessin dans outils/dessin/noel-rangement.mjs (BAZAR), puis une ligne dans CHOSES. Ses phrases : textes.js, partie « rangement ».
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { texte } from '../../moteur/images.js';
import { vue } from '../../moteur/ecran.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { cmd } from '../../interface/commandes.js';
import { Bulle } from '../../interface/bulles.js';
import { TEXTES } from '../../textes/textes.js';
import { partie } from '../../moteur/sauvegarde.js';
const T = TEXTES.rangement, PLACARD = [424, 140], FAUTEUIL = [404, 278], TAPIS = [302, 214], LILA = [466, 232], CLOU = [319, 108];
// Chaque chose : son nom, sa place (x, y du bas), sa profondeur une fois rangée (0 = contre le mur), puis l'endroit où elle atterrit.
const CHOSES = [
  ['manteau', 60, 94, 0, 312, 236], ['echarpe', 94, 88, 0, 166, 214], ['bottes', 77, 146, 146, 344, 184], ['livres', 138, 79, 0, 148, 178], ['cadre', 184, 54, 0, 216, 268], ['vinyle', 184, 105, 0, 352, 226], ['plante', 238, 90, 0, 112, 212], ['pull', 296, 124, 0, 320, 274],
  ['tasse', 350, 104, 0, 200, 178], ['coussin', 404, 248, 241, 214, 238], ['chaussette', 78, 252, 277, 252, 203], ['chaussette', 98, 254, 277, 390, 194], ['guirlande', 160, 252, 279, 300, 207],
];
const FRAGILES = ['plante', 'tasse', 'cadre', 'vinyle', 'livres']; // ce que le chat aime pousser, par ordre de préférence
// Les 24 cases du calendrier (mêmes places que dans outils/dessin/noel-rangement.mjs), dans le désordre.
const CASES = Array.from({ length: 24 }, (_, i) => [CLOU[0] - 52 + 7 + (i % 6) * 15, CLOU[1] - 92 + 27 + ((i / 6) | 0) * 15]);
const TOLERANCE = 46, r = (a, b) => a + Math.random() * (b - a), milieu = (o) => (o.max && o.im.angle < -45 ? [o.x - 28, o.y - 4] : [o.x, o.y - o.h / 2]); // Max est couché : son milieu est à côté de ses pieds

export const rangement = {
  fond: 'rangement', sansNord: true, porteY: 192, solides: [[374, 128, 100, 14], [266, 128, 106, 14], [62, 252, 54, 26], [124, 254, 74, 26], [360, 240, 90, 38]],
  monte(s, jeu) {
    const pose = (n, x, y, d = y, i = 0) => s.garde(jeu.add.image(s.ox + x, s.oy + y, n, i).setOrigin(0.5, 1).setDepth(d ? 100 + d : 1.2)), fait = s.data.fait;
    pose('meuble-lit-chat', 238, 158, 150); s.caches = [pose('meuble-panier-linge', 88, 276), pose('meuble-coffre-deco', 160, 278), pose('meuble-fauteuil-arriere', ...FAUTEUIL, 240), pose('meuble-fauteuil-avant', ...FAUTEUIL)].map((m) => [m.x - m.width / 2, m.y - m.height, m.x + m.width / 2, m.y]); // les meubles derrière lesquels rien ne doit disparaître
    s.placard = pose('meuble-placard', ...PLACARD, 138, fait ? 3 : 0);
    s.trucs = CHOSES.map(([nom, px, py, d, vx, vy]) => { const im = pose(`bazar-${nom}`, px, py, d, 1).setVisible(!!fait); return { nom, im, h: im.height, px: s.ox + px, py: s.oy + py, d: d ? 100 + d : 1.3, vx: s.ox + vx, vy: s.oy + vy, x: s.ox + px, y: s.oy + py, range: !!fait }; });
    s.cal = pose('meuble-calendrier', ...CLOU, 0).setDepth(1.4).setVisible(!!fait); s.cases = CASES.map(([x, y]) => s.garde(jeu.add.image(s.ox + x, s.oy + y, 'meuble-case-avent', 1).setOrigin(0).setDepth(1.5).setVisible(!!fait)));
    if (fait) pose('meuble-curry-dort', 238, 154, 152, 1);
  },
  entre(s, jeu) { if (!s.data.fait) new Cine(jeu, 'rangement').joue((c) => boum(c, s, jeu)).then(() => { enBazar(s, jeu); joue(s, jeu); }); },
  demonte(s) { s.jeu.partieRangement?.(); },
};

// ---------- 1. Le placard ----------
async function boum(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, M = m?.pantin, f = jeu.effets, X = s.ox, Y = s.oy, p = s.placard, va = (q, x, y, t) => c.marche(q, X + x, Y + y, t);
  c.camera(X + 320, Y + 150, 1.35, 0.9); await Promise.all([va(L, 300, 188, 0.9), M && va(M, 372, 180, 0.9)]); L.regarde('droite'); M?.regarde('gauche'); await c.dire(T.debut1, 'lila-adulte'); await c.dire(T.debut2, 'max-adulte'); await c.dire(T.debut3, 'lila-adulte'); await c.dire(T.debut4, 'max-adulte');
  for (let i = 0; i < 3; i++) { son('coco'); p.setFrame(i > 0 ? 1 : 0); f.secousse(0.8 + i * 0.6, 220); await c.bouge(p, { angle: i % 2 ? -1.5 : 1.5, scaleX: 1.02 + i * 0.02 }, 0.09); await c.bouge(p, { angle: 0, scaleX: 1 }, 0.09); M?.regarde('droite'); await c.attendre(0.34 - i * 0.1); } M?.regarde('bas').expression('mal'); await c.dire(T.debut5, 'max-adulte');
  // Tout sort d'un coup, et Max avec
  p.setFrame(2); son('impact'); son('fusee'); f.secousse(6, 700); c.camera(X + 257, Y + 158, 1, 0.5); f.eclat(X + 424, Y + 138, { n: 40, image: [P.fumee, P.papier], teinte: [0xffffff, 0xffe0c0, 0xd8c8e8], z: 40, v: 220, haut: 110, vie: 1, profondeur: 2500 });
  const vols = s.trucs.map((o, i) => { const k = { t: 0 }, x0 = X + 424, y0 = Y + 120, haut = r(70, 130), tours = (i % 2 ? -1 : 1) * 360; o.im.setFrame(0).setDepth(2000 + i).setPosition(x0, y0); const vole = () => o.im.setPosition(x0 + (o.vx - x0) * k.t, y0 + (o.vy - y0) * k.t - Math.sin(k.t * Math.PI) * haut).setAngle(tours * k.t); return c.attendre(i * 0.05).then(() => { o.im.setVisible(true); c.anims.add(vole); return c.bouge(k, { t: 1 }, r(0.55, 0.8), 'Linear'); }).then(() => { c.anims.delete(vole); vole(); o.im.setAngle(0).setDepth(100 + o.vy - Y); if (c.saute) return; son(['ploc', 'coco', 'neige', 'pierre'][i % 4]); f.eclat(o.vx, o.vy, { n: 4, image: P.fumee, teinte: 0xe8d8c8, taille: 0.6, z: 2, v: 50, haut: 20 }); }); });
  L.regarde('droite').expression('mal'); c.bouge(L.boite, { x: X + LILA[0], y: Y + LILA[1] }, 0.5, 'Quad.out').then(() => L.regarde('gauche')); if (M) { M.ombre.setVisible(false); M.pose(4); M.boite.setDepth(1900); c.bouge(M.boite, { y: Y + 150 }, 0.28, 'Quad.out').then(() => c.bouge(M.boite, { y: Y + TAPIS[1] }, 0.36, 'Quad.in')); c.bouge(M.boite, { x: X + TAPIS[0], angle: -450 }, 0.66, 'Linear').then(() => { son('claque'); f.secousse(3, 260); allonge(s, M); }); }
  await Promise.all(vols); await c.attendre(0.5); L.expression('normal'); if (M) { M.expression('normal'); await c.dire(T.debut6, 'max-adulte'); }
}
function allonge(s, M) { M.ombre.setVisible(false); M.pose(null).regarde('bas'); M.boite.setAngle(-90).setScale(1).setPosition(s.ox + TAPIS[0], s.oy + TAPIS[1]).setDepth(100 + 196); }
// La pièce sens dessus dessous, quelle que soit la façon dont la scène s'est terminée.
function enBazar(s, jeu) {
  s.placard.setFrame(2).setAngle(0).setScale(1); for (const o of s.trucs) pose(o, o.vx, o.vy); const l = jeu.lila; l.x = s.ox + LILA[0]; l.y = s.oy + LILA[1]; l.vx = l.vy = 0; l.place(); l.pantin.regarde('gauche').expression('normal').pose(null); if (jeu.max) { allonge(s, jeu.max.pantin); jeu.max.pantin.expression('normal'); }
}
const pose = (o, x, y) => { o.x = x; o.y = y; o.range = false; o.im.setVisible(true).setFrame(0).setPosition(x, y).setAngle(0).setScale(1).setDepth(100 + y - o.im.scene.salle.oy); };

// La place que prend un objet posé en (x, y), et la part de lui que recouvre une autre boîte (0 à 1)
const boite = (o, x = o.x, y = o.y) => (o.max ? [x - 66, y - 26, x + 6, y + 12] : [x - o.im.width / 2, y - o.h, x + o.im.width / 2, y]);
const couvre = (a, b) => (Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]))) / Math.min((a[2] - a[0]) * (a[3] - a[1]), (b[2] - b[0]) * (b[3] - b[1]));
// Où retombe un objet lâché : l'endroit du sol le plus proche où on le voit bien, jamais derrière un meuble, derrière Lila, ni sur un autre objet.
function placeAuSol(s, jeu, o, x, y) {
  const l = jeu.lila, M = !o.max && !s.trucs.some((q) => q.max && q.range) && jeu.max?.pantin.boite, murs = [...s.caches, ...s.trucs.filter((q) => q !== o && q.range && q.d > 300).map((q) => boite(q, q.px, q.py)), [l.x - 18, l.y - 66, l.x + 18, l.y]], autres = s.trucs.filter((q) => q !== o && !q.max && !q.range).map((q) => boite(q)); if (M) autres.push(boite({ max: true }, M.x, M.y));
  let mieux = [x, y], cout = Infinity; for (let py = s.oy + 166; py <= s.oy + 274; py += 6) for (let px = s.ox + 56; px <= s.ox + 458; px += 6) { const b = boite(o, px, py); let c = Math.hypot(px - x, py - y); for (const m of murs) c += couvre(b, m) * 4000; for (const q of autres) c += Math.max(0, couvre(b, q) - 0.12) * 1500; if (c < cout) { cout = c; mieux = [px, py]; } }
  return mieux;
}

// ---------- 2. Le rangement ----------
function joue(s, jeu) {
  const { ui, effets: f } = jeu, m = jeu.max, M = m?.pantin, L = jeu.lila.pantin, cam = jeu.cameras.main, dit = new Set(); let tenu = null, doigt = null, prevu = null, idle = 0, serie = 0, bulle = null, fini = false, chat = null, invite = true, tempsBulle = 0;
  jeu.mode = 'rangement'; ui.gCoeurs.setVisible(false); ui.gCarte.setVisible(false); musique('noel');
  // Le compteur, et la main qui montre le geste
  const fondC = ui.add.graphics().setDepth(18), compte = texte(ui, 0, 0, '', { k: 5 / 3, teinte: 0xffe9a8 }).setDepth(19), main = s.garde(jeu.add.image(0, 0, 'meuble-main').setOrigin(0.3, 0.05).setDepth(3400).setVisible(false)), ombre = s.garde(jeu.add.image(0, 0, 'ombre').setAlpha(0).setDepth(3)), rayon = s.garde(jeu.add.image(0, 0, 'lueur').setTint(0xffe9a0).setBlendMode('ADD').setDepth(2899).setAlpha(0).setScale(1.6)); let ecrit = '';
  const range = () => s.trucs.filter((o) => o.range).length, compteur = () => { const t = T.compte(range(), s.trucs.length); if (t === ecrit) return; ecrit = t; compte.setText(t); const w = compte.width + 26; fondC.clear().fillStyle(0x1e1226, 0.86).fillRoundedRect(-w / 2, -12, w, 24, 8).lineStyle(1.34, 0xffd98a, 0.8).strokeRoundedRect(-w / 2 + 2, -10, w - 4, 20, 6); ui.tweens.add({ targets: [compte, fondC], scale: { from: 1.25, to: 1 }, duration: 220, ease: 'Back.out' }); }, place = () => { compte.setPosition(vue.l / 2, 17); fondC.setPosition(vue.l / 2, 17); }; place(); compteur();
  const parle = (t, duree = 2.4, qui = M) => { bulle?.detruit(); if (!t || !qui) return; bulle = new Bulle(jeu, t, { largeur: 176 }); bulle.qui = qui; tempsBulle = duree; };
  const teteDe = (p) => { const b = p.boite, a = (b.angle * Math.PI) / 180; return [b.x + Math.sin(a) * 46, b.y - Math.cos(a) * 46 - 22]; };
  const attends = (ms) => new Promise((ok) => jeu.time.delayedCall(ms, ok)), va = (cible, vers, ms, ease = 'Sine.inOut') => new Promise((ok) => jeu.tweens.add({ targets: cible, ...vers, duration: ms, ease, onComplete: ok }));
  const saut = () => { L.pose(4).expression('joie'); jeu.tweens.killTweensOf(L.boite); L.boite.y = jeu.lila.y; jeu.tweens.add({ targets: L.boite, y: jeu.lila.y - 9, yoyo: true, duration: 110, ease: 'Quad.out', onComplete: () => L.pose(null).expression('normal') }); };
  // Un point de l'écran, en coordonnées de la pièce
  const monde = (p) => ({ x: cam.scrollX + p.x / jeu.vise.z, y: cam.scrollY + p.y / jeu.vise.z });
  const restes = () => s.trucs.filter((o) => !o.range && !o.vole);
  const proche = (p) => restes().map((o) => { const [x, y] = milieu(o); return [o, Math.hypot(p.x - x, p.y - y) - o.im.depth * 0.01]; }).filter(([o, d]) => d < Math.max(28, o.h * 0.6) + (o.max ? 26 : 0)).sort((a, b) => a[1] - b[1])[0]?.[0];
  // La silhouette blanche à la place de l'objet
  const silhouette = (o) => { if (!o.ghost) { o.ghost = o.max ? s.garde(jeu.add.container(o.px, o.py, ['corps', 'tete'].map((n) => jeu.add.image(0, n === 'corps' ? -26 : -59, `${n}-${M.qui}`, 0).setOrigin(0.5, 0).setTint(0xffffff).setTintMode(1)))) : s.garde(jeu.add.image(o.px, o.py, o.im.texture.key, 1).setOrigin(0.5, 1).setTint(0xffffff).setTintMode(1)); o.ghost.setDepth(2900).setAlpha(0); } return o.ghost; };

  function prend(q) {
    if (jeu.mode !== 'rangement' || tenu || fini) return; const p = monde(q), o = proche(p); idle = 0;
    if (!o) { if (M && Math.hypot(p.x - (M.boite.x - 28), p.y - M.boite.y + 6) < 34 && !s.trucs.some((k) => k.max)) { son('ploc'); parle(T.touche[(serie++) % T.touche.length], 1.8); } return; }
    tenu = o; doigt = p; o.vite = 0; invite = false; o.depart = [p.x, p.y]; son('prend'); if (o.chat) son('chat'); o.im.setDepth(3000); if (o.max) { M.pose(4).expression('mal'); parle(T.porte, 2.2); } jeu.tweens.killTweensOf(o.im); jeu.tweens.add({ targets: o.im, scale: o.max ? 1.08 : 1.18, duration: 110, ease: 'Back.out' });
    const t = T.dit[o.nom]; if (t && !dit.has(o.nom) && !o.max && Math.random() < 0.75) { dit.add(o.nom); parle(t); }
  }
  const bouge = (q) => { if (tenu) doigt = monde(q); };
  function lache() {
    const o = tenu; if (!o) return; tenu = null; idle = 0; const [cx, cy] = milieu(o), bx = o.px, by = o.py - o.h / 2, d = Math.min(Math.hypot(cx - bx, cy - by), doigt ? Math.hypot(doigt.x - bx, doigt.y - by) : 1e9);
    if (d < TOLERANCE + (o.max ? 16 : 0)) return depose(o); if (Math.hypot(doigt.x - o.depart[0], doigt.y - o.depart[1]) < 8) o.montre = 1.6; // une simple touche : on montre où ça va
    // Raté : il retombe là où il est, sur le sol
    const [x, y] = placeAuSol(s, jeu, o, o.x, o.y + 12); o.vole = true; if (o.max) M.pose(null); va(o, { x, y }, 180 + Math.hypot(x - o.x, y - o.y) * 1.2, 'Bounce.out').then(() => { o.vole = false; o.im.setDepth(100 + y - s.oy); if (o.max) { M.expression('normal'); parle(T.tombe, 1.8); } }); jeu.tweens.add({ targets: o.im, scale: 1, angle: o.max ? -90 : 0, duration: 200 }); son('ploc'); f.eclat(x, y, { n: 4, image: P.fumee, teinte: 0xe8d8c8, taille: 0.5, z: 2, v: 40, haut: 16 });
  }
  function depose(o, vite) {
    o.vole = true; if (o.ghost) o.ghost.setAlpha(0); if (o.max) { M.ombre.setVisible(false); M.pose(null).regarde('bas').expression('normal'); } if (o.chat) o.im.setTexture('meuble-curry-dort', 0);
    jeu.tweens.killTweensOf(o.im); jeu.tweens.add({ targets: o.im, angle: 0, duration: 110 }); va(o, { x: o.px, y: o.py }, vite ? 160 : 130, 'Quad.out').then(() => {
      Object.assign(o, { vole: false, range: true }); o.im.setPosition(o.px, o.py).setAngle(0).setDepth(o.d); if (!o.max) o.im.setFrame(1); jeu.tweens.add({ targets: o.im, scaleX: { from: 1.25, to: 1 }, scaleY: { from: 0.78, to: 1 }, duration: 260, ease: 'Back.out' }); const n = range(); son('range', n - 1); if (o.chat) son('zzz'); f.eclat(o.px, o.py, { n: 10, image: [P.etoile, P.coeur], teinte: [0xffe08a, 0xff9aa8, 0xffffff], z: o.h / 2, v: 80, haut: 50, vie: 0.7, profondeur: 3100 }); if (n % 3 === 0) saut(); compteur(); suite(n);
    });
  }
  // Ce qui arrive en chemin : Curry, puis le dernier « objet »
  function suite(n) {
    const total = s.trucs.length; if (n === 7 && !chat) { chat = true; curry(); return; } if (n < total || fini) return;
    if (chat === true) return; // Curry n'a pas fini sa bêtise
    if (M && !s.trucs.some((o) => o.max)) { const o = { nom: 'max', max: true, im: M.boite, h: 50, px: s.ox + FAUTEUIL[0], py: s.oy + 270, d: 100 + 277, x: M.boite.x, y: M.boite.y }; jeu.time.delayedCall(500, () => { s.trucs.push(o); compteur(); son('erreur'); invite = true; idle = -0.6; M.expression('mal'); parle(T.dernier, 3); }); return; }
    gagne();
  }
  async function curry() {
    const im = s.garde(jeu.add.image(s.ox + 20, s.oy + 200, 'curry').setOrigin(0.5, 1).setDepth(1600)), trotte = jeu.tweens.add({ targets: im, scaleY: { from: 1, to: 0.9 }, yoyo: true, repeat: -1, duration: 90 }), bond = async (x, y, ms, haut = 40) => { const x0 = im.x, y0 = im.y, k = { t: 0 }; im.setFlipX(x < x0); await new Promise((ok) => jeu.tweens.add({ targets: k, t: 1, duration: ms, ease: 'Linear', onUpdate: () => im.setPosition(x0 + (x - x0) * k.t, y0 + (y - y0) * k.t - Math.sin(k.t * Math.PI) * haut), onComplete: ok })); im.setPosition(x, y); };
    son('chat'); im.setFlipX(false); await va(im, { x: s.ox + 120 }, 500, 'Linear'); const o = FRAGILES.map((n) => s.trucs.find((q) => q.nom === n && q.range)).find(Boolean); trotte.stop(); im.setScale(1);
    if (o) { son('galop'); await bond(o.px - 26, o.py, 420, 46); son('ploc'); im.setFlipX(false); await attends(450); parle(T.chat1, 1.7); await attends(850); for (let i = 0; i < 2; i++) { await va(im, { x: o.px - 20 }, 90); await va(im, { x: o.px - 26 }, 120); o.im.x = o.px + 3 + i * 3; son('coco'); await attends(240); } Object.assign(o, { range: false, vole: true }); compteur(); const [x, y] = placeAuSol(s, jeu, o, o.px + (o.px > s.ox + 200 ? 10 : 34), s.oy + 190); son('glisse'); jeu.tweens.add({ targets: o.im, angle: 200, duration: 380 }); o.im.setDepth(1500); await va(o, { x, y }, 400, 'Quad.in'); son('casse'); f.secousse(2, 160); pose(o, x, y); o.vole = false; f.eclat(x, y, { n: 8, image: P.fumee, teinte: 0xe8d8c8, z: 4, v: 70 }); parle(T.chat2, 2.2); await attends(500); }
    son('galop'); await bond(s.ox + 194, s.oy + 236, 460, 30); son('ploc'); im.setDepth(100 + 236); const q = { nom: 'curry', chat: true, im, h: 30, px: s.ox + 238, py: s.oy + 155, d: 100 + 152, x: im.x, y: im.y }; s.trucs.push(q); chat = q; compteur(); if (range() === s.trucs.length) suite(range());
  }
  // Déjà fait une autre fois : le bouton « Passer » range tout, à toute vitesse
  async function toutSeul() { ui.passer(null); if (tenu) lache(); cmd.glisse = null; if (chat === true) await attends(3600); chat ||= {}; for (let k = 0; k < 3; k++) { for (const o of s.trucs.filter((q) => !q.range)) { while (o.vole) await attends(60); o.im.setDepth(3000); depose(o, true); await attends(110); } await attends(750); } }

  jeu.animation = (dt) => {
    idle += dt; compteurSuit(); L.anime(dt, 0); if (M && !tenu?.max) M.tete.y = -59 + (Math.sin(s.ta * 2.4) > 0.4 ? 1 : 0); if (bulle) { tempsBulle -= dt; bulle.suit(...teteDe(bulle.qui)); if (tempsBulle < 0) { bulle.detruit(); bulle = null; } }
    // L'objet tenu suit le doigt, un peu au-dessus, et se balance
    if (tenu && doigt) { const o = tenu, k = 1 - Math.exp(-26 * dt), x = doigt.x, y = doigt.y + o.h / 2 - (cmd.tactile ? 24 : 0), dx = (x - o.x) * k; o.x += dx; o.y += (y - o.y) * k; o.vite += (Math.max(-28, Math.min(28, dx / dt / 9)) - o.vite) * Math.min(1, dt * 12); o.im.setAngle(o.max ? o.im.angle + (o.vite + Math.sin(s.ta * 14) * 5 - o.im.angle) * Math.min(1, dt * 12) : o.vite); }
    ombre.setAlpha(tenu ? 0.25 : 0); if (tenu) ombre.setPosition(tenu.x, Math.max(s.oy + 150, tenu.y + 16));
    for (const o of s.trucs) if (!o.range || o.vole) o.im.setPosition(o.x, o.y);
    // Sans rien faire pendant un moment, une main montre un objet et sa place
    const reste = restes(), seuil = invite ? 1 : reste.length < 4 ? 3.5 : 7; if (tenu || idle < seuil || !reste.length || fini) { prevu = null; main.setVisible(false); } else { if (!prevu || prevu.range || prevu.vole) prevu = reste.find((o) => ['coussin', 'max'].includes(o.nom)) || reste[(Math.random() * reste.length) | 0]; const t = ((idle - seuil) % 2.2) / 2.2, e = Math.max(0, Math.min(1, (t - 0.18) / 0.55)), q = e * e * (3 - 2 * e), [x, y] = milieu(prevu); main.setVisible(true).setAlpha(t < 0.1 ? t * 10 : t > 0.85 ? Math.max(0, (1 - t) / 0.15) : 1).setScale(t > 0.12 && t < 0.76 ? 0.92 : 1.05).setPosition(x + (prevu.px - x) * q, y + (prevu.py - prevu.h / 2 - y) * q); }
    const bat = 0.5 + Math.sin(s.ta * 7) * 0.22; let vu = null; for (const o of s.trucs) { if (o.montre > 0) o.montre -= dt; const oui = !o.range && !o.vole && (o === tenu || o === prevu || o.montre > 0); if (oui) vu = o; if (oui || o.ghost) silhouette(o).setAlpha(oui ? bat : 0); } rayon.setAlpha(vu ? 0.35 + bat * 0.3 : 0); if (vu) rayon.setPosition(vu.px, vu.py - vu.h / 2);
  };
  const compteurSuit = () => { if (compte.x !== Math.round(vue.l / 2)) place(); };
  const nettoie = jeu.partieRangement = () => { cmd.glisse = null; jeu.partieRangement = null; bulle?.detruit(); bulle = null; compte.destroy(); fondC.destroy(); }; jeu.events.once('shutdown', () => { cmd.glisse = null; jeu.partieRangement = null; });
  function gagne() {
    if (fini) return; fini = true; cmd.glisse = null; ui.passer(null); [main, ombre, rayon, ...s.trucs.map((o) => o.ghost).filter(Boolean)].forEach((o) => o.setVisible(false)); saut(); son('victoire'); for (let i = 0; i < 6; i++) jeu.time.delayedCall(i * 130, () => f.eclat(s.ox + r(80, 440), s.oy + r(150, 260), { n: 14, image: [P.etoile, P.papier, P.coeur], teinte: [0xffe08a, 0xff6a7a, 0x7ad0ff, 0x9aee8a, 0xffffff], z: r(20, 60), v: 120, haut: 120, vie: 1.2, profondeur: 3100 }));
    ui.banniere(T.gagne, T.gagne2); s.placard.setFrame(3); jeu.time.delayedCall(2300, () => { nettoie(); jeu.animation = null; ui.gCoeurs.setVisible(true); ui.gCarte.setVisible(true); new Cine(jeu, 'rangement-fin').joue((c) => cadeau(c, s, jeu)).then(() => bilan(s, jeu)); });
  }
  s.triche = { restes, monde: (x, y) => ({ x: (x - cam.scrollX) * jeu.vise.z, y: (y - cam.scrollY) * jeu.vise.z }), tolere: TOLERANCE }; // pour le robot d'essai
  cmd.glisse = { prend, bouge, lache }; ui.banniere(T.titre, T.aide); if (partie.vus.includes('rangement-fin')) ui.passer(toutSeul);
}

// ---------- 3. Le calendrier gagné… et vidé ----------
async function cadeau(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, M = jeu.max?.pantin, a = jeu.add, f = jeu.effets, X = s.ox, Y = s.oy, voile = s.garde(a.rectangle(X - 400, Y - 300, 1400, 1000, 0x140c1c, 0).setOrigin(0).setDepth(4000)); let mache = false; c.anims.add(() => { if (mache) L.expression(Math.floor(s.ta * 12) % 2 ? 'bisou' : 'joie'); });
  L.regarde('gauche').expression('normal').pose(null); c.camera(X + 340, Y + 172, 1.15, 0.8); await c.dire(T.fin1, 'max-adulte'); const k = s.cal.setVisible(true).setDepth(3000).setScale(0.1).setPosition(X + 404, Y + 236); son('cadeau'); M?.pose(4); await c.bouge(k, { x: X + 380, y: Y + 212, scale: 0.8 }, 0.4, 'Back.out'); await c.bouge(k, { x: X + CLOU[0], y: Y + CLOU[1], scale: 1 }, 0.55, 'Cubic.inOut'); k.setDepth(1.4); M?.pose(null); son('coco'); f.secousse(1.2, 120); f.eclat(X + CLOU[0], Y + CLOU[1], { n: 16, image: P.etoile, teinte: [0xffe08a, 0xffffff], z: 40, v: 110, haut: 50, vie: 0.8, profondeur: 1500 }); await c.attendre(0.3); await c.dire(T.fin2, 'max-adulte'); L.expression('joie'); await c.dire(T.fin3, 'lila-adulte');
  // Cinq minutes plus tard
  await c.bouge(voile, { fillAlpha: 1 }, 0.35); L.expression('normal').regarde('haut'); L.boite.setPosition(X + 302, Y + 170).setDepth(270); c.camera(X + 318, Y + 122, 1.75, 0.1); M?.regarde('bas').expression('cligne'); const t = c.saute ? null : texte(jeu, X + 318, Y + 122, T.plus, { k: 5 / 3, teinte: 0xffe9a8 }).setDepth(4001); son('tictac'); await c.attendre(1.3); t?.destroy(); await c.bouge(voile, { fillAlpha: 0 }, 0.3);
  L.pose(4); mache = true; const ordre = s.cases.map((_, i) => i).sort((p, q) => ((p * 7) % 24) - ((q * 7) % 24)), vols = []; for (const [n, i] of ordre.entries()) { const q = s.cases[i].setVisible(true).setFrame(0), x = q.x + 7, y = q.y + 7; if (!c.saute) { son('papier'); if (n % 3 === 0) son('range', n / 3 | 0); f.eclat(x, y, { n: 3, image: [P.etoile, P.papier], teinte: [0xffe08a, 0xffffff], z: 0, v: 46, haut: 24, vie: 0.5, profondeur: 1500 }); } const b = s.garde(a.image(x, y, 'meuble-chocolat').setDepth(1600).setVisible(!c.saute)); vols.push(c.attendre(0.1).then(() => { q.setFrame(1); return c.bouge(b, { x: X + 302, y: Y + 140, angle: 260, scale: 0.7 }, 0.26, 'Quad.in'); }).then(() => { b.setVisible(false); if (n % 3 === 1) son('miam'); })); await c.attendre(0.075); }
  await Promise.all(vols); mache = false; L.pose(null).expression('joie'); await c.attendre(0.4); c.camera(X + 340, Y + 172, 1.15, 0.6); if (M) { M.regarde('gauche').expression('normal'); await c.dire(T.fin4, 'max-adulte'); L.regarde('droite'); await c.dire(T.fin5, 'lila-adulte'); M.expression('mal'); await c.dire(T.fin6, 'max-adulte'); await c.dire(T.fin7, 'lila-adulte'); M.expression('normal'); await c.attendre(0.2); } voile.setVisible(false);
}
function bilan(s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max; s.data.fait = s.data.nettoyee = true; s.placard.setFrame(3); s.cal.setVisible(true).setDepth(1.4).setScale(1).setPosition(s.ox + CLOU[0], s.oy + CLOU[1]); s.cases.forEach((q) => q.setVisible(true).setFrame(1)); L.pose(null).expression('normal').regarde('bas'); l.x = s.ox + 302; l.y = s.oy + 172; l.place(); if (m) { const b = m.pantin.boite; m.pantin.pose(null).expression('normal').ombre.setVisible(true); b.setAngle(0).setScale(1); m.x = s.ox + 346; m.y = s.oy + 226; m.dir = 'bas'; }
  jeu.cortege.oublie(); l.soigne(20); son('ramasse'); jeu.effets.eclat(l.x, l.y, { n: 12, image: P.coeur, teinte: 0xff9aa8, z: 26 }); jeu.effets.mot(l.x, l.y - 66, T.effet, 0xff9aa8); s.lache(partie.souvenirs.includes('souvenir-avent') ? 'doudou' : 'souvenir-avent', s.ox + 257, s.oy + 216); jeu.ui.carte();
}
