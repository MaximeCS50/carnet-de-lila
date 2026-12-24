// Le Durian royal : il tire ses piquants, lâche des nuages qui puent, roule comme une boule et fait la bombe dans la piscine.
// À chaque phase il mûrit : plus doré, plus rapide. Un ventilateur allumé chasse les nuages, et lui donne froid.
import Phaser from 'phaser';
import { Boss } from './base.js';
import { creeEnnemi } from '../ennemis/base.js';
import { P } from '../moteur/effets.js';
import { puissance } from '../moteur/objets.js';
import { son } from '../audio/sons.js';
import { Bulle } from '../interface/bulles.js';
import { TEXTES } from '../textes/textes.js';
const T = TEXTES.durian, D = 'tirs-thai', au = (a) => a[(Math.random() * a.length) | 0], r = (a, b) => a + Math.random() * (b - a);
// duree : nombre de secondes de tirs qu'il encaisse (sa vie suit la force de Lila) ; vite : vitesse à chaque phase ; souffle : temps où il est planté ;
// vent : temps de repos d'un ventilateur ; frais : durée où il grelotte (il prend plus de dégâts) ; puants : nombre de nuages en même temps.
export const REGLAGES_DURIAN = { duree: 44, vite: [1, 1.12, 1.25], souffle: 4.6, marche: 112, roule: 285, piquant: 106, vague: 92, vent: 8, frais: 3.6, puants: 6 };
const R = REGLAGES_DURIAN, COLS = 9;
// Poses : 0 debout, 1-2 pas, 3 gonfle, 4 crie, 5 se tasse, 6 saute, 7 planté, 9 rit, 10 bras ouverts, 11 ému
const CALME = { 0: 0, 1: 1, 2: 2, 9: 3, 10: 4, 11: 5 };

export class Durian extends Boss {
  constructor(jeu, s) {
    super(jeu, s.ox + 257, s.oy + 196, { pv: Math.round(puissance(jeu.lila.s) * R.duree), r: 37, hautCible: 24, garde: 0.6, nom: T.complet }); const a = jeu.add;
    Object.assign(this, { ox: s.ox, oy: s.oy, b: s.bornes, pose: 0, z: 0, ex: 1, ey: 1, taille: 1, phase: 0, frais: 0, flash: 0, boule: false, rot: 0, vagues: [], calme: false, cache: false });
    this.g = a.graphics().setDepth(3.4); this.om = a.image(0, 0, 'ombre').setDepth(3); this.im = a.image(0, 0, 'durian-1', 0).setOrigin(0.5, 170 / 176); this.roue = a.image(0, 0, 'durian-boule', 0).setVisible(false); this.anime(0, jeu.lila);
  }
  get v() { return R.vite[this.phase] * (this.frais > 0 ? 0.78 : 1); }
  // ---- apparence ----
  parle(s, d = 1.5) { this.bulle?.detruit(); this.bulle = new Bulle(this.jeu, s, { fond: 0xf4f0b0, largeur: 160 }); this.finBulle = d; }
  clignote() { this.flash = 0.07; for (const i of [this.im, this.roue]) i.setTint(0x5c5a34).setTintMode(Phaser.TintModes.ADD); // il s'éclaire sans disparaître (il est grand)
    this.jeu.effets.eclat(this.x, this.y, { n: 1, image: P.carre, teinte: au([0x9cbc48, 0xffdc6c]), z: 60, v: 70 }); if (!this.faible && !this.bulle && Math.random() < 0.035) this.parle(au(T.plaintes), 1); }
  touche(degats) { super.touche(this.frais > 0 && !this.faible ? degats * 2.2 : degats); }
  anime(dt, l) {
    const p = this.pose, y = this.y - this.z, prof = this.prof ?? 100 + this.y - this.oy, souffle = Math.sin(this.t * (this.faible ? 5 : 2.4)), voit = !this.cache, k = this.taille; this.ex += (1 - this.ex) * Math.min(1, dt * 9); this.ey += (1 - this.ey) * Math.min(1, dt * 9); this.frais = Math.max(0, this.frais - dt); const X = this.x + (this.tremble || this.frais > 0 ? r(-1.7, 1.7) : 0);
    this.im.setTexture(this.calme ? 'durian-calme' : `durian-${this.phase + 1}`, this.calme ? CALME[p] ?? 0 : p).setPosition(X, y).setScale(this.ex * k * (1 - souffle * 0.012), this.ey * k * (1 + souffle * 0.016)).setDepth(prof).setVisible(voit && !this.boule); this.roue.setFrame(this.phase).setPosition(X, y - 54).setRotation(this.rot).setScale(this.ex, this.ey).setDepth(prof).setVisible(voit && this.boule);
    this.om.setPosition(this.x, this.y).setScale(2.9 * k * (1 - this.z / 260), 2.2 * k * (1 - this.z / 260)).setAlpha(voit && !this.sansOmbre ? 0.34 : 0);
    if (this.flash > 0 && (this.flash -= dt) <= 0) for (const i of [this.im, this.roue]) i.clearTint().setTintMode(Phaser.TintModes.MULTIPLY); else if (this.flash <= 0) this.im.setTint(this.frais > 0 ? 0xa8d8ff : 0xffffff); const e = this.jeu.effets;
    if (voit && !this.calme && Math.random() < dt * (2 + this.phase * 2.5)) e.eclat(this.x + r(-44, 44), this.y, { n: 1, image: P.fumee, teinte: au([0xa8c44a, 0xdcf08a]), z: r(60, 120), v: 8, haut: 26, grav: -5, vie: 1.3, taille: 0.6, alpha: 0.6 }); if (this.frais > 0 && Math.random() < dt * 9) e.eclat(this.x + r(-40, 40), this.y, { n: 1, image: P.etoile, teinte: 0xd8f8ff, z: r(30, 110), v: 14, haut: 10, grav: 30, vie: 0.7, taille: 0.6 });
    if (this.bulle) { this.bulle.suit(this.x + 34, y - 142 * k, null); if ((this.finBulle -= dt) <= 0) { this.bulle.detruit(); this.bulle = null; } }
    if (!this.mort && this.fil && voit && !this.faible && !this.boule && this.z < 14 && Math.hypot(l.x - this.x, (l.y - this.y + 4) * 1.45) < 41) l.blesse(1, this);
  }
  maj(dt, l) { if (l.vie < (this.vieAvant ?? 0)) this.jeu.effets.mot(l.x, l.y - 64, au(T.pique), 0xc8e85a); this.vieAvant = l.vie; this.g.clear(); super.maj(dt, l); if (!this.mort) this.deferle(dt, l); }
  // Lila vient d'allumer un ventilateur.
  vent(v) { const { sol, tirs } = this.jeu, s = this.jeu.salle, sens = v.x < this.ox + 257 ? 1 : -1; sol.eteint(v.x + sens * 90, v.y, 170); for (const e of s.ennemis) if (e.type === 'puant') { e.vie = Math.min(e.vie, 0.7); e.kx += sens * 260; } for (let i = tirs.ennemis.length - 1; i >= 0; i--) if (Math.abs(tirs.ennemis[i].y - v.y) < 80) tirs.creve(tirs.ennemis, i, 0xd8f8ff); if (!this.mort && !this.cache && !this.boule) { this.frais = R.frais; this.parle(au(T.vent), 1.5); son('givre'); } }
  // ---- outils des attaques ----
  borne(x, y) { return [Math.max(this.b.x0 + 58, Math.min(this.b.x1 - 58, x)), Math.max(this.b.y0 + 34, Math.min(this.b.y1 - 14, y))]; }
  rond(x, y, k, q = 44) { this.g.fillStyle(0xff3a2a, 0.16 + k * 0.24).fillEllipse(x, y, q * 2 * k, q * 1.3 * k); this.g.lineStyle(1.6, Math.floor(this.t * 10) % 2 ? 0xffd84a : 0xff5a3c, 0.9).strokeEllipse(x, y, q * 2, q * 1.3); }
  *va(x, y) { [x, y] = this.borne(x, y); const x0 = this.x, y0 = this.y, d = Math.hypot(x - x0, y - y0); if (d < 8) return; yield* this.attend(d / (R.marche * this.v), (k) => { this.x = x0 + (x - x0) * k; this.y = y0 + (y - y0) * k; this.pose = Math.floor(this.t * 7 * this.v) % 2 ? 1 : 2; this.z = Math.abs(Math.sin(this.t * 11)) * 4; }); this.z = 0; this.pose = 0; }
  *marche() { const l = this.jeu.lila, c = l.x > this.ox + 257 ? -1 : 1; yield* this.va(l.x + c * r(120, 175), l.y + r(-34, 20)); }
  // ---- attaques ----
  // Couronne de piquants : les pointes vertes au sol montrent où ils vont partir.
  *piquants(n, vagues) {
    let a = Math.random() * 6.283; this.pose = 3; this.tremble = true; this.parle(au(T.piquants), 1.3); son('prepare'); yield* this.attend(0.95 / this.v, (k) => { for (let i = 0; i < n; i++) { const q = a + (i / n) * 6.283, c = Math.cos(q), s = Math.sin(q), d = 46 + k * 30; this.g.fillStyle(0xd8f05a, 0.25 + k * 0.35).fillTriangle(this.x + c * 44 - s * 5, this.y - 8 + s * 34 + c * 4, this.x + c * 44 + s * 5, this.y - 8 + s * 34 - c * 4, this.x + c * d, this.y - 8 + s * d * 0.8); } }); this.tremble = false;
    for (let v = 0; v < vagues; v++) { this.pose = 4; this.ex = 1.1; this.ey = 0.92; son('piquants'); this.jeu.effets.secousse(1.4, 90); for (let i = 0; i < n; i++) { const q = a + (i / n) * 6.283; this.jeu.tirs.mechant(this.x + Math.cos(q) * 40, this.y - 8 + Math.sin(q) * 30, Math.cos(q), Math.sin(q), { planche: D, image: 11, coul: 12, v: R.piquant * (0.88 + this.v * 0.12), portee: 330, z: 24, taille: 1.25 }).im.setRotation(q); } a += Math.PI / n; yield* this.attend(0.3 / this.v); if (v < vagues - 1) { this.pose = 3; yield* this.attend(0.34 / this.v); } } yield* this.attend(0.3 / this.v); this.pose = 0;
  }
  // Il inspire très fort… et lâche des nuages qui dérivent vers Lila.
  *nuages(n) {
    this.pose = 3; this.parle(au(T.nuage), 1.6); son('prepare'); yield* this.attend(0.8 / this.v, (k) => { this.ex = 1 + k * 0.1; this.ey = 1 + k * 0.08; }); this.pose = 4; son('prout'); this.jeu.effets.secousse(2, 260); this.jeu.effets.anneau(this.x, this.y - 10, 90, 0xa8c44a, 0.5); this.jeu.effets.eclat(this.x, this.y, { n: 18, image: P.fumee, teinte: [0xa8c44a, 0xdcf08a], z: 40, v: 120, haut: 30, grav: -4, vie: 0.9 });
    const s = this.jeu.salle, deja = s.ennemis.filter((e) => e.type === 'puant').length, a0 = r(0, 6); for (let i = 0; i < Math.min(n, R.puants - deja); i++) { const a = a0 + (i / n) * 6.283, x = Math.max(this.b.x0 + 24, Math.min(this.b.x1 - 24, this.x + Math.cos(a) * 74)), y = Math.max(this.b.y0 + 20, Math.min(this.b.y1 - 12, this.y + Math.sin(a) * 50)); s.ennemis.push(creeEnnemi(this.jeu, 'puant', x, y, 0.5)); } this.jeu.max?.dit('ventilo', true); yield* this.attend(0.7 / this.v); this.pose = 0;
  }
  // Grand saut : l'ombre montre où il retombe.
  *saut() {
    const { lila: l, sol, effets: e } = this.jeu; this.pose = 5; this.parle(au(T.saut), 1.1); son('prepare'); let c = this.borne(l.x, l.y); yield* this.attend(0.68 / this.v, (k) => { if (k < 0.8) c = this.borne(l.x, l.y); this.cible = { x: c[0], y: c[1] }; this.rond(c[0], c[1], k * 0.6); }); const x0 = this.x, y0 = this.y; this.pose = 6; this.ey = 1.14; son('bat'); yield* this.attend(0.86 / this.v, (k) => { this.x = x0 + (c[0] - x0) * k; this.y = y0 + (c[1] - y0) * k; this.z = Math.sin(k * Math.PI) * 100; this.rond(c[0], c[1], 0.6 + k * 0.4); });
    this.z = 0; this.cible = null; this.pose = 5; this.ex = 1.24; this.ey = 0.72; son('impact'); e.secousse(4.4, 280); e.anneau(this.x, this.y, 70, 0xd8f05a, 0.35); e.eclat(this.x, this.y, { n: 16, image: [P.carre, P.fumee], teinte: [0x9cbc48, 0xd8d0c0], z: 4, v: 150, haut: 60 }); if (Math.hypot(l.x - this.x, (l.y - this.y) * 1.35) < 50) l.blesse(1, this); if (this.phase) for (const s of [-1, 1]) sol.feu(this.x + s * r(48, 66), this.y + r(-16, 14), 'epines'); yield* this.attend(0.46 / this.v); this.pose = 0;
  }
  // Il se met en boule et roule : la bande rouge montre le départ, puis il rebondit sur les bords.
  *roulade(n) {
    const { lila: l, sol, effets: e } = this.jeu; let a = 0; this.pose = 5; this.parle(au(T.roule), 1.3); son('roule'); this.tremble = true; yield* this.attend(1 / this.v, (k) => { if (k < 0.72) a = Math.atan2(l.y - this.y, l.x - this.x); const c = Math.cos(a), s = Math.sin(a), L = 380; this.bande = { a, x: this.x, y: this.y }; this.g.fillStyle(0xff3a2a, 0.2 + k * 0.24).fillPoints([[-s * 28, c * 28], [c * L - s * 28, s * L + c * 28], [c * L + s * 28, s * L - c * 28], [s * 28, -c * 28]].map(([p, q]) => ({ x: Math.max(this.b.x0, Math.min(this.b.x1, this.x + p)), y: Math.max(this.b.y0, Math.min(this.b.y1, this.y - 6 + q)) })), true);
      for (let m = 1; m < 8; m++) { const d = 40 + ((m / 8 + this.t * 0.8) % 1) * 320, X = this.x + c * d, Y = this.y - 6 + s * d; if (X > this.b.x0 + 8 && X < this.b.x1 - 8 && Y > this.b.y0 + 8 && Y < this.b.y1 - 6) this.g.fillStyle(0xffe08a, 0.85).fillTriangle(X + c * 8, Y + s * 8, X - c * 4 - s * 8, Y - s * 4 + c * 8, X - c * 4 + s * 8, Y - s * 4 - c * 8); } }); // des flèches montrent le sens this.tremble = false;
    this.boule = true; const v = R.roule * (0.86 + this.v * 0.14); let vx = Math.cos(a) * v, vy = Math.sin(a) * v * 0.86, rebonds = 0, trace = 0, bruit = 0; const [xa, ya] = [this.b.x0 + 46, this.b.y0 + 26], [xb, yb] = [this.b.x1 - 46, this.b.y1 - 10]; this.jeu.lila.inv = Math.max(this.jeu.lila.inv, 0.12);
    let duree = 0; while (rebonds <= n && duree < 9) { const dt = yield; duree += dt; this.x += vx * dt; this.y += vy * dt; this.rot += (vx * dt) / 46; trace += v * dt; bruit -= dt; this.z = Math.abs(Math.sin(this.t * 14)) * 5; if (bruit <= 0) { bruit = 0.42; son('roule'); } if (Math.random() < dt * 26) e.eclat(this.x - vx * 0.12, this.y, { n: 1, image: P.fumee, teinte: 0xd8d0c0, z: 4, v: 26, taille: 0.8 }); if (this.phase && trace > 120) { trace = 0; sol.feu(this.x - vx * 0.17, this.y - vy * 0.17, 'epines', { vie: 3.6, taille: 0.85 }); }
      let choc = false; if (this.x < xa || this.x > xb) { this.x = this.x < xa ? xa : xb; vx *= -1; choc = true; } if (this.y < ya || this.y > yb) { this.y = this.y < ya ? ya : yb; vy *= -1; choc = true; } if (choc) { rebonds++; this.ex = 0.86; this.ey = 1.12; son('claque'); e.secousse(3, 180); e.eclat(this.x, this.y, { n: 9, image: P.carre, teinte: [0x9cbc48, 0xffdc6c], z: 30, v: 110, vie: 0.6 }); } if (Math.hypot(l.x - this.x, (l.y - this.y) * 1.4) < 46) l.blesse(1, this); }
    this.boule = false; this.bande = null; this.z = 0; this.rot = 0; this.pose = 5; this.ex = 1.2; this.ey = 0.8; [this.x, this.y] = this.borne(this.x, this.y); son('impact'); yield* this.attend(0.2);
  }
  // La bombe ! Il plonge, et la vague balaie la terrasse. Les flèches montrent le passage au sec.
  *bombe(n) {
    const { lila: l, effets: e } = this.jeu, px = this.ox + 200, py = this.oy + 106; yield* this.va(this.ox + 200, this.b.y0 + 50); this.pose = 10; this.parle(au(T.bombe), 1.4); son('fanfare'); yield* this.attend(0.7); const x0 = this.x, y0 = this.y; this.pose = 6; son('bat'); yield* this.attend(0.72, (k) => { this.x = x0 + (px - x0) * k; this.y = y0 + (py - y0) * k; this.z = Math.sin(k * Math.PI) * 110; this.prof = k > 0.7 ? 2 : undefined; }); this.cache = true; this.actif = false; this.z = 0; son('plouf'); son('impact'); e.secousse(6, 520); e.eclat(px, py, { n: 44, image: P.goutte, teinte: [0x8af0dc, 0xffffff, 0x4ad4cc], z: 6, v: 200, haut: 190, vie: 1.1, profondeur: 1500 });
    for (let i = 0; i < n; i++) { const large = this.phase > 1 && i ? 2 : 3, trou = (Math.random() * (COLS - large + 1)) | 0, L = (this.b.x1 - this.b.x0) / COLS; this.vaguePrete = { trou, large }; yield* this.attend(1.15 / this.v, (k) => { for (let c = 0; c < COLS; c++) { const sec = c >= trou && c < trou + large, x = this.b.x0 + c * L; if (!sec) this.g.fillStyle(0x4ad4ff, 0.17 + k * 0.2).fillRect(x, this.b.y0, L, this.b.y1 - this.b.y0); } const cx = this.b.x0 + (trou + large / 2) * L; for (let m = 0; m < 4; m++) { const y = this.b.y0 + ((m / 4 + this.t * 0.7) % 1) * (this.b.y1 - this.b.y0); this.g.fillStyle(0xffffff, 0.75).fillTriangle(cx - 9, y - 6, cx + 9, y - 6, cx, y + 5); } });
      son('plouf'); const ims = []; for (let c = 0; c < COLS; c++) if (c < trou || c >= trou + large) ims.push(this.jeu.add.image(this.b.x0 + (c + 0.5) * L, 0, 'vague', c % 4).setOrigin(0.5, 34 / 40).setScale((L + 1) / 48, 1)); const vg = { y: this.b.y0 - 12, trou, large, L, ims, v: R.vague * (0.9 + this.v * 0.1) }; this.vagues.push(vg); yield* this.attend(1.5 / this.v); while (this.vagues.length > 1) yield; }
    this.vaguePrete = null; while (this.vagues.length) yield; const [tx, ty] = this.borne(l.x > this.ox + 257 ? this.ox + 150 : this.ox + 364, this.b.y0 + 60); this.prof = 2; this.cache = false; this.actif = true; this.pose = 6; son('plouf'); e.eclat(px, py, { n: 24, image: P.goutte, teinte: [0x8af0dc, 0xffffff], z: 6, v: 130, haut: 140, vie: 0.9, profondeur: 1500 });
    yield* this.attend(0.8, (k) => { this.x = px + (tx - px) * k; this.y = py + (ty - py) * k; this.z = Math.sin(k * Math.PI) * 110; if (k > 0.25) this.prof = undefined; this.rond(tx, ty, 0.5 + k * 0.5); }); this.prof = undefined; this.z = 0; this.pose = 5; this.ex = 1.2; this.ey = 0.76; son('impact'); e.secousse(4, 240); if (Math.hypot(l.x - this.x, (l.y - this.y) * 1.35) < 48) l.blesse(1, this); yield* this.attend(0.5); this.pose = 0;
  }
  // Les vagues avancent vers le bas de la terrasse.
  deferle(dt, l) { for (const v of [...this.vagues]) { v.y += v.v * dt; v.ims.forEach((im, i) => im.setY(v.y).setDepth(100 + v.y - this.oy).setFrame((((this.t * 8) | 0) + i) % 4)); const c = Math.floor((l.x - this.b.x0) / v.L); if (Math.abs(l.y - v.y) < 11 && (c < v.trou || c >= v.trou + v.large)) { l.blesse(1, { x: l.x, y: v.y - 30 }); l.vy = Math.max(l.vy, 90); } if (Math.random() < dt * 20) { const im = au(v.ims); this.jeu.effets.eclat(im.x + r(-20, 20), v.y, { n: 1, image: P.goutte, teinte: 0xffffff, z: 18, v: 30, haut: 50, vie: 0.5 }); } if (v.y > this.b.y1 + 14) { v.ims.forEach((im) => im.destroy()); this.vagues.splice(this.vagues.indexOf(v), 1); } } }
  // Ses petits princes arrivent en renfort.
  *princes(n) { const s = this.jeu.salle, deja = s.ennemis.filter((e) => e.type === 'bebedurian').length; if (deja >= 2) return; this.pose = 10; this.parle(au(T.princes), 1.6); son('fanfare'); yield* this.attend(0.6); for (let i = 0; i < Math.min(n, 3 - deja); i++) s.ennemis.push(creeEnnemi(this.jeu, 'bebedurian', this.ox + (i % 2 ? 440 : 74), this.b.y0 + 40 + i * 34, 0.7)); yield* this.attend(0.6); this.pose = 0; }
  *repos(s) { this.pose = 7; this.faible = true; this.parle(au(T.fatigue), 2.3); son('pfiou'); this.jeu.max?.dit('vulnerable', true); let n = 1; yield* this.attend(s, (k) => { if (k * s > n * 1.5) { n++; son('pfiou'); } }); this.faible = false; this.pose = 3; son('coco'); yield* this.attend(0.45); this.pose = 0; }
  // Il mûrit quand sa vie est descendue d'un tiers.
  *monte() {
    const p = this.pv < this.pvMax / 3 ? 2 : this.pv < (this.pvMax * 2) / 3 ? 1 : 0; if (p <= this.phase) return; const e = this.jeu.effets; this.pose = 3; this.tremble = true; this.frais = 0; son('prepare'); this.parle(p > 1 ? T.phase3 : T.phase2, 2.6); yield* this.attend(1.2, (k) => { this.ex = 1 + k * 0.08; this.ey = 1 + k * 0.06; }); this.tremble = false; this.phase = p; this.pose = 9; this.ey = 1.2; son('fanfare'); son('impact'); e.secousse(5, 520); this.jeu.ui.teinte(0xe8c82c, 0.04 + p * 0.03);
    for (const [q, d] of [[130, 0.6], [90, 0.45]]) e.anneau(this.x, this.y - 6, q, 0xffdc6c, d); e.eclat(this.x, this.y, { n: 34, image: [P.carre, P.goutte, P.etoile], teinte: [0xffdc6c, 0xc8c044, 0xfff6c0], z: 60, v: 210, haut: 120, vie: 1 }); yield* this.attend(1.3); this.pose = 0;
  }
  *scenario() {
    yield* this.attend(0.7); let tour = 0;
    for (;;) {
      yield* this.marche(); yield* this.piquants(10 + this.phase * 2, 1 + this.phase); yield* this.monte(); yield* this.nuages(2 + this.phase); yield* this.monte();
      if (this.phase && (this.plongeon !== this.phase || tour % 3 === 2)) { this.plongeon = this.phase; yield* this.bombe(this.phase); } /* au moins une bombe par phase */ else { yield* this.saut(); yield* this.monte(); if (this.phase) yield* this.saut(); } yield* this.monte();
      if (this.phase && tour % 2 === 0) yield* this.princes(1 + this.phase); if (tour % 2) yield* this.piquants(8 + this.phase * 2, 1 + this.phase); yield* this.monte(); yield* this.marche(); yield* this.roulade(1 + this.phase); yield* this.repos(R.souffle - this.phase * 0.3); yield* this.monte(); tour++;
    }
  }
  // Pour le robot d'essai : le point sûr le plus proche.
  refuge(l) {
    const { sol } = this.jeu, z = [...sol.chutes.map((c) => [c.x, c.y, c.r + 16]), ...sol.feux.map((f) => [f.x, f.y, f.rx + 14])], w = this.vagues[0] || this.vaguePrete, L = (this.b.x1 - this.b.x0) / COLS; if (this.cible) z.push([this.cible.x, this.cible.y, 70]); if (this.boule) z.push([this.x, this.y, 96]);
    const B = this.bande, mal = (x, y) => z.some((q) => Math.hypot(q[0] - x, (q[1] - y) * 1.3) < q[2]) || (w && (x < this.b.x0 + w.trou * L + 12 || x > this.b.x0 + (w.trou + w.large) * L - 12)) || (B && !this.boule && (() => { const dx = x - B.x, dy = y - B.y, c = Math.cos(B.a), s = Math.sin(B.a); return dx * c + dy * s > -20 && Math.abs(-dx * s + dy * c) < 52; })()); if (!mal(l.x, l.y)) return null;
    let m = null, d = 1e9; for (let x = this.b.x0 + 14; x < this.b.x1 - 10; x += 14) for (let y = this.b.y0 + 14; y < this.b.y1 - 6; y += 12) { const q = Math.hypot(x - l.x, y - l.y) + (!this.cache && Math.hypot(x - this.x, y - this.y) < 74 ? 200 : 0); if (q < d && !mal(x, y)) { d = q; m = { x, y }; } } return m;
  }
  range() { this.g.clear(); this.vagues.forEach((v) => v.ims.forEach((i) => i.destroy())); this.vagues = []; this.vaguePrete = this.cible = this.bande = null; this.tremble = this.boule = false; this.prof = undefined; this.cache = false; this.actif = true; }
  surMort() { this.range(); this.jeu.sol.vide(); this.pose = 7; this.faible = true; this.frais = 0; this.jeu.ui.teinte(0xe8c82c, 0); [this.x, this.y] = this.borne(this.x, this.y); this.jeu.tweens.add({ targets: this, z: 0, duration: 260, ease: 'Quad.in' }); this.jeu.salle.lieu.gagne(this.jeu.salle, this.jeu, this); }
  detruit() { super.detruit(); this.range(); this.jeu.ui.teinte(0xe8c82c, 0); this.bulle?.detruit(); [this.g, this.om, this.im, this.roue].forEach((o) => o.destroy()); }
}
