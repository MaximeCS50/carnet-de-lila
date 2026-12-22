// Dessine toutes les images du jeu. Usage : npm run dessin
// Le travail est partagé entre plusieurs cœurs de l'ordinateur : trois à quatre fois plus rapide.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { planches } from './dessin/planches.mjs';

export const empreinte = (b) => createHash('sha256').update(b).digest('hex');
const ici = fileURLToPath(import.meta.url), BRAS = 'dessin-du-carnet';

// Un « bras » dessine sa part et renvoie les fichiers PNG déjà prêts.
if (!isMainThread && workerData?.role === BRAS) {
  const { planches: p, polices } = planches(workerData.part); parentPort.postMessage({ images: Object.entries(p).map(([nom, q]) => [nom, q.l, q.h, q.n, q.toile.png()]), polices: workerData.part[0] ? [] : polices.map((q) => [q.nom, q.toile.png(), q.xml]) });
}

async function dessine() {
  const n = Math.max(1, Math.min(6, availableParallelism() - 2)), parts = await Promise.all(Array.from({ length: n }, (_, k) => new Promise((ok, non) => { const w = new Worker(ici, { workerData: { role: BRAS, part: [k, n] } }); w.once('message', ok); w.once('error', non); })));
  return { images: parts.flatMap((p) => p.images).sort((a, b) => (a[0] < b[0] ? -1 : 1)), polices: parts.flatMap((p) => p.polices) };
}

// Nom du fichier -> contenu PNG, entièrement calculé en mémoire.
export async function toutesLesImages(tout) { const { images, polices } = tout || (await dessine()); return new Map([...images.map((i) => [`${i[0]}.png`, Buffer.from(i[4])]), ...polices.map((p) => [`${p[0]}.png`, Buffer.from(p[1])])]); }

if (isMainThread && process.argv[1] === ici) {
  const dossier = dirname(ici), sortie = join(dossier, '../public/images'), registre = join(dossier, 'images-autorisees.json'), connues = existsSync(registre) ? JSON.parse(readFileSync(registre, 'utf8')) : {}, tout = await dessine(), images = await toutesLesImages(tout);
  rmSync(sortie, { recursive: true, force: true }); mkdirSync(sortie, { recursive: true });
  for (const [nom, png] of images) { writeFileSync(join(sortie, nom), png); connues[empreinte(png)] = nom; }
  for (const [nom, , xml] of tout.polices) writeFileSync(join(sortie, `${nom}.xml`), xml);
  writeFileSync(join(dossier, '../src/moteur/images.json'), JSON.stringify(Object.fromEntries(tout.images.map(([nom, l, h, k]) => [nom, [l, h, k]])), null, 0).replaceAll('],', '],\n') + '\n');
  writeFileSync(registre, JSON.stringify(connues, null, 1) + '\n');
  console.log(`${images.size} images dessinées.`);
}
