// Dessine toutes les images du jeu, rangées sur quelques grandes planches. Usage : npm run dessin
// « npm run dessin -- --detail » écrit aussi chaque dessin à part dans apercu/, pour le regarder (jamais publié).
// Le travail est partagé entre plusieurs cœurs de l'ordinateur : trois à quatre fois plus rapide.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { deflate } from 'node:zlib';
import { planches } from './dessin/planches.mjs';
import { enToile, range } from './dessin/rangement.mjs';

export const empreinte = (b) => createHash('sha256').update(b).digest('hex');
const ici = fileURLToPath(import.meta.url), BRAS = 'dessin-du-carnet', serre = promisify(deflate);

// Un « bras » dessine sa part et renvoie les pixels.
if (!isMainThread && workerData?.role === BRAS) {
  const { planches: p, polices } = planches(workerData.part); parentPort.postMessage({ dessins: Object.entries(p).map(([nom, q]) => ({ nom, l: q.l, h: q.h, n: q.n, d: q.toile.d })), polices: workerData.part[0] ? [] : polices.map((q) => [q.nom, q.toile.png(), q.xml]) });
}

async function dessine() {
  const n = Math.max(1, Math.min(6, availableParallelism() - 2)), parts = await Promise.all(Array.from({ length: n }, (_, k) => new Promise((ok, non) => { const w = new Worker(ici, { workerData: { role: BRAS, part: [k, n] } }); w.once('message', ok); w.once('error', non); })));
  const dessins = parts.flatMap((p) => p.dessins).sort((a, b) => (a.nom < b.nom ? -1 : 1)), { toiles, places } = range(dessins);
  return { dessins, places, fichiers: await Promise.all(Object.entries(toiles).map(async ([nom, t]) => [nom, t.png(await serre(t.brut(), { level: 9 }))])), polices: parts.flatMap((p) => p.polices) };
}

// Nom du fichier -> contenu PNG, entièrement calculé en mémoire.
export async function toutesLesImages(tout) { const { fichiers, polices } = tout || (await dessine()); return new Map([...fichiers.map(([nom, png]) => [`${nom}.png`, png]), ...polices.map((p) => [`${p[0]}.png`, Buffer.from(p[1])])]); }

if (isMainThread && process.argv[1] === ici) {
  const dossier = dirname(ici), sortie = join(dossier, '../public/images'), registre = join(dossier, 'images-autorisees.json'), connues = existsSync(registre) ? JSON.parse(readFileSync(registre, 'utf8')) : {}, tout = await dessine(), images = await toutesLesImages(tout);
  rmSync(sortie, { recursive: true, force: true }); mkdirSync(sortie, { recursive: true });
  for (const [nom, png] of images) { writeFileSync(join(sortie, nom), png); connues[empreinte(png)] = nom; }
  for (const [nom, , xml] of tout.polices) writeFileSync(join(sortie, `${nom}.xml`), xml);
  // Pour le jeu : les fichiers à charger avec leur poids, puis la place de chaque dessin sur sa planche. L'icône ne sert qu'à la page web.
  writeFileSync(join(dossier, '../src/moteur/images.json'), JSON.stringify({ fichiers: Object.fromEntries(tout.fichiers.filter(([nom]) => nom !== 'icone').map(([nom, png]) => [nom, png.length])), dessins: tout.places }).replaceAll(/(],|},)/g, '$1\n') + '\n');
  writeFileSync(registre, JSON.stringify(connues, null, 1) + '\n');
  if (process.argv.includes('--detail')) { const la = join(dossier, '../apercu'); mkdirSync(la, { recursive: true }); for (const q of tout.dessins) writeFileSync(join(la, `${q.nom}.png`), enToile(q).png()); }
  console.log(`${tout.dessins.length + tout.polices.length} images dessinées, rangées dans ${images.size} fichiers.`);
}
