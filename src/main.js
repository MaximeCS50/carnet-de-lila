// Démarrage : charge les images, règle l'écran, lance l'écran-titre.
import Phaser from 'phaser';
import { ECH } from './moteur/reglages.js';
import { mesure, suitEcran, vue } from './moteur/ecran.js';
import { charge } from './moteur/images.js';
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
  create() { document.getElementById('attente').remove(); const s = import.meta.env.DEV && new URLSearchParams(location.search).get('scene'); this.scene.start(s || 'Titre'); }
}
sauvegarde.charge(); mesure();
const jeu = new Phaser.Game({ type: Phaser.AUTO, parent: 'jeu', width: vue.l * ECH, height: vue.h * ECH, backgroundColor: '#140c1c', pixelArt: true, antialias: false, banner: false, audio: { noAudio: true }, input: { mouse: false, touch: false, keyboard: false }, scale: { mode: Phaser.Scale.NONE }, fps: { smoothStep: true }, render: { powerPreference: 'high-performance' }, scene: [Demarrage, Titre, Jeu, Interface, Fin] });
suitEcran(jeu); jeu.events.once('ready', () => initCommandes(jeu.canvas, reveille));
if (import.meta.env.DEV) Object.assign(window, { jeu, vue, cmd, partie: sauvegarde.partie });
