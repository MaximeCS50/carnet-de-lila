// Le Grand Paquet : il fouette avec son ruban, bondit, fait pleuvoir des cadeaux. Et chaque fois qu'il s'abîme, son couvercle saute :
// un ancien boss en surgit sur un ressort, en bonnet de Noël, avec une de ses attaques d'autrefois.
import Phaser from 'phaser';
import { Boss } from './base.js';
import { P } from '../moteur/effets.js';
import { puissance } from '../moteur/objets.js';
import { son } from '../audio/sons.js';
import { Bulle } from '../interface/bulles.js';
import { enCercle } from '../ennemis/outils.js';
import { TEXTES } from '../textes/textes.js';
const T = TEXTES.paquet, C = 'tirs-noel', au = (a) => a[(Math.random() * a.length) | 0], r = (a, b) => a + Math.random() * (b - a);
// duree : nombre de secondes de tirs qu'il encaisse (sa vie suit la force de Lila) ; souffle : temps où il est épuisé après chaque surprise ;
// vite : ce qu'il gagne en vitesse à chaque surprise ; ruban : longueur du fouet ; marche : vitesse de ses petits bonds.
export const REGLAGES_PAQUET = { duree: 46, souffle: 4.2, vite: 0.055, ruban: 215, marche: 130 };
const R = REGLAGES_PAQUET, ANCIENS = ['jc', 'jury', 'conducteur', 'durian', 'poulet'];
// Visages : 0 calme, 1 cligne, 2 fâché, 3 crie, 4 effort, 5 épuisé, 6 touché, 7 larme, 8 heureux

export class Paquet extends Boss {
  constructor(jeu, s) {
    super(jeu, s.ox + 257, s.oy + 176, { pv: Math.round(puissance(jeu.lila.s) * R.duree), r: 40, hautCible: 14, garde: 0.6, nom: T.complet }); const a = jeu.add;
    Object.assign(this, { ox: s.ox, oy: s.oy, b: s.bornes, pose: 0, z: 0, ex: 1, ey: 1, phase: 0, ouvre: 0, sort: 0, penche: 0, flash: 0, fouets: [], bandes: [], objets: [], ancien: null, cache: false });
    this.g = a.graphics().setDepth(3.4); this.om = a.image(0, 0, 'ombre').setDepth(3); this.fond = a.image(0, 0, 'paquet-interieur').setOrigin(0.5, 0.5); this.ressorts = Array.from({ length: 6 }, () => a.image(0, 0, 'ressort').setVisible(false)); this.diable = a.image(0, 0, 'surprise-jc', 0).setOrigin(0.5, 1).setVisible(false); this.im = a.image(0, 0, 'paquet-1', 0).setOrigin(0.5, 1); this.couv = a.image(0, 0, 'paquet-couvercle', 0).setOrigin(0.5, 1); this.anime(0, jeu.lila);
  }
  get v() { return 1 + this.phase * R.vite; }
  get usure() { return this.phase > 3 ? 2 : this.phase > 1 ? 1 : 0; }
  // ---- apparence ----
  parle(s, d = 1.6, ancien = false) { this.bulle?.detruit(); this.bulle = new Bulle(this.jeu, s, { fond: ancien ? 0xd8f4dc : 0xffe4e0, largeur: 160 }); this.finBulle = d; this.bulleHaute = ancien; }
  clignote() { this.flash = 0.07; this.im.setTint(0xfff0d0).setTintMode(Phaser.TintModes.FILL); this.jeu.effets.eclat(this.x + r(-40, 40), this.y, { n: 1, image: P.papier, teinte: au([0xe8304a, 0xffd24a, 0xffffff]), z: r(30, 80), v: 60 }); if (!this.faible && !this.bulle && Math.random() < 0.03) this.parle(au(T.plaintes), 1); }
  // Il ne peut pas être vaincu tant que tous les anciens boss ne sont pas sortis : sa vie s'arrête au palier suivant, et le couvercle saute.
  get palier() { return this.phase < 5 ? this.pvMax * (1 - (this.phase + 1) / 6) : 0; }
  touche(degats) { const p = this.palier; if (p && this.pv <= p) { son('pare'); this.clignote(); return; } if (p) degats = Math.min(degats, (this.pv - p + 0.01) / (this.faible ? 2 : this.garde)); super.touche(degats); }
  anime(dt, l) {
    const y = this.y - this.z, prof = this.prof ?? 100 + this.y - this.oy, souffle = Math.sin(this.t * (this.faible ? 5.5 : 2.6)), voit = !this.cache, e = this.jeu.effets; this.ex += (1 - this.ex) * Math.min(1, dt * 9); this.ey += (1 - this.ey) * Math.min(1, dt * 9);
    const X = this.x + (this.tremble ? r(-1.7, 1.7) : 0), sx = this.ex * (1 - souffle * 0.01), sy = this.ey * (1 + souffle * 0.014), haut = y + 3 - 92 * sy, f = this.pose === 0 && this.t % 3.4 < 0.12 ? 1 : this.pose; this.im.setTexture(`paquet-${this.usure + 1}`, f).setPosition(X, y + 3).setScale(sx, sy).setDepth(prof).setVisible(voit);
    this.om.setPosition(this.x, this.y - 2).setScale(3 * (1 - this.z / 210), 2 * (1 - this.z / 210)).setAlpha(voit && !this.sansOmbre ? 0.34 : 0); const o = this.ouvre; this.couv.setFrame(this.usure).setPosition(X + o * 44 + this.penche * 3, haut + 21 - o * 46 - Math.abs(this.penche) * 3).setScale(sx, 1).setRotation(o * 0.62 + this.penche * 0.09 + (this.faible ? Math.sin(this.t * 3) * 0.04 : 0)).setDepth(prof + (o > 0.15 ? -0.5 : 0.1)).setVisible(voit && !this.sansCouvercle);
    this.fond.setPosition(X, haut + 1).setScale(sx, 1).setDepth(prof - 0.3).setVisible(voit && (o > 0.05 || !!this.sansCouvercle)); const d = this.diable, k = this.sort, bas = haut + 34 - k * 50, tail = this.ancien === 'poulet' ? 0.8 : 0.9; d.setScale(tail).setVisible(voit && k > 0.02).setPosition(X + Math.sin(this.t * 5) * 3 * k, bas).setDepth(prof - 0.1).setRotation(Math.sin(this.t * 5) * 0.05 * k); this.ressorts.forEach((q, i) => { const Y = haut + 4 - i * 7; q.setVisible(voit && k > 0.02 && Y > bas - 6).setPosition(X + Math.sin(this.t * 5) * 3 * k * (i / 6), Y).setDepth(prof - 0.2 + i * 0.001); });
    if (this.flash > 0 && (this.flash -= dt) <= 0) this.im.clearTint().setTintMode(Phaser.TintModes.MULTIPLY); if (voit && this.faible && Math.random() < dt * 7) e.eclat(this.x + r(-50, 50), this.y, { n: 1, image: P.papier, teinte: au([0xffd24a, 0xffffff]), z: r(70, 100), v: 20, haut: 20, vie: 1, taille: 0.7 });
    if (this.bulle) { if (this.bulleHaute) { this.bulle.suit(this.x - this.bulle.l / 2 - 46, bas - d.height * tail * 0.5 + this.bulle.h / 2, null); this.bulle.pointe.setPosition(this.bulle.l / 2, -this.bulle.h / 2).setAngle(-90); } else this.bulle.suit(this.x, haut - 46 - o * 10, null); if ((this.finBulle -= dt) <= 0) { this.bulle.detruit(); this.bulle = null; } }
    if (!this.mort && this.fil && !this.faible && this.z < 14 && Math.abs(l.x - this.x) < 60 && l.y - this.y < 9 && l.y - this.y > -26) l.blesse(1, this);
  }
  maj(dt, l) { this.g.clear(); this.prepareBandes(); super.maj(dt, l); if (this.mort) return; this.fouette(dt, l); }
  // ---- outils des attaques ----
  borne(x, y) { return [Math.max(this.b.x0 + 72, Math.min(this.b.x1 - 72, x)), Math.max(this.b.y0 + 34, Math.min(this.b.y1 - 12, y))]; }
  rond(x, y, k, q = 40) { this.g.fillStyle(0xe8304a, 0.16 + k * 0.24).fillEllipse(x, y, q * 2 * k, q * 1.2 * k); this.g.lineStyle(1.6, Math.floor(this.t * 10) % 2 ? 0xffd24a : 0xe8304a, 0.95).strokeEllipse(x, y, q * 2, q * 1.2); }
  // Bandes rouges qui annoncent ce qui va traverser la salle : { y, h, k, sens }
  prepareBandes() { for (const q of this.bandes) { this.g.fillStyle(0xe8304a, 0.14 + q.k * 0.26).fillRect(this.b.x0, q.y - q.h, 442, q.h + 6); for (let m = 0; m < 9; m++) { const u = ((m / 9 + this.t * 0.9) % 1) * 442, x = q.sens > 0 ? this.b.x0 + u : this.b.x1 - u, w = q.sens * 7; this.g.fillStyle(0xfff0c0, 0.85 * Math.sin((u / 442) * Math.PI)).fillTriangle(x - w, q.y - q.h / 2 - 7, x + w, q.y - q.h / 2, x - w, q.y - q.h / 2 + 7); } } }
  *va(x, y) { [x, y] = this.borne(x, y); const x0 = this.x, y0 = this.y, d = Math.hypot(x - x0, y - y0); if (d < 10) return; const n = Math.max(1, Math.round(d / 46)); let pas = 0; yield* this.attend(d / (R.marche * this.v), (k) => { this.x = x0 + (x - x0) * k; this.y = y0 + (y - y0) * k; this.z = Math.abs(Math.sin(k * n * Math.PI)) * 11; this.penche = Math.sin(k * n * Math.PI * 2) * 0.8; if ((k * n | 0) > pas) { pas = k * n | 0; son('neige'); this.ex = 1.07; this.ey = 0.92; } }); this.z = 0; this.penche = 0; }
  *marche() { const l = this.jeu.lila, c = l.x > this.ox + 257 ? -1 : 1; yield* this.va(l.x + c * r(120, 165), l.y + r(-26, 26)); }
  // ---- ses attaques à lui ----
  // Le ruban : une bande montre où il va claquer.
  *rubans(n) {
    const l = this.jeu.lila; this.parle(au(T.rubans), 1.3); this.pose = 2; let a = 0; const angles = () => Array.from({ length: n }, (_, i) => a + (i - (n - 1) / 2) * 0.5), X = () => this.x, Y = () => this.y - 6; son('prepare'); this.tremble = true;
    yield* this.attend(0.85 / this.v, (k) => { if (k < 0.7) a = Math.atan2(l.y - Y(), l.x - X()); for (const q of angles()) { const c = Math.cos(q), s = Math.sin(q), L = R.ruban * (0.3 + k * 0.7); this.g.fillStyle(0xe8304a, 0.2 + k * 0.24).fillPoints([[-s * 9, c * 9], [-s * 9 + c * L, c * 9 + s * L], [s * 9 + c * L, -c * 9 + s * L], [s * 9, -c * 9]].map(([p, m]) => ({ x: X() + p, y: Y() + m })), true); } }); this.tremble = false; this.pose = 3; son('fouet');
    for (const q of angles()) this.fouets.push({ x: X(), y: Y(), c: Math.cos(q), s: Math.sin(q), a: q, t: 0, ims: Array.from({ length: 10 }, (_, i) => this.jeu.add.image(0, 0, i === 9 ? 'bout-ruban' : 'ruban').setOrigin(i === 9 ? 0 : 0.5, 0.5).setRotation(q).setScale(1, 0.8).setVisible(false)) }); yield* this.attend(0.62); this.pose = 0;
  }
  fouette(dt, l) {
    for (const f of [...this.fouets]) { f.t += dt; const L = R.ruban * (f.t < 0.14 ? f.t / 0.14 : f.t < 0.34 ? 1 : Math.max(0, 1 - (f.t - 0.34) / 0.24)), pas = R.ruban / 9; f.ims.forEach((im, i) => { const d = i === 9 ? L : (i + 0.5) * pas, onde = Math.sin(i * 1.1 - f.t * 26) * 5 * (1 - Math.min(1, f.t * 5)); im.setVisible(d <= L + 1 && L > 8).setPosition(f.x + f.c * d - f.s * onde, f.y - 8 + f.s * d + f.c * onde).setDepth(100 + f.y + f.s * d - this.oy - 1); });
      const dx = l.x - f.x, dy = l.y - f.y, u = dx * f.c + dy * f.s, w = Math.abs(-dx * f.s + dy * f.c); if (f.t < 0.36 && u > 20 && u < L + 14 && w < 14) l.blesse(1, { x: l.x - f.c * 10, y: l.y - f.s * 10 }); if (f.t > 0.6) { f.ims.forEach((q) => q.destroy()); this.fouets.splice(this.fouets.indexOf(f), 1); } }
  }
  // Grand bond : l'ombre montre où il retombe ; des étoiles partent tout autour.
  *bond() {
    const { lila: l, effets: e } = this.jeu; this.pose = 4; this.parle(au(T.bond), 1.1); let c = this.borne(l.x, l.y); yield* this.attend(0.62 / this.v, (k) => { if (k < 0.8) c = this.borne(l.x, l.y); this.cible = { x: c[0], y: c[1] }; this.ey = 1 - k * 0.2; this.ex = 1 + k * 0.12; this.rond(c[0], c[1], k * 0.6, 54); });
    const x0 = this.x, y0 = this.y; this.pose = 3; this.ey = 1.16; son('ressort'); yield* this.attend(0.82 / this.v, (k) => { this.x = x0 + (c[0] - x0) * k; this.y = y0 + (c[1] - y0) * k; this.z = Math.sin(k * Math.PI) * 92; this.rond(c[0], c[1], 0.6 + k * 0.4, 54); }); this.z = 0; this.cible = null; this.pose = 2; this.ex = 1.2; this.ey = 0.74; son('impact'); e.secousse(4, 260); e.anneau(this.x, this.y, 76, 0xffffff, 0.4);
    e.eclat(this.x, this.y, { n: 18, image: [P.fumee, P.rond], teinte: [0xffffff, 0xcfe6fa], z: 4, v: 160, haut: 60 }); if (Math.abs(l.x - this.x) < 58 && Math.abs(l.y - this.y + 6) < 30) l.blesse(1, this); enCercle(this, 7 + Math.min(3, this.phase), Math.random(), { planche: C, image: 8, coul: 4, v: 88, portee: 150, z: 8, tourne: 4 }, 42); yield* this.attend(0.45 / this.v); this.pose = 0;
  }
  // Pluie de cadeaux : chaque ombre par terre annonce une chute.
  *pluie(n) {
    const { lila: l, sol } = this.jeu; this.pose = 3; this.parle(au(T.pluie), 1.5); son('grelots'); this.ouvre = 0; yield* this.attend(0.3, (k) => { this.ouvre = k * 0.4; }); this.jeu.effets.eclat(this.x, this.y, { n: 14, image: P.papier, teinte: [0xe8304a, 0xffd24a, 0x3aa05c], z: 96, v: 90, haut: 160, vie: 0.9 });
    for (let i = 0; i < n; i++) { const [x, y] = this.place(i % 3 ? r(this.b.x0, this.b.x1) : l.x + l.vx * 0.25, i % 3 ? r(this.b.y0, this.b.y1) : l.y + l.vy * 0.25); sol.chute(x, y, { planche: 'cadeau-ciel', image: (Math.random() * 4) | 0, duree: 1.2 / Math.sqrt(this.v), haut: 240, r: 15, pied: 1, arrive: (X, Y) => { son('papier'); this.jeu.effets.eclat(X, Y, { n: 9, image: [P.papier, P.carre], teinte: [0xe8304a, 0xffd24a, 0xffffff], z: 6, v: 90, haut: 60, vie: 0.5 }); } }); yield* this.attend(0.19); }
    yield* this.attend(0.5, (k) => { this.ouvre = 0.4 * (1 - k); }); this.ouvre = 0; this.pose = 0;
  }
  place(x, y, m = 16) { return [Math.max(this.b.x0 + m, Math.min(this.b.x1 - m, x)), Math.max(this.b.y0 + m, Math.min(this.b.y1 - 6, y))]; }
  *repos(s) { this.pose = 5; this.faible = true; this.parle(au(T.fatigue), 2.3); son('pfiou'); this.jeu.max?.dit('vulnerable', true); let n = 1; yield* this.attend(s, (k) => { if (k * s > n * 1.5) { n++; son('pfiou'); } }); this.faible = false; this.pose = 0; this.ey = 1.12; yield* this.attend(0.3); }
  // ---- les anciens boss ----
  *surprise() {
    if (this.phase > 4 || this.pv > this.palier + 0.02) return; const i = this.phase, nom = ANCIENS[i], e = this.jeu.effets; this.tremble = true; this.pose = 6; son('papier'); this.parle(T.deborde[i], 1.7); yield* this.va(this.ox + 257, this.oy + 206); this.tremble = true; this.pose = 6; let n = 0; yield* this.attend(1, (k) => { this.penche = Math.sin(k * 34) * k; if (k > n * 0.25) { n++; son('papier'); } }); this.penche = 0; this.tremble = false; this.pose = 3;
    // Pop ! le couvercle s'envole, le ressort se détend
    son('ressort'); son('impact'); e.secousse(4, 300); e.eclat(this.x, this.y, { n: 34, image: [P.papier, P.etoile, P.carre], teinte: [0xffd24a, 0xe8304a, 0x3aa05c, 0xffffff], z: 96, v: 170, haut: 150, vie: 1.1 }); this.ancien = nom; this.diable.setTexture(`surprise-${nom}`, 0); yield* this.attend(0.34, (k) => { const q = 1 - (1 - k) ** 3; this.ouvre = q; this.sort = q * 1.22; }); yield* this.attend(0.2, (k) => { this.sort = 1.22 - k * 0.22; }); this.pose = 6; this.parle(T.surprises[nom], 2.3, true); yield* this.attend(1);
    this.diable.setFrame(1); yield* this[nom](); this.diable.setFrame(0); this.bandes = []; yield* this.attend(0.35);
    // Et on referme
    yield* this.attend(0.26, (k) => { this.sort = 1 - k; }); this.ancien = null; yield* this.attend(0.14, (k) => { this.ouvre = 1 - k; }); this.sort = this.ouvre = 0; son('claque'); this.ey = 0.8; this.ex = 1.12; this.phase++; e.eclat(this.x, this.y, { n: 14, image: P.papier, teinte: [0xe8304a, 0xffffff], z: 70, v: 110, haut: 80 }); if (this.phase === 5) this.parle(T.dernier, 2); yield* this.attend(0.25); yield* this.repos(R.souffle);
  }
  // Un objet qui traverse la salle sur sa bande : renvoie quand il est sorti.
  *traverse(y, sens, h, annonce, dessine, large, vitesse, bruit) {
    const l = this.jeu.lila, q = { y, h, k: 0, sens }; this.bandes.push(q); son(bruit[0]); yield* this.attend(annonce, (k) => { q.k = k; }); son(bruit[1]); this.bandes.splice(this.bandes.indexOf(q), 1); this.actif2 = q; let x = sens > 0 ? -large : 442 + large; const ims = dessine(); this.objets.push(...ims); this.jeu.effets.secousse(1.6, 400);
    while (sens > 0 ? x - large < 442 : x + large > 0) { const dt = yield; x += sens * vitesse * dt; ims.forEach((im, i) => im.suit(this.b.x0 + x, y, i)); if (Math.random() < dt * 24) this.jeu.effets.eclat(this.b.x0 + Math.max(0, Math.min(442, x)), y, { n: 1, image: P.fumee, teinte: 0xffffff, z: 4, v: 40, taille: 0.7 }); if (Math.abs(l.x - this.b.x0 - x) < large * 0.94 && l.y < y + 5 && l.y > y - h) l.blesse(1, { x: l.x, y: l.y > y - h / 2 ? y - h : y + 10 }); }
    ims.forEach((im) => im.destroy()); this.objets = this.objets.filter((o) => !ims.includes(o)); this.actif2 = null;
  }
  // JC : ses gros poings traversent la salle.
  *jc() { const l = this.jeu.lila; for (let i = 0; i < 3; i++) { const sens = i % 2 ? -1 : 1, [, y] = this.place(0, l.y + 8, 30); yield* this.traverse(y, sens, 34, 0.85, () => [Object.assign(this.jeu.add.image(0, 0, 'jc-poing', 1).setScale(1.15).setRotation(-sens * 1.571), { suit(x, Y) { this.setPosition(x, Y - 17).setDepth(100 + Y - (l.jeu.salle.oy)).setVisible(x > l.jeu.salle.bornes.x0 + 6 && x < l.jeu.salle.bornes.x1 - 6); } })], 20, 430, ['prepare', 'poing']); son('claque'); } }
  // Le jury : des tampons tombent, un par un.
  *jury() {
    const { lila: l, sol, effets: e } = this.jeu, s = this.jeu.salle; for (let i = 0; i < 5; i++) { const [x, y] = this.place(l.x + l.vx * 0.2, l.y + l.vy * 0.2, 24); son('prepare'); sol.chute(x, y, { planche: 'jury-tampon', duree: 0.95, haut: 230, r: 26, pied: 0.86, arrive: (X, Y) => { son('tampon'); son('impact'); e.secousse(3, 180); e.eclat(X, Y, { n: 12, image: P.fumee, teinte: 0xffffff, z: 2, v: 120 }); const q = s.garde(this.jeu.add.image(X, Y, 'jury-marque').setDepth(2.1).setAngle(r(-12, 12)).setAlpha(0.8)); this.jeu.tweens.add({ targets: q, alpha: 0, delay: 2600, duration: 900 }); } }); yield* this.attend(0.72); } yield* this.attend(0.5);
  }
  // Le RER B : il est à l'heure, et il passe à travers la salle.
  *conducteur() {
    const l = this.jeu.lila, s = this.jeu.salle; for (const sens of [1, -1]) { const y = this.oy + (l.y - this.oy > 196 ? 262 : 178); yield* this.traverse(y, sens, 46, 1.25, () => [['rer-motrice', sens > 0 ? 0 : 1, 160], ['rer-wagon', 0, 144]].map(([n, f, w], i) => Object.assign(this.jeu.add.image(0, 0, n, f).setOrigin(0, 1), { suit(x, Y) { const X = sens > 0 ? (i ? x - 142 : x - 6) : i ? x - 2 : x - 154, a = Math.max(0, s.bornes.x0 - X), b = Math.min(w, s.bornes.x1 - X); this.setVisible(b > a).setPosition(X, Y + 4).setDepth(100 + Y - s.oy); if (b > a) this.setCrop(a, 0, b - a, 58); } })), 148, 400, ['klaxon', 'train']); }
  }
  // Le Durian : des boules piquantes roulent du ciel et laissent des épines.
  *durian() { const { lila: l, sol, effets: e } = this.jeu; for (let i = 0; i < 6; i++) { const [x, y] = this.place(i % 2 ? r(this.b.x0, this.b.x1) : l.x, i % 2 ? r(this.b.y0, this.b.y1) : l.y, 26); son('prout'); sol.chute(x, y, { planche: 'durian-boule', images: 3, taille: 0.42, duree: 1, haut: 90, de: [this.x, this.y, 130], r: 20, arrive: (X, Y) => { son('piquants'); e.secousse(2, 140); sol.feu(X, Y, 'epines', { vie: 2.6 }); enCercle({ jeu: this.jeu, x: X, y: Y }, 5, Math.random(), { image: 6, planche: C, coul: 4, v: 78, portee: 92, taille: 0.8 }); } }); yield* this.attend(0.5); } yield* this.attend(0.7); }
  // Le Poulet : des flammes en éventail, puis des piments du ciel.
  *poulet() {
    const { lila: l, sol } = this.jeu, X = this.x, Y = this.y - 4; son('cocorico'); for (let v = 0; v < 2; v++) { let a = 0; yield* this.attend(0.75, (k) => { if (k < 0.7) a = Math.atan2(l.y - Y, l.x - X); for (let i = -2; i < 3; i++) { const c = Math.cos(a + i * 0.32), s = Math.sin(a + i * 0.32), L = 60 + 130 * k; this.g.fillStyle(0xff4a2a, 0.2 + k * 0.2).fillPoints([[-s * 6, c * 6], [-s * 7 + c * L, c * 7 + s * L], [s * 7 + c * L, -c * 7 + s * L], [s * 6, -c * 6]].map(([p, q]) => ({ x: X + p, y: Y + q })), true); } }); son('feu'); for (let i = -2; i < 3; i++) this.jeu.tirs.mechant(X, Y, Math.cos(a + i * 0.32), Math.sin(a + i * 0.32), { planche: C, image: 4, coul: 3, v: 126, portee: 320, taille: 1.3, z: 30 }); }
    for (let i = 0; i < 8; i++) { const [x, y] = this.place(i % 3 ? r(this.b.x0, this.b.x1) : l.x, i % 3 ? r(this.b.y0, this.b.y1) : l.y); sol.chute(x, y, { planche: 'piment-ciel', images: 2, duree: 1.05, haut: 240, r: 14, pied: 1, arrive: (x1, y1) => { son('ploc'); if (Math.random() < 0.5) sol.feu(x1, y1, 'flammeche', { vie: 1.5 }); } }); yield* this.attend(0.18); } yield* this.attend(0.9);
  }
  *scenario() {
    yield* this.attend(0.7); let tour = 0; const suite = function* (a) { yield* a; yield* this.surprise(); }.bind(this);
    for (;;) {
      yield* suite(this.marche()); yield* suite(this.rubans(this.phase > 2 ? 3 : this.phase ? 2 : 1)); yield* suite(this.bond()); if (this.phase > 1) yield* suite(this.bond());
      yield* suite(tour % 2 ? this.rubans(3) : this.pluie(6 + this.phase)); yield* suite(this.marche()); if (this.phase > 2) yield* suite(this.pluie(8)); yield* suite(this.bond()); yield* this.repos(2.6); yield* this.surprise(); tour++;
    }
  }
  // Pour le robot d'essai : le point sûr le plus proche.
  refuge(l) {
    const { sol } = this.jeu, z = [...sol.chutes.map((c) => [c.x, c.y, c.r + 16]), ...sol.feux.map((f) => [f.x, f.y, f.rx + 14])]; if (this.cible) z.push([this.cible.x, this.cible.y, 80]); const bandes = [...this.bandes, this.actif2].filter(Boolean), mal = (x, y) => z.some((q) => Math.hypot(q[0] - x, (q[1] - y) * 1.3) < q[2]) || bandes.some((q) => y < q.y + 14 && y > q.y - q.h - 10) || (Math.abs(x - this.x) < 74 && y - this.y < 18 && y - this.y > -38); if (!mal(l.x, l.y)) return null;
    let m = null, d = 1e9; for (let x = this.b.x0 + 14; x < this.b.x1 - 10; x += 14) for (let y = this.b.y0 + 14; y < this.b.y1 - 6; y += 12) { const q = Math.hypot(x - l.x, y - l.y); if (q < d && !mal(x, y)) { d = q; m = { x, y }; } } return m;
  }
  range() { this.g.clear(); this.fouets.forEach((f) => f.ims.forEach((q) => q.destroy())); this.fouets = []; this.objets.forEach((o) => o.destroy()); this.objets = []; this.bandes = []; this.actif2 = this.cible = this.ancien = null; this.tremble = false; this.penche = this.sort = this.ouvre = 0; }
  surMort() { this.range(); this.jeu.sol.vide(); this.pose = 7; this.faible = true; this.jeu.tweens.add({ targets: this, z: 0, duration: 260, ease: 'Quad.in' }); this.jeu.salle.lieu.gagne(this.jeu.salle, this.jeu, this); }
  detruit() { super.detruit(); this.range(); this.bulle?.detruit(); [this.g, this.om, this.fond, ...this.ressorts, this.diable, this.im, this.couv].forEach((o) => o.destroy()); }
}
