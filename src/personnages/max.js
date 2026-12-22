// Max : il suit Lila (voir cortege.js) et lui parle avec des bulles courtes.
import { MAX } from '../moteur/reglages.js';
import { Pantin } from './lila.js';
import { Bulle } from '../interface/bulles.js';
import { TEXTES } from '../textes/textes.js';
import { P } from '../moteur/effets.js';
import { dist } from '../moteur/physique.js';
import { partie } from '../moteur/sauvegarde.js';

export class Max {
  // version 1 : petit et bavard ; version 2 : plus grand, il lance aussi des cœurs
  constructor(jeu, x, y, version = 1) { this.jeu = jeu; Object.assign(this, { x, y, version, vx: 0, vy: 0, r: 7, dir: 'bas', gabarit: version === 1 ? [14, 9] : [20, 11], silence: 3, recharge: 1 }); this.pantin = new Pantin(jeu, version === 1 ? 'max-ado' : 'max-adulte', x, y, version === 1 ? 2 / 3 : 1); this.deja = {}; }
  rejoint(x, y) { this.x = x; this.y = y; this.vx = this.vy = 0; this.bulle?.detruit(); this.bulle = null; }
  // Dit une phrase au hasard d'une famille de textes.js (jamais deux fois la même de suite).
  dit(famille, force = false) {
    if (!force && (this.silence > 0 || this.bulle)) return; const l = TEXTES.maxEtage[partie.etage]?.[famille] || TEXTES.max[famille]; if (!l) return; const i = this.deja[famille] = this.deja[famille] === undefined ? (Math.random() * l.length) | 0 : (this.deja[famille] + 1) % l.length;
    this.bulle?.detruit(); this.bulle = new Bulle(this.jeu, l[i]); this.fin = MAX.dureeBulle + l[i].length * 0.02; this.silence = MAX.pauseBulles;
  }
  connait(famille) { return !!TEXTES.maxEtage[partie.etage]?.[famille]; }
  // Dit une phrase précise (devant un objet, dans une histoire).
  raconte(s, duree = 0) { this.bulle?.detruit(); this.bulle = new Bulle(this.jeu, s); this.fin = duree || MAX.dureeBulle + s.length * 0.02; this.silence = Math.max(this.silence, 4); }
  maj(dt) {
    const l = this.jeu.lila, p = this.pantin; p.dirTete = p.dirCorps = this.dir; if (this.bulle) p.expr = Math.floor(this.fin * 7) % 2 ? 'joie' : 'normal'; else if (p.expr === 'joie') p.expr = 'normal'; p.anime(dt, this.marche ? Math.max(40, this.allure) : 0); p.boite.setPosition(this.x, this.y);
    this.silence -= dt; if (this.bulle) { this.fin -= dt; this.bulle.suit(this.x, this.y - 60 * p.echelle - 5, this.jeu.mode === 'jeu' ? l : null); if (this.fin <= 0) { this.bulle.detruit(); this.bulle = null; } }
    if (this.version > 1) { this.recharge -= dt; if (this.recharge <= 0) { const c = this.jeu.salle.cibles().filter((e) => !e.protege && dist(e, this) < 170).sort((a, b) => dist(a, this) - dist(b, this))[0]; if (c) { const q = dist(c, this); this.jeu.tirs.coeur(this.x, this.y, (c.x - this.x) / q, (c.y - this.y) / q, this.jeu.lila.s, { degats: MAX.degatsV2, couleur: 4, taille: 0.8 }); this.recharge = MAX.tirV2; } } }
  }
  tait() { this.bulle?.detruit(); this.bulle = null; }
  profondeur(p) { this.pantin.boite.setDepth(p); }
  bondit(c) { const f = this.jeu.effets, puf = () => f.eclat(this.x, this.y, { n: 6, image: P.fumee, teinte: 0xd8ccd8, taille: 0.6, z: 6, v: 40 }); puf(); this.x = c.x; this.y = c.y; this.vx = this.vy = 0; puf(); }
  detruit() { this.bulle?.detruit(); this.pantin.detruit(); }
}
