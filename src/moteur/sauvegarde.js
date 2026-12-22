// Sauvegarde automatique dans le téléphone, au début de chaque étage.
const CLE = 'carnet-de-lila-1';
const vide = () => ({ etage: 0, objets: [], vus: [], souvenirs: [], max: 0, fini: false, muet: false });
export const partie = vide();
export function charge() { try { Object.assign(partie, vide(), JSON.parse(localStorage.getItem(CLE) || '{}')); } catch { /* stockage indisponible : on joue sans */ } return partie; }
export function sauve() { try { localStorage.setItem(CLE, JSON.stringify(partie)); } catch { /* idem */ } }
// Les moments d'histoire déjà vus restent passables, même dans une nouvelle partie.
export function nouvelle() { const { vus, muet, fini } = partie; Object.assign(partie, vide(), { vus, muet, fini }); sauve(); }
export const enCours = () => partie.etage > 0;
export function vu(id) { if (!partie.vus.includes(id)) { partie.vus.push(id); sauve(); } }
