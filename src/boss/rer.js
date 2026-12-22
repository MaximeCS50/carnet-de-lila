// Le conducteur du RER B : il attaque depuis les quais pendant que ses trains traversent la salle.
// Chaque passage est annoncé : feux rouges, sonnerie, voie qui clignote et message sur le grand panneau.
import Phaser from 'phaser';
import { Boss } from './base.js';
import { P } from '../moteur/effets.js';
import { puissance } from '../moteur/objets.js';
import { texte, coupe } from '../moteur/images.js';
import { son } from '../audio/sons.js';
import { Bulle } from '../interface/bulles.js';
import { TEXTES } from '../textes/textes.js';
const T = TEXTES.rer, au = (a) => a[(Math.random() * a.length) | 0];
// duree : nombre de secondes de tirs qu'il encaisse (sa vie suit la force de Lila) ; annonce : temps entre le signal et le train.
export const REGLAGES_RER = { duree: 40, annonce: 1.6, train: 500, ticket: 116, note: 74, souffle: 4.8, marche: 105 };
export const VOIES = [[94, 128], [160, 194], [226, 260]], QUAIS = [82, 147, 213, 274];
const R = REGLAGES_RER, G = 22, D = 492; // G et D : les bouches des tunnels

class Train {
  constructor(rer, voie, sens) {
    const { jeu } = rer, [a, b] = VOIES[voie], f = sens > 0 ? 0 : 1; Object.assign(this, { rer, jeu, voie, sens, a, b, t: 0, etat: 'annonce', x: sens > 0 ? G : D, sage: false }); let d = 0;
    this.voitures = [['rer-motrice', f, 160, 152], ['rer-wagon', 0, 144, 138], ['rer-motrice', 1 - f, 160, 152]].map(([n, i, l, pas]) => { const v = { l, d, im: jeu.add.image(0, 0, n, i).setOrigin(0, 1).setDepth(100 + b - 2).setVisible(false) }; d += pas; return v; }); this.long = d;
    son('signal'); rer.alerte(voie);
  }
  get bouge() { return this.etat === 'passe'; }
  // Les deux bouts du train, dans la salle.
  get bouts() { return this.sens > 0 ? [this.x - this.long, this.x] : [this.x, this.x + this.long]; }
  maj(dt) {
    this.t += dt; const s = this.jeu.salle, l = this.jeu.lila, { ox, oy } = this.rer;
    if (this.etat === 'annonce') { if (this.t > R.annonce) { this.etat = 'passe'; this.t = 0; son('train'); } return; }
    if (this.etat === 'passe') {
      this.x += this.sens * R.train * dt; const [g, d] = this.bouts; if (Math.random() < dt * 30) this.jeu.effets.eclat(ox + G + Math.random() * (D - G), oy + this.b, { n: 1, image: [P.papier, P.fumee, P.carre][(Math.random() * 3) | 0], teinte: [0xfff8ee, 0xd8d0e0, 0xffd24a], z: 4, v: 60, haut: 50, taille: 0.6 }); if (this.t < 1.7) this.jeu.effets.secousse(0.8, 60);
      const y = l.y - oy, x = l.x - ox; if (!this.sage && y > this.a - 3 && y < this.b + 1 && x > g + 4 && x < d - 4 && l.inv <= 0 && l.blesse(1, null)) { this.sage = true; const haut = y < (this.a + this.b) / 2; l.vy = haut ? -330 : 330; l.vx = this.sens * 160; }
      const amis = this.jeu.tirs.amis; for (let i = amis.length - 1; i >= 0; i--) { const t = amis[i]; if (t.y - oy > this.a && t.y - oy < this.b && t.x - ox > g && t.x - ox < d) this.jeu.tirs.creve(amis, i, 0xffc0cc); }
      if (this.sens > 0 ? g > D : d < G) { this.fini = true; this.detruit(); return; }
    }
    this.place(); void s;
  }
  place() { const { ox, oy } = this.rer; for (const v of this.voitures) { const X = this.sens > 0 ? this.x - v.d - v.l + 4 : this.x + v.d - 4, a = Math.max(0, G - X), b = Math.min(v.l, D - X); if (b <= a) { v.im.setVisible(false); continue; } v.im.setVisible(true).setPosition(ox + X, oy + this.b - 1 + (this.etat === 'passe' ? Math.abs(Math.sin(this.t * 20 + v.d)) * -1 : 0)).setCrop(a, 0, b - a, 58); } }
  // À la fin, un train arrive doucement et s'arrête au milieu du quai.
  sourit() { this.voitures.forEach((v) => { if (v.im.texture.key === 'rer-motrice') v.im.setFrame((+v.im.frame.name % 2) + 2); }); }
  arrive() { this.etat = 'gare'; this.sage = true; this.sourit(); const x0 = G, x1 = 257 + this.long / 2; son('freins'); return new Promise((ok) => this.jeu.tweens.add({ targets: { k: 0 }, k: 1, duration: 2400, ease: 'Cubic.out', onUpdate: (tw, o) => { this.x = x0 + (x1 - x0) * o.k; this.place(); }, onComplete: ok })); }
  detruit() { this.voitures.forEach((v) => v.im.destroy()); }
}

export class RER extends Boss {
  constructor(jeu, s) {
    super(jeu, s.ox + 257, s.oy + QUAIS[1], { pv: Math.round(puissance(jeu.lila.s) * R.duree), r: 24, hautCible: 16, garde: 0.6, nom: T.complet }); const a = jeu.add;
    Object.assign(this, { ox: s.ox, oy: s.oy, trains: [], quai: 1, expr: 0, bond: 0, flash: 0, prochaine: 0, lettres: 0, message: '' });
    this.g = a.graphics().setDepth(3.5); this.om = a.image(0, 0, 'ombre').setScale(1.7, 1.4).setAlpha(0.35).setDepth(3); this.im = a.image(0, 0, 'conducteur', 0).setOrigin(50 / 104, 103 / 108);
    this.feux = VOIES.map(([y]) => [46, 468].map((x) => a.image(s.ox + x, s.oy + y - 1, 'feu', 0).setOrigin(0.5, 1).setDepth(100 + y - 1)));
    this.pan = [texte(jeu, s.ox + 138, s.oy + 23, T.prochain, { teinte: 0xdff6ff, bord: false, centre: false }).setOrigin(0, 0.5), texte(jeu, s.ox + 376, s.oy + 23, '', { teinte: 0xdff6ff, bord: false, centre: false }).setOrigin(1, 0.5), texte(jeu, s.ox + 257, s.oy + 42, '', { teinte: 0xffb43c, bord: false })]; this.pan.forEach((t) => t.setDepth(1.5)); this.anime(0, jeu.lila);
  }
  // ---- le grand panneau ----
  ecrit(s, teinte = 0xffb43c) { this.message = coupe(this.jeu, s, 232); this.lettres = 0; this.pan[2].setTint(teinte); this.pan[1].setText(au(T.dans)); }
  alerte(voie) { this.urgent = 1.9; this.ecrit(`${T.voie} ${voie + 1} · ${T.danger}`, 0xff6a5a); this.lettres = 99; }
  panneau(dt) {
    if (this.urgent > 0) { this.urgent -= dt; this.pan[2].setText(this.message).setVisible(Math.floor(this.urgent * 6) % 3 > 0); if (this.urgent <= 0) this.prochaine = 0.6; return; } this.pan[2].setVisible(true); this.lettres += dt * 46; this.pan[2].setText(this.message.slice(0, this.lettres | 0)); this.prochaine -= dt;
    if (this.prochaine <= 0 && !this.muet) { this.pioche = this.pioche?.length ? this.pioche : [...T.annonces].sort(() => Math.random() - 0.5); this.ecrit(this.pioche.pop()); this.prochaine = 5.2; if (!this.mort) son('annonce'); }
  }
  // ---- apparence ----
  parle(s, d = 1.5) { this.bulle?.detruit(); this.bulle = new Bulle(this.jeu, s, { fond: 0xffe0b0, largeur: 150 }); this.finBulle = d; }
  clignote() { this.flash = 0.07; this.im.setTint(0xffa8b4).setTintMode(Phaser.TintModes.FILL); if (!this.faible && !this.bulle && Math.random() < 0.04) this.parle(au(T.plaintes), 1.1); }
  anime(dt, l) {
    this.trains.forEach((t) => t.maj(dt)); this.trains = this.trains.filter((t) => !t.fini); this.panneau(dt); this.voies();
    const e = this.expr, y = this.y - this.bond, resp = Math.sin((this.t || 0) * (this.faible ? 6 : 2.6)); this.im.setFrame(this.flash > 0 && e !== 5 ? 6 : e).setPosition(this.x + (this.tremble ? (Math.random() - 0.5) * 3 : 0), y).setScale(1 - resp * 0.012, 1 + resp * 0.014).setFlipX(this.face < 0).setDepth(100 + this.y - this.oy); this.om.setPosition(this.x, this.y);
    if (this.flash > 0 && (this.flash -= dt) <= 0) this.im.clearTint().setTintMode(Phaser.TintModes.MULTIPLY); if (this.faible && Math.random() < dt * 7) this.jeu.effets.eclat(this.x, this.y, { n: 1, image: P.goutte, teinte: 0x8ad0f0, z: 78, v: 60, haut: 50 });
    if (this.bulle) { const c = this.x > this.ox + 257 ? -1 : 1; this.bulle.suit(this.x + c * 66, this.y - 62); if ((this.finBulle -= dt) <= 0) { this.bulle.detruit(); this.bulle = null; } }
    if (!this.mort && this.fil && !this.faible && Math.hypot(l.x - this.x, (l.y - this.y) * 1.3) < 28) l.blesse(1, this);
  }
  // Voies en alerte : bande rouge, flèches dans le sens du train, phares au fond du tunnel.
  voies() {
    const g = this.g.clear(); this.feux.forEach((f, v) => { const t = this.trains.find((q) => q.voie === v && q.etat !== 'gare'), k = t && (t.bouge || Math.floor(t.t * 7) % 2 === 0); f.forEach((i) => i.setFrame(k ? 1 : 0)); if (k) g.fillStyle(0xff4a4a, 0.2).fillCircle(f[0].x, f[0].y - 27, 13).fillCircle(f[1].x, f[1].y - 27, 13); });
    for (const t of this.trains) { if (t.etat !== 'annonce') continue; const k = t.t / R.annonce, y = this.oy + t.a, h = t.b - t.a, m = y + h / 2; g.fillStyle(0xff3a3a, 0.16 + k * 0.16 + Math.abs(Math.sin(t.t * 9)) * 0.16).fillRect(this.ox + 36, y, 442, h);
      for (let i = 0; i < 12; i++) { const u = ((i / 12 + t.t * 0.9) % 1) * 442, x = this.ox + 36 + (t.sens > 0 ? u : 442 - u), d = t.sens * 7; g.fillStyle(0xffe08a, 0.85 * Math.sin((u / 442) * Math.PI)).fillTriangle(x - d, m - 7, x + d, m, x - d, m + 7); }
      const x0 = this.ox + (t.sens > 0 ? 30 : 484), L = t.sens * (40 + k * 130); for (let i = 3; i > 0; i--) g.fillStyle(0xfff4b0, 0.1 + k * 0.07).fillPoints([[x0, m - 5], [x0 + L * i / 3, m - 8 - i * 3], [x0 + L * i / 3, m + 8 + i * 3], [x0, m + 5]].map(([a, b]) => new Phaser.Math.Vector2(a, b)), true); }
  }
  // ---- actions ----
  *raquette(n = 1) {
    const y = this.jeu.lila.y - this.oy, pris = this.trains.map((t) => t.voie), v = [0, 1, 2].filter((i) => !pris.includes(i)).map((i) => [i, Math.abs((VOIES[i][0] + VOIES[i][1]) / 2 - y) + Math.random() * 40 + (i === this.derniere ? 34 : 0)]).sort((a, b) => a[1] - b[1]).slice(0, Math.min(n, 2 - pris.length)).map(([i]) => i); if (!v.length) return;
    this.expr = 2; this.parle(au(T.depart), 1.3); this.derniere = v[0]; for (const i of v) this.trains.push(new Train(this, i, Math.random() < 0.5 ? 1 : -1)); this.jeu.effets.anneau(this.x + 30, this.y - 80, 34, 0xff6a5a, 0.4); yield* this.attend(0.7); this.expr = 0;
  }
  // Va sur un autre quai, en attendant que les voies à traverser soient libres.
  *marche() {
    const b = this.jeu.salle.bornes, l = this.jeu.lila, q = au([1, 2, 3].filter((i) => i !== this.quai)), lo = Math.min(q, this.quai), hi = Math.max(q, this.quai); let w = 0; while (this.trains.some((t) => t.voie >= lo && t.voie < hi) && w < 4) w += yield; if (w >= 4) return;
    const x0 = this.x, y0 = this.y, x1 = Math.max(b.x0 + 60, Math.min(b.x1 - 60, l.x + (l.x > this.ox + 257 ? -1 : 1) * (90 + Math.random() * 50))), y1 = this.oy + QUAIS[q], d = Math.hypot(x1 - x0, y1 - y0); this.face = x1 < x0 ? -1 : 1; this.expr = 1; yield* this.attend(d / R.marche, (k) => { this.x = x0 + (x1 - x0) * k; this.y = y0 + (y1 - y0) * k; this.bond = Math.abs(Math.sin(this.t * 9)) * 4; }); this.bond = 0; this.expr = 0; this.quai = q; this.face = 1;
  }
  // Éventail de tickets : des lignes rouges montrent où ils vont passer.
  *tickets(n = 3, vagues = 1) {
    const l = this.jeu.lila; this.parle(au(T.tickets), 1.3); son('prepare'); this.tremble = true; let a = 0; const Y = () => this.y - 18, angle = (i) => a + (i - (n - 1) / 2) * 0.3;
    yield* this.attend(0.85, (k) => { if (k < 0.7) a = Math.atan2(l.y - Y(), l.x - this.x); for (let i = 0; i < n; i++) { const b = angle(i), c = Math.cos(b), s = Math.sin(b), L = 40 + 150 * k; this.g.fillStyle(0xff4a4a, 0.12 + k * 0.14).fillPoints([[-s * 6, c * 6], [-s * 6 + c * L, c * 6 + s * L], [s * 6 + c * L, -c * 6 + s * L], [s * 6, -c * 6]].map(([X, Z]) => new Phaser.Math.Vector2(this.x + X, Y() + Z)), true); } }); this.tremble = false;
    for (let v = 0; v < vagues; v++) { this.expr = 3; son('page'); for (let i = 0; i < n; i++) { const b = angle(i); this.jeu.tirs.mechant(this.x + Math.cos(b) * 18, Y() + Math.sin(b) * 14, Math.cos(b), Math.sin(b), { planche: 'tirs-jour', image: 10, coul: 1, v: R.ticket, portee: 300, tourne: 4, taille: 1.15 }); } yield* this.attend(0.38); a += (v % 2 ? -1 : 1) * 0.15; } yield* this.attend(0.25); this.expr = 0;
  }
  *sifflet(anneaux = 1) {
    this.expr = 4; this.tremble = true; son('prepare'); yield* this.attend(0.75, (k) => this.g.fillStyle(0xff4a4a, 0.1 + k * 0.12).fillEllipse(this.x, this.y - 8, 130 * k, 96 * k)); this.tremble = false; this.parle(au(T.siffle), 1);
    for (let i = 0; i < anneaux; i++) { son('sifflet'); this.jeu.effets.anneau(this.x, this.y - 30, 70, 0xffd84a, 0.4); const n = 9, b = i * 0.35 + Math.random() * 0.3; for (let k = 0; k < n; k++) { const a = b + (k / n) * 6.283; this.jeu.tirs.mechant(this.x + Math.cos(a) * 20, this.y - 10 + Math.sin(a) * 14, Math.cos(a), Math.sin(a), { planche: 'tirs-jour', image: 11, coul: 4, v: R.note, portee: 230 }); } yield* this.attend(0.6); } this.expr = 0; yield* this.attend(0.2);
  }
  *panne(s) { let w = 0; while (this.trains.length && w < 3) w += yield; this.expr = 5; this.faible = true; this.muet = false; this.parle(au(T.fatigue), 2.3); son('pfiou'); this.jeu.max?.dit('vulnerable', true); let n = 1; yield* this.attend(s, (k) => { if (k * s > n * 1.4) { n++; son('pfiou'); } }); this.faible = false; this.expr = 0; yield* this.attend(0.35); }
  *scenario() {
    yield* this.attend(0.7); let tour = 0;
    for (;;) {
      const dur = this.pv < this.pvMax * 0.5; if (dur && !this.pointe) { this.pointe = true; this.expr = 2; this.parle(T.pointe, 2.2); this.jeu.effets.secousse(3.4, 320); son('impact'); this.ecrit(T.pointe, 0xff6a5a); yield* this.attend(1.2); }
      yield* this.raquette(dur ? 2 : 1); yield* this.tickets(dur ? 5 : 3, dur ? 2 : 1 + (tour > 0 ? 1 : 0)); yield* this.marche();
      yield* this.raquette(1); yield* tour % 2 ? this.tickets(3, 2) : this.sifflet(dur ? 2 : 1); if (dur) { yield* this.raquette(1); yield* this.attend(0.5); yield* this.sifflet(1); } yield* this.marche(); yield* this.panne(R.souffle - (dur ? 0.6 : 0)); tour++;
    }
  }
  // Pour le robot d'essai : où se mettre à l'abri ?
  refuge(l) { const y = l.y - this.oy, t = this.trains.find((q) => (q.etat === 'annonce' || q.bouge) && y > q.a - 9 && y < q.b + 6); return t ? { x: l.x, y: this.oy + (y < (t.a + t.b) / 2 ? t.a - 14 : t.b + 13) } : null; }
  surMort() { this.g.clear(); this.expr = 5; this.faible = true; this.tremble = false; this.bond = 0; this.trains.forEach((t) => { t.sage = true; }); this.jeu.salle.lieu.gagne(this.jeu.salle, this.jeu, this); }
  detruit() { super.detruit(); this.bulle?.detruit(); this.trains.forEach((t) => t.detruit()); [this.g, this.om, this.im, ...this.pan, ...this.feux.flat()].forEach((o) => o.destroy()); }
}
export { Train };
