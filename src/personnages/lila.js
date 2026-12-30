// Lila : déplacement avec élan et glisse, baisers qui lancent des cœurs, vie, accessoires visibles.
import { LILA, TIR, SALLE } from '../moteur/reglages.js';
import { OBJETS, statistiques } from '../moteur/objets.js';
import { partie } from '../moteur/sauvegarde.js';
import { deplace } from '../moteur/physique.js';
import { P } from '../moteur/effets.js';
import { son } from '../audio/sons.js';
const SUR_TETE = ['ecouteurs', 'lunettes', 'chapeau', 'bonnet'];
const DIR = { bas: 0, cote: 1, haut: 2 }, EX = { normal: 0, bisou: 1, mal: 2, joie: 3, cligne: 4 };

// Un personnage dessiné en deux morceaux (corps + tête), utilisé aussi pour Max et les cinématiques.
export class Pantin {
  constructor(scene, qui, x, y, echelle = 1) {
    this.scene = scene; this.qui = qui; this.echelle = echelle; this.ombre = scene.add.image(0, 0, 'ombre').setAlpha(0.32).setScale(0.75, 0.8);
    this.corps = scene.add.image(0, -26, `corps-${qui}`).setOrigin(0.5, 0); this.tete = scene.add.image(0, -59, `tete-${qui}`).setOrigin(0.5, 0); this.acc = [];
    this.boite = scene.add.container(x, y, [this.ombre, this.corps, this.tete]).setScale(echelle); this.pas = 0; this.regarde('bas'); this.expression('normal'); this.clin = 2;
  }
  regarde(dt, dc = dt) { this.dirTete = dt; this.dirCorps = dc; this.dessine(); return this; }
  expression(e) { this.expr = e; this.ferme = e === 'cligne'; this.dessine(); return this; }
  pose(p) { this.poseFixe = p; this.dessine(); return this; }
  dessine(marche = 0) {
    const f = (d) => (d === 'gauche' || d === 'droite' ? 1 : DIR[d]), e = EX[this.expr] ?? 0, p = this.poseFixe ?? marche;
    this.tete.setFrame(f(this.dirTete) * 5 + e).setFlipX(this.dirTete === 'gauche'); this.corps.setFrame(f(this.dirCorps) * 5 + p).setFlipX(this.dirCorps === 'gauche');
    this.acc.forEach((a) => { const c = a.surTete ? this.tete : this.corps; a.setFrame(c.frame.name).setFlipX(c.flipX).setY(c.y); });
  }
  anime(dt, v) {
    if (v > 14) { this.pas += dt * (4 + v / 22); const p = Math.floor(this.pas) % 4; this.tete.y = -59 + (p % 2 ? 1 : 0); this.dessine(p); } else { this.tete.y = -59 + (Math.sin((this.pas += dt * 2.6)) > 0.4 ? 1 : 0); this.dessine(0); }
    this.clin -= dt; if (this.clin < 0 && this.expr === 'normal') { this.expr = 'cligne'; this.clin = 0.11; } else if (this.clin < 0 && this.expr === 'cligne' && !this.ferme) { this.expr = 'normal'; this.clin = 1.5 + Math.random() * 3; }
  }
  accessoires(liste) { this.acc.forEach((a) => a.destroy()); this.acc = liste.map((n) => { const surTete = SUR_TETE.includes(n), a = this.scene.add.image(0, 0, `acc-${n}`).setOrigin(0.5, 0); a.surTete = surTete; if (surTete) this.boite.add(a); else this.boite.addAt(a, 2); return a; }); this.dessine(); }
  detruit() { this.boite.destroy(); }
}

export class Lila {
  constructor(jeu, x, y, ado) {
    this.jeu = jeu; Object.assign(this, { x, y, vx: 0, vy: 0, r: LILA.rayon, recharge: 0, inv: 0, bisou: 0, cote: 1, fige: false });
    this.pantin = new Pantin(jeu, ado ? 'lila-ado' : 'lila-adulte', x, y); this.objets = [...partie.objets]; this.recalcule(); this.vie = this.s.vieMax; this.bouclier = 0;
  }
  recalcule() { this.s = statistiques(this.objets); const p = [...new Set(this.objets.map((o) => OBJETS[o]?.porte).filter(Boolean))]; this.pantin.accessoires(p.filter((n) => !((n === 'chapeau' && p.includes('bonnet')) || (n === 'sweat' && p.includes('pull'))))); } // un seul couvre-chef, un seul pull
  prend(nom) { this.objets.push(nom); this.recalcule(); this.soigne(OBJETS[nom].soin || 0); }
  soigne(n) { const a = this.vie; this.vie = Math.min(this.s.vieMax, this.vie + n); this.jeu.ui.coeurs(); return this.vie > a; }
  blesse(n, source) {
    if (this.inv > 0 || this.fige || this.jeu.mode !== 'jeu' || this.vie <= 0) return false; const { effets, ui } = this.jeu;
    if (this.bouclier > 0) { this.bouclier--; son('bouclier'); effets.eclat(this.x, this.y, { n: 12, image: P.etoile, teinte: 0x8ad0f0 }); } else { this.vie -= n; son('aie'); this.jeu.surBlessure(); }
    this.inv = LILA.invincible; this.mal = 0.45; effets.arret(0.09); effets.secousse(3, 180); effets.eclat(this.x, this.y, { n: 8, image: P.coeur, teinte: [0xff6a8a, 0xffc0cc], z: 26 }); ui.coeurs(); ui.rougit();
    if (source && Number.isFinite(source.x + source.y)) { const d = Math.hypot(this.x - source.x, this.y - source.y) || 1; this.vx += ((this.x - source.x) / d) * 190; this.vy += ((this.y - source.y) / d) * 190; }
    if (this.vie <= 0) this.jeu.perdu(); return true;
  }
  tire(c) {
    const s = this.s, { tirs, effets } = this.jeu, hx = this.vx * TIR.heritage, hy = this.vy * TIR.heritage; this.recharge = s.cadence; this.bisou = 0.17; this.cote *= -1;
    const n = s.double, perp = c.tx ? [0, 1] : [1, 0];
    for (let i = 0; i < n; i++) { const d = n > 1 ? (i - (n - 1) / 2) * 11 : this.cote * 2.5; tirs.coeur(this.x + c.tx * 10 + perp[0] * d, this.y + c.ty * 7 + perp[1] * d + (c.ty < 0 ? -2 : 1), c.tx, c.ty, s, { hx, hy, couleur: s.arcenciel ? (Math.random() * 6) | 0 : undefined }); }
    this.vx -= c.tx * 9; this.vy -= c.ty * 9; son('bisou'); effets.eclat(this.x + c.tx * 14, this.y + c.ty * 4, { n: 2, z: 24, image: P.coeur, teinte: 0xffc0cc, v: 30, vie: 0.25 });
  }
  maj(dt, c) {
    const s = this.s; if (this.fige) c = { dx: 0, dy: 0, tx: 0, ty: 0 };
    this.englue = Math.max(0, (this.englue || 0) - dt); if (this.englue > 0) c = { ...c, dx: c.dx * 0.5, dy: c.dy * 0.5 }; // les pieds dans le riz gluant
    const bouge = Math.hypot(c.dx, c.dy) > 0.05, k = 1 - Math.exp(-(bouge ? LILA.elan : LILA.glisse) * (this.jeu.salle.glisse ?? 1) * dt); this.vx += (c.dx * s.vitesseLila - this.vx) * k; this.vy += (c.dy * s.vitesseLila - this.vy) * k; deplace(this, dt, this.jeu.salle);
    if (Number.isFinite(this.x + this.y + this.vx + this.vy)) this.sur = [this.x, this.y]; else { [this.x, this.y] = this.sur || [this.jeu.salle.ox + SALLE.cx, this.jeu.salle.cy]; this.vx = this.vy = 0; } // filet : un calcul faux la remet à sa dernière place
    this.inv = Math.max(0, this.inv - dt); this.mal = Math.max(0, (this.mal || 0) - dt); this.recharge -= dt; this.bisou -= dt;
    if ((c.tx || c.ty) && this.recharge <= 0) this.tire(c);
    const v = Math.hypot(this.vx, this.vy), dc = v < 14 ? 'bas' : Math.abs(this.vx) > Math.abs(this.vy) ? (this.vx > 0 ? 'droite' : 'gauche') : this.vy > 0 ? 'bas' : 'haut', dt2 = c.tx ? (c.tx > 0 ? 'droite' : 'gauche') : c.ty ? (c.ty > 0 ? 'bas' : 'haut') : dc, p = this.pantin;
    p.ferme = false; p.dirTete = dt2; p.dirCorps = v < 14 ? dt2 : dc; if (this.mal > 0) p.expr = 'mal'; else if (this.bisou > 0) p.expr = 'bisou'; else if (p.expr !== 'cligne') p.expr = 'normal'; p.anime(dt, v);
    if (s.paillettes && v > 60 && Math.random() < dt * 16) this.jeu.effets.eclat(this.x, this.y, { n: 1, z: 2, v: 14, haut: 26, image: P.etoile, teinte: [0xffd24a, 0xfff3a8], taille: 0.67 }); else if (v > 110 && Math.random() < dt * 7) this.jeu.effets.eclat(this.x, this.y, { n: 1, z: 1, v: 10, haut: 14, grav: 10, image: P.fumee, teinte: 0xd8ccd8, taille: 0.34, vie: 0.35 });
    this.place();
  }
  place() { const b = this.pantin.boite, j = this.jeu; b.setPosition(this.x, this.y).setDepth(100 + this.y - j.salle.oy).setAlpha(this.inv > 0 && this.vie > 0 && Math.floor(this.inv * 14) % 2 ? 0.45 : 1); }
}
export { SALLE };
