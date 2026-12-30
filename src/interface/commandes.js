// Commandes : deux joysticks tactiles qui naissent sous le pouce, boutons, et clavier (ZQSD + flèches).
import { vue } from '../moteur/ecran.js';
export const cmd = { dx: 0, dy: 0, tx: 0, ty: 0, tactile: matchMedia('(pointer: coarse)').matches, actif: false, manches: { g: null, d: null }, boutons: [], surTape: null, glisse: null };
const touches = new Set(), doigts = new Map(), RAYON = 34; let tireur = null; // le doigt qui fait glisser un objet (cmd.glisse : { prend, bouge, lache })
export const versJeu = (e) => ({ x: (e.clientX / window.innerWidth) * vue.l, y: (e.clientY / window.innerHeight) * vue.h });
export function bouton(scene, x, y, l, h, action) { const b = { scene, x, y, l, h, action }; cmd.boutons.push(b); const ote = () => { b.mort = true; cmd.boutons = cmd.boutons.filter((o) => o !== b); }; scene.events.once('shutdown', ote); b.ote = ote; return b; }

export function initCommandes(canvas, premierGeste) {
  const bas = (e) => {
    e.preventDefault(); premierGeste(); if (e.pointerType === 'touch') cmd.tactile = true; const p = versJeu(e);
    const b = cmd.boutons.findLast((o) => p.x > o.x - 6 && p.x < o.x + o.l + 6 && p.y > o.y - 6 && p.y < o.y + o.h + 6);
    if (b) { b.action(); return; }
    if (cmd.surTape) { cmd.surTape(p); return; }
    if (cmd.glisse) { if (tireur === null) { tireur = e.pointerId; cmd.glisse.prend(p); } return; }
    if (!cmd.tactile) return; const c = p.x < vue.l / 2 ? 'g' : 'd'; if (cmd.manches[c]) return;
    const m = { ox: p.x, oy: p.y, x: p.x, y: p.y, c }; cmd.manches[c] = m; doigts.set(e.pointerId, m);
  };
  const bouge = (e) => { if (e.pointerId === tireur) { e.preventDefault(); cmd.glisse?.bouge(versJeu(e)); return; } const m = doigts.get(e.pointerId); if (!m) return; e.preventDefault(); const p = versJeu(e); m.x = p.x; m.y = p.y; const d = Math.hypot(p.x - m.ox, p.y - m.oy), max = RAYON * 1.35; if (d > max) { m.ox += (p.x - m.ox) * (1 - max / d); m.oy += (p.y - m.oy) * (1 - max / d); } };
  const haut = (e) => { if (e.pointerId === tireur) { tireur = null; if (e.type === 'pointerup') cmd.glisse?.bouge(versJeu(e)); cmd.glisse?.lache(); return; } const m = doigts.get(e.pointerId); if (m) { cmd.manches[m.c] = null; doigts.delete(e.pointerId); } };
  const o = { passive: false }; canvas.addEventListener('pointerdown', bas, o); window.addEventListener('pointermove', bouge, o); window.addEventListener('pointerup', haut); window.addEventListener('pointercancel', haut);
  for (const t of ['touchstart', 'touchmove', 'gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(t, (e) => e.preventDefault(), o);
  window.addEventListener('keydown', (e) => { premierGeste(); if (/^(Arrow|Space|Key|Enter|Escape)/.test(e.code) && !e.metaKey && !e.ctrlKey) e.preventDefault(); if (e.metaKey || e.ctrlKey) return; if (!e.repeat) { if (cmd.surTape && ['Space', 'Enter'].includes(e.code)) cmd.surTape(); if (['Escape', 'KeyP'].includes(e.code)) cmd.surPause?.(); } touches.add(e.code); });
  window.addEventListener('keyup', (e) => touches.delete(e.code)); window.addEventListener('blur', relache);
}
export function relache() { if (tireur !== null) { tireur = null; cmd.glisse?.lache(); } touches.clear(); doigts.clear(); cmd.manches.g = cmd.manches.d = null; cmd.dx = cmd.dy = cmd.tx = cmd.ty = 0; }
const axe = (moins, plus) => (touches.has(plus) ? 1 : 0) - (touches.has(moins) ? 1 : 0);
// Les touches sont repérées par leur place : ZQSD sur un clavier français.
export function lisCommandes() {
  let x = axe('KeyA', 'KeyD'), y = axe('KeyW', 'KeyS'); const n = Math.hypot(x, y); if (n > 1) { x /= n; y /= n; }
  const g = cmd.manches.g; if (g) { const dx = g.x - g.ox, dy = g.y - g.oy, d = Math.hypot(dx, dy); if (d > 4) { const f = Math.min(1, (d - 2) / (RAYON * 0.72)); x = (dx / d) * f; y = (dy / d) * f; } }
  cmd.dx = x; cmd.dy = y;
  let a = axe('ArrowLeft', 'ArrowRight'), b = axe('ArrowUp', 'ArrowDown'); if (a) b = 0;
  const d = cmd.manches.d; if (d) { const dx = d.x - d.ox, dy = d.y - d.oy; if (Math.hypot(dx, dy) > 8) { const hor = Math.abs(dx) > Math.abs(dy) * (cmd.tx ? 0.8 : 1.25); a = hor ? Math.sign(dx) : 0; b = hor ? 0 : Math.sign(dy); } }
  cmd.tx = a; cmd.ty = b; return cmd;
}
