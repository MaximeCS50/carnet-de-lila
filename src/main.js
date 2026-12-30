// Démarrage : charge les images, règle l'écran, lance l'écran-titre.
import Phaser from 'phaser';
import { ECH } from './moteur/reglages.js';
import { mesure, suitEcran, vue } from './moteur/ecran.js';
import { charge, decoupe, manquants, suit } from './moteur/images.js';
import * as sauvegarde from './moteur/sauvegarde.js';
import { initCommandes, cmd } from './interface/commandes.js';
import { reveille } from './audio/moteur-son.js';
import { resteAllume, allume } from './moteur/veille.js';
import { Titre } from './interface/titre.js';
import { Interface } from './interface/interface.js';
import { Jeu } from './moteur/jeu.js';
import { Fin } from './etages/fin.js';

class Demarrage extends Phaser.Scene {
  constructor() { super('Demarrage'); }
  preload() { const b = document.getElementById('barre'), patience = () => document.getElementById('mot')?.removeAttribute('hidden'); suit(this, (p) => { b.style.width = `${p * 100}%`; }); setTimeout(patience, 9000); charge(this); }
  create() {
    // Réseau capricieux : on redemande ce qui manque, encore et encore. Chaque planche porte des dizaines de dessins : le jeu attend qu'elles soient toutes là.
    const manque = manquants(this), n = this.essais = (this.essais || 0) + 1;
    if (manque.length) { setTimeout(() => { charge(this, manque); this.load.once('complete', () => this.create()); this.load.start(); }, Math.min(4000, 500 * n)); return; } // une minuterie du téléphone, pas celle du jeu : elle marche même si l'affichage ralentit
    decoupe(this); document.getElementById('attente')?.remove(); const s = import.meta.env.DEV && new URLSearchParams(location.search).get('scene'); this.scene.start(s || 'Titre');
  }
}
sauvegarde.charge(); mesure();
const jeu = new Phaser.Game({ type: Phaser.AUTO, parent: 'jeu', width: vue.l * ECH, height: vue.h * ECH, backgroundColor: '#140c1c', pixelArt: true, antialias: false, banner: false, audio: { noAudio: true }, loader: { maxParallelDownloads: 32 }, input: { mouse: false, touch: false, keyboard: false }, scale: { mode: Phaser.Scale.NONE }, fps: { smoothStep: true }, render: { powerPreference: 'high-performance' }, scene: [Demarrage, Titre, Jeu, Interface, Fin] });
suitEcran(jeu); jeu.events.once('ready', () => initCommandes(jeu.canvas, () => { reveille(); resteAllume(); }));
// Longue pause : le téléphone reprend parfois sa mémoire graphique. Phaser remet alors tout en place ; s'il n'y arrive pas en quatre secondes, on rouvre la page (la partie reprend au chapitre en cours).
jeu.events.on('contextlost', () => { let n = 0; const t = setInterval(() => { if (!jeu.renderer.contextLost) clearInterval(t); else if (!document.hidden && ++n > 3) { clearInterval(t); location.reload(); } }, 1000); });
if (import.meta.env.DEV) Object.assign(window, { jeu, vue, cmd, allume, partie: sauvegarde.partie });
