// Met le jeu en ligne sur GitHub Pages. Usage : npm run publier (depuis la branche main, tout enregistré).
// Ordre : compiler, ranger dist/ dans la branche gh-pages, contrôler (fichiers, historique, dist, toutes les
// branches), puis seulement envoyer. Si le contrôle refuse, rien ne part. « --essai » s'arrête avant l'envoi.
import { execFileSync } from 'node:child_process';
import { rmSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..'), essai = process.argv.includes('--essai');
const lance = (cmd, args, env = {}) => execFileSync(cmd, args, { cwd: racine, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, ...env } }).trim();
const git = (...a) => lance('git', a), existe = (ref) => { try { return execFileSync('git', ['rev-parse', '--verify', '-q', ref], { cwd: racine, encoding: 'utf8' }).trim(); } catch { return null; } };
const arrete = (m) => { console.error(`❌ ${m}`); process.exit(1); };

if (git('branch', '--show-current') !== 'main') arrete('Il faut être sur la branche main.');
if (git('status', '--porcelain')) arrete("Des changements ne sont pas enregistrés : faire un commit d'abord.");
lance('npm', ['run', 'build']); writeFileSync(join(racine, 'dist/.nojekyll'), '');
const avant = existe('refs/heads/gh-pages'), index = join(git('rev-parse', '--absolute-git-dir'), 'index-publication');
rmSync(index, { force: true });
const env = { GIT_INDEX_FILE: index }, dist = join(racine, 'dist');
lance('git', ['--work-tree', dist, 'add', '-A', '-f', '.'], env); const arbre = lance('git', ['write-tree'], env); rmSync(index, { force: true });
if (!avant || git('rev-parse', `${avant}^{tree}`) !== arbre) git('update-ref', 'refs/heads/gh-pages', git('commit-tree', arbre, ...(avant ? ['-p', avant] : []), '-m', `Mise en ligne de ${git('rev-parse', '--short', 'main')}`));
try { console.log(lance('npm', ['run', 'verifier'])); } catch (e) {
  console.error(e.stdout || ''); avant ? git('update-ref', 'refs/heads/gh-pages', avant) : git('update-ref', '-d', 'refs/heads/gh-pages'); arrete('Contrôle refusé : rien n’est envoyé.');
}
if (essai) console.log('Essai terminé : rien n’a été envoyé.');
else { git('push', 'origin', 'main', 'gh-pages'); console.log('✅ Envoyé. Le site se met à jour en une à deux minutes.'); }
