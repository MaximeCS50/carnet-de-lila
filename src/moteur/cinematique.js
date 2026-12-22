// Outils de cinématique : on écrit une scène comme une suite d'ordres avec « await ».
import { vu } from './sauvegarde.js';
import { partie } from './sauvegarde.js';
export class Cine {
  constructor(jeu, id) { this.jeu = jeu; this.id = id; this.saute = false; this.anims = new Set(); }
  async joue(histoire) {
    const { jeu } = this, { ui } = jeu; jeu.mode = 'cine'; jeu.lila.fige = true; jeu.lila.vx = jeu.lila.vy = jeu.lila.inv = 0; jeu.lila.place(); jeu.animation = (dt) => this.anims.forEach((f) => f(dt)); ui.bandes(true); if (partie.vus.includes(this.id)) ui.passer(() => { this.saute = true; this.passe?.(); });
    await histoire(this); ui.passer(null); ui.bandes(false); ui.tait(); jeu.animation = null; vu(this.id); jeu.lila.fige = false; jeu.recadre(); jeu.mode = 'jeu';
  }
  promesse(f) { return new Promise((ok) => { if (this.saute) return ok(); let fait = false; this.passe = () => { if (!fait) { fait = true; ok(); } }; f(this.passe); }); }
  attendre(s) { return this.promesse((ok) => this.jeu.time.delayedCall(s * 1000, ok)); }
  dire(texte, qui) { return this.promesse((ok) => this.jeu.ui.dire(texte, qui, ok)); }
  bouge(cible, vers, s, ease = 'Sine.inOut') { if (this.saute) { Object.assign(cible, vers); return Promise.resolve(); } return this.promesse((ok) => { const t = this.jeu.tweens.add({ targets: cible, ...vers, duration: s * 1000, ease, onComplete: ok }); const p = this.passe; this.passe = () => { t.stop(); Object.assign(cible, vers); p(); }; }); }
  camera(x, y, z, s = 0.8) { return this.bouge(this.jeu.vise, { x, y, z }, s); }
  // Fait marcher un pantin jusqu'à un point, avec l'animation de marche.
  async marche(p, x, y, s) { const b = p.boite, dx = x - b.x, dy = y - b.y, v = Math.hypot(dx, dy) / s; p.regarde(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'droite' : 'gauche') : dy > 0 ? 'bas' : 'haut'); const f = (dt) => { p.anime(dt, v); b.setDepth(100 + b.y - this.jeu.salle.oy); }; this.anims.add(f); await this.bouge(b, { x, y }, s, 'Linear'); this.anims.delete(f); p.pas = 0; p.dessine(0); b.setDepth(100 + y - this.jeu.salle.oy); }
}
