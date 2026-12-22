// Outils communs aux boss : barre de vie, scénario écrit pas à pas, entrée et victoire.
// Un scénario est une fonction « function* » : « const dt = yield » attend l'image suivante.
import { son } from '../audio/sons.js';
import { P } from '../moteur/effets.js';
export class Boss {
  constructor(jeu, x, y, o) { Object.assign(this, { jeu, x, y, vx: 0, vy: 0, murX: 0, murY: 0, actif: true, mort: false, lourd: true, pvMax: o.pv, pv: o.pv, t: 0, ...o }); this.pv = this.pvMax; }
  lance() { this.fil = this.scenario(); this.fil.next(); this.jeu.ui.boss(this); }
  maj(dt, lila) { this.t += dt; if (this.fil && !this.mort) this.fil.next(dt); this.anime?.(dt, lila); this.jeu.ui.majBoss(this); }
  touche(degats) { if (this.mort || !this.fil) return; const v = this.faible ? 2 : this.garde ?? 0.6; this.pv -= degats * v; son(this.faible ? 'touche' : 'pare'); this.clignote?.(); if (this.faible) this.jeu.effets.eclat(this.x, this.y, { n: 3, image: P.coeur, teinte: 0xff9aa8, z: 40 }); if (this.pv <= 0) { this.pv = 0; this.mort = true; this.fil = null; this.jeu.tirs.vide(); this.surMort(); } }
  *attend(s, f) { for (let t = 0; t < s;) { const dt = yield; t += dt; f?.(Math.min(1, t / s), dt); } }
  detruit() { this.jeu.ui.boss(null); }
}
