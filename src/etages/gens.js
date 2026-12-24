// Les gens du décor : ils respirent, clignent des yeux, font leur geste quand Lila approche, et disent parfois un mot.
// Table « gens » de chaque étage : { lieu: [[nom, x, y des pieds, options]] }. Leur dessin : outils/dessin/pnj.mjs (images pnj-nom : 0 repos, 1 geste, 2 yeux fermés).
// options : comptoir = hauteur du comptoir qui cache leurs jambes ; store = hauteur du store qui cache le haut de leur tête ; miroir ; rayon ; solide = on ne les traverse pas ; devant = profondeur.
// Leur phrase : textes.js, partie « gens », même lieu, même nom. Elle n'est dite qu'une fois, quand la salle est tranquille.
import { TEXTES } from '../textes/textes.js';
import { Bulle } from '../interface/bulles.js';
const L = 72, H = 76, PIED = 73;

export class Quidam {
  constructor(s, jeu, [nom, x, y, o = {}]) {
    const pose = (im) => s.garde(im), mur = o.comptoir || y <= s.haut + 14; Object.assign(this, { s, jeu, nom, o, x: s.ox + x, y: s.oy + y, t: Math.random() * 9, clin: 1 + Math.random() * 4, geste: 0, mot: TEXTES.gens?.[s.data.fond]?.[nom] });
    if (!o.comptoir) this.om = pose(jeu.add.image(this.x, this.y - 1, 'ombre').setAlpha(0.34).setScale(0.85, 0.8).setDepth(mur ? 1 : 3)); this.im = pose(jeu.add.image(this.x, this.y, `pnj-${nom}`, 0).setOrigin(0.5, PIED / H).setFlipX(!!o.miroir).setDepth(o.devant ?? (mur ? 2 : 100 + y)));
    if (o.solide) s.solides.push({ x: this.x - 12, y: this.y - 12, l: 24, h: 13 }); this.coupe(0);
  }
  // Un comptoir cache les jambes, un store cache le haut du chapeau.
  coupe(dy) { const { comptoir, store } = this.o; if (!comptoir && !store) return; const haut = this.y - this.s.oy - PIED + dy, a = store ? Math.max(0, store - haut) : 0, b = comptoir ? Math.min(H, comptoir - haut) : H; this.im.setCrop(0, a, L, Math.max(1, b - a)); }
  place(x, y) { this.x = x; this.y = y; this.om?.setPosition(x, y - 1); return this; }
  maj(dt) {
    const { jeu, im, s } = this, l = jeu.lila; this.t += dt; if (!l) return; const d = Math.hypot(l.x - this.x, (l.y - this.y) * 0.9), pres = d < (this.o.rayon || 66);
    if (pres && this.geste <= 0 && !this.vu) { this.geste = 1.5; this.vu = true; } else if (!pres && d > (this.o.rayon || 66) + 26) this.vu = false; if (this.geste > 0) this.geste -= dt;
    this.clin -= dt; if (this.clin < -0.13) this.clin = 1.8 + Math.random() * 3.6; im.setFrame(this.fixe ?? (this.geste > 0 ? 1 : this.clin < 0 ? 2 : 0)); const dy = Math.sin(this.t * 2.3) > 0.35 ? -1 : 0; im.setPosition(this.x, this.y + dy); this.coupe(dy);
    if (this.mot && pres && jeu.mode === 'jeu' && s.ta > 1.6 && (s.data.nettoyee || !s.data.groupe?.length) && !jeu.max?.bulle && !s.gens.some((g) => g.bulle) && !(s.data.mots ??= []).includes(this.nom)) { s.data.mots.push(this.nom); this.parle(this.mot); }
    if (this.bulle) { this.reste -= dt; this.bulle.suit(this.x, this.y - (this.o.haut || 62), l); if (this.reste <= 0 || jeu.salle !== s || jeu.mode === 'cine') this.tait(); }
  }
  parle(mot, duree = 1.7 + mot.length * 0.045) { this.tait(); this.bulle = new Bulle(this.jeu, mot, { largeur: 150 }); this.reste = duree; this.geste = Math.max(this.geste, 1); }
  tait() { this.bulle?.detruit(); this.bulle = null; }
}
export const poseGens = (s, jeu, liste = []) => liste.map((g) => new Quidam(s, jeu, g));
