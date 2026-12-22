// Fabrique la planche des modèles de Max (hors du jeu, dans suivi/). Usage : node outils/planche-max.mjs
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Toile } from './dessin/toile.mjs';
import { tete, corps, QUI } from './dessin/personnages.mjs';
import { MODELES } from './dessin/max.mjs';
import { centre } from './dessin/police.mjs';
const LC = 104, t = new Toile(LC * 5 + 8, 176); t.rect(0, 0, t.l, t.h, '#efe6da');
const met = (q, d, e, p, x, y) => { t.peint(t.forme().ovale(x + 24, y + 59, 13, 3), '#1a102833'); t.colle(corps(q, d, p), x, y + 33); t.colle(tete(q, d, e), x, y); };
for (let n = 1; n < 6; n++) { const x = 4 + (n - 1) * LC, q = { qui: 'max', ado: true, modele: n }; t.rect(x + 3, 4, LC - 6, 168, n % 2 ? '#d9cfe0' : '#cfdbe0'); centre(t, String(n), x + LC / 2, 9, '#3a2434', 2); met(q, 'bas', 'normal', 0, x + 4, 30); met(q, 'cote', 'joie', 1, x + 52, 30); met(q, 'haut', 'normal', 0, x + 4, 92); met(QUI['lila-ado'], 'bas', 'joie', 0, x + 52, 92); centre(t, MODELES[n].nom.split(',')[0], x + LC / 2, 159, '#3a2434'); }
const g = new Toile(t.l * 4, t.h * 4); g.colle(t, 0, 0, 4); writeFileSync(join(dirname(fileURLToPath(import.meta.url)), '../../suivi/modeles-max.png'), g.png());
