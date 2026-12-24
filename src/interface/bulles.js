// Bulle de bande dessinée au-dessus d'un personnage. Elle reste dans l'écran et ne bloque rien.
import { texte } from '../moteur/images.js';
import { vue } from '../moteur/ecran.js';
import { ECH } from '../moteur/reglages.js';
export class Bulle {
  constructor(scene, s, { fond = 0xfff8ee, encre = 0x3a2434, largeur = 168 } = {}) {
    this.scene = scene; const t = texte(scene, 0, 0, s, { k: 4 / 3, teinte: encre, bord: false, largeur }); this.l = Math.ceil(t.width) + 14; this.h = Math.ceil(t.height) + 6; const g = scene.add.graphics(), q = this.pointe = scene.add.graphics(), { l, h } = this, x = -l / 2;
    g.fillStyle(0x2a1a24).fillRoundedRect(x - 1.34, -h - 1.34, l + 2.67, h + 2.67, 5).fillStyle(fond).fillRoundedRect(x, -h, l, h, 4); q.fillStyle(0x2a1a24).fillTriangle(-6, 0, 6, 0, 0, 8).fillStyle(fond).fillTriangle(-4, -1, 4, -1, 0, 5.4); t.setPosition(1, -h / 2 + 0.5);
    this.boite = scene.add.container(0, 0, [g, q, t]).setDepth(3500).setScale(0.2); scene.tweens.add({ targets: this.boite, scale: 1, duration: 190, ease: 'Back.out' });
  }
  // evite = un personnage à ne pas cacher (Lila) : la bulle passe alors sous celui qui parle, et sa pointe se retourne vers lui.
  suit(x, y, evite) {
    const c = this.scene.cameras.main, z = c.zoom / ECH, fond = c.scrollY + vue.h / z - (this.scene.ui?.leBoss ? 40 : 12), m = this.l / 2 + 6; let sous = false;
    if (evite && Math.abs(evite.x - x) < this.l / 2 + 12 && evite.y > y - this.h - 4 && evite.y - 56 < y) { const dessous = y + this.h + 68; sous = dessous < fond; y = sous ? dessous : Math.min(y, evite.y - 66); }
    const X = Math.max(c.scrollX + m, Math.min(c.scrollX + vue.l / z - m, x)), bord = this.l / 2 - 10; this.boite.setPosition(X, Math.max(c.scrollY + this.h + 8, y)); this.pointe.setPosition(Math.max(-bord, Math.min(bord, x - X)), sous ? -this.h : 0).setScale(1, sous ? -1 : 1); return this;
  }
  detruit() { const b = this.boite; if (!b.scene) return; this.scene.tweens.add({ targets: b, scale: 0, duration: 110, onComplete: () => b.destroy() }); }
}
