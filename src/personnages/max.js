// Max : il suit Lila en retenant son chemin, et lui parle avec des bulles courtes.
import { MAX } from '../moteur/reglages.js';
import { Pantin } from './lila.js';
import { Bulle } from '../interface/bulles.js';
import { TEXTES } from '../textes/textes.js';
import { dist } from '../moteur/physique.js';
import { partie } from '../moteur/sauvegarde.js';

export class Max {
  // version 1 : petit et bavard ; version 2 : plus grand, il lance aussi des cœurs
  constructor(jeu, x, y, version = 1) { this.jeu = jeu; Object.assign(this, { x, y, version, trace: [], silence: 3, recharge: 1 }); this.pantin = new Pantin(jeu, version === 1 ? 'max-ado' : 'max-adulte', x, y, version === 1 ? 2 / 3 : 1); this.deja = {}; }
  rejoint(x, y) { this.x = x; this.y = y; this.trace = []; this.bulle?.detruit(); this.bulle = null; }
  // Dit une phrase au hasard d'une famille de textes.js (jamais deux fois la même de suite).
  dit(famille, force = false) {
    if (!force && (this.silence > 0 || this.bulle)) return; const l = TEXTES.maxEtage[partie.etage]?.[famille] || TEXTES.max[famille]; if (!l) return; const i = this.deja[famille] = this.deja[famille] === undefined ? (Math.random() * l.length) | 0 : (this.deja[famille] + 1) % l.length;
    this.bulle?.detruit(); this.bulle = new Bulle(this.jeu, l[i]); this.fin = MAX.dureeBulle + l[i].length * 0.02; this.silence = MAX.pauseBulles;
  }
  maj(dt) {
    const l = this.jeu.lila, t = this.trace, d = t[t.length - 1]; if (!d || Math.hypot(d.x - l.x, d.y - l.y) > 5) t.push({ x: l.x, y: l.y });
    let v = 0; if (dist(this, l) > MAX.distance && t.length) { const c = t[0], q = dist(this, c), vit = Math.min(260, 70 + dist(this, l) * 1.7); if (q < 5) t.shift(); else { const m = Math.min(q, vit * dt); this.x += ((c.x - this.x) / q) * m; this.y += ((c.y - this.y) / q) * m; v = vit; this.dir = Math.abs(c.x - this.x) > Math.abs(c.y - this.y) ? (c.x > this.x ? 'droite' : 'gauche') : c.y > this.y ? 'bas' : 'haut'; } } else if (t.length > 14) t.shift();
    if (!v) this.dir = Math.abs(l.x - this.x) > 12 ? (l.x > this.x ? 'droite' : 'gauche') : 'bas';
    const p = this.pantin; p.dirTete = p.dirCorps = this.dir; if (this.bulle) p.expr = Math.floor(this.fin * 7) % 2 ? 'joie' : 'normal'; else if (p.expr === 'joie') p.expr = 'normal'; p.anime(dt, v); p.boite.setPosition(this.x, this.y).setDepth(99.5 + this.y - this.jeu.salle.oy);
    this.silence -= dt; if (this.bulle) { this.fin -= dt; this.bulle.suit(this.x, this.y - 60 * p.echelle - 5, this.jeu.mode === 'jeu' ? l : null); if (this.fin <= 0) { this.bulle.detruit(); this.bulle = null; } }
    if (this.version > 1) { this.recharge -= dt; if (this.recharge <= 0) { const c = this.jeu.salle.cibles().filter((e) => !e.protege && dist(e, this) < 170).sort((a, b) => dist(a, this) - dist(b, this))[0]; if (c) { const q = dist(c, this); this.jeu.tirs.coeur(this.x, this.y, (c.x - this.x) / q, (c.y - this.y) / q, this.jeu.lila.s, { degats: MAX.degatsV2, couleur: 4, taille: 0.8 }); this.recharge = MAX.tirV2; } } }
  }
  detruit() { this.bulle?.detruit(); this.pantin.detruit(); }
}
