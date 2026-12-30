// La fin : on ressort de la boule à neige, on atterrit dans le canapé, et le plaid nous tombe dessus. Puis le calme, tous les deux, avec les souvenirs ramassés.
import Phaser from 'phaser';
import { cadre, vue } from '../moteur/ecran.js';
import { SALLE } from '../moteur/reglages.js';
import { texte } from '../moteur/images.js';
import { Pantin } from '../personnages/lila.js';
import { boutonPapier } from '../interface/menus.js';
import { TEXTES } from '../textes/textes.js';
import { partie, nouvelle, sauve } from '../moteur/sauvegarde.js';
import { musique } from '../audio/musique.js';
import { cmd } from '../interface/commandes.js';
import { son } from '../audio/sons.js';
import { complet } from './invaders.js';
const T = TEXTES.fin;
// Où l'on est assis : le milieu du canapé (voir outils/dessin/notre-salon.mjs pour la pièce).
const NOUS = 300, FENETRE = [226, 196];

export class Fin extends Phaser.Scene {
  constructor() { super('Fin'); }
  // retour : on arrive tout droit de la clairière (voir 6-noel/clairiere.js)
  init(d) { this.sort = !!d?.retour; }
  create() {
    cadre(this); musique('tendre'); cmd.surTape = null; this.motif = this.add.rectangle(-300, -100, 1400, 700, 0x0c0a1e).setOrigin(0); const a = this.add; a.image(0, 0, 'fond-salon-noel').setOrigin(0); this.surEcran(); this.t = 0;
    const pose = (nom, x, y, d = y) => a.image(x, y, nom).setOrigin(0.5, 1).setDepth(d);
    this.couple = pose('couple', NOUS, 160, 150); pose('table', 324, 214); pose('meuble-tele', 397, 281); pose('meuble-plante-salon', 240, 190); this.sapin = pose('meuble-sapin-salon', 166, 178); pose('meuble-cadeaux-sapin', 168, 200); this.boule = pose('meuble-boule-neige', 110, 187); // notre vrai sapin, avec la boule accrochée ensemble, et la boule à neige d'où l'on revient
    if (complet()) a.image(176, 58, 'invader-grenier').setDepth(2); // toutes les mosaïques flashées : la nôtre est accrochée au mur
    // Assis dans le canapé : seules les têtes bougent, les corps et le plaid sont dessinés d'un bloc.
    this.lila = new Pantin(this, 'lila-adulte', NOUS - 16, 121).regarde('bas'); this.max = new Pantin(this, 'max-adulte', NOUS + 16, 121).regarde('bas'); for (const p of [this.lila, this.max]) { p.boite.setDepth(151); p.ombre.setVisible(false); p.corps.setVisible(false); p.expression('joie'); }
    this.souvenirs = partie.souvenirs.map((s, i) => { const x = 108 + (i % 8) * 25, y = 236 + Math.floor(i / 8) * 20, im = pose(s, x, y); this.tweens.add({ targets: im, y: y - 2, yoyo: true, repeat: -1, duration: 900 + i * 90, ease: 'Sine.inOut' }); return im; });
    const lueur = (x, y, e, c) => a.image(x, y, 'particules', 6).setScale(e).setTint(c).setAlpha(0.1).setDepth(240).setBlendMode('ADD'); this.lueurs = [lueur(166, 136, 16, 0xffc868), lueur(208, 162, 11, 0xff9a4a)]; const [f0, fl] = FENETRE; // la fenêtre où tombe la neige
    this.neige = Array.from({ length: 46 }, () => ({ x: f0 + Math.random() * fl, y: 22 + Math.random() * 46, v: 7 + Math.random() * 9, g: [f0, fl], im: a.image(0, 0, 'particules', 0).setScale(Math.random() < 0.5 ? 0.34 : 0.5).setDepth(1).setAlpha(0.9) }));
    if (this.sort) this.sortie(); else { this.cameras.main.fadeIn(1200, 12, 10, 30); this.time.delayedCall(1800, () => this.raconte(0)); }
  }
  // La clairière était dans la boule à neige : on la voit en grand, elle tremble, et on en jaillit tous les deux.
  sortie() {
    const a = this.add, [bx, by] = [257, 146], nous = [this.lila, this.max], va = (cible, vers, ms, ease = 'Sine.inOut') => new Promise((ok) => this.tweens.add({ targets: cible, ...vers, duration: ms, ease, onComplete: ok })), attends = (ms) => new Promise((ok) => this.time.delayedCall(ms, ok));
    const flocon = (x, y, v, t, n = 1, d = 730) => { for (let i = 0; i < n; i++) { const g = Math.random() * 6.283, im = a.image(x, y, 'particules', i % 2 ? 2 : 6).setTint([0xffffff, 0xcff0ff, 0xffe9a8][i % 3]).setScale(0.3 + Math.random() * 0.6).setDepth(d); this.tweens.add({ targets: im, x: x + Math.cos(g) * v * Math.random(), y: y + Math.sin(g) * v * Math.random() + v * 0.3, alpha: 0, duration: t * (0.6 + Math.random() * 0.8), onComplete: () => im.destroy() }); } };
    this.couple.setVisible(false); this.boule.setVisible(false); nous.forEach((p) => p.boite.setVisible(false)); this.souvenirs.forEach((o) => o.setAlpha(0));
    const voile = a.rectangle(-300, -100, 1400, 700, 0x0a1030, 0.66).setOrigin(0).setDepth(700), globe = a.image(bx, by, 'meuble-globe').setDepth(710).setScale(1.12), petits = ['lila-adulte', 'max-adulte'].map((q, i) => { const p = new Pantin(this, q, bx + (i ? 13 : -13), by + 58, 0.4).regarde('bas').expression('joie'); p.boite.setDepth(720 + i); return p; }), plaid = a.image(NOUS, -10, 'plaid').setOrigin(0.5, 1).setDepth(160).setVisible(false), blanc = a.rectangle(-300, -100, 1400, 700, 0xf4faff).setOrigin(0).setDepth(960), tombe = this.time.addEvent({ delay: 45, loop: true, callback: () => flocon(bx - 60 + Math.random() * 120, by - 60 + Math.random() * 60, 26, 1100, 1, 715) });
    this.petits = petits; (async () => {
      await va(blanc, { fillAlpha: 0 }, 900, 'Quad.out'); await attends(500); for (let i = 0; i < 5; i++) { son(i % 2 ? 'neige' : 'grelots'); await va(globe, { angle: i % 2 ? -4 : 4 }, 90); } globe.setAngle(0); son('ressort'); flocon(bx, by - 60, 110, 900, 26);
      // Hop, dehors : ils grandissent en vol, et retombent dans le canapé
      tombe.remove(); const vol = petits.map(async (p, i) => { await attends(i * 170); son('glisse'); const b = p.boite, k = { t: 0 }, [x0, y0] = [b.x, b.y], x1 = NOUS + (i ? 16 : -16), y1 = 160; await new Promise((ok) => this.tweens.add({ targets: k, t: 1, duration: 950, ease: 'Sine.inOut', onUpdate: () => b.setPosition(x0 + (x1 - x0) * k.t, y0 + (y1 - y0) * k.t - Math.sin(k.t * Math.PI) * 120).setScale(0.4 + 0.6 * k.t).setAngle((i ? 1 : -1) * 360 * k.t), onComplete: ok })); b.setAngle(0); son('ploc'); this.cameras.main.shake(120, 0.003); flocon(x1, y1 - 14, 40, 500, 7); });
      await Promise.all([...vol, va(voile, { fillAlpha: 0 }, 1000), va(globe, { x: 110, y: 160, scale: 0.24 }, 900, 'Cubic.inOut').then(() => { globe.destroy(); this.boule.setVisible(true); son('tinte'); })]);
      // Et le plaid, qui arrive en retard
      await attends(320); petits.forEach((p) => p.regarde('haut')); plaid.setVisible(true).setAngle(-14); await va(plaid, { y: 164, angle: 0 }, 520, 'Quad.in'); son('cadeau'); petits.forEach((p) => p.detruit()); this.petits = null; plaid.destroy(); this.couple.setVisible(true); nous.forEach((p) => p.boite.setVisible(true)); this.tweens.add({ targets: this.couple, scaleY: { from: 0.86, to: 1 }, duration: 320, ease: 'Back.out' }); for (let i = 0; i < 7; i++) flocon(NOUS + (Math.random() - 0.5) * 70, 108, 30, 700, 1, 170); this.souvenirs.forEach((o, i) => this.tweens.add({ targets: o, alpha: 1, delay: i * 70, duration: 400 }));
      await attends(900); this.raconte(0);
    })();
  }
  surEcran() { this.cameras.main.setScroll(SALLE.L / 2 - vue.l / 2, SALLE.H / 2 - vue.h / 2); }
  raconte(i) { if (i >= T.avant.length) return this.message(); const t = texte(this, 257, 296, T.avant[i], { k: 5 / 3, teinte: 0xffe9d0 }).setDepth(900).setAlpha(0); this.tweens.add({ targets: t, alpha: 1, duration: 500 }); let fait = false; const suite = () => { if (fait || t.alpha < 0.6) return; fait = true; cmd.surTape = null; this.tweens.add({ targets: t, alpha: 0, duration: 350, onComplete: () => { t.destroy(); this.raconte(i + 1); } }); }; cmd.surTape = suite; this.time.delayedCall(4200, suite); }
  // Les souvenirs quittent le tapis un par un et se rangent en arc autour de nous.
  envol() {
    const arc = Array.from({ length: 181 }, (_, d) => { const a = (d * Math.PI) / 180; return [NOUS - Math.cos(a) * 156, 142 - Math.sin(a) * 104]; }), long = [0]; for (let i = 1; i < arc.length; i++) long.push(long[i - 1] + Math.hypot(arc[i][0] - arc[i - 1][0], arc[i][1] - arc[i - 1][1]));
    const n = this.souvenirs.length, pas = Math.min(31, long.at(-1) / Math.max(1, n - 1)), etoile = (x, y) => { const e = this.add.image(x + (Math.random() - 0.5) * 20, y - Math.random() * 20, 'particules', 2).setTint(0xfff3a8).setScale(0.9).setDepth(879); this.tweens.add({ targets: e, y: e.y + 14, alpha: 0, scale: 0.3, duration: 800, onComplete: () => e.destroy() }); };
    this.souvenirs.forEach((im, i) => { const L = long.at(-1) / 2 + (i - (n - 1) / 2) * pas, [x, y] = arc[Math.max(0, long.findIndex((q) => q >= L - 0.01))], bas = y + im.height / 2; this.time.delayedCall(i * 130, () => { this.tweens.killTweensOf(im); im.setDepth(880); son('souvenir'); this.tweens.add({ targets: im, x, y: bas, duration: 1100, ease: 'Cubic.inOut', onUpdate: () => { if (Math.random() < 0.2) etoile(im.x, im.y); }, onComplete: () => this.tweens.add({ targets: im, y: bas - 3, yoyo: true, repeat: -1, duration: 1100 + (i % 4) * 130, ease: 'Sine.inOut' }) }); }); });
  }
  message() {
    Object.assign(partie, { fini: true, victoire: 0 }); sauve(); // le carnet est lu jusqu'au bout
    // La lumière baisse dans la pièce : il ne reste que nous deux, et nos souvenirs.
    const nuit = this.add.rectangle(-300, -100, 1400, 700, 0x100828, 0).setOrigin(0).setDepth(800), halo = this.add.image(NOUS, 118, 'halo').setTint(0xffa860).setBlendMode('ADD').setDepth(801).setAlpha(0); this.tweens.add({ targets: nuit, fillAlpha: 0.46, duration: 1800 }); this.tweens.add({ targets: halo, alpha: 0.42, duration: 1800 }); this.couple.setDepth(802); this.sapin.setDepth(802); this.lila.boite.setDepth(803); this.max.boite.setDepth(803);
    son('coupDeFoudre'); this.envol(); this.tweens.add({ targets: this.lila.boite, x: NOUS - 14, angle: 5, duration: 1200, ease: 'Sine.inOut' }); this.tweens.add({ targets: this.max.boite, x: NOUS + 14, angle: -4, duration: 1200, ease: 'Sine.inOut' }); // tête contre tête
    const l = T.message.split('\n'), y = 248, g = this.add.graphics().setDepth(899).setAlpha(0); g.fillStyle(0x140c2c, 0.82).fillRoundedRect(257 - 226, y - 29, 452, 58, 8).lineStyle(1.34, 0xffd98a, 0.8).strokeRoundedRect(257 - 222, y - 25.5, 444, 51, 6); this.tweens.add({ targets: g, alpha: 1, duration: 900 });
    l.forEach((s, i) => { const t = texte(this, 257, y - 11 + i * 23, '', { k: i ? 5 / 3 : 7 / 3, teinte: i ? 0xfff0e0 : 0xffd98a }).setDepth(900); let n = 0; this.time.delayedCall(900 + i * 1700, () => this.time.addEvent({ delay: 50, repeat: s.length - 1, callback: () => { t.setText(s.slice(0, ++n)); if (n % 3 === 0) son('texteLila'); } })); });
    this.time.delayedCall(6200, () => { const b = [boutonPapier(this, 257 - 84, 297, T.rejouer, () => { nouvelle(); this.scene.start('Jeu'); }, { l: 140 }), boutonPapier(this, 257 + 84, 297, T.titre, () => this.scene.start('Titre'), { l: 160, fond: 0x6a5a94 })]; b.forEach((z) => { const place = () => { z.b.x = z.t.x - this.cameras.main.scrollX - (z.b.l / 2); z.b.y = z.t.y - this.cameras.main.scrollY - z.b.h / 2; }; place(); this.place = [...(this.place || []), place]; z.o.forEach((o) => o.setDepth(950 + (o === z.t ? 1 : 0))); }); });
  }
  update(_, ms) {
    const dt = Math.min(0.05, ms / 1000); this.t += dt; this.lila.anime(dt, 0); this.max.anime(dt, 0); this.petits?.forEach((p) => p.anime(dt, 0)); this.place?.forEach((f) => f()); this.lueurs.forEach((l, i) => l.setAlpha(0.1 + Math.sin(this.t * 2 + i) * 0.03)); for (const n of this.neige) { n.y += n.v * dt; if (n.y > 69) { n.y = 22; n.x = n.g[0] + Math.random() * n.g[1]; } n.im.setPosition(n.x + Math.sin(this.t + n.v) * 1.5, n.y); }
    if (Math.random() < dt * 1.2) { const c = this.add.image(NOUS + (Math.random() - 0.5) * 20, 64, 'particules', 1).setTint(0xff8aa8).setDepth(890); this.tweens.add({ targets: c, y: 30, alpha: 0, duration: 1900, onComplete: () => c.destroy() }); }
  }
}
