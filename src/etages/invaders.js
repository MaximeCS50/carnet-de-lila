// Les petits envahisseurs en mosaïque cachés dans Paris (étages 2 et 3). Lila s'approche, son téléphone vise tout seul, et… flash !
// Leur dessin : outils/dessin/invaders.mjs. Leurs noms et les phrases : textes.js, partie « mosaiques ». La collection est gardée dans la sauvegarde.
import { TEXTES } from '../textes/textes.js';
import { partie, sauve } from '../moteur/sauvegarde.js';
import { P } from '../moteur/effets.js';
import { son } from '../audio/sons.js';
const T = TEXTES.mosaiques, au = (a) => a[(Math.random() * a.length) | 0];
// lieu : [x, y du milieu, points]. Les plus cachées rapportent le plus.
export const MOSAIQUES = {
  rue: [332, 90, 10], quai: [173, 87, 20], metro: [316, 30, 20], montmartre: [134, 82, 30], jardin: [84, 85, 30], 'saint-michel': [463, 80, 20], universite: [116, 86, 30], cave: [206, 27, 100],
  champ: [441, 82, 50], canal: [447, 52, 40], marche: [149, 63, 40], passage: [206, 134, 30], toits: [446, 73, 50], musee: [257, 32, 100], magasin: [366, 53, 30], grenier: [94, 47, 100],
};
const NOMS = Object.keys(MOSAIQUES), PORTEE = 84, VISEE = 0.8, CADEAU = 3; // un cœur toutes les trois mosaïques
export const trouvees = () => NOMS.filter((n) => partie.invaders.includes(n)), complet = () => trouvees().length === NOMS.length, score = () => trouvees().reduce((n, m) => n + MOSAIQUES[m][2], 0);

export class Mosaique {
  constructor(s, jeu, nom) {
    const [x, y, points] = MOSAIQUES[nom]; Object.assign(this, { s, jeu, nom, points, x: s.ox + x, y: s.oy + y, vise: 0, brille: 1 + Math.random() * 1.5, prise: partie.invaders.includes(nom) });
    this.im = s.garde(jeu.add.image(this.x, this.y, `invader-${nom}`).setDepth(nom === 'passage' ? 0.5 : 1.45)); this.cadre = s.garde(jeu.add.graphics().setDepth(4100)); this.tel = s.garde(jeu.add.image(0, 0, 'telephone-main').setVisible(false));
  }
  maj(dt) {
    const { jeu, s, x, y } = this, l = jeu.lila; if (!l || this.prise) return; const calme = jeu.mode === 'jeu' && jeu.salle === s && (s.data.nettoyee || !s.data.groupe?.length) && !s.gens.some((g) => g.bulle);
    if (calme && (this.brille -= dt) < 0) { this.brille = 1.8 + Math.random() * 1.6; jeu.effets.eclat(x + (Math.random() - 0.5) * 18, y + (Math.random() - 0.5) * 12, { n: 1, image: P.etoile, teinte: 0xfff6c0, z: 0, v: 3, haut: 5, grav: 4, vie: 0.6, taille: 0.7, profondeur: 1.6 }); } // un petit éclat, pour l'œil attentif
    const pres = calme && Math.hypot(l.x - x, (l.y - y) * 0.72) < PORTEE; this.vise = Math.max(0, Math.min(1, this.vise + (pres ? dt / VISEE : -dt * 4))); this.dessine(l); if (this.vise >= 1) this.flashe(l);
  }
  // Le viseur : quatre coins qui se referment sur la mosaïque, et une ligne qui la parcourt.
  dessine(l) {
    const g = this.cadre.clear(), v = this.vise; this.tel.setVisible(v > 0); if (!v) return; const e = 1 - (1 - v) ** 3, a = this.im.width / 2 + 3 + (1 - e) * 22, b = this.im.height / 2 + 3 + (1 - e) * 16, c = v > 0.7 ? 0x8affa8 : 0xffffff, { x, y } = this, cote = x > l.x ? 1 : -1;
    for (const [m, n] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (const [k, t] of [[0x1a1230, 1], [c, 0]]) g.fillStyle(k, 0.95).fillRect(x + m * a - (m > 0 ? 6 : 0) + t * 0.67, y + n * b - 0.67 + t * 0.67, 6, 1.34).fillRect(x + m * a - 0.67 + t * 0.67, y + n * b - (n > 0 ? 6 : 0) + t * 0.67, 1.34, 6);
    g.fillStyle(c, 0.5).fillRect(x - a + 3, y - b + 2 + ((v * 2.4) % 1) * (b * 2 - 4), a * 2 - 6, 0.67); this.tel.setPosition(l.x + cote * 14, l.y - 27 - e * 3).setAngle(cote * 10).setDepth(102 + l.y - this.s.oy); if (v > 0.5 && !this.bip) { this.bip = true; son('tinte'); } if (v < 0.4) this.bip = false;
  }
  flashe(l) {
    const { jeu, s, x, y, nom, points } = this, f = jeu.effets; this.prise = true; this.cadre.clear(); partie.invaders.push(nom); sauve(); const n = trouvees().length, tout = complet(); son('flash'); jeu.time.delayedCall(170, () => son(tout ? 'objet' : 'cadeau')); jeu.time.delayedCall(350, () => this.tel.setVisible(false));
    const blanc = s.garde(jeu.add.image(x, y, 'lueur').setBlendMode('ADD').setDepth(4090).setScale(3)); jeu.tweens.add({ targets: blanc, scale: 0.6, alpha: 0, duration: 380, onComplete: () => blanc.destroy() }); jeu.tweens.add({ targets: this.im, scale: { from: 1.5, to: 1 }, duration: 420, ease: 'Back.out' }); f.anneau(l.x + (x > l.x ? 14 : -14), l.y - 30, 22, 0xffffff, 0.25);
    f.eclat(x, y, { n: 12, image: [P.etoile, P.carre], teinte: [0xffffff, 0xffe08a, 0x8ad8ff, 0xff9ab8], z: 0, v: 60, haut: 40, grav: 90, vie: 0.7, taille: 0.8, profondeur: 4080 }); f.mot(x, y - 16, `+${points}`, 0xffe08a); jeu.ui.flashe(nom, points, n, NOMS.length, x - s.ox < 210);
    if (n % CADEAU === 0 || tout) s.lache('coeur', Math.min(s.bornes.x1 - 20, Math.max(s.bornes.x0 + 20, x)), s.bornes.y0 + 30); if (tout) this.bravo(l); else if (n === 1) jeu.ui.dire(T.premiere, null, null, 4.2); else if (jeu.max && !jeu.max.bulle && Math.random() < 0.6) jeu.time.delayedCall(900, () => { if (jeu.salle === s && jeu.mode === 'jeu' && !jeu.max.bulle) jeu.max.raconte(au(T.max)); });
  }
  // Toute la ville est flashée : Lila lance désormais de minuscules envahisseurs.
  bravo(l) { const { jeu } = this, f = jeu.effets; jeu.tirsAmis = 'tirs-invaders'; jeu.ui.banniere(T.bravo, T.bravo2, T.bravo3, l.y - jeu.cameras.main.scrollY < 205); for (let i = 0; i < 6; i++) jeu.time.delayedCall(i * 260, () => { f.eclat(l.x + (Math.random() - 0.5) * 160, l.y - 30, { n: 14, image: [P.etoile, P.coeur], teinte: [0xff5a78, 0xffd23c, 0x5ad07a, 0x4ab0f0, 0xb07af0], z: 40, v: 90, haut: 80, vie: 0.9 }); son('tinte'); }); }
}
export const poseMosaique = (s, jeu) => (MOSAIQUES[s.data.fond] ? new Mosaique(s, jeu, s.data.fond) : null);
