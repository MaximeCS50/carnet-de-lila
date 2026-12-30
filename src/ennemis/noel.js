// Étage 6 : les habitants un peu trop excités de la boule à neige.
// Pour régler un ennemi : pv (résistance), r (taille), et les chiffres de sa fonction « maj ».
import { vers } from '../moteur/physique.js';
import { P } from '../moteur/effets.js';
import { son } from '../audio/sons.js';
import { saute, enCercle, eventail, rode, seDivise, dedans } from './outils.js';
const T = 'tirs-noel';
const crayon = (e) => (e.g ??= e.jeu.add.graphics().setDepth(3.2)).clear();
const range = (e) => { e.g?.destroy(); e.g = null; };
const souple = (e, dt, v = 8) => { e.ex += (1 - e.ex) * dt * v; e.ey += (1 - e.ey) * dt * v; };
const poudre = (e, dx, c = 0xffffff) => e.jeu.effets.eclat(e.x - dx, e.y, { n: 1, image: P.fumee, teinte: c, taille: 0.55, z: 2, v: 18 });
const rond = (e, x, y, k, r = 17) => { const g = crayon(e); g.fillStyle(0xe8304a, 0.12 + k * 0.2).fillEllipse(x, y, r * 2, r * 1.2); g.lineStyle(1.5, 0xe8304a, 0.85).strokeEllipse(x, y, r * 2, r * 1.2); };
// Bande rouge qui annonce une charge.
function annonce(e, x, y, k, l = 230, w = 13) { const n = [-y * w, x * w], X = e.x + x * l, Y = e.y + y * l; crayon(e).fillStyle(0xe8304a, 0.12 + k * 0.22).fillPoints([{ x: e.x + n[0], y: e.y + n[1] }, { x: X + n[0], y: Y + n[1] }, { x: X - n[0], y: Y - n[1] }, { x: e.x - n[0], y: e.y - n[1] }], true); }

export const NOEL = {
  // Le bonhomme de neige : se dandine, puis lance une boule en cloche là où c'est marqué
  bonhomme: { pv: 40, r: 15, masse: 0.35, sang: [0xffffff, 0xbcd8f4], debris: [P.rond, P.fumee], init: (e) => { e.tir = 1.3 + Math.random(); },
    maj(e, dt, l) { e.tir -= dt; souple(e, dt); const d = vers(e, l); e.face = d.x > 0 ? 1 : -1; if (e.tir > 0.55) { e.image = Math.floor(e.t * 4) % 2; const k = d.d > 90 ? 34 : -20; e.vx = d.x * k; e.vy = d.y * k; e.ex = 1 + Math.sin(e.t * 8) * 0.03; e.leve = false; return; } e.vx = e.vy = 0; e.image = 2; e.ey = 1.05; if (!e.leve) { e.leve = true; son('neige'); }
      if (e.tir <= 0) { e.tir = 2.5; e.ex = 1.14; e.ey = 0.86; e.image = 0; son('crache'); for (let i = 0; i < 2; i++) { const [x, y] = dedans(e.jeu.salle, l.x + l.vx * 0.3 * i, l.y + l.vy * 0.3 * i); e.jeu.sol.chute(x, y, { planche: T, image: 0, taille: 1.5, duree: 0.85 + i * 0.3, haut: 62, de: [e.x, e.y, 40], r: 13, tourne: 5, arrive: (X, Y) => { son('neige'); e.jeu.effets.eclat(X, Y, { n: 9, image: [P.rond, P.fumee], teinte: [0xffffff, 0xcfe6fa], z: 4, v: 70, haut: 50 }); } }); } } },
    meurt: (e) => enCercle(e, 5, Math.random(), { planche: T, image: 0, coul: 6, v: 66, portee: 90 }) },
  // Le bonhomme de pain d'épices : court partout, les bras en l'air
  'pain-epice': { pv: 21, r: 11, sang: [0xc87a3c, 0xffffff], debris: [P.carre, P.rond], init: (e) => { e.a = Math.random() * 6; e.fc = 0.3; e.pause = 0; e.saut = 0; },
    maj(e, dt, l) { e.fc -= dt; souple(e, dt); if (e.saut > 0) { saute(e, dt, l, { v: 0, duree: 0.42, pause: 0.5, haut: 26, enLair: 2, arrive: () => { e.fc = 0.9 + Math.random(); son('ploc'); poudre(e, 0); } }); return; } e.image = Math.floor(e.t * 11) % 2; if (e.fc <= 0) { const d = vers(e, l); if (d.d < 105 && Math.random() < 0.7) { e.saut = 0.42; e.vx = d.x * 170; e.vy = d.y * 170; e.image = 2; son('rebond'); return; } e.fc = 0.4 + Math.random() * 0.4; e.a = Math.atan2(d.y, d.x) + (Math.random() - 0.5) * 1.7; } e.vx = Math.cos(e.a) * 88; e.vy = Math.sin(e.a) * 88; if (e.colle) e.fc = 0; e.face = e.vx > 0 ? 1 : -1; } },
  // La boule rouge : échappée du sapin, elle rebondit sur les murs ; elle se casse en deux
  'boule-rouge': { pv: 25, r: 13, masse: 0.8, sang: [0xe8304a, 0xffd24a], debris: [P.etoile, P.carre], init: (e) => { const a = Math.random() * 6.28; e.vx = Math.cos(a) * 80; e.vy = Math.sin(a) * 80; },
    maj(e, dt, l) { roule(e, dt, l, 88); }, meurt: (e) => { son('verre'); seDivise(e, 'petite-boule', 2, 18); } },
  'petite-boule': { image: 'boule-rouge', pv: 10, r: 9, taille: 0.62, sang: [0xe8304a, 0xffd24a], debris: P.etoile, init: (e) => { const a = Math.random() * 6.28; e.vx = Math.cos(a) * 100; e.vy = Math.sin(a) * 100; }, maj: (e, dt, l) => roule(e, dt, l, 112), meurt: () => son('verre') },
  // Le lutin : garde ses distances, montre son paquet, et le lance
  lutin: { pv: 26, r: 12, sang: [0x3aa05c, 0xe8304a], debris: [P.papier, P.carre], init: (e) => { e.tir = 1.2 + Math.random(); },
    maj(e, dt, l) { e.tir -= dt; souple(e, dt); if (e.tir > 0.5) { e.image = Math.floor(e.t * 8) % 2; rode(e, l, 72, 128); return; } e.vx = e.vy = 0; e.image = 2; e.face = l.x > e.x ? 1 : -1; e.ey = 1.06; if (e.tir <= 0) { e.tir = 2.5; e.image = 0; e.ex = 1.12; e.ey = 0.88; son('cadeau'); eventail(e, l, 3, 0.36, { planche: T, image: 1, coul: 10, v: 106, portee: 210, tourne: 6, z: 24 }); } } },
  // Le casse-noisette : au pas… puis il charge, la mâchoire ouverte, et se cogne
  'casse-noisette': { pv: 50, r: 15, masse: 0.2, sang: [0xd83244, 0xffd24a], debris: [P.carre, P.papier], init: (e) => { e.etat = 'marche'; e.repos = 1 + Math.random(); },
    maj(e, dt, l) { e.repos -= dt; souple(e, dt); const d = vers(e, l);
      if (e.etat === 'marche') { e.image = Math.floor(e.t * 5) % 2; e.vx = d.x * 40; e.vy = d.y * 40; e.face = d.x > 0 ? 1 : -1; if (e.repos <= 0 && d.d < 230) { e.etat = 'vise'; e.repos = 0.85; son('casseNoix'); } }
      else if (e.etat === 'vise') { e.vx = e.vy = 0; e.image = Math.floor(e.repos * 9) % 2 ? 2 : 0; e.tremble = true; if (e.repos > 0.22) { e.cx = d.x; e.cy = d.y; } e.face = e.cx > 0 ? 1 : -1; annonce(e, e.cx, e.cy, 1 - e.repos / 0.85); if (e.repos <= 0) { e.etat = 'charge'; e.repos = 1.1; e.tremble = false; range(e); son('poing'); } }
      else if (e.etat === 'charge') { e.image = 2; e.vx = e.cx * 210; e.vy = e.cy * 210; if (Math.random() < dt * 22) poudre(e, e.cx * 16); if ((e.colle && e.repos < 1.02) || e.repos <= 0) { if (e.colle) { son('claque'); e.jeu.effets.secousse(1.8, 140); } e.etat = 'sonne'; e.repos = 1.7; e.ex = 0.86; e.ey = 1.12; } }
      else { e.vx = e.vy = 0; e.image = 3; if (Math.random() < dt * 5) e.jeu.effets.eclat(e.x, e.y, { n: 1, image: P.etoile, teinte: 0xffd24a, z: 48, v: 22, grav: 20 }); if (e.repos <= 0) { e.etat = 'marche'; e.repos = 1.4; } } }, fin: range },
  // Le flocon : tourne sur lui-même, se fige, et éclate en six pointes
  flocon: { pv: 26, r: 13, vole: true, z: 18, sang: [0xffffff, 0x8ad0f8], debris: [P.etoile, P.carre], init: (e) => { e.tir = 1.6 + Math.random(); },
    maj(e, dt, l) { e.tir -= dt; souple(e, dt); e.z = 18 + Math.sin(e.t * 2.4) * 5; e.image = Math.floor(e.t * 4) % 2; if (e.tir > 0.6) { rode(e, l, 56, 118); e.givre = false; return; } e.vx *= 0.88; e.vy *= 0.88; e.tremble = true; if (!e.givre) { e.givre = true; son('givre'); } e.ex = e.ey = 1 + (0.6 - e.tir) * 0.25; if (e.tir <= 0) { e.tremble = false; e.tir = 2.7; e.ex = e.ey = 0.82; son('tinte'); enCercle(e, 6, Math.PI / 6, { planche: T, image: 2, coul: 0, v: 94, portee: 180, z: 20 }); } } },
  // Le pingouin : trottine, puis part en glissade sur le ventre
  pingouin: { pv: 29, r: 12, masse: 0.8, sang: [0x3a4668, 0xffa83c], debris: [P.fumee, P.goutte], init: (e) => { e.etat = 'marche'; e.repos = 0.8 + Math.random(); },
    maj(e, dt, l) { e.repos -= dt; souple(e, dt); const d = vers(e, l);
      if (e.etat === 'marche') { e.vx = d.x * 44; e.vy = d.y * 44; e.image = Math.floor(e.t * 7) % 2; e.face = d.x > 0 ? 1 : -1; if (e.repos <= 0) { e.etat = 'vise'; e.repos = 0.55; son('coincoin'); } }
      else if (e.etat === 'vise') { e.vx = e.vy = 0; e.image = 0; e.ey = 0.88; if (e.repos > 0.15) { e.cx = d.x; e.cy = d.y; } annonce(e, e.cx, e.cy, 1 - e.repos / 0.55, 190, 11); if (e.repos <= 0) { e.etat = 'glisse'; e.repos = 1.5; range(e); e.vx = e.cx * 220; e.vy = e.cy * 220; son('glisse'); } }
      else { e.image = 2; if (ricoche(e, dt)) son('rebond'); const f = Math.exp(-0.9 * dt); e.vx *= f; e.vy *= f; if (Math.abs(e.vx) > 4) e.face = e.vx > 0 ? 1 : -1; if (Math.random() < dt * 20) poudre(e, e.face * 14, 0xd8f0ff); if (e.repos <= 0) { e.etat = 'marche'; e.repos = 1.4 + Math.random(); } } }, fin: range },
  // Le grimoire : bat des pages, puis récite un sort en trois étincelles
  grimoire: { pv: 30, r: 13, vole: true, z: 22, sang: [0x8a4ac0, 0xffe08a], debris: P.papier, init: (e) => { e.tir = 1.4 + Math.random(); e.reste = 0; },
    maj(e, dt, l) { e.tir -= dt; souple(e, dt); e.z = 22 + Math.sin(e.t * 5) * 4; e.face = l.x > e.x ? 1 : -1; if (e.reste > 0) { e.vx *= 0.85; e.vy *= 0.85; e.image = 2; if (e.tir <= 0) { e.tir = 0.26; son('sort'); e.ey = 1.12; eventail(e, l, 1, 0, { planche: T, image: 3, coul: 11, v: 128, portee: 260, tourne: 6, z: 26 }); if (--e.reste <= 0) e.tir = 2.5; } return; } if (e.tir > 0.55) { e.image = Math.floor(e.t * 7) % 2; rode(e, l, 74, 124); return; } e.vx *= 0.88; e.vy *= 0.88; e.image = 2; e.tremble = true; if (Math.random() < dt * 24) e.jeu.effets.eclat(e.x, e.y, { n: 1, image: P.etoile, teinte: [0xd88aff, 0xffe08a], z: 34, v: 30 }); if (e.tir <= 0) { e.tremble = false; e.reste = 3; } } },
  // La bougie volante : flotte au-dessus de Lila et laisse tomber une goutte de feu
  bougie: { pv: 24, r: 11, vole: true, z: 24, sang: [0xfff0d0, 0xffb03c], debris: [P.goutte, P.carre], init: (e) => { e.tir = 1.5 + Math.random(); },
    maj(e, dt, l) { e.tir -= dt; souple(e, dt); e.z = 24 + Math.sin(e.t * 2.2) * 5; const d = vers(e, l), k = Math.sin(e.t * 1.6) * 38; e.vx = d.x * 50 - d.y * k; e.vy = d.y * 50 + d.x * k; e.image = e.tir < 0.55 ? 2 : Math.floor(e.t * 6) % 2; if (e.tir <= 0) { e.tir = 2.1; e.ey = 0.86; son('feu'); const [x, y] = dedans(e.jeu.salle, e.x, e.y); e.jeu.sol.chute(x, y, { planche: T, image: 4, taille: 1.3, duree: 0.5, haut: 1, de: [e.x, e.y, 24], r: 11, arrive: (X, Y) => e.jeu.sol.feu(X, Y, 'flammeche', { vie: 2.2, taille: 1.25 }) }); } } },
  // Le cadeau piégé : a l'air d'un cadeau. Ses yeux brillent… et hop, il bondit
  'cadeau-piege': { pv: 34, r: 14, masse: 0.3, sang: [0xe8304a, 0xffd24a], debris: [P.papier, P.etoile], init: (e) => { e.etat = 'dort'; e.repos = 1 + Math.random(); },
    maj(e, dt, l) { e.repos -= dt; souple(e, dt); const d = vers(e, l);
      if (e.etat === 'dort') { e.vx = e.vy = 0; e.image = e.repos < 0.5 ? 1 : 0; if (e.repos <= 0) { e.etat = 'vise'; e.repos = 0.6; son('papier'); } }
      else if (e.etat === 'vise') { e.image = 1; e.tremble = true; e.ey = 0.86; if (e.repos > 0.18) { const k = Math.min(150, d.d); [e.tx, e.ty] = dedans(e.jeu.salle, e.x + d.x * k, e.y + d.y * k); } rond(e, e.tx, e.ty, 1 - e.repos / 0.6); if (e.repos <= 0) { e.tremble = false; e.etat = 'bond'; e.repos = e.duree = 0.5; e.vx = (e.tx - e.x) / 0.5; e.vy = (e.ty - e.y) / 0.5; e.face = e.vx > 0 ? 1 : -1; son('rebond'); } }
      else if (e.etat === 'bond') { e.image = 2; const k = 1 - e.repos / e.duree; e.z = Math.sin(Math.PI * Math.min(1, k)) * 34; rond(e, e.tx, e.ty, k); if (e.repos <= 0) { range(e); e.z = 0; e.vx = e.vy = 0; e.etat = 'ouvert'; e.repos = 1; e.ex = 1.2; e.ey = 0.8; son('claque'); eventail(e, l, 3, 0.5, { planche: T, image: 5, coul: 4, v: 92, portee: 150, tourne: 7 }); } }
      else { e.vx = e.vy = 0; e.image = 2; if (e.repos <= 0) { e.etat = 'dort'; e.repos = 1.1 + Math.random() * 0.6; } } }, fin: range },
};
// Renvoie la vitesse dans l'autre sens quand l'ennemi vient de toucher un mur ou un meuble.
function ricoche(e, dt) {
  const oui = e.colle; if (oui) { if (e.murX) e.vx = -e.murX * Math.abs(e.vx); if (e.murY) e.vy = -e.murY * Math.abs(e.vy); if (!e.murX && !e.murY) { if (Math.abs(e.x - e.ax) < Math.abs(e.vx) * dt * 0.6) e.vx *= -1; if (Math.abs(e.y - e.ay) < Math.abs(e.vy) * dt * 0.6) e.vy *= -1; } } e.ax = e.x; e.ay = e.y; return oui;
}
// Une boule qui rebondit : elle garde sa vitesse, et se tourne un tout petit peu vers Lila à chaque choc.
function roule(e, dt, l, v) {
  e.attend = (e.attend || 0) - dt; if (ricoche(e, dt) && e.attend <= 0) { e.attend = 0.25; son('tinte'); const d = vers(e, l); e.vx += d.x * 26 + (Math.random() - 0.5) * 30; e.vy += d.y * 26 + (Math.random() - 0.5) * 30; }
  const n = Math.hypot(e.vx, e.vy) || 1; e.vx = (e.vx / n) * v; e.vy = (e.vy / n) * v; e.image = Math.floor(e.t * 6) % 2; e.face = e.vx > 0 ? 1 : -1; e.z = Math.abs(Math.sin(e.t * 6)) * 9; e.ey = e.z < 1.5 ? 0.88 : 1.03; e.ex = e.z < 1.5 ? 1.1 : 0.98;
}
