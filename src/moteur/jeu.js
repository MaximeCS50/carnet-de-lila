// La scène principale : elle fait vivre l'étage, la salle courante, Lila, Max et la caméra.
import Phaser from 'phaser';
import { ECH, SALLE, PORTES } from './reglages.js';
import { vue, cadre } from './ecran.js';
import { genere, INVERSE } from './generation.js';
import { Effets, P } from './effets.js';
import { Tirs } from './tirs.js';
import { Salle } from './salle.js';
import { Sol } from './sol.js';
import { Lila, Pantin } from '../personnages/lila.js';
import { Max } from '../personnages/max.js';
import { Chat } from '../personnages/chats.js';
import { Cortege } from '../personnages/cortege.js';
import { OBJETS } from './objets.js';
import { partie, sauve } from './sauvegarde.js';
import { ETAGES } from '../etages/index.js';
import { complet } from '../etages/invaders.js';
import { cmd, lisCommandes, relache } from '../interface/commandes.js';
import { TEXTES } from '../textes/textes.js';
import { musique, apaise } from '../audio/musique.js';
import { son } from '../audio/sons.js';

export class Jeu extends Phaser.Scene {
  constructor() { super('Jeu'); }
  create() {
    this.time.paused = false; this.etage = ETAGES[partie.etage]; partie.max = this.etage.maxDebut ?? partie.max; this.vise = { x: 0, y: 0, z: 1 }; cadre(this); this.motif = this.add.tileSprite(0, 0, 940, 700, 'motif').setOrigin(0).setDepth(-10); this.mode = 'intro'; this.animation = null; this.max = null; this.chats = []; this.cortege = new Cortege(this); this.pannes = 0; this.tirsAmis = complet() ? 'tirs-invaders' : 'tirs';
    this.effets = new Effets(this); this.tirs = new Tirs(this); this.sol = new Sol(this); this.salles = genere(this.etage); this.souvenirs = [...this.etage.souvenirs].filter((s) => !partie.souvenirs.includes(s)); this.reserve = Object.keys(OBJETS).filter((o) => !partie.objets.includes(o) && !OBJETS[o].special && (OBJETS[o].etage ?? 1) === partie.etage).sort(() => Math.random() - 0.5);
    // Au redémarrage, on attend toujours la nouvelle interface (monte = false) : l'ancienne va être détruite.
    this.scene.launch('Interface', { jeu: this }); this.ui = this.scene.get('Interface'); this.events.once('shutdown', () => { this.fini = true; this.ui.monte = false; this.scene.stop('Interface'); });
    this.ui.pret(() => {
      const d = (partie.victoire && this.salles.find((s) => s.type === 'boss')) || this.salles[0]; d.vue = d.visitee = true; // dernier boss déjà battu : on reprend à sa fête, rien n'est à refaire
      this.lila = new Lila(this, 0, 0, this.etage.ado); this.salle = new Salle(this, d); const [dx, dy] = this.salle.lieu.debut || [SALLE.cx, this.salle.cy - this.salle.oy + 30]; this.lila.x = this.salle.ox + dx; this.lila.y = this.salle.oy + dy; this.lila.place(); if (partie.max && !this.etage.seule) this.max = new Max(this, this.lila.x - 30, this.lila.y, partie.max); this.recadre(); this.appliqueCamera(); this.ui.coeurs(); if (partie.victoire) { this.mode = 'jeu'; this.salle.entre(); return; } this.salle.entre();
      musique(this.etage.musique); apaise(true); this.ui.chapitre(TEXTES.etages[partie.etage], () => { this.mode = 'jeu'; });
    });
  }
  surEcran() { if (this.salle && this.mode !== 'transition') this.recadre(); }
  recadre() { Object.assign(this.vise, { x: this.salle.ox + SALLE.L / 2, y: this.salle.oy + SALLE.H / 2, z: 1 }); }
  appliqueCamera(dt = 0) { const c = this.cameras.main, v = this.vise, [a, b] = this.effets?.decalage(dt) || [0, 0]; c.setZoom(ECH * v.z); c.setScroll(v.x - vue.l / 2 / v.z + a, v.y - vue.h / 2 / v.z + b); const m = this.motif; m.setPosition(c.scrollX - 8, c.scrollY - 8); m.setTilePosition((c.scrollX - 8) * 0.9, (c.scrollY - 8) * 0.9); }
  // Filet de sécurité : une erreur imprévue saute une image au lieu de figer le jeu.
  update(_, ms) { try { this.tic(ms); } catch (e) { console.error(e); if (++this.pannes > 40) { this.pannes = 0; this.mode = 'jeu'; } } }
  tic(ms) {
    if (!this.lila) return; let dt = Math.min(0.034, ms / 1000); if (this.mode === 'pause') return; const f = this.effets; if (f.gel > 0) { f.gel -= dt; this.appliqueCamera(dt); return; } const c = lisCommandes(); this.salle.anime(dt);
    if (this.mode === 'jeu') { this.lila.maj(dt, c); this.salle.maj(dt); if (this.mode === 'jeu') { this.tirs.maj(dt); this.sol.maj(dt, this.lila); this.cortege.maj(dt); this.max?.maj(dt); this.chats.forEach((q) => q.maj(dt)); this.regardePortes(c); } } else if (this.mode === 'transition') { this.lila.pantin.anime(dt, 90); this.max?.maj(dt); } else if (this.mode === 'cine') this.max?.pantin.anime(dt, 0); else if (this.mode === 'perdu') this.lila.place(); this.animation?.(dt); f.maj(dt); this.appliqueCamera(dt);
  }
  regardePortes(c) {
    const l = this.lila, s = this.salle; if (s.ferme || (s.data.groupe?.length && !s.data.nettoyee)) return; for (const [sens, o] of Object.entries(s.portes)) {
      if (!o.p.ouverte || !{ haut: l.murY < 0 && c.dy < -0.35, bas: l.murY > 0 && c.dy > 0.35, gauche: l.murX < 0 && c.dx < -0.35, droite: l.murX > 0 && c.dx > 0.35 }[sens]) continue;
      const [x, y] = s.lieuPorte(sens), debout = sens === 'haut' || sens === 'bas', ecart = debout ? x - l.x : y - l.y; if (Math.abs(ecart) < (debout ? 19 : 21)) { this.passe(sens, o.p.vers); return; }
      if (Math.abs(ecart) < PORTES.portee && (debout ? c.dx : c.dy) * Math.sign(ecart) > -0.4) l[debout ? 'vx' : 'vy'] = Math.sign(ecart) * PORTES.glisse; // juste à côté : elle glisse vers l'ouverture
    }
  }
  passe(sens, vers) {
    this.mode = 'transition'; const avant = this.salle, vieilles = this.effets.taches, l = this.lila; this.effets.taches = []; this.tirs.vide(); this.sol.vide(); son('page'); const s = this.salle = new Salle(this, this.salles[vers]), e = INVERSE[sens], [px, py] = s.lieuPorte(e);
    l.x = px + ({ gauche: 34, droite: -34 }[e] || 0); l.y = e === 'haut' ? s.bornes.y0 + 16 : e === 'bas' ? s.bornes.y1 - 10 : py + 4; l.vx *= 0.4; l.vy *= 0.4; l.inv = Math.max(l.inv, 0.5); l.place(); this.cortege.range(e); this.cortege.membres.forEach((m) => { m.dir = l.pantin.dirCorps; m.marche = false; m.maj(0); }); this.cortege.classe();
    this.tweens.add({ targets: this.vise, x: s.ox + SALLE.L / 2, y: s.oy + SALLE.H / 2, z: 1, duration: PORTES.glissement * 1000, ease: 'Sine.inOut', onComplete: () => { avant.detruit(); vieilles.forEach((t) => t.destroy()); this.mode = 'jeu'; s.entre(); } });
  }
  tireObjet() { return this.reserve.pop() || null; }
  tireSouvenir() { return this.souvenirs.shift(); }
  // Lila lève l'objet au-dessus d'elle, avec un petit panneau.
  brandit(image, titre, phrase, suite, echelle = 1) {
    this.mode = 'cine'; this.max?.tait(); const l = this.lila, p = l.pantin; l.vx = l.vy = 0; l.inv = 0; l.place(); p.pose(4).regarde('bas').expression('joie'); son('objet'); const im = typeof image === 'string' ? this.add.image(l.x, l.y - 64, image).setOrigin(0.5, 1) : image; im.setDepth(3000).setScale(0); this.tweens.add({ targets: im, scale: echelle, duration: 260, ease: 'Back.out' }); this.effets.anneau(l.x, l.y - 70, 60, 0xffe9a8, 0.5);
    this.effets.eclat(l.x, l.y - 4, { n: 18, image: [P.etoile, P.coeur], teinte: [0xffd24a, 0xff9aa8, 0xffffff], z: 66, v: 90, vie: 0.8, haut: 70 }); const lignes = [phrase].flat(); this.ui.banniere(titre, lignes[0], lignes[1], l.y - this.cameras.main.scrollY < 205); this.time.delayedCall(lignes[1] ? 3400 : 2600, () => { im.destroy(); p.pose(null).expression('normal'); this.mode = 'jeu'; suite?.(); });
  }
  prendObjet(nom, suite) { const [t, ...s] = TEXTES.objets[nom]; this.brandit(`objet-${nom}`, t, s, () => { this.lila.prend(nom); this.ui.coeurs(); this.effets.anneau(this.lila.x, this.lila.y - 20, 50, 0xff9aa8); if (OBJETS[nom].compagnon) this.chats.push(new Chat(this, nom, this.lila.x + 20, this.lila.y + 4)); suite?.(); }); }
  prendSouvenir(nom) { if (!partie.souvenirs.includes(nom)) partie.souvenirs.push(nom); sauve(); const [t, s] = TEXTES.souvenirs[nom]; this.brandit(nom, t, s, () => this.max?.dit('souvenir', true)); }
  gagneMax(version) { partie.max = version; this.max?.detruit(); this.max = new Max(this, this.lila.x + 28, this.lila.y, version); this.max.silence = 5; }
  gagneMaxAvecPanneau(version = 1) { const [t, ...s] = TEXTES.objets[version > 1 ? 'max2' : 'max'], p = new Pantin(this, version > 1 ? 'max-adulte' : 'max-ado', this.lila.x, this.lila.y - 58, 0).expression('joie'); this.brandit(p.boite, t, s, () => { this.gagneMax(version); musique(this.etage.musique); this.salle.data.nettoyee = true; }, 2 / 3); }
  surBlessure() { const l = this.lila; if (l.vie > 0) this.max?.dit(l.vie <= 3 ? 'danger' : 'aie', l.vie <= 2); }
  perdu() { this.mode = 'perdu'; relache(); this.lila.pantin.expression('mal'); son('perdu'); musique(null); this.time.delayedCall(700, () => this.ui.perdu(() => this.scene.restart())); }
  // direct : sans fondu, quand la scène s'est déjà terminée dans le blanc (la toute fin)
  finEtage(direct) { Object.assign(partie, { objets: this.lila.objets.filter((o) => !OBJETS[o]?.compagnon) }); this.mode = 'cine'; const n = partie.etage + 1, suite = () => { if (ETAGES[n]) { partie.etage = n; sauve(); this.scene.restart(); } else { partie.victoire = 2; sauve(); this.scene.start('Fin', { retour: true }); } }; if (direct) suite(); else this.ui.fondu(suite); }
  pause(oui) { if (oui) { this.avantPause = this.mode; this.mode = 'pause'; this.tweens.pauseAll(); this.time.paused = true; } else { this.mode = this.avantPause; this.tweens.resumeAll(); this.time.paused = false; } relache(); }
}
export { cmd };
