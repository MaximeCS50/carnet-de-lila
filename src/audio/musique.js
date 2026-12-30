// Joue les partitions en boucle, avec un fondu quand on change de morceau.
import { au, note, souffle } from './moteur-son.js';
import { PARTITIONS } from './partitions.js';
const NOTES = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const frequence = (n) => 440 * 2 ** ((NOTES[n.slice(0, -1)] + (+n.slice(-1) + 1) * 12 - 69) / 12);
let voulu = null, joue = null, calme = false;

const JOUE = {
  basse: (f, t, d, s) => note({ f, t, d: Math.min(d, 0.2), v: 0.34, onde: 'triangle', sortie: s }) || note({ f, t, d: 0.13, v: 0.07, onde: 'quart', filtre: 700, sortie: s }),
  bassedouce: (f, t, d, s) => note({ f, t, d: d * 0.95, v: 0.22, onde: 'triangle', attaque: 0.05, sortie: s }),
  arpege: (f, t, d, s) => note({ f, t, d: 0.15, v: 0.055, onde: 'huit', filtre: 2400, sortie: s }),
  chant: (f, t, d, s) => { note({ f, t, d: d * 0.96, v: 0.085, onde: 'quart', vibre: true, tenu: true, filtre: 3000, sortie: s }); note({ f, t: t + 0.19, d: d * 0.8, v: 0.022, onde: 'quart', filtre: 1500, sortie: s }); },
  clochette: (f, t, d, s) => { note({ f, t, d: 0.9, v: 0.1, onde: 'sine', sortie: s }); note({ f: f * 3, t, d: 0.22, v: 0.02, onde: 'sine', sortie: s }); note({ f, t: t + 0.3, d: 0.7, v: 0.03, onde: 'sine', sortie: s }); },
  nappe: (f, t, d, s) => { note({ f, t, d, v: 0.032, onde: 'sawtooth', attaque: 0.5, tenu: true, filtre: 720, sortie: s }); note({ f: f * 1.004, t, d, v: 0.03, onde: 'sawtooth', attaque: 0.6, tenu: true, filtre: 620, sortie: s }); },
};
const FRAPPE = { g: (t, s) => note({ f: 135, f2: 42, t, d: 0.15, v: 0.42, onde: 'sine', sortie: s }), c: (t, s) => { souffle({ f: 1900, t, d: 0.11, v: 0.16, q: 0.7, sortie: s }); note({ f: 210, f2: 120, t, d: 0.07, v: 0.12, onde: 'triangle', sortie: s }); }, h: (t, s) => souffle({ f: 8000, t, d: 0.03, v: 0.05, type: 'highpass', sortie: s }), s: (t, s) => { for (const [f, v] of [[4100, 0.022], [5300, 0.016], [6700, 0.01]]) note({ f, t, d: 0.07, v, onde: 'sine', sortie: s }); souffle({ f: 9000, t, d: 0.05, v: 0.03, type: 'highpass', sortie: s }); } }; // s : les grelots du traîneau

function prepare(nom) { // transforme les chaînes en une liste d'événements par pas
  const p = PARTITIONS[nom]; if (p.pas) return p; p.n = Math.max(...p.pistes.map((x) => x.mesures.length)) * 16; p.pas = Array.from({ length: p.n }, () => []);
  for (const pi of p.pistes) { const s = Array.from({ length: p.n / 16 }, (_, i) => pi.mesures[i % pi.mesures.length]).join(' ').split(' '); s.forEach((x, i) => { if (x === '.' || x === '-') return; let d = 1; while (s[i + d] === '-') d++; p.pas[i].push([pi.son, x, d]); }); } return p;
}
export function musique(nom) { if (nom === voulu) return; voulu = nom; }
export function apaise(oui) { calme = oui; if (joue?.tambour) joue.tambour.gain.setTargetAtTime(oui ? 0.12 : 1, au.c.currentTime, 0.4); }
setInterval(() => {
  if (!au.c || au.c.state !== 'running') return; const { c } = au;
  if (joue?.nom !== voulu) { if (joue) { const g = joue.g; g.gain.setTargetAtTime(0, c.currentTime, 0.18); setTimeout(() => g.disconnect(), 3000); } if (!voulu) { joue = null; return; } const g = c.createGain(), tambour = c.createGain(); g.connect(au.musique); tambour.connect(g); tambour.gain.value = calme ? 0.12 : 1; joue = { nom: voulu, p: prepare(voulu), i: 0, t: c.currentTime + 0.12, g, tambour }; }
  if (!joue) return; const { p } = joue, pas = 15 / p.tempo; if (joue.t < c.currentTime - 0.3) joue.t = c.currentTime + 0.05;
  while (joue.t < c.currentTime + 0.22) { const dec = joue.t - c.currentTime + (joue.i % 2 ? pas * p.balance : 0), t = Math.max(0, dec); for (const [s, x, d] of p.pas[joue.i]) if (s === 'tambour') FRAPPE[x](t, joue.tambour); else JOUE[s](frequence(x), t, d * pas, joue.g); joue.t += pas; joue.i = (joue.i + 1) % p.n; }
}, 60);
