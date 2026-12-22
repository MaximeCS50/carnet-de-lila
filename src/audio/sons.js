// Tous les bruitages, fabriqués par code. Pour en changer un, modifie sa ligne.
import { au, note, souffle } from './moteur-son.js';
const suite = (fs, pas, o) => fs.forEach((f, i) => note({ f, t: i * pas, d: pas * 1.8, ...o }));
const h = () => 0.94 + Math.random() * 0.12;
const SONS = {
  bisou: () => { const k = h(); note({ f: 520 * k, f2: 1150 * k, d: 0.055, v: 0.11, onde: 'sine' }); souffle({ f: 2600, d: 0.03, v: 0.05, q: 3 }); },
  splash: () => { note({ f: 420 * h(), f2: 170, d: 0.07, v: 0.08, onde: 'triangle' }); souffle({ f: 1500, f2: 500, d: 0.06, v: 0.05 }); },
  rebond: () => note({ f: 300, f2: 620, d: 0.08, v: 0.09, onde: 'triangle' }),
  touche: () => { note({ f: 240 * h(), f2: 95, d: 0.09, v: 0.2, onde: 'square', filtre: 1600 }); souffle({ f: 1900, f2: 700, d: 0.06, v: 0.16 }); },
  pare: () => note({ f: 900 * h(), f2: 780, d: 0.06, v: 0.07, onde: 'square', filtre: 2600 }),
  mort: () => { const k = h(); note({ f: 380 * k, f2: 60, d: 0.2, v: 0.2, onde: 'quart' }); souffle({ f: 2400, f2: 260, d: 0.24, v: 0.24 }); note({ f: 900 * k, f2: 1700 * k, t: 0.05, d: 0.08, v: 0.06, onde: 'sine' }); },
  casse: () => { souffle({ f: 1200, f2: 300, d: 0.18, v: 0.24 }); note({ f: 160, f2: 60, d: 0.12, v: 0.16, onde: 'triangle' }); },
  aie: () => { note({ f: 700, f2: 260, d: 0.2, v: 0.2, onde: 'quart' }); note({ f: 130, f2: 55, d: 0.2, v: 0.26, onde: 'triangle' }); },
  bouclier: () => suite([880, 660], 0.06, { v: 0.12, onde: 'sine' }),
  claque: () => { souffle({ f: 420, f2: 120, d: 0.16, v: 0.42, type: 'lowpass' }); note({ f: 120, f2: 42, d: 0.16, v: 0.4, onde: 'triangle' }); note({ f: 1100, d: 0.03, v: 0.04, onde: 'square', t: 0.03 }); },
  ouvre: () => { souffle({ f: 300, f2: 900, d: 0.2, v: 0.14 }); suite([392, 523, 659], 0.06, { v: 0.09, onde: 'quart' }); },
  ramasse: () => suite([784, 1047, 1319], 0.055, { v: 0.12, onde: 'sine' }),
  cadeau: () => suite([523, 784], 0.07, { v: 0.09, onde: 'triangle' }),
  objet: () => { suite([392, 523, 659, 784], 0.1, { v: 0.13, onde: 'quart' }); suite([523, 659, 1047], 0.01, { t: 0.42, d: 0.7, v: 0.09, onde: 'quart' }); },
  secret: () => suite([659, 622, 494, 349, 330, 523, 659, 1047].reverse(), 0.085, { v: 0.11, onde: 'triangle' }),
  sonnerie: () => { for (let i = 0; i < 14; i++) note({ f: i % 2 ? 1560 : 1240, t: i * 0.06, d: 0.07, v: 0.07, onde: 'square', filtre: 3200 }); },
  prepare: () => note({ f: 150, f2: 420, d: 0.5, v: 0.12, onde: 'sawtooth', filtre: 900 }),
  poing: () => { souffle({ f: 600, f2: 1800, d: 0.16, v: 0.24 }); note({ f: 210, f2: 70, d: 0.16, v: 0.24, onde: 'triangle' }); },
  impact: () => { note({ f: 95, f2: 30, d: 0.5, v: 0.75, onde: 'sine' }); souffle({ f: 700, f2: 90, d: 0.45, v: 0.5, type: 'lowpass' }); note({ f: 60, f2: 34, d: 0.3, v: 0.3, onde: 'square', filtre: 300 }); },
  pfiou: () => { for (let i = 0; i < 2; i++) souffle({ f: 900, f2: 380, t: i * 0.42, d: 0.32, v: 0.12, q: 2 }); },
  crache: () => note({ f: 330, f2: 130, d: 0.1, v: 0.13, onde: 'square', filtre: 1200 }),
  texte: () => note({ f: 640 * h(), d: 0.025, v: 0.035, onde: 'triangle' }), texteLila: () => note({ f: 860 * h(), d: 0.025, v: 0.035, onde: 'triangle' }), texteJC: () => note({ f: 170 * h(), d: 0.04, v: 0.07, onde: 'square', filtre: 900 }),
  bouton: () => suite([523, 784], 0.04, { v: 0.1, onde: 'triangle' }), page: () => souffle({ f: 1200, f2: 3400, d: 0.26, v: 0.14, q: 0.7 }),
  chat: () => { const k = h(); note({ f: 620 * k, f2: 880 * k, d: 0.12, v: 0.09, onde: 'triangle' }); note({ f: 880 * k, f2: 520 * k, t: 0.11, d: 0.24, v: 0.09, onde: 'triangle' }); },
  coeur: () => { for (let i = 0; i < 2; i++) { note({ f: 74, f2: 44, t: i * 0.17, d: 0.15, v: 0.5, onde: 'sine' }); } }, coupDeFoudre: () => { suite([523, 659, 784, 988, 1175, 1568], 0.07, { v: 0.09, onde: 'sine', d: 0.6 }); },
  bossMort: () => { for (let i = 0; i < 6; i++) { souffle({ f: 900, f2: 120, t: i * 0.13, d: 0.24, v: 0.3, type: 'lowpass' }); note({ f: 220 - i * 22, f2: 40, t: i * 0.13, d: 0.2, v: 0.25, onde: 'quart' }); } }, victoire: () => { suite([523, 523, 523, 659, 784, 659, 784, 1047], 0.12, { v: 0.14, onde: 'quart' }); suite([262, 330, 392, 523], 0.24, { v: 0.14, onde: 'triangle' }); },
  // Étage 3
  flash: () => { souffle({ f: 5200, f2: 900, d: 0.16, v: 0.2, type: 'highpass' }); note({ f: 2400, f2: 5200, d: 0.12, v: 0.03, onde: 'sine' }); }, tinte: () => note({ f: 2100 * h(), d: 0.16, v: 0.035, onde: 'sine' }), ploc: () => { note({ f: 260 * h(), f2: 90, d: 0.12, v: 0.18, onde: 'sine' }); souffle({ f: 900, f2: 300, d: 0.12, v: 0.14 }); },
  coincoin: () => { const k = h(); note({ f: 430 * k, f2: 300 * k, d: 0.13, v: 0.14, onde: 'sawtooth', filtre: 1500, q: 5 }); }, bip: () => suite([880, 660, 990], 0.05, { v: 0.07, onde: 'square', filtre: 2600 }), tictac: () => note({ f: Math.random() < 0.5 ? 1900 : 1500, d: 0.03, v: 0.05, onde: 'triangle' }),
  dring: () => { for (let i = 0; i < 18; i++) note({ f: i % 2 ? 2050 : 1720, t: i * 0.045, d: 0.06, v: 0.06, onde: 'square', filtre: 4200 }); }, souffle: () => { souffle({ f: 500, f2: 1100, d: 0.4, v: 0.22, q: 1.4 }); note({ f: 120, f2: 190, d: 0.25, v: 0.12, onde: 'triangle' }); }, onde: () => note({ f: 1300 * h(), f2: 520, d: 0.07, v: 0.045, onde: 'sawtooth', filtre: 2400 }),
  textePigeon: () => note({ f: 300 * h(), f2: 360, d: 0.05, v: 0.07, onde: 'triangle' }), roucoule: () => { for (let i = 0; i < 3; i++) note({ f: 330 - i * 14, f2: 260, t: i * 0.17, d: 0.16, v: 0.13, onde: 'triangle', vibre: true }); },
  annonce: () => { suite([659, 523, 784], 0.2, { v: 0.09, onde: 'sine', d: 0.7 }); suite([1318, 1046, 1568], 0.2, { v: 0.02, onde: 'sine', d: 0.4 }); }, signal: () => { for (let i = 0; i < 6; i++) { note({ f: i % 2 ? 740 : 988, t: i * 0.24, d: 0.2, v: 0.12, onde: 'square', filtre: 2400 }); note({ f: i % 2 ? 1480 : 1976, t: i * 0.24, d: 0.12, v: 0.03, onde: 'sine' }); } },
  train: () => { for (const f of [233, 277, 349]) note({ f, d: 0.7, v: 0.06, onde: 'sawtooth', filtre: 1500, tenu: true }); souffle({ f: 260, f2: 900, d: 1.9, v: 0.34, type: 'lowpass' }); for (let i = 0; i < 9; i++) for (const d of [0, 0.07]) note({ f: 92, f2: 50, t: 0.15 + i * 0.2 + d, d: 0.07, v: 0.2, onde: 'triangle' }); }, sifflet: () => { note({ f: 2350, d: 0.6, v: 0.1, onde: 'sine', vibre: true, tenu: true }); for (let i = 0; i < 14; i++) note({ f: 2480, t: i * 0.042, d: 0.03, v: 0.05, onde: 'square', filtre: 5200 }); }, freins: () => { note({ f: 2600, f2: 900, d: 1.5, v: 0.035, onde: 'sawtooth', filtre: 3800 }); souffle({ f: 700, f2: 200, t: 1.3, d: 0.8, v: 0.24, type: 'highpass' }); },
  perdu: () => suite([494, 440, 392, 330], 0.2, { v: 0.13, onde: 'triangle' }),
};
const dernier = {};
export function son(nom) { if (!au.c || au.c.state !== 'running') return; const t = au.c.currentTime; if (t - (dernier[nom] ?? -1) < 0.03) return; dernier[nom] = t; SONS[nom]?.(); }
