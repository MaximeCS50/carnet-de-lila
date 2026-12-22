// Minette et Curry (étage 2 seulement) : ils trottent derrière Lila et l'aident chacun à sa façon.
import { P } from '../moteur/effets.js';
import { son } from '../audio/sons.js';
import { dist } from '../moteur/physique.js';
export const REGLAGES_CHATS = { minette: { recul: 46, pause: 2.6, portee: 74 }, curry: { recul: 62, pause: 2.8, portee: 165, degats: 9 } };

export class Chat {
  constructor(jeu, nom, x, y) { Object.assign(this, { jeu, nom, x, y, z: 0, t: Math.random() * 3, attente: 1.5, trace: [], face: 1, r: REGLAGES_CHATS[nom] }); this.om = jeu.add.image(x, y, 'ombre').setAlpha(0.3).setScale(0.6).setDepth(3); this.im = jeu.add.image(x, y, nom).setOrigin(0.5, 1); }
  rejoint(x, y) { this.x = x; this.y = y; this.trace = []; this.bond = null; }
  maj(dt) {
    this.t += dt; this.attente -= dt; const { lila: l, tirs, salle, effets } = this.jeu; let v = 0;
    if (this.bond) { const b = this.bond; b.k += dt / 0.3; const k = Math.min(1, b.k); this.x = b.x + (b.c.x - b.x) * k; this.y = b.y + (b.c.y - b.y) * k; this.z = Math.sin(k * Math.PI) * 26; this.face = b.c.x > b.x ? 1 : -1; if (k >= 1) { this.bond = null; this.z = 0; this.arrive(b.c); this.trace = []; } }
    else {
      const t = this.trace, d = t[t.length - 1]; if (!d || Math.hypot(d.x - l.x, d.y - l.y) > 5) t.push({ x: l.x, y: l.y }); if (t.length > 60) t.shift();
      if (dist(this, l) > this.r.recul && t.length) { const c = t[0], q = dist(this, c), vit = Math.min(240, 60 + dist(this, l) * 1.5); if (q < 5) t.shift(); else { const m = Math.min(q, vit * dt); this.x += ((c.x - this.x) / q) * m; this.y += ((c.y - this.y) / q) * m; if (Math.abs(c.x - this.x) > 2) this.face = c.x > this.x ? 1 : -1; v = vit; } } else if (t.length > 14) t.shift();
      this.z = v ? Math.abs(Math.sin(this.t * 11)) * 5 : 0; if (this.attente <= 0) this.guette(l, tirs, salle);
    }
    this.im.setPosition(this.x, this.y - this.z).setScale(1, v ? 1 : 1 + Math.sin(this.t * 2.6) * 0.03).setFlipX(this.face < 0).setDepth(99 + this.y - salle.oy); this.om.setPosition(this.x, this.y); if (this.bond && Math.random() < dt * 20) effets.eclat(this.x, this.y, { n: 1, image: P.fumee, teinte: 0xe8dce0, taille: 0.4, z: this.z, v: 8, haut: 6, vie: 0.3 });
  }
  guette(l, tirs, salle) {
    const c = this.nom === 'minette' ? tirs.ennemis.filter((t) => dist(t, l) < this.r.portee && (t.vx * (l.x - t.x) + t.vy * (l.y - t.y)) > 0).sort((a, b) => dist(a, l) - dist(b, l))[0] : salle.cibles().filter((e) => !e.protege && dist(e, this) < this.r.portee).sort((a, b) => dist(a, this) - dist(b, this))[0];
    if (c) { this.bond = { c, x: this.x, y: this.y, k: 0 }; this.attente = this.r.pause; son('chat'); }
  }
  arrive(c) {
    const { tirs, effets, salle } = this.jeu;
    if (this.nom === 'minette') { const i = tirs.ennemis.indexOf(c); if (i >= 0) { tirs.creve(tirs.ennemis, i, 0xfff3a8); effets.eclat(this.x, this.y, { n: 6, image: P.etoile, teinte: 0xfff3a8, v: 60 }); son('ramasse'); } }
    else if (salle.cibles().includes(c)) { const d = dist(c, this.jeu.lila) || 1; c.touche(this.r.degats, (c.x - this.jeu.lila.x) / d, (c.y - this.jeu.lila.y) / d, 170); effets.eclat(this.x, this.y, { n: 8, image: P.etoile, teinte: 0xffc680, v: 90 }); effets.secousse(1, 80); }
  }
  detruit() { this.im.destroy(); this.om.destroy(); }
}
