// Boutons et menus : pause, défaite.
import { texte } from '../moteur/images.js';
import { vue } from '../moteur/ecran.js';
import { bouton, cmd } from './commandes.js';
import { TEXTES } from '../textes/textes.js';
import { partie } from '../moteur/sauvegarde.js';
import { muet } from '../audio/moteur-son.js';
import { son } from '../audio/sons.js';

// Un bouton en papier. Renvoie { o: [objets], b: zone tactile, t: texte }.
export function boutonPapier(scene, x, y, libelle, action, { k = 5 / 3, fond = 0xf0506a, encre = 0xfff6e6, l } = {}) {
  const t = texte(scene, x, y, libelle, { k, teinte: encre, bord: false }).setDepth(52), L = l || Math.ceil(t.width) + 30, H = 28, g = scene.add.graphics().setDepth(51); g.fillStyle(0x1e1226).fillRoundedRect(x - L / 2 - 2, y - H / 2 - 2, L + 4, H + 6, 7).fillStyle(0x000000, 0.35).fillRoundedRect(x - L / 2, y - H / 2 + 2, L, H, 6).fillStyle(fond).fillRoundedRect(x - L / 2, y - H / 2, L, H - 2, 6).fillStyle(0xffffff, 0.22).fillRoundedRect(x - L / 2 + 3, y - H / 2 + 2, L - 6, 3, 1.5);
  const b = bouton(scene, x - L / 2, y - H / 2, L, H, () => { son('bouton'); action(); }); return { o: [t, g], b, t };
}
function panneau(ui, L, H) { const n = ui.add.rectangle(0, 0, vue.l, vue.h, 0x140c1c, 0.72).setOrigin(0).setDepth(50), g = ui.add.graphics().setDepth(50.5), x = vue.l / 2 - L / 2, y = vue.h / 2 - H / 2; g.fillStyle(0x1e1226).fillRoundedRect(x - 3, y - 3, L + 6, H + 6, 9).fillStyle(0xfff6e6).fillRoundedRect(x, y, L, H, 7).fillStyle(0xb8cce8, 0.5); for (let i = 1; i < H / 14 - 1; i++) g.fillRect(x + 6, y + i * 14, L - 12, 0.67); g.fillStyle(0xf0909a, 0.8).fillRect(x + 22, y, 0.67, H); return [n, g]; }

export function menuPause(ui) {
  const cx = vue.l / 2, cy = vue.h / 2, objets = ui.jeu.lila.objets, o = panneau(ui, 330, 214); cmd.surTape = () => {}; ui.menu = true; o.push(texte(ui, cx, cy - 86, TEXTES.pause.titre, { k: 7 / 3, teinte: 0x3a2434, bord: false }).setDepth(51), texte(ui, cx, cy + 44, TEXTES.pause.objets, { k: 4 / 3, teinte: 0x8a5a78, bord: false }).setDepth(51)); const zones = [], ferme = () => { o.forEach((x) => x.destroy()); zones.forEach((z) => z.b.ote()); ui.menu = null; cmd.surTape = null; cmd.surPause = () => ui.pause(); }; const pose = (z) => { zones.push(z); o.push(...z.o); return z; };
  const reprend = () => { ferme(); ui.jeu.pause(false); }; cmd.surPause = reprend; pose(boutonPapier(ui, cx, cy - 52, TEXTES.pause.reprendre, reprend, { l: 190 })); const s = pose(boutonPapier(ui, cx, cy - 18, partie.muet ? TEXTES.pause.sonNon : TEXTES.pause.sonOui, () => { muet(!partie.muet); s.t.setText(partie.muet ? TEXTES.pause.sonNon : TEXTES.pause.sonOui); }, { l: 190, fond: 0x6a7ac0 })); pose(boutonPapier(ui, cx, cy + 16, TEXTES.pause.quitter, () => { ferme(); ui.jeu.pause(false); ui.jeu.scene.start('Titre'); }, { l: 190, fond: 0x8a7a94 }));
  if (!objets.length) o.push(texte(ui, cx, cy + 68, TEXTES.pause.rien, { k: 4 / 3, teinte: 0xb0a0a8, bord: false }).setDepth(51)); objets.slice(0, 18).forEach((n, i) => { const L = Math.min(9, objets.length); o.push(ui.add.image(cx + ((i % 9) - (L - 1) / 2) * 32, cy + 70 + Math.floor(i / 9) * 26, `objet-${n}`).setDepth(51)); });
}
export function menuPerdu(ui, suite) {
  ui.menu = true; const cx = vue.l / 2, cy = vue.h / 2, o = panneau(ui, 340, 130); cmd.surTape = () => {}; o.push(texte(ui, cx, cy - 36, TEXTES.perdu.titre, { k: 2, teinte: 0x3a2434, bord: false }).setDepth(51), texte(ui, cx, cy - 8, TEXTES.perdu.sous, { k: 4 / 3, teinte: 0x8a5a78, bord: false }).setDepth(51)); const z = boutonPapier(ui, cx, cy + 32, `${TEXTES.perdu.bouton} ♥`, () => { z.b.ote(); cmd.surTape = null; suite(); }, { l: 150 });
}
