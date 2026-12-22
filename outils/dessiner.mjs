// Dessine toutes les images du jeu. Usage : npm run dessin
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { planches } from './dessin/planches.mjs';

export const empreinte = (b) => createHash('sha256').update(b).digest('hex');
const tout = planches();

// Nom du fichier -> contenu PNG, entièrement calculé en mémoire.
export function toutesLesImages() {
  const m = new Map();
  for (const [nom, p] of Object.entries(tout.planches)) m.set(`${nom}.png`, p.toile.png());
  for (const p of tout.polices) m.set(`${p.nom}.png`, p.toile.png());
  return m;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const ici = dirname(fileURLToPath(import.meta.url)), sortie = join(ici, '../public/images'), registre = join(ici, 'images-autorisees.json');
  const connues = existsSync(registre) ? JSON.parse(readFileSync(registre, 'utf8')) : {}, images = toutesLesImages();
  rmSync(sortie, { recursive: true, force: true }); mkdirSync(sortie, { recursive: true });
  for (const [nom, png] of images) { writeFileSync(join(sortie, nom), png); connues[empreinte(png)] = nom; }
  for (const p of tout.polices) writeFileSync(join(sortie, `${p.nom}.xml`), p.xml);
  writeFileSync(join(ici, '../src/moteur/images.json'), JSON.stringify(Object.fromEntries(Object.entries(tout.planches).map(([n, p]) => [n, [p.l, p.h, p.n]])), null, 0).replaceAll('],', '],\n') + '\n');
  writeFileSync(registre, JSON.stringify(connues, null, 1) + '\n');
  console.log(`${images.size} images dessinées.`);
}
