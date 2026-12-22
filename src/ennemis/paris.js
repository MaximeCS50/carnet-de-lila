// Étage 2 : les habitants de Paris… pigeons, rats, cafés, baguettes, camemberts et métro bondé.
import { vers, dist } from '../moteur/physique.js';
import { P } from '../moteur/effets.js';
import { son } from '../audio/sons.js';
const saute = (e, dt, l, { v, duree, pause, arrive }) => { // déplacement par petits bonds, partagé par la baguette, le quignon et la tasse
  if (e.saut > 0) { e.saut -= dt; const k = 1 - e.saut / duree; e.z = Math.sin(Math.PI * k) * 18; e.image = 1; e.ey = 1.1; e.ex = 0.93; if (e.saut <= 0) { e.vx = e.vy = 0; e.z = 0; e.pause = pause * (0.7 + Math.random() * 0.6); e.ex = 1.18; e.ey = 0.82; arrive?.(e); } return; }
  e.image = 0; e.ex += (1 - e.ex) * dt * 10; e.ey += (1 - e.ey) * dt * 10; e.pause -= dt; if (e.pause < 0.16) e.ey = 0.86; if (e.pause <= 0) { const d = vers(e, l), a = Math.atan2(d.y, d.x) + (Math.random() - 0.5) * 0.8; e.vx = Math.cos(a) * v; e.vy = Math.sin(a) * v; e.saut = duree; } };
const enCercle = (e, n, b, o) => { for (let i = 0; i < n; i++) { const a = b + (i / n) * 6.283; e.jeu.tirs.mechant(e.x + Math.cos(a) * 9, e.y + Math.sin(a) * 7, Math.cos(a), Math.sin(a), o); } };

export const PARIS = {
  // Le camembert : avance doucement, se tasse, puis lâche son odeur en rond
  camembert: { pv: 27, r: 14, masse: 0.4, sang: [0xf4e4bc, 0xffd868], init: (e) => { e.tir = 1.6 + Math.random(); e.n = 0; },
    maj(e, dt, l) { e.tir -= dt; if (e.tir < 0.6 && e.tir > 0) { e.vx = e.vy = 0; e.image = 1; e.tremble = true; return; } if (e.tir <= 0) { e.tremble = false; e.tir = 3.1; e.renverse = 0.7; e.ey = 0.7; son('crache'); enCercle(e, 6, e.n++ % 2 ? 0.52 : 0, { planche: 'tirs-paris', image: 0, coul: 4, v: 74, portee: 190 }); } e.renverse = Math.max(0, (e.renverse || 0) - dt); e.ey += (1 - e.ey) * dt * 8; e.image = e.renverse > 0 ? 2 : 0; const d = vers(e, l); e.vx = d.x * 26; e.vy = d.y * 26; e.ex = 1 + Math.sin(e.t * 5) * 0.03; } },
  // Le métro bondé : s'aligne, klaxonne, traverse la salle, puis s'essouffle
  rame: { pv: 30, r: 16, masse: 0.25, sang: [0x38a088, 0xececf2], init: (e) => { e.etat = 'suit'; e.repos = 1.2; },
    maj(e, dt, l) { e.repos -= dt; const dx = l.x - e.x, dy = l.y - e.y; e.face = 1;
      if (e.etat === 'suit') { e.image = 0; e.vx = 0; e.vy = Math.abs(dy) > 4 ? Math.sign(dy) * 48 : 0; e.ey = 1 + Math.sin(e.t * 14) * 0.02; if (e.repos < 0 && Math.abs(dy) < 16) { e.etat = 'sonne'; e.repos = 0.75; e.dir = Math.sign(dx) || 1; son('sonnerie'); } }
      else if (e.etat === 'sonne') { e.vx = e.dir * -14; e.vy = 0; e.tremble = true; e.image = 1; if (e.repos <= 0) { e.etat = 'fonce'; e.tremble = false; e.repos = 2; } }
      else if (e.etat === 'fonce') { e.vx = e.dir * 215; e.vy = 0; e.image = 1; if (Math.random() < dt * 24) e.jeu.effets.eclat(e.x - e.dir * 18, e.y, { n: 1, image: P.fumee, teinte: 0xc8c8d8, taille: 0.6, z: 3, v: 20 }); if ((e.colle && e.repos < 1.9) || e.repos <= 0) { e.etat = 'dodo'; e.repos = 1.7; e.ex = 0.8; e.ey = 1.15; son('claque'); e.jeu.effets.secousse(1.6, 120); } }
      else { e.image = 2; e.vx = e.vy = 0; e.ex += (1 - e.ex) * dt * 6; e.ey += (1 - e.ey) * dt * 6; if (e.repos <= 0) { e.etat = 'suit'; e.repos = 1; } } } },
  // Le rat : trottine en rond autour de Lila, renifle, puis file droit sur elle
  rat: { pv: 13, r: 11, sang: [0x7a6672, 0xf09aa4], init: (e) => { e.s = Math.random() < 0.5 ? 1 : -1; e.etat = 'trotte'; e.repos = 1.2 + Math.random() * 1.2; },
    maj(e, dt, l) { const d = vers(e, l); e.repos -= dt; e.tremble = false;
      if (e.etat === 'trotte') { if (e.murX || e.murY || (e.colle && Math.random() < 0.3)) e.s *= -1; const k = d.d > 125 ? 0.9 : d.d < 80 ? -0.7 : 0.1; e.vx = (d.x * k - d.y * e.s) * 78; e.vy = (d.y * k + d.x * e.s) * 78; e.image = 1 + (Math.floor(e.t * 12) % 2); if (e.repos <= 0) { e.etat = 'renifle'; e.repos = 0.6; } }
      else if (e.etat === 'renifle') { e.vx = e.vy = 0; e.image = 3; e.tremble = true; e.dir = d; e.face = d.x > 0 ? 1 : -1; if (e.repos <= 0) { e.etat = 'file'; e.repos = 0.55; son('poing'); } return; }
      else { e.vx = e.dir.x * 190; e.vy = e.dir.y * 190; e.image = 1 + (Math.floor(e.t * 20) % 2); if (e.repos <= 0 || (e.colle && e.repos < 0.45)) { e.etat = 'trotte'; e.repos = 1.7 + Math.random() * 1.2; } }
      if (Math.abs(e.vx) > 6) e.face = e.vx > 0 ? 1 : -1; } },
  // La baguette : sautille, et se casse en deux quignons
  baguette: { pv: 17, r: 12, sang: [0xdc9440, 0xffcf80], init: (e) => { e.pause = 0.4 + Math.random() * 0.5; e.saut = 0; }, maj: (e, dt, l) => saute(e, dt, l, { v: 104, duree: 0.44, pause: 0.7 }),
    meurt(e) { for (const s of [-1, 1]) { const b = e.jeu.salle.bornes, x = Math.max(b.x0 + 12, Math.min(b.x1 - 12, e.x + s * 14)), p = new e.constructor(e.jeu, 'quignon', x, e.y, 0.35); p.kx = s * 90; e.jeu.salle.ennemis.push(p); } } },
  quignon: { pv: 6, r: 8, sang: [0xdc9440, 0xfff4d8], init: (e) => { e.pause = 0.3 + Math.random() * 0.4; e.saut = 0; }, maj: (e, dt, l) => saute(e, dt, l, { v: 98, duree: 0.34, pause: 0.55 }) },
  // Le café renversé : bondit et éclabousse en retombant
  tasse: { pv: 22, r: 13, masse: 0.7, sang: [0x8a5234, 0xf8f0e4], debris: [P.goutte, P.carre], init: (e) => { e.pause = 0.6 + Math.random() * 0.6; e.saut = 0; },
    maj: (e, dt, l) => saute(e, dt, l, { v: 84, duree: 0.52, pause: 1.25, arrive: (t) => { son('crache'); enCercle(t, 4, Math.PI / 4, { planche: 'tirs-paris', image: 1, coul: 5, v: 82, portee: 82 }); } }) },
  // Le pigeon parisien : flâne, te regarde de travers, puis fonce
  pigeon: { pv: 16, r: 12, sang: [0xbcc2d6, 0x747a94], debris: P.papier, init: (e) => { e.etat = 'flane'; e.repos = 0.8 + Math.random(); e.a = Math.random() * 6.28; },
    maj(e, dt, l) { e.repos -= dt; if (e.etat === 'flane') { if (Math.random() < dt * 1.2 || e.colle) e.a = Math.random() * 6.28; const pas = Math.sin(e.t * 9) > -0.2 ? 1 : 0.1; e.vx = Math.cos(e.a) * 40 * pas; e.vy = Math.sin(e.a) * 30 * pas; e.image = 0; e.z = 0; if (e.repos < 0 && dist(e, l) < 165) { e.etat = 'vise'; e.repos = 0.5; } }
      else if (e.etat === 'vise') { e.vx = e.vy = 0; e.image = 1; e.ey = 0.86; const d = vers(e, l); e.dir = d; if (e.repos <= 0) { e.etat = 'vole'; e.repos = 0.8; e.ey = 1; son('poing'); } }
      else { e.image = Math.floor(e.t * 14) % 2 ? 2 : 0; e.z = Math.sin(Math.min(1, (0.8 - e.repos) / 0.8) * Math.PI) * 14; e.vx = e.dir.x * 178; e.vy = e.dir.y * 178; if (e.repos <= 0 || (e.colle && e.repos < 0.6)) { e.etat = 'flane'; e.repos = 1.3 + Math.random(); } }
      if (e.vx) e.face = e.vx > 0 ? 1 : -1; } },
};
