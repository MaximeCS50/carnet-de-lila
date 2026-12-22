// Tout ce qui rend les impacts sensibles : particules, taches, tremblement, arrêt sur image.
import { EFFETS, SALLE } from './reglages.js';
import { texte } from './images.js';
export const P = { carre: 0, coeur: 1, etoile: 2, fumee: 3, papier: 4, note: 5, rond: 6, goutte: 7 };
const hasard = (a, b) => a + Math.random() * (b - a);

export class Effets {
  constructor(jeu) { this.jeu = jeu; this.liste = []; this.reserve = []; this.taches = []; this.gel = 0; this.tremble = { a: 0, t: 1, d: 1 }; }
  // Éclat de particules. o : { n, image, teinte (ou liste), v, vie, z, haut, grav, taille, alpha }
  eclat(x, y, o = {}) {
    const { n = 8, image = P.carre, teinte = 0xffffff, v = 90, vie = 0.45, z = 12, haut = 60, grav = 240, taille = 1, alpha = 1, profondeur } = o;
    for (let i = 0; i < n && this.liste.length < EFFETS.particules; i++) {
      const a = Math.random() * 6.283, w = v * hasard(0.35, 1), im = this.reserve.pop() || this.jeu.add.image(0, 0, 'particules');
      im.setVisible(true).setFrame(Array.isArray(image) ? image[i % image.length] : image).setTint(Array.isArray(teinte) ? teinte[(Math.random() * teinte.length) | 0] : teinte).setAlpha(alpha).setScale(taille).setRotation(0);
      this.liste.push({ im, x, y, z, vx: Math.cos(a) * w, vy: Math.sin(a) * w * 0.7, vz: haut * hasard(0.4, 1.2), grav, t: 0, vie: vie * hasard(0.7, 1.3), taille, tourne: hasard(-6, 6), alpha, profondeur });
    }
  }
  tache(x, y, teinte, taille = 1, alpha = 0.5) {
    const s = this.jeu.salle; if (s && (y < s.bornes.y0 || y > s.bornes.y1 || x < s.bornes.x0 || x > s.bornes.x1)) return;
    const im = this.jeu.add.image(x, y, 'taches', (Math.random() * 3) | 0).setTint(teinte).setAlpha(alpha).setScale(taille * hasard(0.8, 1.1), taille).setDepth(2).setFlipX(Math.random() < 0.5);
    this.taches.push(im); if (this.taches.length > 36) this.taches.shift().destroy();
  }
  anneau(x, y, r, teinte = 0xffffff, duree = 0.3) { const g = this.jeu.add.graphics().setDepth(3), o = { k: 0.2 }; this.jeu.tweens.add({ targets: o, k: 1, duration: duree * 1000, ease: 'Cubic.out', onUpdate: () => { g.clear().lineStyle(3 * (1.1 - o.k) + 0.5, teinte, 1.1 - o.k).strokeEllipse(x, y, r * 2 * o.k, r * 1.3 * o.k); }, onComplete: () => g.destroy() }); }
  secousse(force = 1, ms = 120) { const q = this.tremble, a = force * EFFETS.tremblement; if (a > q.a * Math.max(0, 1 - q.t / q.d)) this.tremble = { a, t: 0, d: ms / 1000 }; }
  // De combien décaler l'image maintenant (le tremblement s'éteint doucement).
  decalage(dt) { const q = this.tremble; q.t += dt; const k = q.a * Math.max(0, 1 - q.t / q.d); return k > 0.05 ? [(Math.random() * 2 - 1) * k, (Math.random() * 2 - 1) * k * 0.8] : [0, 0]; }
  arret(s = EFFETS.arretImage) { this.gel = Math.max(this.gel, s); }
  mot(x, y, s, teinte = 0xffe9b0) { const t = texte(this.jeu, x, y, s, { teinte }).setDepth(4000); this.jeu.tweens.add({ targets: t, y: y - 22, alpha: { from: 1, to: 0 }, duration: 900, ease: 'Cubic.out', onComplete: () => t.destroy() }); }
  vide() { this.taches.forEach((t) => t.destroy()); this.taches = []; }
  maj(dt) {
    for (let i = this.liste.length - 1; i >= 0; i--) {
      const p = this.liste[i]; p.t += dt;
      if (p.t >= p.vie) { p.im.setVisible(false); this.reserve.push(p.im); this.liste.splice(i, 1); continue; }
      p.vz -= p.grav * dt; p.z += p.vz * dt; if (p.z < 0) { p.z = 0; p.vz *= -0.35; p.vx *= 0.6; p.vy *= 0.6; } p.x += p.vx * dt; p.y += p.vy * dt;
      const k = p.t / p.vie; p.im.setPosition(p.x, p.y - p.z).setDepth(p.profondeur ?? 100 + p.y - (this.jeu.salle?.oy || 0)).setAlpha((k > 0.6 ? (1 - k) / 0.4 : 1) * p.alpha).setRotation(p.im.frame.name === 0 ? 0 : p.tourne * p.t * 0.4);
    }
  }
}
export { SALLE };
