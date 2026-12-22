// Le cortège : Max et les chats suivent le chemin exact de Lila, chacun à sa place, sans se marcher dessus.
import { CORTEGE as R } from '../moteur/reglages.js';
import { deplace } from '../moteur/physique.js';

export class Cortege {
  constructor(jeu) { this.jeu = jeu; this.oublie(); }
  // Le chemin de Lila : des points { x, y, s } où s est la distance parcourue depuis le début.
  oublie() { this.trace = []; }
  get membres() { return [this.jeu.max, ...this.jeu.chats].filter(Boolean); }
  note() {
    const { x, y } = this.jeu.lila, t = this.trace, d = t[t.length - 1]; if (!d) { t.push({ x, y, s: 0 }); return; }
    const q = Math.hypot(x - d.x, y - d.y); if (q > 60) { this.oublie(); t.push({ x, y, s: 0 }); this.membres.forEach((m) => { m.u = 0; m.entree = null; }); } else if (q >= 3) t.push({ x, y, s: d.s + q }); if (t.length > 260) t.shift();
  }
  get total() { return this.trace[this.trace.length - 1]?.s ?? 0; }
  point(s) { const t = this.trace; let a = 0, b = t.length - 1; if (b < 0) return this.jeu.lila; while (a < b) { const m = (a + b) >> 1; if (t[m].s < s) a = m + 1; else b = m; } return t[a]; }
  // Change de salle : chacun prend une place libre à côté de la porte, jamais sur Lila.
  range(sens) {
    this.oublie(); this.note(); this.calme = 0; this.arret = (this.arret || 0) + 1; const l = this.jeu.lila, places = sens === 'gauche' || sens === 'droite' ? [[0, -30], [0, 24], [sens === 'gauche' ? 36 : -36, 26]] : [[-42, 0], [38, 2], [70, 0]];
    this.membres.forEach((m, i) => { const [a, b] = places[Math.min(2, m === this.jeu.max ? 0 : this.jeu.max ? i : i + 1)]; m.rejoint(l.x + a, l.y + b); m.u = 0; deplace(m, 0, this.jeu.salle); Object.assign(m, { entree: { x: m.x, y: m.y }, cible: null, enRoute: false, bord: 0, coince: 0, allure: 0 }); });
  }
  maj(dt) {
    if (!dt) { this.classe(); return; } this.note(); const l = this.jeu.lila, tous = this.membres, vl = Math.hypot(l.vx, l.vy); if (vl > 14) { this.calme = 0; this.arret = (this.arret || 0) + 1; } else this.calme = (this.calme || 0) + dt;
    tous.forEach((m, i) => {
      if (m.occupe) { m.vx = m.vy = m.allure = 0; m.marche = false; return; } const g = m.gabarit; m.u = Math.min(m.u ?? this.total, this.total);
      // Raccourci : si Lila repasse près de lui, il reprend le chemin à cet endroit au lieu de faire tout le tour.
      const t = this.trace; for (let k = t.length - 1; k >= 0 && t[k].s > m.u; k--) if (Math.hypot(t[k].x - m.x, t[k].y - m.y) < 11) { m.u = t[k].s; break; }
      const place = (this.jeu.max ? R.places : R.placesSansMax)[i] ?? 90, but = (this.total < place && m.entree) || this.point(this.total - place), ecart = Math.hypot(but.x - m.x, but.y - m.y), reste = Math.max(this.total - m.u - place, ecart - 34); m.enRoute = m.enRoute ? reste > 1 : reste > R.depart + (ecart > 34 && this.total - m.u - place < 1 ? 22 : 0);
      let wx = 0, wy = 0; if (m.enRoute) {
        let c = this.point(m.u); while (m.u < this.total - place && Math.hypot(c.x - m.x, c.y - m.y) < 12) { m.u += 3; c = this.point(m.u); } if (m.u >= this.total - place) c = but;
        const q = Math.hypot(c.x - m.x, c.y - m.y) || 1, v = Math.min(R.vitesse, 18 + reste * 7, q * 16); wx = ((c.x - m.x) / q) * v; wy = ((c.y - m.y) / q) * v;
      }
      // Lila s'arrête : celui qui se retrouve caché derrière quelqu'un va se mettre à côté.
      if (this.calme > 0.3) { if (!m.enRoute && (!m.cible || m.calme !== this.arret)) { m.calme = this.arret; m.cible = this.cache(m, i, tous) ? this.placeLibre(m, i, tous) : null; } if (m.cible) { const dx = m.cible.x - m.x, dy = m.cible.y - m.y, q = Math.hypot(dx, dy); if (q > 3) { const v = Math.min(120, 24 + q * 5); wx = (dx / q) * v; wy = (dy / q) * v; } else if (this.cache(m, i, tous)) m.calme = -1; } } else m.cible = null;
      // Écart : Lila et ceux qui précèdent gardent leur place, les suivants s'écartent.
      [l, ...tous.slice(0, i)].forEach((o) => {
        const og = o === l ? R.gabaritLila : o.gabarit, rx = g[0] + og[0], ry = g[1] + og[1]; let dx = (m.x - o.x) / rx, dy = (m.y - o.y) / ry; const q = Math.hypot(dx, dy); if (q >= 1) return; if (q < 0.05) { dx = i % 2 ? 1 : -1; dy = 0.1; }
        const n = Math.hypot(dx, dy), k = (1 - q) * (o === l ? 420 : 230); if (m.cible || (k < 26 && !m.enRoute)) return; let ex = dx / n, ey = dy / n;
        if (o === l && vl > 30) { const ax = l.vx / vl, ay = l.vy / vl; if (ex * ax + ey * ay > 0.3) { m.bord ||= -ay * ex + ax * ey >= 0 ? 1 : -1; ex = ex * 0.35 - ay * m.bord; ey = ey * 0.35 + ax * m.bord; } } else if (o === l) m.bord = 0; // elle fonce sur lui : il fait un pas de côté
        wx += ex * k; wy += ey * k;
      });
      const a = 1 - Math.exp(-R.souplesse * dt); m.vx += (wx - m.vx) * a; m.vy += (wy - m.vy) * a; if (!wx && !wy && Math.hypot(m.vx, m.vy) < 8) m.vx = m.vy = 0;
      const X = m.x, Y = m.y; deplace(m, dt, this.jeu.salle); m.allure = Math.hypot(m.x - X, m.y - Y) / dt;
      // Coincé derrière un meuble ou semé : il rejoint le chemin d'un bond.
      m.coince = m.enRoute && reste > 34 && m.allure < 14 ? (m.coince || 0) + dt : 0; const loin = Math.hypot(l.x - m.x, l.y - m.y); if (m.coince > 0.7 || loin > 250) { m.coince = 0; m.u = but.s ?? 0; m.bondit(but); }
      this.tourne(m, dt);
    });
    this.classe();
  }
  devant(i, tous) { return [this.jeu.lila, ...tous.slice(0, i)]; }
  // Un chat assis devant quelqu'un ne gêne pas ; derrière, on ne le voit plus.
  cache(m, i, tous) { const max = this.jeu.max; return this.devant(i, tous).some((o) => { const x = Math.abs(o.x - m.x), y = o.y - m.y; return m === max ? x < 27 && Math.abs(y) < 44 : o === max || o === this.jeu.lila ? x < 27 && y > -7 && y < 46 : x < 25 && Math.abs(y) < 16; }); }
  placeLibre(m, i, tous) {
    const l = this.jeu.lila, s = this.jeu.salle, b = s.bornes, ok = []; for (const d of [40, 72, 104, 136]) for (const c of [-1, 1]) for (const h of [0, 8, -12, 26]) {
      const x = l.x + d * c, y = l.y + h; if (x < b.x0 + 14 || x > b.x1 - 14 || y < b.y0 + 8 || y > b.y1 - 5 || s.solides.some((o) => x > o.x - 10 && x < o.x + o.l + 10 && y > o.y - 9 && y < o.y + o.h + 9)) continue;
      const pris = this.devant(i, tous).some((o) => { const p = o.cible || o; return Math.abs(p.x - x) < 30 && Math.abs(p.y - y) < (i && o !== l ? 20 : 44); }); if (!pris) ok.push({ x, y, c: Math.hypot(x - m.x, y - m.y) + Math.abs(h) }); }
    return ok.sort((p, q) => p.c - q.c)[0] || null;
  }
  // La direction ne change que si le mouvement est net, pour ne pas hésiter entre deux images.
  tourne(m, dt) {
    const k = 1 - Math.exp(-9 * dt), l = this.jeu.lila; m.lx = (m.lx || 0) + (m.vx - (m.lx || 0)) * k; m.ly = (m.ly || 0) + (m.vy - (m.ly || 0)) * k; m.fige = Math.max(0, (m.fige || 0) - dt);
    if (m.marche !== (m.allure > (m.marche ? 10 : 24))) { m.hesite = (m.hesite || 0) + dt; if (m.hesite > 0.09) { m.marche = !m.marche; m.hesite = 0; } } else m.hesite = 0; m.assis = m.marche ? 0 : (m.assis || 0) + dt; let d = m.dir;
    if (m.marche) { const x = Math.abs(m.lx), y = Math.abs(m.ly), h = m.dir === 'gauche' || m.dir === 'droite'; if (x + y > 20) d = x > y * (h ? 0.6 : 1.6) ? (m.lx > 0 ? 'droite' : 'gauche') : m.ly > 0 ? 'bas' : 'haut'; } else if (m.assis > 0.35) { if (Math.abs(l.x - m.x) > 18) d = l.x > m.x ? 'droite' : 'gauche'; else if (Math.abs(l.x - m.x) < 8) d = 'bas'; }
    if (d !== m.dir && !m.fige) { m.dir = d; m.fige = 0.28; } if (m.dir === 'droite') m.face = 1; else if (m.dir === 'gauche') m.face = -1;
  }
  // Qui passe devant qui : l'ordre ne s'inverse qu'à partir de quelques pixels, donc plus de clignotement.
  classe() {
    const l = this.jeu.lila, oy = this.jeu.salle.oy, vus = [[l, 100 + l.y - oy]];
    for (const m of this.membres) { m.ordre ??= new Map(); let p = 100 + m.y - oy; for (const [o, po] of vus) { const e = m.y - o.y; let av = m.ordre.get(o) ?? e > 0; if (e > 4) av = true; else if (e < -4) av = false; m.ordre.set(o, av); p = av ? Math.max(p, po + 0.2) : Math.min(p, po - 0.2); } vus.push([m, p]); m.profondeur(p); }
  }
}
