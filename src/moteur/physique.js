// Collisions simples : cercles contre rectangles et bords de salle.
export function deplace(e, dt, salle, vole = false) {
  e.x += e.vx * dt; e.y += e.vy * dt; let touche = false; const b = salle.bornes, r = e.r;
  if (!vole) for (const o of salle.solides) {
    const nx = Math.max(o.x, Math.min(e.x, o.x + o.l)), ny = Math.max(o.y, Math.min(e.y, o.y + o.h)), dx = e.x - nx, dy = e.y - ny, d2 = dx * dx + dy * dy;
    if (d2 >= r * r) continue; touche = true;
    if (d2 > 0.001) { const d = Math.sqrt(d2), k = (r - d) / d; e.x += dx * k; e.y += dy * k; }
    else { const g = e.x - o.x, dr = o.x + o.l - e.x, h = e.y - o.y, ba = o.y + o.h - e.y, m = Math.min(g, dr, h, ba); if (m === g) e.x = o.x - r; else if (m === dr) e.x = o.x + o.l + r; else if (m === h) e.y = o.y - r; else e.y = o.y + o.h + r; }
  }
  e.murX = 0; e.murY = 0;
  if (e.x < b.x0 + r) { e.x = b.x0 + r; e.murX = -1; } else if (e.x > b.x1 - r) { e.x = b.x1 - r; e.murX = 1; }
  if (e.y < b.y0 + r * 0.8) { e.y = b.y0 + r * 0.8; e.murY = -1; } else if (e.y > b.y1 - 3) { e.y = b.y1 - 3; e.murY = 1; }
  return touche || e.murX !== 0 || e.murY !== 0;
}
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const vers = (a, b) => { const d = dist(a, b) || 1; return { x: (b.x - a.x) / d, y: (b.y - a.y) / d, d }; };
// Ce qui arrête un tir : les murs de meubles hauts (avec un peu de tolérance sur les bords) et ce qui se casse. Les meubles bas laissent tout passer.
export const arreteTir = (salle, x, y) => salle.solides.find((o) => { if (o.bas) return false; const m = !o.obstacle ? 1 : o.obstacle.pv ? 2 : -4; return x > o.x - m && x < o.x + o.l + m && y > o.y - m && y < o.y + o.h + m; });
