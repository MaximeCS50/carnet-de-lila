// Sauvegarde automatique dans le téléphone, au début de chaque étage.
import { OBJETS } from './objets.js';
const CLE = 'carnet-de-lila-1';
const vide = () => ({ etage: 0, objets: [], vus: [], souvenirs: [], max: 0, fini: false, muet: false, invaders: [] });
export const partie = vide();
// Un objet retiré du jeu disparaît aussi des vieilles sauvegardes.
export function charge() { try { Object.assign(partie, vide(), JSON.parse(localStorage.getItem(CLE) || '{}')); } catch { /* stockage indisponible : on joue sans */ } partie.objets = partie.objets.filter((o) => OBJETS[o]); return partie; }
export function sauve() { try { localStorage.setItem(CLE, JSON.stringify(partie)); } catch { /* idem */ } }
// Les moments d'histoire déjà vus restent passables, même dans une nouvelle partie. Les mosaïques flashées restent aussi dans l'album.
export function nouvelle() { const { vus, muet, fini, invaders } = partie; Object.assign(partie, vide(), { vus, muet, fini, invaders }); sauve(); }
export const enCours = () => partie.etage > 0;
export function vu(id) { if (!partie.vus.includes(id)) { partie.vus.push(id); sauve(); } }
