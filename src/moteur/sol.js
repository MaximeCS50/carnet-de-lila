// Ce qui brûle par terre (flammèches, flaques d'huile), ce qui pique (piquants), ce qui colle (riz gluant : Lila marche au ralenti) et ce qui tombe du ciel sur un point marqué au sol.
import { P } from './effets.js';
import { son } from '../audio/sons.js';
const FEUX = { flammeche: { rx: 9, ry: 6, vie: 2, dessus: true }, flaque: { rx: 25, ry: 11, vie: 6 }, epines: { rx: 17, ry: 9, vie: 4.5, dessus: true, fixe: true }, riz: { rx: 20, ry: 10, vie: 6, fixe: true, colle: true } };

export class Sol {
  constructor(jeu) { this.jeu = jeu; this.feux = []; this.chutes = []; this.g = null; }
  // o : { vie (secondes), taille }
  feu(x, y, nom = 'flammeche', o = {}) {
    const d = FEUX[nom], t = o.taille ?? 1, f = { x, y, t: Math.random() * 0.1, k: (Math.random() * 4) | 0, vie: o.vie ?? d.vie, rx: d.rx * t, ry: d.ry * t, taille: t, nom, colle: d.colle, fixe: d.fixe, im: this.jeu.add.image(x, y + (d.dessus ? 3 : 0), nom, 0).setOrigin(0.5, d.dessus ? 1 : nom === 'riz' ? 0.5 : 28 / 46).setScale(0.1) };
    this.feux.push(f); if (this.feux.length > 26) this.ote(0); return f;
  }
  // Quelque chose tombe en « duree » secondes sur (x, y), signalé par une ombre qui grandit.
  // o : { planche, image, duree, haut, de: [x, y, z] (vient de là, en cloche), r (rayon touché), tourne, taille, arrive(x, y), images, sansTouche }
  chute(x, y, o = {}) { const c = { x, y, t: 0, duree: 1, haut: 200, r: 14, taille: 1, ...o, im: this.jeu.add.image(x, y, o.planche, o.image ?? 0).setOrigin(0.5, o.pied ?? 0.5).setDepth(3000).setVisible(false) }; this.chutes.push(c); return c; }
  ote(i) { this.feux[i].im.destroy(); this.feux.splice(i, 1); }
  // Éteint tout ce qui brûle à moins de r (le verre de lait).
  eteint(x, y, r) { let n = 0; for (let i = this.feux.length - 1; i >= 0; i--) { const f = this.feux[i]; if (Math.hypot(f.x - x, f.y - y) > r) continue; this.jeu.effets.eclat(f.x, f.y, { n: 5, image: P.fumee, teinte: 0xf4f6ff, z: 8, v: 24, haut: 50, grav: 10, vie: 0.8, taille: 0.8 }); this.ote(i); n++; } if (n) son('pschit'); return n; }
  vide() { while (this.feux.length) this.ote(0); this.chutes.forEach((c) => c.im.destroy()); this.chutes = []; this.g?.clear(); }
  maj(dt, l) {
    const { jeu } = this, oy = jeu.salle.oy;
    for (let i = this.feux.length - 1; i >= 0; i--) { const f = this.feux[i]; if (!f) continue; f.t += dt; if (f.t > f.vie) { this.ote(i); continue; } const e = Math.min(1, f.t / 0.22, (f.vie - f.t) / 0.4) * f.taille; f.im.setFrame(f.fixe ? f.k : (((f.t * 9) | 0) + f.k) % 4).setScale(e).setDepth(f.nom === 'flaque' || f.colle ? 2.6 : 100 + f.y - oy); if (e > 0.7 * f.taille && ((l.x - f.x) / (f.rx + 5)) ** 2 + ((l.y - f.y) / (f.ry + 4)) ** 2 < 1) { if (f.colle) l.englue = 0.12; else l.blesse(1, f); } }
    if (this.chutes.length || this.trace) { const g = this.g ??= jeu.add.graphics().setDepth(2.9); g.clear(); this.trace = this.chutes.length > 0; }
    for (let i = this.chutes.length - 1; i >= 0; i--) {
      const c = this.chutes[i]; if (!c) continue; c.t += dt; const k = Math.min(1, c.t / c.duree), r = c.r + 3; this.g.fillStyle(0x200810, 0.16 + k * 0.22).fillEllipse(c.x, c.y, r * 2 * (0.35 + k * 0.65), r * 1.2 * (0.35 + k * 0.65)); this.g.lineStyle(1.4, Math.floor(c.t * 9) % 2 ? 0xffd84a : 0xff5a3c, 0.5 + k * 0.45).strokeEllipse(c.x, c.y, r * 2, r * 1.2);
      let X = c.x, Y = c.y, Z; if (c.de) { X = c.de[0] + (c.x - c.de[0]) * k; Y = c.de[1] + (c.y - c.de[1]) * k; Z = (c.de[2] || 20) * (1 - k) + Math.sin(k * Math.PI) * c.haut; } else Z = c.haut * (1 - k * k); c.im.setVisible(true).setPosition(X, Y - Z).setDepth(c.de ? 100 + Y - oy : 3000).setScale(c.taille); if (c.images) c.im.setFrame(((c.t * 10) | 0) % c.images); if (c.tourne) c.im.setRotation(c.t * c.tourne);
      if (k < 1) continue; this.chutes.splice(i, 1); c.im.destroy(); if (!c.sansTouche && Math.hypot(l.x - c.x, (l.y - c.y) * 1.4) < c.r + 5) l.blesse(1, c); c.arrive?.(c.x, c.y);
    }
  }
}
