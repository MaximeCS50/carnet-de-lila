// Bulle de bande dessinée au-dessus d'un personnage. Elle reste dans l'écran et ne bloque rien.
import { texte } from '../moteur/images.js';
import { vue } from '../moteur/ecran.js';
import { ECH } from '../moteur/reglages.js';
export class Bulle {
  constructor(scene, s, { fond = 0xfff8ee, encre = 0x3a2434, largeur = 168 } = {}) {
    this.scene = scene; const t = texte(scene, 0, 0, s, { k: 4 / 3, teinte: encre, bord: false, largeur }); this.l = Math.ceil(t.width) + 14; this.h = Math.ceil(t.height) + 6; const g = scene.add.graphics(), { l, h } = this, x = -l / 2;
    g.fillStyle(0x2a1a24).fillRoundedRect(x - 1.34, -h - 1.34, l + 2.67, h + 2.67, 5).fillTriangle(-6, 0, 6, 0, 0, 8); g.fillStyle(fond).fillRoundedRect(x, -h, l, h, 4).fillTriangle(-4, -1, 4, -1, 0, 5.4); t.setPosition(1, -h / 2 + 0.5);
    this.boite = scene.add.container(0, 0, [g, t]).setDepth(3500).setScale(0.2); scene.tweens.add({ targets: this.boite, scale: 1, duration: 190, ease: 'Back.out' });
  }
  // evite = un personnage à ne pas cacher (Lila) : la bulle passe alors sous celui qui parle.
  suit(x, y, evite) { const c = this.scene.cameras.main, z = c.zoom / ECH, fond = c.scrollY + vue.h / z - (this.scene.ui?.leBoss ? 40 : 12); if (evite && Math.abs(evite.x - x) < this.l / 2 + 12 && evite.y > y - this.h - 4 && evite.y - 56 < y) { const dessous = y + this.h + 62; y = dessous < fond ? dessous : Math.min(y, evite.y - 66); } const g = c.scrollX, m = this.l / 2 + 6; this.boite.setPosition(Math.max(g + m, Math.min(g + vue.l / z - m, x)), Math.max(c.scrollY + this.h + 8, y)); return this; }
  detruit() { const b = this.boite; if (!b.scene) return; this.scene.tweens.add({ targets: b, scale: 0, duration: 110, onComplete: () => b.destroy() }); }
}
