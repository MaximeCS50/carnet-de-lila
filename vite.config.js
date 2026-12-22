import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
// Empreinte des images : elle change dès qu'un dessin change, pour que le téléphone ne garde pas les anciens.
const h = createHash('sha256'); for (const f of readdirSync('public/images').sort()) h.update(f).update(readFileSync(`public/images/${f}`));
// base './' : le jeu marche quel que soit le nom du dépôt GitHub.
export default defineConfig({ base: './', define: { __IMAGES__: JSON.stringify(h.digest('hex').slice(0, 10)) }, build: { chunkSizeWarningLimit: 2500 }, server: { port: 5173 } });
