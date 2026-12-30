// Ce que tous les ennemis ont en commun : apparition, points de vie, recul, flash blanc, disparition.
import Phaser from 'phaser';
import { deplace, dist } from '../moteur/physique.js';
import { P } from '../moteur/effets.js';
import { son } from '../audio/sons.js';
import { ENNEMIS as REG } from '../moteur/reglages.js';
import { LIVRY } from './livry.js';
import { PARIS } from './paris.js';
import { EMMENAGEMENT } from './emmenagement.js';
import { THAILANDE } from './thailande.js';
import { CHINE } from './chine.js';
import { NOEL } from './noel.js';
const TOUS = { ...LIVRY, ...PARIS, ...EMMENAGEMENT, ...THAILANDE, ...CHINE, ...NOEL };
export const creeEnnemi = (jeu, type, x, y, attente) => new Ennemi(jeu, type, x, y, attente);

export class Ennemi {
  constructor(jeu, type, x, y, attente = 0.7) {
    const d = TOUS[type]; Object.assign(this, { jeu, type, d, x, y, vx: 0, vy: 0, kx: 0, ky: 0, z: d.z || 0, r: d.r, pv: d.pv * (jeu.etage.vigueur?.(jeu.lila.s) ?? 1), lourd: d.lourd, t: Math.random() * 2, attente, actif: false, mort: false, image: 0, ex: 1, ey: 1, face: 1 });
    this.om = jeu.add.image(x, y, 'ombre').setDepth(3).setAlpha(0); this.im = jeu.add.image(x, y, `en-${d.image || type}`).setOrigin(0.5, 1).setScale(0); d.init?.(this); jeu.effets.eclat(x, y, { n: 7, image: P.fumee, teinte: 0xc8b8d0, taille: 0.7, v: 40, z: 6 });
  }
  maj(dt, lila) {
    if (this.mort) return; this.t += dt; if (!this.actif) { this.attente -= dt; const k = Math.min(1, Math.max(0, 1 - this.attente / 0.6)); this.ex = this.ey = k < 1 ? k * (1 + Math.sin(k * 9) * 0.12) : 1; if (this.attente <= 0) this.actif = true; this.place(); return; }
    this.d.maj(this, dt * REG.vitesse, lila); const vx = this.vx, vy = this.vy, x0 = this.x, y0 = this.y; this.vx += this.kx; this.vy += this.ky; if (this.cote > 0) { this.vx += this.px; this.vy += this.py; } this.colle = deplace(this, dt, this.jeu.salle, this.d.vole); if (!Number.isFinite(this.x + this.y)) { const s = this.jeu.salle; this.x = s.ox + 257; this.y = s.cy; this.vx = this.vy = this.kx = this.ky = 0; } this.contourne(dt, vx, vy, Math.hypot(this.x - x0, this.y - y0)); this.vx = this.colle && this.d.rebond ? this.vx : vx; this.vy = this.colle && this.d.rebond ? this.vy : vy; const a = Math.exp(-9 * dt); this.kx *= a; this.ky *= a;
    if (!this.inoffensif && dist(this, lila) < this.r + lila.r - 3) lila.blesse(REG.degats, this); if (this.flash > 0 && (this.flash -= dt) <= 0) this.im.clearTint().setTintMode(Phaser.TintModes.MULTIPLY); this.place();
  }
  // Coincé derrière un meuble : un pas de côté, par le bord le plus proche. fait = distance vraiment parcourue.
  contourne(dt, vx, vy, fait) {
    if (this.cote > 0) { this.cote -= dt; if (fait < 24 * dt && !this.demiTour) { this.demiTour = true; this.px *= -1; this.py *= -1; this.cote = 0.8; } return; }
    const v = Math.hypot(vx, vy); if (this.d.vole || this.lourd || !this.colle || this.murX || this.murY || v < 14 || fait > v * dt * 0.5) { this.bloque = 0; return; } this.bloque = (this.bloque || 0) + dt; if (this.bloque < 0.16) return;
    const o = this.jeu.salle.solides.map((q) => [q, Math.hypot(this.x - q.x - q.l / 2, this.y - q.y - q.h / 2)]).sort((a, b) => a[1] - b[1])[0]?.[0]; if (!o) return; const s = (o.x + o.l / 2 - this.x) * vy - (o.y + o.h / 2 - this.y) * vx >= 0 ? 1 : -1;
    Object.assign(this, { bloque: 0, demiTour: false, cote: 0.45, px: (-vy / v) * s * 95, py: (vx / v) * s * 95 });
  }
  place() { const { im, om, jeu } = this; im.setFrame(this.image).setPosition(this.x + (this.tremble ? (Math.random() - 0.5) * 3 : 0), this.y - this.z + 3).setScale(this.ex * (this.d.taille || 1), this.ey * (this.d.taille || 1)).setFlipX(this.face < 0).setDepth(100 + this.y - jeu.salle.oy); om.setPosition(this.x, this.y).setScale((this.r / 18) * (1 - this.z / 140)).setAlpha(this.actif ? 0.32 : 0.15); }
  touche(degats, dx, dy, recul) {
    this.pv -= degats; this.flash = 0.08; this.im.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL); if (!this.lourd) { this.kx += dx * recul * (this.d.masse || 1); this.ky += dy * recul * (this.d.masse || 1); } const f = this.jeu.effets; f.eclat(this.x, this.y, { n: 4, z: 14 + this.z, teinte: this.d.sang, v: 80, vie: 0.35 }); son('touche'); this.d.touche?.(this); if (this.pv <= 0) this.meurt();
  }
  meurt() { if (this.mort) return; this.mort = true; this.d.meurt?.(this); const f = this.jeu.effets; f.arret(0.05); f.secousse(1.4, 110); f.tache(this.x, this.y, this.d.sang[0], 0.9, 0.55); f.eclat(this.x, this.y, { n: 14, z: 12 + this.z, image: this.d.debris || [P.carre, P.fumee], teinte: this.d.sang, v: 130, vie: 0.6, haut: 110 }); f.anneau(this.x, this.y - 8, 26, this.d.sang[1] ?? 0xffffff, 0.22); son('mort'); if (Math.random() < 0.07) this.jeu.salle.lache('demi', this.x, this.y); this.detruit(); }
  detruit() { this.d.fin?.(this); this.im.destroy(); this.om.destroy(); }
}
