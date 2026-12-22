// Le jury de mémoire : trois examinateurs derrière leur bureau. Chacun a son attaque ; celui qui vient d'attaquer
// souffle un peu : c'est le moment de le toucher. Le président reste protégé jusqu'à ce qu'il soit seul.
import Phaser from 'phaser';
import { Boss } from './base.js';
import { P } from '../moteur/effets.js';
import { son } from '../audio/sons.js';
import { Bulle } from '../interface/bulles.js';
import { TEXTES } from '../textes/textes.js';
const T = TEXTES.jury, au = (a) => a[(Math.random() * a.length) | 0];
export const REGLAGES_JURY = { pvAssesseur: 80, pvPresident: 150, annonceCopies: 1, vitesseCopie: 128, annonceTampon: 1.1, rayonTampon: 29, vitesseQuestion: 44, dureeQuestion: 3.6, souffle: 3.6 };
const R = REGLAGES_JURY, BORD = 138; // BORD : le devant du bureau

class Membre { // un examinateur : 0 rapporteuse, 1 président, 2 examinateur
  constructor(jury, n, x) { const { jeu } = jury; Object.assign(this, { jury, jeu, n, x, x0: x, y: jury.oy + BORD - 4, vx: 0, vy: 0, r: 26, hautCible: 6, lourd: true, actif: true, mort: false, sorti: false, pv: n === 1 ? R.pvPresident : R.pvAssesseur, expr: 0, t: n * 1.7, flash: 0 }); this.pvMax = this.pv; this.im = jeu.add.image(x, jury.oy + 110, 'jury', n * 5).setOrigin(0.5, 1).setDepth(101); }
  maj(dt) {
    this.t += dt; const e = this.flash > 0 ? 3 : this.expr, y = this.jury.oy + 110 + Math.sin(this.t * (this.faible ? 7 : 2.4)) * (this.faible ? 2 : 1) + (this.faible ? 7 : 0) + (this.sorti && !this.jury.mort ? 6 : 0);
    this.im.setPosition(this.x + (this.tremble ? (Math.random() - 0.5) * 3 : 0), y).setFrame(this.n * 5 + e); if (this.flash > 0 && (this.flash -= dt) <= 0) this.im.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    if (this.faible && Math.random() < dt * 6) this.jeu.effets.eclat(this.x, this.y, { n: 1, image: P.goutte, teinte: 0x8ad0f0, z: 82, v: 50, haut: 40, profondeur: 103 }); if (this.bulle) { this.bulle.suit(this.x, y - 74); if ((this.finBulle -= dt) <= 0) { this.bulle.detruit(); this.bulle = null; } }
  }
  parle(s, d = 1.5) { this.bulle?.detruit(); this.bulle = new Bulle(this.jeu, s, { fond: 0xffe0b0, largeur: 150 }); this.finBulle = d; }
  protege() { return this.n === 1 && !this.jury.seul; }
  touche(degats) {
    if (!this.jury.fil || this.sorti) return; if (this.protege()) { son('pare'); this.jeu.effets.eclat(this.x, this.y, { n: 3, image: P.papier, teinte: 0xfff8ee, z: 30, profondeur: 103 }); if (!this.jury.membres.some((m) => m.bulle)) this.parle(au(T.protege), 1.6); return; }
    this.pv -= degats * (this.faible ? 2 : 0.6); son(this.faible ? 'touche' : 'pare'); this.flash = 0.07; this.im.setTint(0xffd0d8).setTintMode(Phaser.TintModes.FILL); if (this.faible) this.jeu.effets.eclat(this.x, this.y, { n: 3, image: P.coeur, teinte: 0xff9aa8, z: 40, profondeur: 103 }); if (this.pv <= 0) { this.pv = 0; this.jury.convaincu(this); }
  }
  detruit() { this.im.destroy(); this.bulle?.detruit(); }
}

class Question { // une bulle qui suit Lila ; un cœur suffit à y répondre, sinon elle éclate
  constructor(jeu, x, y) { Object.assign(this, { jeu, x, y, vx: 0, vy: 0, r: 14, hautCible: 12, lourd: true, actif: true, mort: false, t: 0, pv: 7 }); this.im = jeu.add.image(x, y, 'jury-question', 0).setOrigin(0.5, 1); this.om = jeu.add.image(x, y, 'ombre').setAlpha(0.3).setScale(0.6).setDepth(3); }
  maj(dt, l) {
    this.t += dt; const d = Math.hypot(l.x - this.x, l.y - this.y) || 1, fin = this.t > R.dureeQuestion - 0.8, v = fin ? 12 : R.vitesseQuestion; this.x += ((l.x - this.x) / d) * v * dt; this.y += ((l.y - this.y) / d) * v * dt; if (d < 20) { l.blesse(1, this); return this.fini(); }
    if (this.t > R.dureeQuestion) { for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283 + 0.4; this.jeu.tirs.mechant(this.x, this.y, Math.cos(a), Math.sin(a), { planche: 'tirs-paris', image: 2, coul: 6, v: 76, portee: 95 }); } son('crache'); return this.fini(); }
    const e = Math.min(1, this.t * 4) * (1 + Math.sin(this.t * (fin ? 30 : 6)) * (fin ? 0.09 : 0.04)); this.im.setPosition(this.x, this.y - 8 - Math.sin(this.t * 4) * 3).setScale(e).setFrame(fin && Math.floor(this.t * 12) % 2 ? 1 : 0).setDepth(100 + this.y - this.jeu.salle.oy); this.om.setPosition(this.x, this.y);
  }
  touche(degats) { if (this.mort) return; this.pv -= degats; this.t = Math.max(0.3, this.t - 0.15); son('touche'); if (this.pv <= 0) { son('ramasse'); this.jeu.effets.mot(this.x, this.y - 34, au(T.reponses), 0xa8f0c0); this.fini(); } }
  fini() { if (this.mort) return; this.mort = true; this.jeu.effets.eclat(this.x, this.y, { n: 9, image: [P.rond, P.carre], teinte: [0xf4f6ff, 0xff9aa8], z: 18 }); this.detruit(); }
  detruit() { this.im.destroy(); this.om.destroy(); }
}

export class Jury extends Boss {
  constructor(jeu, x) {
    super(jeu, x, jeu.salle?.oy ?? 0, { pv: 1, nom: T.complet }); this.actif = false; this.inoffensif = true; this.preparation = []; this.g = jeu.add.graphics().setDepth(3.5);
  }
  // Appelé une fois la salle en place (le jury a besoin de sa position).
  installe(s) { this.oy = s.oy; this.membres = [-104, 0, 104].map((d, n) => new Membre(this, n, s.ox + 257 + d)); this.bureau = this.jeu.add.image(s.ox + 257, s.oy + BORD, 'jury-bureau').setOrigin(0.5, 1).setDepth(102); this.pvMax = this.membres.reduce((a, m) => a + m.pvMax, 0); this.compte(); }
  compte() { this.pv = this.membres.reduce((a, m) => a + m.pv, 0); this.faible = this.membres.some((m) => m.faible); }
  anime(dt) { this.membres.forEach((m) => m.maj(dt)); this.compte(); }
  detruit() { super.detruit(); this.nettoie(); this.membres.forEach((m) => m.detruit()); this.bureau.destroy(); this.g.destroy(); }
  nettoie() { this.danger = null; this.g.clear(); this.preparation.forEach((o) => o.destroy()); this.preparation = []; }
  // Un examinateur est convaincu : il pose sa note et ne participe plus.
  convaincu(m) {
    this.nettoie(); m.faible = m.tremble = false; m.sorti = true; m.actif = false; m.expr = 4; const f = this.jeu.effets; f.arret(0.12); f.secousse(3, 260); f.eclat(m.x, m.y, { n: 20, image: [P.papier, P.coeur, P.etoile], teinte: [0xfff8ee, 0xff9aa8, 0xffd24a], z: 50, v: 120, haut: 120, vie: 0.9, profondeur: 104 }); this.jeu.tirs.vide();
    this.jeu.salle.ennemis.filter((e) => e instanceof Question).forEach((q) => q.fini()); if (m.n === 1) { this.mort = true; this.fil = null; this.pv = 0; this.jeu.salle.lieu.gagne(this.jeu.salle, this.jeu, this); return; }
    m.parle(T.convaincu[m.n ? 1 : 0], 2.4); f.mot(m.x, this.oy + 60, T.notes[m.n ? 1 : 0], 0xffe08a); son('objet'); this.jeu.salle.lache('coeur', m.x, this.oy + 176); this.membres.forEach((o) => { if (!o.sorti) { o.expr = 0; o.faible = o.tremble = false; } }); this.seul = this.membres.filter((o) => !o.sorti).length === 1; this.fil = this.scenario(1.6); this.fil.next();
  }
  *repos(m, s) { m.faible = true; m.expr = 2; m.parle(au(T.fatigue), 1.8); son('pfiou'); this.jeu.max?.dit('vulnerable'); yield* this.attend(s); m.faible = false; m.expr = 0; }
  // Copies annotées : des lignes rouges montrent où elles vont passer.
  *copies(m, n = 3, vagues = 2) {
    const l = this.jeu.lila, y0 = this.oy + BORD + 4; m.expr = 1; m.parle(au(T.copies), 1.4); son('prepare'); let a = Math.PI / 2; const angle = (i) => a + (i - (n - 1) / 2) * 0.36;
    yield* this.attend(R.annonceCopies, (k) => { if (k < 0.7) a = Math.max(0.5, Math.min(2.64, Math.atan2(l.y - y0, l.x - m.x))); const g = this.g.clear(); for (let i = 0; i < n; i++) { const b = angle(i), c = Math.cos(b), s = Math.sin(b), L = 250 * k, e = 8; g.fillStyle(0xff4a4a, 0.13 + k * 0.15 + (k > 0.7 ? Math.abs(Math.sin(k * 40)) * 0.12 : 0)).fillPoints([[-s * e, c * e], [-s * e + c * L, c * e + s * L], [s * e + c * L, -c * e + s * L], [s * e, -c * e]].map(([X, Y]) => new Phaser.Math.Vector2(m.x + X, y0 + Y)), true); } });
    this.g.clear(); for (let v = 0; v < vagues; v++) { son('page'); for (let i = 0; i < n; i++) this.jeu.tirs.mechant(m.x, y0, Math.cos(angle(i)), Math.sin(angle(i)), { planche: 'copie', image: 0, coul: 7, v: R.vitesseCopie, portee: 330, tourne: 3 }); yield* this.attend(0.34); } yield* this.attend(0.5); m.expr = 0;
  }
  // Tampons « À REVOIR » : une ombre suit Lila, se fige, puis le tampon tombe.
  *tampons(m, n = 3) {
    const l = this.jeu.lila, f = this.jeu.effets, b = this.jeu.salle.bornes, r = R.rayonTampon; m.expr = 1; m.parle(au(T.tampons), 1.4);
    for (let i = 0; i < n; i++) {
      son('prepare'); let x = l.x, y = l.y; const im = this.jeu.add.image(x, y - 260, 'jury-tampon').setOrigin(0.5, 0.86).setAlpha(0.95); this.preparation.push(im);
      yield* this.attend(R.annonceTampon, (k) => { this.danger = { x, y, r: r + 14 }; if (k < 0.55) { x = Math.max(b.x0 + 24, Math.min(b.x1 - 24, l.x)); y = Math.max(b.y0 + 20, Math.min(b.y1 - 14, l.y)); } const h = k < 0.88 ? 150 - k * 30 : 124 * (1 - (k - 0.88) / 0.12); im.setPosition(x, y - h).setDepth(100 + y - this.oy + 20).setAlpha(Math.min(0.95, k * 3)); this.g.clear().fillStyle(0xff4a4a, 0.16 + (k > 0.55 ? Math.abs(Math.sin(k * 34)) * 0.14 : 0)).fillEllipse(x, y, r * 2, r * 1.4).fillStyle(0xff4a4a, 0.22).fillEllipse(x, y, r * 2 * k, r * 1.4 * k).lineStyle(1.34, 0xffb0a0, 0.85).strokeEllipse(x, y, r * 2, r * 1.4); });
      this.g.clear(); this.danger = null; son('impact'); f.secousse(3.4, 200); f.eclat(x, y, { n: 14, image: [P.fumee, P.carre], teinte: [0xe8d8c8, 0xe0344a], z: 2, v: 130 }); if (Math.hypot(l.x - x, (l.y - y) / 0.7) < r + 5) l.blesse(1, { x, y }); const q = this.jeu.add.image(x, y, 'jury-marque').setDepth(2).setAngle((Math.random() - 0.5) * 24).setAlpha(0.75); this.jeu.salle.garde(q); this.jeu.tweens.add({ targets: q, alpha: 0, delay: 3200, duration: 1200 }); this.jeu.tweens.add({ targets: im, y: y - 200, alpha: 0, delay: 160, duration: 320, onComplete: () => im.destroy() }); yield* this.attend(0.22);
    } m.expr = 0; yield* this.attend(0.3);
  }
  // Questions pièges : des bulles lentes. On y répond en leur lançant des cœurs.
  *questions(m, n = 2) {
    m.expr = 1; m.tremble = true; m.parle(au(T.questions), 2.2); son('prepare'); yield* this.attend(0.8); m.tremble = false;
    for (let i = 0; i < n; i++) { son('crache'); this.jeu.salle.ennemis.push(new Question(this.jeu, m.x + (n > 1 ? (i - (n - 1) / 2) * 90 : 0), this.oy + BORD + 14)); yield* this.attend(0.35); } m.expr = 0; yield* this.attend(1.7);
  }
  *scenario(pause = 1) {
    yield* this.attend(pause); const [a, p, c] = this.membres; let tour = 0;
    if (this.seul) { p.parle(T.seul, 2.2); son('impact'); this.jeu.effets.secousse(3, 300); yield* this.attend(1.8); for (;;) { const suite = [['copies', 'questions'], ['tampons', 'copies'], ['questions', 'tampons']][tour++ % 3]; for (const q of suite) { yield* this.glisse(p); yield* q === 'copies' ? this.copies(p, 3, 3) : q === 'tampons' ? this.tampons(p, 3) : this.questions(p, 2); } yield* this.repos(p, R.souffle); } }
    for (;;) { for (const m of [a, c]) if (!m.sorti) { yield* m === a ? this.copies(m) : this.tampons(m); yield* this.repos(m, R.souffle); } if (tour++ % 2 === 0) yield* this.questions(p, 1 + (tour > 2 ? 1 : 0)); }
  }
  // Seul, le président se déplace derrière le bureau pour se rapprocher de Lila.
  *glisse(p) { const x0 = p.x, x1 = this.jeu.salle.ox + 257 + Math.max(-30, Math.min(30, this.jeu.lila.x - this.jeu.salle.ox - 257)); yield* this.attend(0.7, (k) => { p.x = x0 + (x1 - x0) * k; }); }
}
