// Le Poulet de Chongqing : il crache des piments, bondit, fait jaillir l'huile et charge en flammes.
// À chaque phase il devient plus rouge et plus rapide. Un verre de lait éteint tout autour de Lila… et lui aussi.
import Phaser from 'phaser';
import { Boss } from './base.js';
import { P } from '../moteur/effets.js';
import { puissance } from '../moteur/objets.js';
import { son } from '../audio/sons.js';
import { Bulle } from '../interface/bulles.js';
import { enCercle } from '../ennemis/outils.js';
import { TEXTES } from '../textes/textes.js';
const T = TEXTES.poulet, C = 'tirs-chine', au = (a) => a[(Math.random() * a.length) | 0], r = (a, b) => a + Math.random() * (b - a);
// duree : nombre de secondes de tirs qu'il encaisse (sa vie suit la force de Lila) ; vite : vitesse à chaque phase ;
// souffle : temps où il est épuisé ; lait : temps entre deux verres ; eteint : rayon où le lait éteint les flammes.
export const REGLAGES_POULET = { duree: 46, vite: [1, 1.14, 1.3], souffle: 4.6, lait: 11, eteint: 130, mouille: 3.4, piment: 116, charge: 320, marche: 124, flaque: 6 };
const R = REGLAGES_POULET;
// Poses : 0 debout, 1-2 pas, 3 gonfle, 4 crache, 5 se tasse, 6 bond, 7 épuisé, 8 charge, 9 cocorico, 10 boit, 11 content
const TX = { 3: -9, 4: 6, 5: 2, 7: 2, 8: 17, 9: -4, 10: 1 }, TY = { 1: 1, 2: 1, 3: -4, 4: 5, 5: 13, 6: -9, 7: 15, 8: 28, 9: -9 }, BAS = { 1: -1, 2: -1, 3: -2, 5: 14, 6: -10, 7: 9, 8: 8, 9: -2 }; // où sont la tête et la queue selon la pose
const CALME = { 0: 0, 1: 1, 2: 2, 10: 3, 11: 4 };

export class Poulet extends Boss {
  constructor(jeu, s) {
    super(jeu, s.ox + 257, s.oy + 178, { pv: Math.round(puissance(jeu.lila.s) * R.duree), r: 33, hautCible: 16, garde: 0.6, nom: T.complet }); const a = jeu.add;
    Object.assign(this, { ox: s.ox, oy: s.oy, b: s.bornes, pose: 0, face: -1, z: 0, ex: 1, ey: 1, phase: 0, chaleur: 0, mouille: 0, rouge: 0, flash: 0, tLait: 7, fontaines: [], calme: false, cache: false });
    this.g = a.graphics().setDepth(3.4); this.om = a.image(0, 0, 'ombre').setDepth(3); this.mare = a.image(0, 0, 'flaque', 0).setOrigin(0.5, 28 / 46).setDepth(2.7).setVisible(false); this.brasier = a.image(0, 0, 'brasier', 0).setOrigin(0.5, 1); this.queue = a.image(0, 0, 'feu-queue', 0).setOrigin(0.5, 0.94); this.crete = a.image(0, 0, 'feu-crete', 0).setOrigin(0.5, 0.96); this.im = a.image(0, 0, 'poulet-1', 0); this.anime(0, jeu.lila);
  }
  get v() { return R.vite[this.phase]; }
  // ---- apparence ----
  parle(s, d = 1.5) { this.bulle?.detruit(); this.bulle = new Bulle(this.jeu, s, { fond: 0xffe0b0, largeur: 150 }); this.finBulle = d; }
  clignote() { this.flash = 0.07; this.im.setTint(0xfff0d0).setTintMode(Phaser.TintModes.FILL); this.jeu.effets.eclat(this.x, this.y, { n: 1, image: P.papier, teinte: au([0xffb04a, 0xff5a3c]), z: 50, v: 60 }); if (!this.faible && !this.bulle && Math.random() < 0.04) this.parle(au(T.plaintes), 1); }
  touche(degats) { super.touche(this.mouille > 0 && !this.faible ? degats * 2.4 : degats); }
  bec() { return [this.x + this.face * (60 + (TX[this.pose] || 0)), this.y - 68 + (TY[this.pose] || 0) - this.z]; }
  anime(dt, l) {
    const f = this.face, p = this.pose, y = this.y - this.z, prof = 100 + this.y - this.oy, k = ((this.t * 10) | 0) % 4, souffle = Math.sin(this.t * (this.faible ? 5.5 : 2.6)), feu = this.chaleur; this.ex += (1 - this.ex) * Math.min(1, dt * 9); this.ey += (1 - this.ey) * Math.min(1, dt * 9); this.mouille = Math.max(0, this.mouille - dt);
    this.chaleur += ((this.calme || this.froid || this.mouille > 0 ? 0 : this.faible ? 0.5 : 1) - feu) * Math.min(1, dt * 4); const X = this.x + (this.tremble ? r(-1.6, 1.6) : 0), voit = !this.cache;
    this.im.setTexture(this.calme ? 'poulet-calme' : `poulet-${this.phase + 1}`, this.calme ? CALME[p] ?? 0 : p).setOrigin(f > 0 ? 80 / 180 : 100 / 180, 144 / 152).setFlipX(f < 0).setPosition(X, y).setScale(this.ex * (1 - souffle * 0.012), this.ey * (1 + souffle * 0.016)).setDepth(this.prof ?? prof).setVisible(voit); this.om.setPosition(this.x, this.y).setScale(2.5 * (1 - this.z / 190), 2 * (1 - this.z / 190)).setAlpha(voit && !this.sansOmbre ? 0.34 : 0);
    const pf = (this.prof ?? prof) - 0.2, vue = voit && feu > 0.08; this.crete.setVisible(vue).setFrame(k).setPosition(X + f * (20 + (TX[p] || 0)) * this.ex, y + (-101 + (TY[p] || 0)) * this.ey).setScale(feu * (1.32 + this.phase * 0.18)).setDepth(pf).setFlipX(f < 0); this.queue.setVisible(vue).setFrame((k + 2) % 4).setPosition(X - f * 45, y + (-46 + (BAS[p] || 0)) * this.ey).setRotation(-f * 0.3).setScale(feu * (1.15 + this.phase * 0.17)).setDepth(pf);
    const gros = this.phase > 1 ? feu : 0; this.brasier.setVisible(voit && gros > 0.1).setFrame((k + 1) % 4).setPosition(X + f * 3, y + 6).setScale(gros).setDepth(pf - 0.1).setAlpha(0.92); this.mare.setVisible(voit && gros > 0.1 && this.z < 6).setFrame(k).setPosition(this.x, this.y + 3).setScale(gros * 2.2, gros * 1.5);
    if (this.flash > 0 && (this.flash -= dt) <= 0) this.im.clearTint().setTintMode(Phaser.TintModes.MULTIPLY); const e = this.jeu.effets;
    if (voit && this.faible && Math.random() < dt * 8) e.eclat(this.x + f * 26, this.y, { n: 1, image: P.fumee, teinte: 0xe8e0e8, z: 96, v: 16, haut: 34, grav: -4, vie: 1, taille: 0.8 }); else if (voit && feu > 0.6 && Math.random() < dt * (5 + this.phase * 5)) e.eclat(this.x + r(-40, 40), this.y, { n: 1, image: P.carre, teinte: au([0xffd84a, 0xff8a2c, 0xff4a2c]), z: r(20, 100), v: 16, haut: 46, grav: -10, vie: 0.8, taille: 0.45 });
    if (this.bulle) { const [bx] = this.bec(); this.bulle.suit((this.x + bx) / 2 + f * 20, y - 118 + (TY[p] || 0), null); if ((this.finBulle -= dt) <= 0) { this.bulle.detruit(); this.bulle = null; } }
    // Lila a la bouche en feu : visage rouge et vapeur par les oreilles
    if (this.rouge > 0) { this.rouge -= dt; const t = l.pantin.tete; t.setTint(Math.floor(this.rouge * 9) % 2 ? 0xff7a62 : 0xff9a84); if (Math.random() < dt * 16) for (const c of [-1, 1]) e.eclat(l.x + c * 15, l.y, { n: 1, image: P.fumee, teinte: 0xffffff, z: 42, v: 10, haut: 26, grav: -6, vie: 0.6, taille: 0.5 }); if (this.rouge <= 0) t.clearTint(); }
    if (!this.mort && this.fil && !this.faible && this.mouille <= 0 && this.z < 14 && Math.hypot(l.x - this.x, (l.y - this.y + 4) * 1.4) < 35 + this.phase * 2) l.blesse(1, this);
  }
  maj(dt, l) {
    if (l.vie < (this.vieAvant ?? 0)) { this.rouge = 1.7; this.jeu.effets.mot(l.x, l.y - 64, au(T.pique), 0xff8a5a); } this.vieAvant = l.vie; this.g.clear(); super.maj(dt, l); if (this.mort) return; this.coule(dt, l);
    // Un verre de lait tombe du ciel de temps en temps, loin du poulet
    const s = this.jeu.salle, verre = s.ramassables.find((q) => q.type === 'lait'); if (verre) { if (Math.random() < dt * 9) this.jeu.effets.eclat(verre.x, verre.y, { n: 1, image: P.etoile, teinte: 0xffffff, z: 20 + verre.z, v: 26, haut: 30, grav: 20, vie: 0.7, taille: 0.7 }); } else if (this.fil && (this.tLait -= dt * (l.vie <= 3 ? 1.6 : 1)) <= 0) { this.tLait = R.lait; const [x, y] = [[88, 128], [426, 128], [88, 258], [426, 258], [257, 262]].map((q) => [this.ox + q[0], this.oy + q[1]]).map((q) => [q, Math.min(150, Math.hypot(q[0] - this.x, q[1] - this.y)) - Math.hypot(q[0] - l.x, q[1] - l.y) * 0.35 + r(0, 40)]).sort((a, b) => b[1] - a[1])[0][0]; s.lache('lait', x, y); Object.assign(s.ramassables.at(-1), { z: 170, vz: 0 }); this.jeu.max?.dit('lait', true); }
  }
  // Lila vient de boire un verre : tout s'éteint autour d'elle.
  lait(l) {
    const { effets: e, sol, tirs } = this.jeu; son('lait'); sol.eteint(l.x, l.y, R.eteint); for (let i = tirs.ennemis.length - 1; i >= 0; i--) if (Math.hypot(tirs.ennemis[i].x - l.x, tirs.ennemis[i].y - l.y) < R.eteint) tirs.creve(tirs.ennemis, i, 0xffffff); this.rouge = Math.min(this.rouge, 0.01); this.tLait = R.lait;
    for (const [q, d] of [[R.eteint, 0.5], [R.eteint * 0.7, 0.36]]) e.anneau(l.x, l.y - 4, q, 0xffffff, d); e.eclat(l.x, l.y, { n: 26, image: [P.goutte, P.rond], teinte: [0xffffff, 0xd8ecff], z: 24, v: 190, haut: 80, vie: 0.7 }); if (!this.mort && Math.hypot(this.x - l.x, this.y - l.y) < R.eteint + 24 && this.z < 30) { this.mouille = R.mouille; this.parle(au(T.mouille), 1.6); son('pschit'); e.eclat(this.x, this.y, { n: 12, image: P.fumee, teinte: 0xffffff, z: 60, v: 60, haut: 50, grav: -6, vie: 1 }); }
  }
  // ---- outils des attaques ----
  borne(x, y) { return [Math.max(this.b.x0 + 60, Math.min(this.b.x1 - 60, x)), Math.max(this.b.y0 + 30, Math.min(this.b.y1 - 14, y))]; }
  regarde(l) { if (Math.abs(l.x - this.x) > 8) this.face = l.x < this.x ? -1 : 1; }
  rond(x, y, k, q = 40) { this.g.fillStyle(0xff3a2a, 0.16 + k * 0.24).fillEllipse(x, y, q * 2 * k, q * 1.3 * k); this.g.lineStyle(1.6, Math.floor(this.t * 10) % 2 ? 0xffd84a : 0xff5a3c, 0.9).strokeEllipse(x, y, q * 2, q * 1.3); }
  *va(x, y) { [x, y] = this.borne(x, y); const x0 = this.x, y0 = this.y, d = Math.hypot(x - x0, y - y0); if (d < 8) return; this.face = x < x0 ? -1 : 1; yield* this.attend(d / (R.marche * this.v), (k) => { this.x = x0 + (x - x0) * k; this.y = y0 + (y - y0) * k; this.pose = Math.floor(this.t * 8 * this.v) % 2 ? 1 : 2; this.z = Math.abs(Math.sin(this.t * 12)) * 3; }); this.z = 0; this.pose = 0; }
  *marche() { const l = this.jeu.lila, c = l.x > this.ox + 257 ? -1 : 1; yield* this.va(l.x + c * r(120, 170), l.y + r(-30, 30)); this.regarde(l); }
  // ---- attaques ----
  // Éventail de piments : des bandes rouges montrent où ils vont passer.
  *crache(n, vagues) {
    const l = this.jeu.lila; let a = 0; this.regarde(l); this.parle(au(T.piments), 1.3); son('prepare'); this.pose = 3; this.tremble = true; const X = () => this.x + this.face * 44, Y = () => this.y - 12, angle = (i) => a + (i - (n - 1) / 2) * 0.27;
    yield* this.attend(0.85 / this.v, (k) => { if (k < 0.72) { this.regarde(l); a = Math.atan2(l.y - Y(), l.x - X()); } for (let i = 0; i < n; i++) { const c = Math.cos(angle(i)), s = Math.sin(angle(i)), L = 50 + 150 * k; this.g.fillStyle(0xff4a2a, 0.2 + k * 0.22).fillPoints([[-s * 6, c * 6], [-s * 7 + c * L, c * 7 + s * L], [s * 7 + c * L, -c * 7 + s * L], [s * 6, -c * 6]].map(([p, q]) => ({ x: X() + p, y: Y() + q })), true); } }); this.tremble = false;
    for (let v = 0; v < vagues; v++) { this.pose = 4; this.ex = 1.08; this.ey = 0.94; son('crache'); son('feu'); for (let i = 0; i < n; i++) this.jeu.tirs.mechant(X(), Y(), Math.cos(angle(i)), Math.sin(angle(i)), { planche: C, image: 10, coul: 10, v: R.piment * (0.9 + this.v * 0.12), portee: 340, tourne: 7, taille: 1.3, z: 32 }); yield* this.attend(0.24 / this.v); if (v < vagues - 1) { this.pose = 3; yield* this.attend(0.26 / this.v); a += (v % 2 ? -1 : 1) * 0.14; } } yield* this.attend(0.3 / this.v); this.pose = 0;
  }
  // Grand bond : l'ombre montre où il retombe, et il laisse une flaque d'huile brûlante.
  *bond() {
    const { lila: l, sol, effets: e } = this.jeu; this.regarde(l); this.pose = 5; this.parle(au(T.bond), 1.1); son('cot'); let c = this.borne(l.x, l.y); yield* this.attend(0.62 / this.v, (k) => { if (k < 0.8) c = this.borne(l.x, l.y); this.cible = { x: c[0], y: c[1] }; this.regarde(l); this.rond(c[0], c[1], k * 0.6); });
    const x0 = this.x, y0 = this.y; this.pose = 6; this.ey = 1.14; son('bat'); yield* this.attend(0.8 / this.v, (k) => { this.x = x0 + (c[0] - x0) * k; this.y = y0 + (c[1] - y0) * k; this.z = Math.sin(k * Math.PI) * 86; this.rond(c[0], c[1], 0.6 + k * 0.4); }); this.z = 0; this.cible = null; this.pose = 5; this.ex = 1.24; this.ey = 0.72; son('impact'); son('huile'); e.secousse(4, 260); e.anneau(this.x, this.y, 64, 0xffb04a, 0.35);
    e.eclat(this.x, this.y, { n: 16, image: [P.goutte, P.fumee], teinte: [0xff8a2c, 0xffd84a], z: 4, v: 150, haut: 60 }); if (Math.hypot(l.x - this.x, (l.y - this.y) * 1.35) < 46) l.blesse(1, this); sol.feu(this.x, this.y + 4, 'flaque', { vie: R.flaque }); enCercle(this, 6 + this.phase * 2, Math.random(), { planche: C, image: 9, coul: 3, v: 90, portee: 116, z: 8 }, 26); yield* this.attend(0.42 / this.v); this.pose = 0;
  }
  // Jets d'huile : ça frémit dans les cercles jaunes, puis ça jaillit.
  *huile(n) {
    const l = this.jeu.lila, pris = []; this.regarde(l); this.pose = 9; this.parle(au(T.huile), 1.4); son('cocorico'); yield* this.attend(0.35 / this.v);
    for (let i = 0; i < n; i++) { let x, y, q = 0; do { [x, y] = i ? [r(this.b.x0 + 30, this.b.x1 - 30), r(this.b.y0 + 26, this.b.y1 - 14)] : [l.x, l.y]; } while (++q < 20 && pris.some((o) => Math.hypot(o[0] - x, o[1] - y) < 56)); pris.push([x, y]); this.jaillit(x, y, 1.05 / Math.sqrt(this.v)); yield* this.attend(0.14); } yield* this.attend(0.8 / this.v); this.pose = 0; yield* this.attend(0.25);
  }
  jaillit(x, y, d) { const a = this.jeu.add, z = a.image(x, y, 'zone-huile').setOrigin(0.5, 24 / 46).setDepth(2.8).setAlpha(0), j = a.image(x, y + 3, 'geyser', 0).setOrigin(0.5, 92 / 96).setDepth(100 + y - this.oy).setVisible(false); this.fontaines.push({ x, y, d, t: 0, z, j }); }
  coule(dt, l) {
    for (const f of [...this.fontaines]) { f.t += dt; const k = f.t / f.d; if (k < 1) { f.z.setAlpha(Math.min(1, k * 3) * (0.7 + Math.sin(f.t * 20) * 0.3)).setScale(0.6 + Math.min(1, k * 2) * 0.4); if (k > 0.5) f.j.setVisible(true).setFrame(0).setScale(0.7 + k * 0.3); continue; }
      if (!f.on) { f.on = true; f.z.setVisible(false); son('geyser'); this.jeu.effets.secousse(1.2, 120); } const u = f.t - f.d; f.j.setVisible(true).setScale(1).setFrame(u < 0.55 ? 1 + (((u * 16) | 0) % 2) : 3); if (Math.random() < dt * 30) this.jeu.effets.eclat(f.x, f.y, { n: 1, image: P.goutte, teinte: [0xffb04a, 0xff7a2c], z: 60, v: 60, haut: 40 }); if (u < 0.55 && Math.hypot(l.x - f.x, (l.y - f.y) * 1.5) < 21) l.blesse(1, f); if (u > 0.72) { this.jeu.sol.feu(f.x, f.y, 'flaque', { taille: 0.62, vie: 2.4 }); this.fontaines.splice(this.fontaines.indexOf(f), 1); f.z.destroy(); f.j.destroy(); } }
  }
  // Charge en flammes, d'un bord à l'autre, sur la bande rouge.
  *charge(n) {
    const { lila: l, sol, effets: e } = this.jeu, g = this.b.x0 + 60, d = this.b.x1 - 60; yield* this.va(l.x > this.ox + 257 ? g : d, l.y);
    for (let i = 0; i < n; i++) {
      this.face = this.x < this.ox + 257 ? 1 : -1; this.pose = 5; this.parle(au(T.charge), 1.2); son('cot'); this.tremble = true; yield* this.attend(0.9 / this.v, (k, dt) => { if (k < 0.7) this.y += (this.borne(0, l.y)[1] - this.y) * Math.min(1, dt * 5); this.bande = this.y; const w = 442; this.g.fillStyle(0xff3a2a, 0.18 + k * 0.24).fillRect(this.b.x0, this.y - 22, w, 34); for (let m = 0; m < 10; m++) { const u = ((m / 10 + this.t * 0.9) % 1) * w, x = this.face > 0 ? this.b.x0 + u : this.b.x1 - u, q = this.face * 7; this.g.fillStyle(0xffe08a, 0.8 * Math.sin((u / w) * Math.PI)).fillTriangle(x - q, this.y - 12, x + q, this.y - 5, x - q, this.y + 2); } }); this.tremble = false;
      this.pose = 8; son('bat'); son('feu'); const fin = this.face > 0 ? d : g; let trace = 0; while ((fin - this.x) * this.face > 0) { const dt = yield, p = R.charge * (0.86 + this.v * 0.14) * dt; this.x += this.face * p; trace += p; this.z = Math.abs(Math.sin(this.t * 20)) * 4; if (trace > 34) { trace = 0; sol.feu(this.x - this.face * 40, this.y + r(-6, 4), 'flammeche', { vie: 2.1, taille: 1.3 }); } if (Math.random() < dt * 30) e.eclat(this.x - this.face * 40, this.y, { n: 1, image: P.fumee, teinte: 0xffc08a, z: 20, v: 30, taille: 0.8 }); }
      this.x = fin; this.z = 0; this.bande = null; this.pose = 5; this.ex = 0.8; this.ey = 1.14; son('claque'); e.secousse(3.4, 220); e.eclat(this.x + this.face * 40, this.y, { n: 12, image: P.papier, teinte: [0xffb04a, 0xff5a3c, 0xfff0d0], z: 40, v: 90, vie: 0.9 }); yield* this.attend(0.45 / this.v);
    } this.pose = 0; this.regarde(l);
  }
  // Pluie de piments : la marmite explose, chaque ombre par terre annonce une chute.
  *pluie(n) {
    const { lila: l, sol, effets: e } = this.jeu; this.regarde(l); this.pose = 9; this.parle(au(T.pluie), 1.5); son('cocorico'); yield* this.attend(0.4); son('geyser'); e.secousse(2.4, 260); e.eclat(this.ox + 257, this.oy + 120, { n: 18, image: [P.goutte, P.carre], teinte: [0xff5a2c, 0xffb04a], z: 66, v: 70, haut: 120, vie: 0.9, profondeur: 1.8 });
    for (let i = 0; i < n; i++) { const [x, y] = i % 3 ? [r(this.b.x0 + 18, this.b.x1 - 18), r(this.b.y0 + 18, this.b.y1 - 8)] : [l.x + l.vx * 0.25, l.y + l.vy * 0.25]; sol.chute(Math.max(this.b.x0 + 12, Math.min(this.b.x1 - 12, x)), Math.max(this.b.y0 + 14, Math.min(this.b.y1 - 6, y)), { planche: 'piment-ciel', images: 2, duree: 1.2 / Math.sqrt(this.v), haut: 240, r: 14, pied: 1, arrive: (X, Y) => { son('ploc'); e.eclat(X, Y, { n: 7, image: P.carre, teinte: [0xff5a2c, 0xffd84a], z: 3, v: 80, haut: 50, vie: 0.4 }); if (Math.random() < 0.35) sol.feu(X, Y, 'flammeche', { vie: 1.5 }); } }); yield* this.attend(0.17); } yield* this.attend(0.7); this.pose = 0;
  }
  *repos(s) { this.pose = 7; this.faible = true; this.parle(au(T.fatigue), 2.3); son('pfiou'); this.jeu.max?.dit('vulnerable', true); let n = 1; yield* this.attend(s, (k) => { if (k * s > n * 1.5) { n++; son('pfiou'); } }); this.faible = false; this.pose = 3; son('cot'); this.tLait = Math.min(this.tLait, 1); yield* this.attend(0.4); this.pose = 0; }
  // Passe à la phase suivante quand sa vie est descendue d'un tiers.
  *monte() {
    const p = this.pv < this.pvMax / 3 ? 2 : this.pv < (this.pvMax * 2) / 3 ? 1 : 0; if (p <= this.phase) return; const e = this.jeu.effets; this.pose = 3; this.tremble = true; this.mouille = 0; son('prepare'); this.parle(p > 1 ? T.phase3 : T.phase2, 2.6); yield* this.attend(1.1); this.tremble = false; this.phase = p; this.pose = 9; this.ey = 1.2; son('cocorico'); son('feu'); son('impact'); e.secousse(5, 520); this.jeu.ui.teinte(0xff4a1c, 0.05 + p * 0.03);
    for (const [q, d] of [[130, 0.6], [90, 0.45]]) e.anneau(this.x, this.y - 6, q, 0xff7a2c, d); e.eclat(this.x, this.y, { n: 34, image: [P.carre, P.goutte, P.etoile], teinte: [0xffd84a, 0xff7a2c, 0xff3a1c], z: 60, v: 210, haut: 120, vie: 1 }); yield* this.attend(1.2); this.pose = 0;
  }
  *scenario() {
    yield* this.attend(0.7); let tour = 0;
    for (;;) {
      yield* this.marche(); yield* this.crache(this.phase ? 5 : 3, 1 + this.phase); yield* this.monte();
      for (let i = 0; i < (this.phase > 1 ? 2 : 1); i++) yield* this.bond(); yield* this.monte();
      if (this.phase) { yield* tour % 2 ? this.huile(2 + this.phase * 2) : this.charge(this.phase); yield* this.monte(); } else { yield* this.marche(); yield* this.huile(2); yield* this.monte(); }
      if (this.phase > 1) yield* this.pluie(9); else if (this.phase && tour % 2 === 0) yield* this.huile(3); else yield* this.crache(3, 1 + this.phase);
      yield* this.bond(); yield* this.repos(R.souffle - this.phase * 0.3); yield* this.monte(); tour++;
    }
  }
  // Pour le robot d'essai : le point sûr le plus proche.
  refuge(l) {
    const { sol } = this.jeu, z = [...this.fontaines.map((f) => [f.x, f.y, 34]), ...sol.chutes.map((c) => [c.x, c.y, c.r + 16]), ...sol.feux.map((f) => [f.x, f.y, f.rx + 14])]; if (this.cible) z.push([this.cible.x, this.cible.y, 66]); const mal = (x, y) => z.some((q) => Math.hypot(q[0] - x, (q[1] - y) * 1.3) < q[2]) || (this.bande && y > this.bande - 38 && y < this.bande + 26); if (!mal(l.x, l.y)) return null;
    let m = null, d = 1e9; for (let x = this.b.x0 + 14; x < this.b.x1 - 10; x += 14) for (let y = this.b.y0 + 14; y < this.b.y1 - 6; y += 12) { const q = Math.hypot(x - l.x, y - l.y) + (Math.hypot(x - this.x, y - this.y) < 70 ? 200 : 0); if (q < d && !mal(x, y)) { d = q; m = { x, y }; } } return m;
  }
  range() { this.g.clear(); this.fontaines.forEach((f) => { f.z.destroy(); f.j.destroy(); }); this.fontaines = []; this.cible = this.bande = null; this.tremble = false; }
  surMort() { this.range(); this.jeu.sol.vide(); this.pose = 7; this.faible = true; this.jeu.lila.pantin.tete.clearTint(); this.rouge = 0; this.jeu.ui.teinte(0xff4a1c, 0); this.jeu.tweens.add({ targets: this, z: 0, duration: 260, ease: 'Quad.in' }); this.jeu.salle.lieu.gagne(this.jeu.salle, this.jeu, this); }
  detruit() { super.detruit(); this.range(); this.jeu.ui.teinte(0xff4a1c, 0); this.bulle?.detruit(); [this.g, this.om, this.mare, this.brasier, this.queue, this.crete, this.im].forEach((o) => o.destroy()); }
}
