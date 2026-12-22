// Range tous les dessins en planches (images côte à côte) et fabrique la police du jeu.
import { Toile } from './toile.mjs';
import { TOUS, lettre } from './police.mjs';
import { DIRS, EXPR, QUI, tete, corps, caseAcc, accTete, accCorps } from './personnages.mjs';
import { chat } from './essais-personnages.mjs';
import { FONDS } from './decors-livry.mjs';
import { OBSTACLES, socle } from './accessoires-livry.mjs';
import { ENNEMIS, imagesEnnemi } from './ennemis-livry.mjs';
import * as JC from './jc.mjs';
import { FONDS2 } from './decors-paris.mjs';
import { FONDS3 } from './lieux-paris.mjs';
import { OBSTACLES2 } from './accessoires-paris.mjs';
import { ENNEMIS2 } from './ennemis-paris.mjs';
import * as Ju from './jury.mjs';
import * as O from './objets.mjs';
import * as Sc from './scenes.mjs';
import { titre } from './titre.mjs';

const bande = (images) => { const l = Math.max(...images.map((i) => i.l)), h = Math.max(...images.map((i) => i.h)), t = new Toile(l * images.length, h); images.forEach((im, i) => t.colle(im, i * l + ((l - im.l) >> 1), h - im.h)); return { toile: t, l, h, n: images.length }; };
const icone = (f) => { const t = new Toile(30, 30); f(t); return t.contour('#2a1a24'); };

// Police : une image et un fichier XML que Phaser sait lire. bord = contour sombre autour des lettres.
function police(bord) {
  const LG = 512, HC = 15, places = []; let x = 1, y = 0;
  for (const c of TOUS) { const g = lettre(c); if (x + g.l + 3 > LG) { x = 1; y += HC; } places.push([c, g, x, y]); x += g.l + 4; }
  const t = new Toile(LG, y + HC);
  for (const [, g, X, Y] of places) { if (bord) g.pts.forEach(([a, b]) => { for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) t.px(X + a + i, Y + 4 + b + j, '#1e1226'); }); g.pts.forEach(([a, b]) => t.px(X + a, Y + 4 + b, '#ffffff')); }
  const nom = bord ? 'police-bord' : 'police', cars = places.map(([c, g, X, Y]) => `<char id="${c.codePointAt(0)}" x="${X - 1}" y="${Y}" width="${g.l + 2}" height="${HC}" xoffset="-1" yoffset="0" xadvance="${g.l + 1}" page="0" chnl="15"/>`);
  return { nom, toile: t, xml: `<?xml version="1.0"?>\n<font><info face="${nom}" size="15"/><common lineHeight="13" base="11" scaleW="${LG}" scaleH="${t.h}" pages="1"/><pages><page id="0" file="${nom}.png"/></pages><chars count="${cars.length}">\n${cars.join('\n')}\n</chars></font>\n` };
}

export function planches() {
  const p = {}, met = (nom, images) => { p[nom] = bande([images].flat()); };
  for (const [nom, q] of Object.entries(QUI)) { met(`tete-${nom}`, DIRS.flatMap((d) => EXPR.map((e) => tete(q, d, e)))); met(`corps-${nom}`, DIRS.flatMap((d) => [0, 1, 2, 3, 4].map((i) => corps(q, d, i)))); }
  for (const n of Object.keys(accTete)) met(`acc-${n}`, DIRS.flatMap((d) => EXPR.map(() => caseAcc('tete', n, d, 0))));
  for (const n of Object.keys(accCorps)) met(`acc-${n}`, DIRS.flatMap((d) => [0, 1, 2, 3, 4].map((i) => caseAcc('corps', n, d, i))));
  for (const n of ['minette', 'curry']) { met(n, chat(n)); met(`objet-${n}`, chat(n)); }
  for (const [n, f] of Object.entries({ ...FONDS, ...FONDS2, ...FONDS3 })) met(`fond-${n}`, f());
  for (const [n, f] of Object.entries({ ...OBSTACLES, ...OBSTACLES2 })) met(`obs-${n}`, f());
  met('socle', socle());
  for (const [n, e] of Object.entries({ ...ENNEMIS, ...ENNEMIS2 })) met(`en-${n}`, imagesEnnemi(e));
  met('jc-corps', JC.corpsJC()); met('jc-tete', [0, 1, 2, 3, 4].map(JC.teteJC)); met('jc-poing', [JC.poingJC(0), JC.poingJC(1)]); met('jc-manche', JC.mancheJC());
  met('jury', [0, 1, 2].flatMap((n) => [0, 1, 2, 3, 4].map((e) => Ju.examinateur(n, e)))); met('jury-bureau', Ju.bureauJury()); met('jury-tampon', Ju.tampon()); met('jury-marque', Ju.marque()); met('jury-question', [Ju.bulleQuestion(0), Ju.bulleQuestion(1)]); met('copie', O.copie()); met('tirs-paris', O.tirsParis());
  for (const [n, f] of Object.entries(O.OBJETS)) met(`objet-${n}`, icone(f));
  for (const [n, f] of Object.entries(O.SOUVENIRS)) met(n, icone(f));
  for (const [n, f] of Object.entries(O.PICKUPS)) met(`ramasse-${n}`, f());
  met('tirs', O.tirs()); met('tirs-ennemis', O.tirsEnnemis()); met('hud-coeurs', O.hud()); met('particules', O.particules()); met('taches', O.taches()); met('ombre', O.ombreSol()); met('fente', O.fente()); met('page', O.page());
  for (const s of ['haut', 'bas', 'cote']) met(`porte-${s}`, ['normale', 'boss', 'bonus', 'secrete'].flatMap((g) => [O.porte(g, s, false), O.porte(g, s, true)]));
  met('manche', O.manche()); met('pommeau', [O.pommeau(false), O.pommeau(true)]); met('pause', O.boutonPause()); met('carte', O.carte());
  met('fond-salon', Sc.salon(false)); met('fond-salon-noel', Sc.salon(true)); met('titre', titre()); met('motif', Sc.motif()); met('icone', Sc.icone()); met('sapin', Sc.sapin()); met('couple', Sc.couple()); met('cadeaux', Sc.cadeaux()); met('carton', Sc.carton()); met('table', Sc.tableBasse());
  return { planches: p, polices: [police(false), police(true)] };
}
