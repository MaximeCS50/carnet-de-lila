// Planche des propositions de tête pour Max adulte (hors du jeu, dans suivi/). Usage : node outils/planche-max-adulte.mjs
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Toile } from './dessin/toile.mjs';
import { tete, corps, QUI } from './dessin/personnages.mjs';
import { ADULTES, teteAdulte } from './dessin/max-adulte.mjs';
import { centre, ecris } from './dessin/police.mjs';
const LG = 416, HG = 80, noms = [0, ...Object.keys(ADULTES)], t = new Toile(LG, HG * noms.length + 4), M = QUI['max-adulte'], L = QUI['lila-adulte'];
const pose = (x, y, c, h) => { t.peint(t.forme().ovale(x + 24, y + 59, 13, 3), '#1a102833'); t.colle(c, x, y + 33); t.colle(h, x, y); };
t.rect(0, 0, t.l, t.h, '#efe6da');
noms.forEach((n, i) => { const y = 4 + i * HG, h = (d, e) => (+n ? teteAdulte(n, d, e) : tete(M, d, e)); t.rect(4, y, LG - 8, HG - 4, i ? (i % 2 ? '#cfdbe0' : '#d9cfe0') : '#d8d2c4');
  ecris(t, +n ? ADULTES[n].nom : 'Aujourd\'hui', 10, y + 3, '#7a6a68'); if (+n) centre(t, String(n), 18, y + 32, '#3a2434', 2);
  [['bas', 'normal', 0], ['cote', 'normal', 0], ['cote', 'joie', 1], ['haut', 'normal', 0]].forEach(([d, e, p], j) => pose(34 + j * 52, y + 11, corps(M, d, p), h(d, e)));
  pose(262, y + 11, corps(M, 'cote', 3), h('cote', 'bisou')); pose(312, y + 11, corps(L, 'cote', 1), tete(L, 'cote', 'joie')); pose(360, y + 11, corps(L, 'bas', 0), tete(L, 'bas', 'normal')); });
const g = new Toile(t.l * 3, t.h * 3); g.colle(t, 0, 0, 3); writeFileSync(join(dirname(fileURLToPath(import.meta.url)), '../../suivi/max-adulte-5-maquettes.png'), g.png());
