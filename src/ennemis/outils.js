// Gestes communs à plusieurs ennemis des étages 3 et 4.
import { vers } from '../moteur/physique.js';
// Avance par petits bonds. o : { v vitesse, duree du bond, pause entre deux, arrive(e) à l'atterrissage, haut, hasard }
export function saute(e, dt, l, { v, duree, pause, arrive, haut = 18, hasard = 0.8, repos = 0, enLair = 1 }) {
  if (e.saut > 0) { e.saut -= dt; const k = 1 - e.saut / duree; e.z = Math.sin(Math.PI * Math.min(1, k)) * haut; e.image = enLair; e.ey = 1.1; e.ex = 0.93; if (e.saut <= 0) { e.vx = e.vy = 0; e.z = 0; e.pause = pause * (0.7 + Math.random() * 0.6); e.ex = 1.18; e.ey = 0.82; arrive?.(e); } return; }
  e.image = repos; e.ex += (1 - e.ex) * dt * 10; e.ey += (1 - e.ey) * dt * 10; e.pause = (e.pause ?? 0.6) - dt; if (e.pause < 0.16) e.ey = 0.86;
  if (e.pause <= 0) { const d = vers(e, l), a = Math.atan2(d.y, d.x) + (Math.random() - 0.5) * hasard; e.vx = Math.cos(a) * v; e.vy = Math.sin(a) * v; e.saut = duree; e.face = e.vx > 0 ? 1 : -1; }
}
// Tirs en cercle, en éventail vers une cible, ou droit devant.
export const enCercle = (e, n, b, o, r = 9) => { for (let i = 0; i < n; i++) { const a = b + (i / n) * 6.283; e.jeu.tirs.mechant(e.x + Math.cos(a) * r, e.y + Math.sin(a) * r * 0.8, Math.cos(a), Math.sin(a), typeof o === 'function' ? o(i) : o); } };
export function eventail(e, l, n, ecart, o) { const a0 = Math.atan2(l.y - e.y, l.x - e.x), r = []; for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * ecart; r.push(e.jeu.tirs.mechant(e.x + Math.cos(a) * 10, e.y + Math.sin(a) * 8, Math.cos(a), Math.sin(a), typeof o === 'function' ? o(i) : o)); } return r; }
// Tourne autour de Lila en gardant ses distances (d0), à la vitesse v.
export function rode(e, l, v, d0 = 120) { const d = vers(e, l); if (!e.sens || e.murX || e.murY || (e.colle && Math.random() < 0.2)) e.sens = -(e.sens || (Math.random() < 0.5 ? 1 : -1)); const k = d.d > d0 + 25 ? 0.9 : d.d < d0 - 25 ? -0.8 : 0; e.vx = (d.x * k - d.y * e.sens * 0.8) * v; e.vy = (d.y * k + d.x * e.sens * 0.8) * v; e.face = d.x > 0 ? 1 : -1; return d; }
// Garde un point dans la salle.
export const dedans = (s, x, y, m = 14) => [Math.max(s.bornes.x0 + m, Math.min(s.bornes.x1 - m, x)), Math.max(s.bornes.y0 + m, Math.min(s.bornes.y1 - 5, y))];
// Des petits qui sortent d'un ennemi vaincu.
export const seDivise = (e, type, n, ecart = 14) => { for (let i = 0; i < n; i++) { const d = i - (n - 1) / 2, [x, y] = dedans(e.jeu.salle, e.x + d * ecart, e.y + (i % 2 ? 6 : 0)), p = new e.constructor(e.jeu, type, x, y, 0.35); p.kx = d * 90; p.ky = -40; e.jeu.salle.ennemis.push(p); } };
