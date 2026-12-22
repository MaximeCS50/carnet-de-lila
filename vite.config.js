import { defineConfig } from 'vite';
// base './' : le jeu marche quel que soit le nom du dépôt GitHub.
export default defineConfig({ base: './', build: { chunkSizeWarningLimit: 2500 }, server: { port: 5173 } });
