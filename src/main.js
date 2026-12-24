// Démarrage : charge les images, règle l'écran, lance l'écran-titre.
import Phaser from 'phaser';
import { ECH } from './moteur/reglages.js';
import { mesure, suitEcran, vue } from './moteur/ecran.js';
import { charge, manquantes } from './moteur/images.js';
import * as sauvegarde from './moteur/sauvegarde.js';
import { initCommandes, cmd } from './interface/commandes.js';
import { reveille } from './audio/moteur-son.js';
import { Titre } from './interface/titre.js';
import { Interface } from './interface/interface.js';
import { Jeu } from './moteur/jeu.js';
import { Fin } from './etages/fin.js';

class Demarrage extends Phaser.Scene {
  constructor() { super('Demarrage'); }
  preload() { const b = document.getElementById('barre'); this.load.on('progress', (p) => { b.style.width = `${p * 100}%`; }); charge(this); }
  create() {
    // Réseau capricieux : on redemande ce qui manque, encore et encore. Sans les polices, le jeu ne peut pas s'ouvrir ; s'il ne manque que quelques images après 30 secondes, on ouvre quand même.
    const manque = manquantes(this), n = this.essais = (this.essais || 0) + 1, grave = manque.length > 5 || manque.some((m) => m.startsWith('police'));
    if (manque.length && (grave || n < 12)) { if (n > 2) document.getElementById('mot')?.removeAttribute('hidden'); this.time.delayedCall(Math.min(4000, 500 * n), () => { charge(this, manque); this.load.once('complete', () => this.create()); this.load.start(); }); return; }
    document.getElementById('attente')?.remove(); const s = import.meta.env.DEV && new URLSearchParams(location.search).get('scene'); this.scene.start(s || 'Titre');
  }
}
sauvegarde.charge(); mesure();
const jeu = new Phaser.Game({ type: Phaser.AUTO, parent: 'jeu', width: vue.l * ECH, height: vue.h * ECH, backgroundColor: '#140c1c', pixelArt: true, antialias: false, banner: false, audio: { noAudio: true }, loader: { maxParallelDownloads: 16 }, input: { mouse: false, touch: false, keyboard: false }, scale: { mode: Phaser.Scale.NONE }, fps: { smoothStep: true }, render: { powerPreference: 'high-performance' }, scene: [Demarrage, Titre, Jeu, Interface, Fin] });
suitEcran(jeu); jeu.events.once('ready', () => initCommandes(jeu.canvas, reveille));
if (import.meta.env.DEV) Object.assign(window, { jeu, vue, cmd, partie: sauvegarde.partie });
