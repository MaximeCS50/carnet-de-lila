// Contrôle anti-photos, à lancer avant chaque mise en ligne. Au moindre doute, il bloque.
// Il examine : les fichiers suivis par Git, tout l'historique et le dossier compilé dist/.
import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { empreinte, toutesLesImages } from './dessiner.mjs';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..');
const TEXTE = /\.(js|mjs|cjs|css|html|json|md|txt|yml|yaml|svg|webmanifest|xml)$|(^|\/)(\.gitignore|\.nojekyll|LICENSE|pre-push)$/;
const problemes = [];
const refuse = (ou, pourquoi) => problemes.push(`${ou} : ${pourquoi}`);

const dessinees = new Set([...(await toutesLesImages()).values()].map(empreinte));
const registre = join(RACINE, 'outils/images-autorisees.json');
const autorisees = new Set([...dessinees, ...(existsSync(registre) ? Object.keys(JSON.parse(readFileSync(registre, 'utf8'))) : [])]);

const parcours = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n), s = lstatSync(p); return s.isDirectory() ? parcours(p) : [p]; });

// Empreintes des photos et mots privés : seulement comparés ici, jamais écrits dans le jeu.
const PRIVE = join(RACINE, '../prive'), photos = new Set(existsSync(PRIVE) ? parcours(PRIVE).filter((p) => !p.endsWith('.DS_Store')).map((p) => empreinte(readFileSync(p))) : []);
const fMots = join(RACINE, '../suivi/mots-interdits.txt');
const plat = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const mots = existsSync(fMots) ? readFileSync(fMots, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map(plat) : [];

const PNG = Buffer.from([137, 80, 78, 71]);
function examine(ou, nom, b, permises) {
  const h = empreinte(b);
  if (photos.has(h)) return refuse(ou, 'copie exacte d’un fichier de prive/');
  if (b.subarray(0, 4).equals(PNG) || /\.png$/i.test(nom)) { if (!permises.has(h)) refuse(ou, 'image qui ne sort pas de nos scripts de dessin'); return; }
  if (!TEXTE.test(nom)) return refuse(ou, 'type de fichier non autorisé');
  if (b.includes(0)) return refuse(ou, 'contenu binaire caché dans un fichier texte');
  const s = b.toString('utf8');
  if (s.includes('\ufffd') && !nom.endsWith('.js')) return refuse(ou, 'contenu illisible comme du texte');
  for (const m of s.matchAll(/data:(image|video|application)\/[\w.+-]+;base64,([A-Za-z0-9+/=]+)/g)) if (m[2].length > 1500) refuse(ou, 'image intégrée dans le code');
  if (/[A-Za-z0-9+/]{3000,}/.test(s)) refuse(ou, 'très long bloc codé (image cachée possible)');
  if (/<image\b[^>]*href/i.test(s) && nom.endsWith('.svg')) refuse(ou, 'image intégrée dans un SVG');
  const p = plat(s);
  // Le mot trouvé n'est pas affiché, pour ne pas le recopier dans un journal public.
  mots.forEach((m, i) => { if (p.includes(m)) refuse(ou, `contient le mot interdit n° ${i + 1} de suivi/mots-interdits.txt`); });
}

// 1. Les scripts de dessin ne doivent lire aucun fichier.
for (const p of parcours(join(RACINE, 'outils/dessin'))) if (/readFile|createReadStream|\bfetch\(|child_process|prive|sharp|sips|jimp/.test(readFileSync(p, 'utf8'))) refuse(relative(RACINE, p), 'un script de dessin n’a pas le droit de lire un fichier');

// 2. Git : fichiers suivis (tels qu'enregistrés et tels que sur le disque), puis tout l'historique.
const git = (...a) => execFileSync('git', ['-C', RACINE, ...a], { maxBuffer: 1 << 30, stdio: ['ignore', 'pipe', 'pipe'] });
let suivis = 0, objets = 0, compiles = 0;
try {
  if (!existsSync(join(RACINE, '.git'))) throw new Error('pas de dépôt');
  for (const l of git('ls-files', '-s', '-z').toString().split('\0').filter(Boolean)) {
    const [infos, nom] = l.split('\t'), [mode, id] = infos.split(' '); suivis++;
    if (mode === '120000' || mode === '160000') { refuse(nom, 'lien ou sous-dépôt interdit'); continue; }
    examine(nom, nom, git('cat-file', 'blob', id), dessinees);
    if (existsSync(join(RACINE, nom))) examine(`${nom} (disque)`, nom, readFileSync(join(RACINE, nom)), dessinees);
  }
  for (const l of git('rev-list', '--objects', '--all').toString().split('\n')) {
    const i = l.indexOf(' '); if (i < 0 || i === l.length - 1) continue;
    const id = l.slice(0, i), nom = l.slice(i + 1);
    if (git('cat-file', '-t', id).toString().trim() !== 'blob') continue;
    objets++; examine(`historique, ${nom} (${id.slice(0, 7)})`, nom, git('cat-file', 'blob', id), autorisees);
  }
  for (const e of new Set(git('log', '--all', '--format=%ae%n%ce').toString().split('\n').filter(Boolean))) if (!/noreply@|@users\.noreply\.github\.com$/.test(e)) refuse('historique', 'une adresse e-mail personnelle signe un commit');
} catch (e) { refuse('Git', `contrôle impossible (${String(e.message).split('\n')[0]})`); }

// 3. Le dossier compilé.
const DIST = join(RACINE, 'dist');
if (!existsSync(DIST)) refuse('dist/', 'dossier compilé absent, lance d’abord « npm run build »');
else for (const p of parcours(DIST)) { compiles++; if (lstatSync(p).isSymbolicLink()) refuse(relative(RACINE, p), 'lien interdit'); else examine(relative(RACINE, p), p, readFileSync(p), dessinees); }

console.log(`Examinés : ${suivis} fichiers suivis, ${objets} objets de l’historique, ${compiles} fichiers compilés, ${photos.size} photos privées comparées, ${mots.length} mots interdits.`);
if (problemes.length) { console.error(`\n⛔ PUBLICATION BLOQUÉE (${problemes.length})\n- ${[...new Set(problemes)].join('\n- ')}`); process.exit(1); }
console.log('✅ Aucune photo trouvée, publication possible.');
