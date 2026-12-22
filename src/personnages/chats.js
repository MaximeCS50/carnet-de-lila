// Minette et Curry (étage 2 seulement) : ils trottent derrière Lila (voir cortege.js) et l'aident chacun à sa façon.
import { P } from '../moteur/effets.js';
import { son } from '../audio/sons.js';
import { dist } from '../moteur/physique.js';
export const REGLAGES_CHATS = { minette: { pause: 2.6, portee: 74 }, curry: { pause: 2.8, portee: 165, degats: 9 } };

export class Chat {
  constructor(jeu, nom, x, y) { Object.assign(this, { jeu, nom, x, y, z: 0, t: Math.random() * 3, attente: 1.5, vx: 0, vy: 0, dir: 'droite', gabarit: nom === 'curry' ? [16, 8] : [15, 8], face: 1, r: 6, reg: REGLAGES_CHATS[nom] }); this.om = jeu.add.image(x, y, 'ombre').setAlpha(0.3).setScale(0.6).setDepth(3); this.im = jeu.add.image(x, y, nom).setOrigin(0.5, 1); }
  rejoint(x, y) { this.x = x; this.y = y; this.vx = this.vy = 0; this.z = 0; this.bond = null; }
  get occupe() { return !!this.bond; }
  profondeur(p) { this.im.setDepth(p); }
  bondit(c) { this.bond = { c: { x: c.x, y: c.y }, x: this.x, y: this.y, k: 0 }; }
  maj(dt) {
    this.t += dt; this.attente -= dt; const { lila: l, tirs, salle, effets } = this.jeu; const v = !this.bond && this.marche;
    if (this.bond) { const b = this.bond; b.k += dt / 0.3; const k = Math.min(1, b.k); this.x = b.x + (b.c.x - b.x) * k; this.y = b.y + (b.c.y - b.y) * k; this.z = Math.sin(k * Math.PI) * 26; this.face = b.c.x > b.x ? 1 : -1; if (k >= 1) { this.bond = null; this.z = 0; this.arrive(b.c); } }
    else { this.z = v ? Math.abs(Math.sin(this.t * 11)) * 5 : 0; if (this.attente <= 0) this.guette(l, tirs, salle); }
    this.im.setPosition(this.x, this.y - this.z).setScale(1, v ? 1 : 1 + Math.sin(this.t * 2.6) * 0.03).setFlipX(this.face < 0); this.om.setPosition(this.x, this.y); if (this.bond && Math.random() < dt * 20) effets.eclat(this.x, this.y, { n: 1, image: P.fumee, teinte: 0xe8dce0, taille: 0.4, z: this.z, v: 8, haut: 6, vie: 0.3 });
  }
  guette(l, tirs, salle) {
    const c = this.nom === 'minette' ? tirs.ennemis.filter((t) => dist(t, l) < this.reg.portee && (t.vx * (l.x - t.x) + t.vy * (l.y - t.y)) > 0).sort((a, b) => dist(a, l) - dist(b, l))[0] : salle.cibles().filter((e) => !e.protege && dist(e, this) < this.reg.portee).sort((a, b) => dist(a, this) - dist(b, this))[0];
    if (c) { this.bond = { c, x: this.x, y: this.y, k: 0 }; this.attente = this.reg.pause; son('chat'); }
  }
  arrive(c) {
    const { tirs, effets, salle } = this.jeu;
    if (this.nom === 'minette') { const i = tirs.ennemis.indexOf(c); if (i >= 0) { tirs.creve(tirs.ennemis, i, 0xfff3a8); effets.eclat(this.x, this.y, { n: 6, image: P.etoile, teinte: 0xfff3a8, v: 60 }); son('ramasse'); } }
    else if (salle.cibles().includes(c)) { const d = dist(c, this.jeu.lila) || 1; c.touche(this.reg.degats, (c.x - this.jeu.lila.x) / d, (c.y - this.jeu.lila.y) / d, 170); effets.eclat(this.x, this.y, { n: 8, image: P.etoile, teinte: 0xffc680, v: 90 }); effets.secousse(1, 80); }
  }
  detruit() { this.im.destroy(); this.om.destroy(); }
}
