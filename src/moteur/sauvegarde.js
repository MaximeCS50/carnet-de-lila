// Sauvegarde automatique dans le téléphone, au début de chaque étage.
import { OBJETS } from './objets.js';
// Raccourci d'essai : « ?etage=6 » à la fin de l'adresse du jeu ouvre directement ce chapitre (de 1 à 6).
// Il a sa propre sauvegarde : la vraie partie n'est ni lue ni modifiée.
export const essai = +(new URLSearchParams(globalThis.location?.search).get('etage')?.match(/^[1-6]$/)?.[0] ?? 0);
const CLE = essai ? 'carnet-de-lila-essai' : 'carnet-de-lila-1';
// En essai, on part avec deux objets par chapitre sauté, comme si on les avait trouvés en route.
const poches = () => Array.from({ length: Math.max(0, essai - 1) }, (_, i) => Object.keys(OBJETS).filter((o) => !OBJETS[o].special && (OBJETS[o].etage ?? 1) === i + 1).slice(0, 2)).flat();
const vide = () => ({ etage: 0, objets: [], vus: [], souvenirs: [], max: 0, fini: false, victoire: 0, muet: false, invaders: [] }); // victoire : 1, le tout dernier boss est battu ; 2, on est rentrés dans le salon. Ainsi la fin se reprend là où on l'a laissée
export const partie = vide();
// Un objet retiré du jeu disparaît aussi des vieilles sauvegardes.
export function charge() { try { Object.assign(partie, vide(), JSON.parse(localStorage.getItem(CLE) || '{}')); } catch { /* stockage indisponible : on joue sans */ } partie.objets = partie.objets.filter((o) => OBJETS[o]); return partie; }
export function sauve() { try { localStorage.setItem(CLE, JSON.stringify(partie)); } catch { /* idem */ } }
// Les moments d'histoire déjà vus restent passables, même dans une nouvelle partie. Les mosaïques flashées restent aussi dans l'album.
export function nouvelle() { const { vus, muet, invaders } = partie; Object.assign(partie, vide(), { vus, muet, invaders, etage: essai || 1, objets: poches() }); sauve(); }
export const enCours = () => partie.etage > 0;
export function vu(id) { if (!partie.vus.includes(id)) { partie.vus.push(id); sauve(); } }
