// JC, le gros costaud : poings géants. Élan visible, coup, frappe au sol, puis essoufflement où il est vulnérable.
import Phaser from 'phaser';
import { Boss } from './base.js';
import { P } from '../moteur/effets.js';
import { son } from '../audio/sons.js';
import { Bulle } from '../interface/bulles.js';
import { TEXTES } from '../textes/textes.js';
const T = TEXTES.jc, au = (a) => a[(Math.random() * a.length) | 0];
export const REGLAGES_JC = { pv: 230, elanPoing: 0.95, vitessePoing: 430, porteePoing: 175, elanSol: 1.15, rayonSol: 98, essouffle: 4.2 };
const R = REGLAGES_JC;

export class JC extends Boss {
  constructor(jeu, x, y) {
    super(jeu, x, y, { pv: R.pv, r: 27, hautCible: 12, garde: 0.6, nom: T.complet }); const a = jeu.add; this.om = a.image(x, y, 'ombre').setScale(2.1, 1.7).setAlpha(0.35).setDepth(3); this.g = a.graphics().setDepth(3.5); this.corps = a.image(x, y, 'jc-corps').setOrigin(0.5, 1); this.tete = a.image(x, y, 'jc-tete').setOrigin(0.5, 1); this.poings = [-1, 1].map((s) => ({ s, x: x + s * 44, y, z: 16, im: a.image(x, y, 'jc-poing').setFlipX(s > 0), om: a.image(x, y, 'ombre').setAlpha(0.3).setDepth(3).setScale(0.8), manches: [0, 1, 2].map(() => a.image(x, y, 'jc-manche')), libre: false })); this.expr = 0; this.souffle = 0; this.bond = 0; this.anime(0, jeu.lila);
  }
  parle(s, d = 1.5) { this.bulle?.detruit(); const b = this.bulle = new Bulle(this.jeu, s, { fond: 0xffe0b0, largeur: 150 }); this.finBulle = d; return b; }
  // flash rosé : en blanc, il disparaîtrait sur le carrelage
  clignote() { this.flash = 0.07; for (const i of [this.corps, this.tete]) i.setTint(0xffa8b4).setTintMode(Phaser.TintModes.FILL); }
  anime(dt, l) {
    const by = this.jeu.salle.oy, d = 100 + this.y - by, res = Math.sin(this.t * (this.faible ? 9 : 3.4)) * (this.faible ? 2.5 : 1.2), h = this.y - this.bond, tass = this.faible ? 6 : 0; this.om.setPosition(this.x, this.y - 2); this.corps.setPosition(this.x, h + 2).setDepth(d).setScale(1 + res * 0.006, 1 - tass * 0.012 - res * 0.006); this.tete.setPosition(this.x + (this.tremble ? (Math.random() - 0.5) * 3 : 0), h - 48 + tass + res).setDepth(d + 1).setFrame(this.flash > 0 ? 3 : this.expr);
    if (this.flash > 0 && (this.flash -= dt) <= 0) for (const i of [this.corps, this.tete]) i.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    for (const p of this.poings) { if (!p.libre) { const cx = this.x + p.s * (this.faible ? 34 : 45), cy = this.y + 3, cz = (this.faible ? 9 : 17) + Math.sin(this.t * 6 + p.s) * (this.marche ? 5 : 1.5) + this.bond, k = 1 - Math.exp(-10 * dt); p.x += (cx - p.x) * k; p.y += (cy - p.y) * k; p.z += (cz - p.z) * k; } const e = p.tremble ? (Math.random() - 0.5) * 3 : 0; p.im.setPosition(p.x + e, p.y - p.z).setDepth(100 + p.y - by + 2).setFrame(p.rouge ? 1 : 0).setScale(p.gros || 1); p.om.setPosition(p.x, p.y).setAlpha(0.3); const ex = this.x + p.s * 27, ey = h - 38; p.manches.forEach((m, i) => { const q = (i + 0.4) / 3.2; m.setPosition(ex + (p.x - ex) * q, ey + (p.y - p.z - 10 - ey) * q + Math.sin(q * 3.1) * 4).setDepth(Math.min(d, 100 + p.y - by) + 1.5 - i * 0.1); }); }
    const cache = l.y < this.y && this.y - l.y < 80 && Math.abs(l.x - this.x) < 46 ? 0.55 : 1; this.corps.setAlpha(cache); this.tete.setAlpha(cache); // on voit Lila derrière lui
    if (this.faible && Math.random() < dt * 7) this.jeu.effets.eclat(this.x, this.y, { n: 1, image: P.goutte, teinte: 0x8ad0f0, z: 82, v: 60, haut: 50 }); if (this.bulle) { this.bulle.suit(this.x, h - 104); if ((this.finBulle -= dt) <= 0) { this.bulle.detruit(); this.bulle = null; } }
    if (!this.mort && this.fil && !this.faible && Math.hypot(l.x - this.x, (l.y - this.y) * 1.2) < 33) l.blesse(1, this);
  }
  *avance(s) { const l = this.jeu.lila, b = this.jeu.salle.bornes; this.expr = 0; this.marche = true; yield* this.attend(s, (_, dt) => { const d = Math.hypot(l.x - this.x, l.y - this.y) || 1, v = d > 90 ? 48 : 12; this.x += ((l.x - this.x) / d) * v * dt; this.y += ((l.y - this.y) / d) * v * dt; this.x = Math.max(b.x0 + 60, Math.min(b.x1 - 60, this.x)); this.y = Math.max(b.y0 + 70, Math.min(b.y1 - 12, this.y)); this.bond = Math.abs(Math.sin(this.t * 7)) * 3; }); this.marche = false; this.bond = 0; }
  // Coup de poing : le bras recule et une bande rouge montre où il va frapper.
  *coup(vite = 1) {
    const l = this.jeu.lila, p = this.poings[l.x < this.x ? 0 : 1]; p.libre = p.rouge = p.tremble = true; this.expr = 4; son('prepare'); if (Math.random() < 0.6) this.parle(au(T.cris), 1.1); let a = 0;
    yield* this.attend(R.elanPoing / vite, (k) => { if (k < 0.7) a = Math.atan2(l.y - (this.y - 6), l.x - this.x); p.x = this.x + p.s * 20 - Math.cos(a) * (26 + k * 20); p.y = this.y - 6 - Math.sin(a) * (16 + k * 14); p.z = 22 + k * 8; p.gros = 1 + k * 0.25; const g = this.g.clear(), al = 0.14 + k * 0.24 + (k > 0.7 ? Math.abs(Math.sin(k * 40)) * 0.16 : 0), c = Math.cos(a), s = Math.sin(a), n = 19, L = R.porteePoing + 16; g.fillStyle(0xff4a4a, al).fillPoints([[this.x - s * n, this.y - 4 + c * n], [this.x - s * n + c * L * k, this.y - 4 + c * n + s * L * k], [this.x + s * n + c * L * k, this.y - 4 - c * n + s * L * k], [this.x + s * n, this.y - 4 - c * n]].map(([x, y]) => new Phaser.Math.Vector2(x, y)), true); });
    this.g.clear(); this.expr = 1; p.tremble = false; son('poing'); const c = Math.cos(a), s = Math.sin(a), b = this.jeu.salle.bornes; let q = 0, fini = false; p.x = this.x; p.y = this.y - 4; p.z = 13;
    while (!fini) { const dt = yield; q += R.vitessePoing * vite * dt; p.x += c * R.vitessePoing * vite * dt; p.y += s * R.vitessePoing * vite * dt; if (Math.random() < dt * 40) this.jeu.effets.eclat(p.x, p.y, { n: 1, image: P.fumee, teinte: 0xe8d8c8, taille: 0.7, z: 6, v: 15 }); if (Math.hypot(l.x - p.x, l.y - p.y) < 25) l.blesse(1, p); fini = q > R.porteePoing || p.x < b.x0 + 12 || p.x > b.x1 - 12 || p.y < b.y0 + 6 || p.y > b.y1 - 2; }
    this.jeu.effets.secousse(2, 130); son('claque'); this.jeu.effets.eclat(p.x, p.y, { n: 8, image: P.fumee, teinte: 0xe8d8c8, z: 4, v: 70 }); yield* this.attend(0.28); this.expr = 0; p.rouge = false; const x0 = p.x, y0 = p.y; yield* this.attend(0.35, (k) => { p.x = x0 + (this.x + p.s * 45 - x0) * k; p.y = y0 + (this.y - y0) * k; p.gros = 1.25 - k * 0.25; }); p.gros = 1; p.libre = false;
  }
  // Frappe au sol : le cercle se remplit, puis l'onde de choc part. Il suffit de s'éloigner.
  *sol(fort) {
    const l = this.jeu.lila, f = this.jeu.effets, r = R.rayonSol * (fort ? 1.12 : 1); this.expr = 4; this.tremble = true; this.parle(au(T.sol), 1.2); son('prepare'); for (const p of this.poings) { p.libre = p.rouge = true; }
    yield* this.attend(R.elanSol, (k) => { for (const p of this.poings) { p.x = this.x + p.s * (40 - k * 14); p.y = this.y + 2; p.z = 20 + Math.sin((Math.min(1, k * 1.3) * Math.PI) / 2) * 84; p.tremble = k > 0.7; } this.bond = k * 5; this.g.clear().fillStyle(0xff4a4a, 0.13 + (k > 0.7 ? Math.abs(Math.sin(k * 40)) * 0.12 : 0)).fillEllipse(this.x, this.y, r * 2, r * 1.5).fillStyle(0xff4a4a, 0.2).fillEllipse(this.x, this.y, r * 2 * k, r * 1.5 * k).lineStyle(1.34, 0xffb0a0, 0.8).strokeEllipse(this.x, this.y, r * 2, r * 1.5); });
    yield* this.attend(0.09, (k) => { for (const p of this.poings) p.z = 104 * (1 - k); this.bond = 5 * (1 - k); }); this.expr = 1; this.tremble = false; f.arret(0.06); f.secousse(6, 340); son('impact'); f.eclat(this.x, this.y + 4, { n: 26, image: [P.fumee, P.carre, P.fumee], teinte: [0xe8d8c8, 0xc47c48], z: 2, v: 190, vie: 0.6, haut: 80 }); let pris = false;
    yield* this.attend(0.36, (k) => { const q = r * k; this.g.clear().lineStyle(9 * (1.2 - k), 0xfff0d8, 1 - k * 0.6).strokeEllipse(this.x, this.y, q * 2, q * 1.5).lineStyle(3, 0xff8a5a, 1 - k * 0.5).strokeEllipse(this.x, this.y, q * 1.8, q * 1.34); const d = Math.hypot(l.x - this.x, (l.y - this.y) / 0.75); if (!pris && d < q + 6 && d > q - 26) pris = l.blesse(1, this); }); this.g.clear();
    if (fort) for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283 + 0.3; this.jeu.tirs.mechant(this.x + Math.cos(a) * 30, this.y + Math.sin(a) * 24, Math.cos(a), Math.sin(a), { image: 3, v: 72, portee: 170, taille: 1.2 }); } yield* this.attend(0.4); for (const p of this.poings) { p.libre = p.rouge = p.tremble = false; }
  }
  *repos(s) { this.faible = true; this.expr = 2; this.parle(au(T.fatigue), 2.2); son('pfiou'); this.jeu.max?.dit('vulnerable', true); let n = 1; yield* this.attend(s, (k) => { if (k * s > n * 1.3) { n++; son('pfiou'); } }); this.faible = false; this.expr = 0; }
  *scenario() {
    yield* this.avance(1); let tour = 0; for (;;) { const dur = this.pv < this.pvMax * 0.5; if (dur && !this.colere) { this.colere = true; this.expr = 1; this.parle(T.colere, 2); this.jeu.effets.secousse(3, 300); son('impact'); yield* this.attend(1.3); }
      const suite = dur ? ['coup', 'coup', 'sol'] : tour % 2 ? ['sol', 'coup'] : ['coup', 'sol']; for (const a of suite) { yield* (a === 'coup' ? this.coup(dur ? 1.12 : 1) : this.sol(dur)); yield* this.avance(dur ? 0.55 : 0.8); } yield* this.repos(R.essouffle - (dur ? 0.7 : 0)); tour++; }
  }
  surMort() { this.g.clear(); this.expr = 2; this.faible = true; this.bond = 0; this.poings.forEach((p) => { p.libre = p.rouge = p.tremble = false; }); this.jeu.salle.lieu.gagne(this.jeu.salle, this.jeu, this); }
  detruit() { super.detruit(); this.bulle?.detruit(); [this.om, this.g, this.corps, this.tete].forEach((o) => o.destroy()); this.poings.forEach((p) => { p.im.destroy(); p.om.destroy(); p.manches.forEach((m) => m.destroy()); }); }
}
