// L'écran-titre : Paris au crépuscule, Lila et Max, et le carnet à ouvrir.
import Phaser from 'phaser';
import { cadre, vue } from '../moteur/ecran.js';
import { texte } from '../moteur/images.js';
import { Pantin } from '../personnages/lila.js';
import { boutonPapier } from './menus.js';
import { TEXTES } from '../textes/textes.js';
import { partie, enCours, nouvelle, essai } from '../moteur/sauvegarde.js';
import { musique } from '../audio/musique.js';
import { cmd } from './commandes.js';
const T = TEXTES.titre, surIphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

export class Titre extends Phaser.Scene {
  constructor() { super('Titre'); }
  create() { cadre(this); cmd.surTape = cmd.glisse = null; musique('tendre'); this.compose(); }
  surEcran() { if (this.fond) { const l = `${vue.l}x${vue.h}x${vue.g}`; if (l !== this.taille) this.scene.restart(); } }
  compose() {
    this.taille = `${vue.l}x${vue.h}x${vue.g}`; const cx = vue.l / 2, by = vue.h; this.fond = this.add.image(cx, by, 'titre').setOrigin(0.5, 1).setScale(Math.max(1, vue.h / 320)); this.max = new Pantin(this, 'max-adulte', cx - 128, by - 20).regarde('droite'); this.lila = new Pantin(this, 'lila-adulte', cx - 172, by - 20).regarde('droite'); this.lila.expression('joie'); this.minette = this.add.image(cx + 142, by - 18, 'minette').setOrigin(0.5, 1); this.curry = this.add.image(cx + 178, by - 16, 'curry').setOrigin(0.5, 1);
    const nom = texte(this, cx, 74, T.nom, { k: 11 / 3, teinte: 0xfff0d0 }), om = texte(this, cx + 2, 77, T.nom, { k: 11 / 3, teinte: 0x8a2c50 }); nom.setDepth(2); om.setDepth(1); this.tweens.add({ targets: [nom, om], y: '+=4', yoyo: true, repeat: -1, duration: 1900, ease: 'Sine.inOut' }); texte(this, cx, 108, T.sous, { k: 5 / 3, teinte: 0xffb8c4 });
    const lance = () => { this.cameras.main.fadeOut(380, 20, 12, 28); this.time.delayedCall(400, () => (partie.victoire === 2 ? this.scene.start('Fin', { retour: true }) : this.scene.start('Jeu'))); }; const neuve = () => { nouvelle(); lance(); }; const y = by - 108; if (enCours() && !partie.fini) { boutonPapier(this, cx, y - 18, `${T.continuer} (${TEXTES.etages[partie.etage]?.chapitre ?? ''})`, lance, { l: 252, k: 2 }); boutonPapier(this, cx, y + 18, T.nouveau, neuve, { l: 252, fond: 0x6a5a94 }); } else boutonPapier(this, cx, y, essai ? `${T.essai} (${TEXTES.etages[essai].chapitre})` : T.jouer, neuve, { l: 252, k: 2 });
    if (!cmd.tactile) texte(this, cx, by - 12, T.clavier, { k: 4 / 3, teinte: 0xb8a0d0 }); else if (essai) texte(this, cx, by - 10, T.essaiAide, { k: 4 / 3, teinte: 0xd8c0e8 }); else if (surIphone && !navigator.standalone && !matchMedia('(display-mode: standalone)').matches) texte(this, cx, by - 10, T.installer, { k: 4 / 3, teinte: 0xd8c0e8 }); this.coeurs = [];
  }
  update(_, ms) {
    const dt = Math.min(0.05, ms / 1000); this.lila.anime(dt, 0); this.max.anime(dt, 0); if (Math.random() < dt * 1.6) { const c = this.add.image(this.max.boite.x - 22 + (Math.random() - 0.5) * 24, vue.h - 80, 'particules', 1).setTint(0xff8aa8).setScale(1 + Math.random()); this.tweens.add({ targets: c, y: c.y - 60, x: c.x + (Math.random() - 0.5) * 40, alpha: 0, duration: 2200, onComplete: () => c.destroy() }); }
  }
}
