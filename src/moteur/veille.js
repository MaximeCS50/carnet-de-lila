// Empêche le téléphone de se mettre en veille pendant une longue scène.
// Le navigateur prête un « verrou d'écran » (iPhone : iOS 16.4 et plus). Il le reprend dès qu'on quitte la page : on le redemande au retour, et à chaque toucher s'il manque.
// S'il refuse (batterie faible, vieux téléphone), rien de grave : les dialogues attendent un toucher, et la partie est sauvegardée.
let verrou = null, demande = false;
export async function resteAllume() {
  if (verrou || demande || document.hidden || !navigator.wakeLock) return; demande = true;
  try { const v = verrou = await navigator.wakeLock.request('screen'); v.addEventListener('release', () => { if (verrou === v) verrou = null; }); } catch { /* refusé : on réessaiera au prochain toucher */ } demande = false;
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) resteAllume(); });
export const allume = () => !!verrou;
