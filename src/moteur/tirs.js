// Les petits cœurs de Lila et les projectiles des ennemis.
import { TIR } from './reglages.js';
import { arreteTir, dist } from './physique.js';
import { P } from './effets.js';
import { son } from '../audio/sons.js';
const TEINTES = [0xff6a8a, 0xf01c4c, 0x6ac0ff, 0x6ae08a, 0xffd24a, 0xc08aff], TE = [0x3e6ac8, 0xff8ac0, 0xfff8dc, 0xf07a3a, 0xffc84a, 0x8a5234, 0xf4f6ff, 0xffb0b8, 0xbcbcd0, 0x5af0e0, 0xf0482c, 0xf070c8, 0x7ae07a]; // éclats : bleu, rose, crème, orange, jaune, brun, blanc, rosé, gris, turquoise, rouge, magenta, vert

export class Tirs {
  constructor(jeu) { this.jeu = jeu; this.amis = []; this.ennemis = []; this.reserve = []; }
  prend(planche, image) { const o = this.reserve.pop() || { im: this.jeu.add.image(0, 0, 'tirs'), om: this.jeu.add.image(0, 0, 'ombre').setAlpha(0.3).setDepth(3) }; o.im.setTexture(planche, image).setVisible(true).setAlpha(1).setRotation(0).clearTint(); o.om.setVisible(true); return o; }
  coeur(x, y, dx, dy, s, o = {}) {
    const t = this.prend(this.jeu.tirsAmis, o.couleur ?? s.couleur), v = s.vitesse;
    Object.assign(t, { x, y, z: o.z ?? 22, vx: dx * v + (o.hx || 0), vy: dy * v + (o.hy || 0), reste: o.portee ?? s.portee, degats: o.degats ?? s.degats, taille: o.taille ?? s.taille, courbe: s.courbe, rebonds: s.rebonds, perce: s.perce, touches: new Set(), t: 0, coul: o.couleur ?? s.couleur });
    this.amis.push(t); return t;
  }
  mechant(x, y, dx, dy, o = {}) { const t = this.prend(o.planche ?? 'tirs-ennemis', o.image ?? 0); Object.assign(t, { x, y, z: o.z ?? 14, vx: dx * (o.v ?? 85), vy: dy * (o.v ?? 85), reste: o.portee ?? 210, taille: o.taille ?? 1, t: 0, coul: o.coul ?? o.image ?? 0, tourne: o.tourne || 0 }); this.ennemis.push(t); return t; }
  range(l, i) { const t = l[i]; t.im.setVisible(false); t.om.setVisible(false); this.reserve.push({ im: t.im, om: t.om }); l.splice(i, 1); }
  creve(l, i, teinte) { const t = l[i], f = this.jeu.effets; f.eclat(t.x, t.y, { n: 6, z: t.z, teinte, v: 70, image: l === this.amis ? [P.coeur, P.carre] : P.rond, vie: 0.35, haut: 40 }); if (Math.random() < 0.5) f.tache(t.x, t.y, teinte, 0.35, 0.35); this.range(l, i); }
  // Si un tir vient de battre un boss, on attend la fin du tour avant de tout ranger.
  vide() { if (this.occupe) { this.aVider = true; return; } this.aVider = false; while (this.amis.length) this.range(this.amis, 0); while (this.ennemis.length) this.range(this.ennemis, 0); }
  place(t) { const y0 = this.jeu.salle.oy; t.im.setPosition(t.x, t.y - t.z).setDepth(101 + t.y - y0).setScale(t.taille * (1 + Math.sin(t.t * 18) * 0.05)); if (t.tourne) t.im.setRotation(t.t * t.tourne); t.om.setPosition(t.x, t.y).setScale(0.3 * t.taille); }
  maj(dt) { this.occupe = true; try { this.avance(dt); } finally { this.occupe = false; } if (this.aVider) this.vide(); }
  avance(dt) {
    const { jeu } = this, s = jeu.salle, b = s.bornes;
    for (let i = this.amis.length - 1; i >= 0; i--) {
      const t = this.amis[i], v = Math.hypot(t.vx, t.vy); t.t += dt; t.reste -= v * dt;
      if (t.courbe) { let c = null, m = 120; for (const e of s.cibles()) { const d = dist(t, e); if (d < m && !t.touches.has(e)) { m = d; c = e; } } if (c) { const a = Math.atan2(c.y - t.y, c.x - t.x), k = t.courbe * dt; t.vx += (Math.cos(a) * v - t.vx) * k; t.vy += (Math.sin(a) * v - t.vy) * k; } }
      t.x += t.vx * dt; t.y += t.vy * dt; if (t.reste < 36) t.z = Math.max(1, t.z - (44 - t.reste) * dt * 5);
      if (t.reste <= 0) { this.creve(this.amis, i, TEINTES[t.coul]); son('splash'); continue; }
      let mur = t.x < b.x0 - 2 || t.x > b.x1 + 2 || t.y < b.y0 - 4 || t.y > b.y1 + 6, axeX = t.x < b.x0 - 2 || t.x > b.x1 + 2; const o = !mur && arreteTir(s, t.x, t.y);
      if (mur) s.frappeMur(t);
      if (o) { mur = true; axeX = Math.abs(t.vx) > Math.abs(t.vy); if (o.obstacle) s.frappeObstacle(o.obstacle, t); }
      if (mur) { if (t.rebonds > 0) { t.rebonds--; if (axeX) t.vx *= -1; else t.vy *= -1; t.x += t.vx * dt * 2; t.y += t.vy * dt * 2; son('rebond'); } else { this.creve(this.amis, i, TEINTES[t.coul]); son('splash'); continue; } }
      let fini = false;
      for (const e of s.cibles()) { if (t.touches.has(e)) continue; const r = e.r + 6 * t.taille, dy = (e.y - (e.hautCible || 0) - t.y) * 0.85; if (Math.abs(e.x - t.x) > r || Math.abs(dy) > r || (e.x - t.x) ** 2 + dy * dy > r * r) continue; t.touches.add(e); e.touche(t.degats, t.vx / v, t.vy / v, TIR.recul * t.taille); if (t.perce-- > 0) continue; fini = true; break; }
      if (fini) { this.creve(this.amis, i, TEINTES[t.coul]); continue; }
      this.place(t);
    }
    const l = jeu.lila;
    for (let i = this.ennemis.length - 1; i >= 0; i--) {
      const t = this.ennemis[i]; t.t += dt; t.x += t.vx * dt; t.y += t.vy * dt; t.reste -= Math.hypot(t.vx, t.vy) * dt; if (t.reste < 24) t.z = Math.max(1, t.z - 60 * dt);
      if (t.reste <= 0 || t.x < b.x0 || t.x > b.x1 || t.y < b.y0 || t.y > b.y1 || arreteTir(s, t.x, t.y)) { this.creve(this.ennemis, i, t.teinte ?? TE[t.coul]); continue; }
      if (Math.hypot(l.x - t.x, l.y - 6 - t.y) < 11 + 3 * t.taille && l.blesse(1, t)) { this.creve(this.ennemis, i, t.teinte ?? TE[t.coul]); continue; }
      this.place(t);
    }
  }
}
