// Une salle : fond, portes, obstacles, ennemis, récompenses.
import { SALLE, PORTES, RECOMPENSE, ENNEMIS as REG } from './reglages.js';
import { P } from './effets.js';
import { creeEnnemi } from '../ennemis/base.js';
import { son } from '../audio/sons.js';
import { apaise, musique } from '../audio/musique.js';
import { partie } from './sauvegarde.js';
import { poseGens } from '../etages/gens.js';
import { poseMosaique } from '../etages/invaders.js';
const GENRES = { normale: 0, boss: 1, bonus: 2, secrete: 3 };
const au = (a) => a[(Math.random() * a.length) | 0];

export class Salle {
  constructor(jeu, data) {
    Object.assign(this, { jeu, data, ox: data.gx * SALLE.PASX, oy: data.gy * SALLE.PASY, lieu: jeu.etage.lieux[data.type] || {}, solides: [], obstacles: [], ennemis: [], ramassables: [], portes: {}, choses: [], ferme: false, apparus: false, t: 0 });
    // Étages 3 et 4 : le mur du fond descend plus bas (paysage), la salle commence donc plus bas elle aussi.
    const m = jeu.etage.hauteurs?.[data.fond]; this.haut = m ?? SALLE.y0; this.pas = (SALLE.y1 - this.haut) / SALLE.LIGNES; this.cy = this.oy + (m ? (m + SALLE.y1) / 2 : SALLE.cy);
    const b = { x0: SALLE.x0, y0: this.haut, x1: SALLE.x1, y1: SALLE.y1, ...this.lieu.bornes }; this.bornes = { x0: this.ox + b.x0, x1: this.ox + b.x1, y0: this.oy + b.y0, y1: this.oy + b.y1 }; this.porteY = this.lieu.porteY ? this.oy + this.lieu.porteY : this.cy;
    this.garde(jeu.add.image(this.ox, this.oy, `fond-${data.fond}`).setOrigin(0).setDepth(0));
    [...(this.lieu.solides || []), ...(jeu.etage.reliefs?.[data.fond] || [])].forEach(([x, y, l, h]) => this.solides.push({ x: this.ox + x, y: this.oy + y, l, h }));
    for (const [s, p] of Object.entries(data.portes)) this.poseporte(s, p); this.posePlan(); this.meuble(); this.gens = poseGens(this, jeu, jeu.etage.gens?.[data.fond]); this.mosaique = poseMosaique(this, jeu); data.ramasse.forEach((r) => this.lache(r.type, r.x, r.y, false)); data.ramasse = [];
    if (data.objet) this.poseObjet(data.objet); this.lieu.monte?.(this, jeu); this.ambiance = jeu.etage.ambiances?.[data.fond]; this.ambiance?.monte?.(this, jeu);
  }
  // Meubles et décors posés à la main dans un lieu : [image, x, y du bas]
  meuble() { for (const [n, x, y] of this.jeu.etage.meubles?.[this.data.fond] || []) this.garde(this.jeu.add.image(this.ox + x, this.oy + y, n).setOrigin(0.5, 1).setDepth(100 + y)); }
  // Ce qui bouge dans le paysage, même pendant les scènes (voir ambiances.js de l'étage).
  anime(dt) { this.ta = (this.ta || 0) + dt; this.ambiance?.maj?.(this, this.jeu, dt); for (const g of this.gens) g.maj(dt); this.mosaique?.maj(dt); }
  garde(o) { this.choses.push(o); return o; }
  // ---- portes ----
  lieuPorte(s) { return { haut: [this.ox + SALLE.cx, this.oy + this.haut + 2], bas: [this.ox + SALLE.cx, this.oy + 280], gauche: [this.ox + 18, this.porteY], droite: [this.ox + 496, this.porteY] }[s]; }
  poseporte(s, p) {
    const [x, y] = this.lieuPorte(s);
    if (p.genre === 'secrete' && !p.ouverte) { this.portes[s] = { p, s, coups: 0, im: this.garde(this.jeu.add.image(x, y - (s === 'haut' ? 20 : s === 'bas' ? -12 : 0), 'fente').setAlpha(0.65).setDepth(1)) }; return; }
    const im = this.garde(this.jeu.add.image(x, y, `porte-${this.jeu.etage.portes ? `${this.jeu.etage.portes}-` : ''}${s === 'gauche' || s === 'droite' ? 'cote' : s}`).setDepth(4).setFlipX(s === 'droite').setOrigin(0.5, s === 'haut' ? 1 : s === 'bas' ? 0 : 0.5)); this.portes[s] = { p, s, im }; this.peintPorte(this.portes[s]);
  }
  peintPorte(o) { if (o.p.ouverte) o.im.setFrame(GENRES[o.p.genre] * 2 + (this.ferme ? 0 : 1)); }
  fermePortes(oui) { if (this.ferme === oui) return; this.ferme = oui; son(oui ? 'claque' : 'ouvre'); if (oui) this.jeu.effets.secousse(1.6, 110); for (const o of Object.values(this.portes)) if (o.p.ouverte) { this.peintPorte(o); this.jeu.tweens.add({ targets: o.im, scaleX: { from: 1.12, to: 1 }, scaleY: { from: 0.9, to: 1 }, duration: 200, ease: 'Back.out' }); this.jeu.effets.eclat(o.im.x, o.im.y + (o.s === 'haut' ? 0 : 6), { n: 6, image: P.fumee, teinte: 0xb8a8b8, taille: 0.6, z: 2, v: 50, haut: 20 }); } }
  frappeMur(t) { for (const o of Object.values(this.portes)) { if (o.p.ouverte) continue; const [x, y] = this.lieuPorte(o.s), d = o.s === 'haut' || o.s === 'bas' ? Math.abs(t.x - x) : Math.abs(t.y - y), bon = { haut: t.vy < 0 && t.y < this.bornes.y0, bas: t.vy > 0 && t.y > this.bornes.y1, gauche: t.vx < 0 && t.x < this.bornes.x0, droite: t.vx > 0 && t.x > this.bornes.x1 }[o.s]; if (bon && d < 26 && ++o.coups >= 3) this.ouvreSecret(o); else if (bon && d < 26) { this.jeu.effets.eclat(o.im.x, o.im.y, { n: 5, teinte: 0x8a7a90 }); son('casse'); } } }
  ouvreSecret(o) { const v = this.jeu.salles[o.p.vers]; o.p.ouverte = true; for (const p of Object.values(v.portes)) if (p.vers === this.data.id) p.ouverte = true; v.vue = true; o.im.destroy(); this.poseporte(o.s, o.p); this.jeu.effets.secousse(3, 260); this.jeu.effets.eclat(o.im.x, o.im.y, { n: 22, image: [P.fumee, P.carre], teinte: [0x8a7a90, 0xb8a8b8], v: 110 }); son('casse'); son('secret'); this.jeu.ui.carte(); }
  // ---- plan ----
  posePlan() {
    const p = this.data.plan; this.points = []; if (!p) return; const m = this.jeu.etage.mobilier[this.data.fond], proches = Object.keys(this.data.portes), voie = this.jeu.etage.degage?.[this.data.fond]; // « degage » : bande du sol sans aucun meuble (les rails du tramway)
    p.forEach((l, r) => [...l].forEach((c, i) => {
      const x = this.ox + SALLE.x0 + (i + 0.5) * SALLE.T, bas = this.oy + this.haut + (r + 1) * this.pas; if (c === 'e') this.points.push([x, bas - 10]); if (!'#ox'.includes(c) || (voie && bas - this.oy > voie[0] && bas - this.oy < voie[1])) return;
      if ((proches.includes('haut') && r < 2 && Math.abs(i - 6) < 2) || (proches.includes('bas') && r > 4 && Math.abs(i - 6) < 2) || (proches.includes('gauche') && i < 2 && Math.abs(r - 3) < 2) || (proches.includes('droite') && i > 10 && Math.abs(r - 3) < 2)) return;
      const id = `${i},${r}`; if (this.data.casses.includes(id)) return; const nom = c === 'x' ? m.x[(i * 3 + r) % m.x.length] : m[c], om = this.garde(this.jeu.add.image(x, bas - 5, 'ombre').setAlpha(0.3).setDepth(3)), im = this.garde(this.jeu.add.image(x, bas, `obs-${nom}`).setOrigin(0.5, 1).setDepth(100 + bas - 4 - this.oy)), o = { id, im, om, x, y: bas, pv: c === 'x' ? 1 : 0, nom };
      const l2 = c === 'x' ? 20 : 28, rect = { x: x - l2 / 2, y: bas - 22, l: l2, h: 18, obstacle: o, bas: c !== 'x' && im.height <= 40 }; // « bas » : les cœurs passent au-dessus
      o.rect = rect; this.solides.push(rect); this.obstacles.push(o);
    }));
  }
  frappeObstacle(o, t) {
    this.jeu.tweens.add({ targets: o.im, x: { from: o.x + Math.sign(t.vx) * 2, to: o.x }, duration: 90 }); if (!o.pv) return; const f = this.jeu.effets; son('casse'); f.eclat(o.x, o.y - 6, { n: 4, image: P.papier, teinte: [0xfff8ee, 0xe9ddcf], v: 60 });
    if (--o.pv > 0) return; this.data.casses.push(o.id); this.solides = this.solides.filter((s) => s !== o.rect); f.eclat(o.x, o.y - 8, { n: 16, image: [P.papier, P.fumee, P.papier], teinte: [0xfff8ee, 0xe9ddcf, 0xc8b8b8], v: 110, vie: 0.7 }); f.secousse(1, 90); o.im.destroy(); o.om.destroy(); if (Math.random() < 0.14) this.lache('demi', o.x, o.y - 6);
  }
  // ---- vie de la salle ----
  cibles() { return this.ennemis.filter((e) => e.actif && !e.mort); }
  entre() {
    const d = this.data, premiere = !d.visitee, jm = this.jeu.max, max = jm && { dit: (f) => { const g = f !== '-' && jm.connait(d.fond) ? d.fond : f; if (ville) this.jeu.time.delayedCall(3300, () => { if (this.jeu.salle === this) jm.dit(g, true); }); else jm.dit(g); } }; // Max a parfois une phrase pour ce lieu précis (après le nom de la ville)
    const air = this.jeu.etage.musiques?.[d.fond]; if (air && !this.lieu.boss) musique(air); const ville = premiere && this.jeu.etage.arrivees?.[d.fond]; if (ville) this.jeu.ui.ville(ville);
    d.visitee = true; for (const p of Object.values(d.portes)) if (p.ouverte) this.jeu.salles[p.vers].vue = true; this.jeu.ui.carte();
    if (d.type === 'bonus' && premiere && !d.objet && !d.pris) this.poseObjet(this.jeu.tireObjet());
    if (d.groupe?.length && !d.nettoyee) { this.jeu.time.delayedCall(PORTES.delaiFermeture * 1000, () => { this.fermePortes(true); this.apparait(); }); apaise(false); if (premiere) max?.dit('entree'); }
    else { if (this.lieu.boss) return this.lieu.entre?.(this, this.jeu, premiere); d.nettoyee = true; apaise(true); if (premiere) max?.dit(d.type === 'bonus' ? 'bonus' : d.type === 'secret' ? 'secret' : Object.values(d.portes).some((p) => p.genre === 'secrete' && !p.ouverte) ? 'indice' : '-'); }
    this.lieu.entre?.(this, this.jeu, premiere);
  }
  apparait() {
    const l = this.jeu.lila, libres = [...this.points].sort(() => Math.random() - 0.5).filter(([x, y]) => Math.hypot(x - l.x, y - l.y) > 105);
    for (const type of this.data.groupe) { let [x, y] = libres.pop() || [0, 0]; for (let i = 0; !x && i < 60; i++) { const a = this.bornes.x0 + 30 + Math.random() * (this.bornes.x1 - this.bornes.x0 - 60), b = this.bornes.y0 + 34 + Math.random() * (this.bornes.y1 - this.bornes.y0 - 60); if (Math.hypot(a - l.x, b - l.y) > 110 && !this.solides.some((s) => a > s.x - 18 && a < s.x + s.l + 18 && b > s.y - 14 && b < s.y + s.h + 14)) { x = a; y = b; } } if (!x) { x = this.ox + SALLE.cx; y = this.cy; } this.ennemis.push(creeEnnemi(this.jeu, type, x, y, REG.delaiReveil + Math.random() * 0.25)); }
    this.apparus = true;
  }
  vide() {
    const d = this.data; d.nettoyee = true; this.fermePortes(false); apaise(true); const e = this.dernier || { x: this.ox + SALLE.cx, y: this.cy };
    const tresor = this.jeu.etage.trouvailles?.[d.fond]; // un souvenir caché dans un lieu précis
    if (tresor && !partie.souvenirs.includes(tresor)) this.lache(tresor, this.ox + SALLE.cx, this.cy + 10); else if (d.annexe && !d.boni) { d.boni = true; const s = this.jeu.tireSouvenir(); this.lache(s || 'coeur', this.ox + SALLE.cx, this.cy + 10); } else if (Math.random() < RECOMPENSE.chance || this.jeu.lila.vie <= 3) this.lache(this.jeu.lila.vie <= 3 ? 'coeur' : Math.random() < 0.15 ? 'doudou' : 'demi', e.x, e.y);
    this.jeu.max?.dit(this.jeu.lila.vie <= 3 ? 'danger' : 'vide'); this.jeu.ui.carte();
  }
  lache(type, x, y, saute = true) {
    const souvenir = type.startsWith('souvenir'), im = this.garde(this.jeu.add.image(x, y, souvenir ? type : `ramasse-${type}`).setOrigin(0.5, 1)), om = this.garde(this.jeu.add.image(x, y, 'ombre').setAlpha(0.3).setScale(0.45).setDepth(3)); y = Math.min(this.bornes.y1 - 8, Math.max(this.bornes.y0 + 14, y));
    this.ramassables.push({ type, x, y, im, om, z: saute ? 6 : 0, vz: saute ? 130 : 0, t: 0, souvenir, vx: 0, vy: 0 }); if (saute) son('cadeau');
  }
  poseObjet(nom, x, y) { if (!nom) return; const place = this.jeu.etage.places?.[this.data.fond]; x ??= this.ox + (place?.[0] ?? SALLE.cx); y ??= place ? this.oy + place[1] : this.cy; this.data.objet = nom; const so = this.garde(this.jeu.add.image(x, y + 6, 'socle').setOrigin(0.5, 1).setDepth(100 + y - this.oy)), im = this.garde(this.jeu.add.image(x, y - 8, `objet-${nom}`).setOrigin(0.5, 1).setDepth(101 + y - this.oy)); this.objet = { nom, x, y, im, so }; }
  maj(dt) {
    this.t += dt; const { lila: l, effets } = this.jeu; for (const e of this.ennemis) e.maj(dt, l);
    for (let i = 0; i < this.ennemis.length; i++) for (let j = i + 1; j < this.ennemis.length; j++) { const a = this.ennemis[i], b = this.ennemis[j]; if (a.lourd || b.lourd) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, m = a.r + b.r; if (d < m) { const k = ((m - d) / d) * 0.12; a.x -= dx * k; a.y -= dy * k; b.x += dx * k; b.y += dy * k; } }
    const morts = this.ennemis.filter((e) => e.mort); if (morts.length) { this.dernier = morts[0]; this.ennemis = this.ennemis.filter((e) => !e.mort); } if (this.apparus && !this.ennemis.length && !this.data.nettoyee && !this.lieu.boss) this.vide();
    for (const r of [...this.ramassables]) {
      r.t += dt; if (r.z > 0 || r.vz > 0) { r.vz -= 420 * dt; r.z += r.vz * dt; if (r.z <= 0) { r.z = 0; r.vz = r.vz < -50 ? -r.vz * 0.45 : 0; } } const d = Math.hypot(l.x - r.x, l.y - r.y), utile = r.souvenir || r.type === 'doudou' || r.type === 'lait' || l.vie < l.s.vieMax; if (r.t > 0.35 && utile && d < 46 && d > 1) { r.x += ((l.x - r.x) / d) * 95 * dt; r.y += ((l.y - r.y) / d) * 95 * dt; }
      r.im.setPosition(r.x, r.y - r.z - (r.z ? 0 : Math.abs(Math.sin(r.t * 2.6)) * 3)).setDepth(100 + r.y - this.oy); r.om.setPosition(r.x, r.y); if (r.t < 0.35 || d > 19 || !utile) continue; this.ramassables.splice(this.ramassables.indexOf(r), 1); r.im.destroy(); r.om.destroy();
      if (r.souvenir) { this.jeu.prendSouvenir(r.type); continue; } son('ramasse'); if (r.type === 'doudou') l.bouclier++; else l.soigne(r.type === 'demi' ? 1 : 2); this.jeu.ui.coeurs(); if (r.type === 'lait') this.boss?.lait?.(l); effets.eclat(l.x, l.y, { n: 8, image: P.coeur, teinte: r.type === 'doudou' ? 0x8ad0f0 : 0xff9aa8, z: 26, v: 60 });
    }
    const o = this.objet; if (o) { o.im.y = o.y - 9 + Math.sin(this.t * 3) * 2; if (Math.random() < dt * 5) effets.eclat(o.x, o.y, { n: 1, image: P.etoile, teinte: 0xfff3a8, z: 26, v: 26, haut: 20, grav: 10, taille: 0.67 }); if (Math.hypot(l.x - o.x, l.y - o.y) < 23 && this.jeu.mode === 'jeu') { this.objet = null; this.data.objet = null; this.data.pris = true; o.im.destroy(); this.jeu.prendObjet(o.nom); } }
    this.lieu.maj?.(this, this.jeu, dt);
  }
  detruit() { this.gens.forEach((g) => g.tait()); this.data.ramasse = this.ramassables.map(({ type, x, y }) => ({ type, x, y })); this.ennemis.forEach((e) => e.detruit()); this.choses.forEach((c) => { this.jeu.tweens.killTweensOf(c); c.destroy(); }); this.lieu.demonte?.(this); }
}
export { au as auHasard };
