// Taille de l'écran : 320 pixels de haut, largeur selon le téléphone, marges de l'encoche.
import { ECH, VUE_H, SALLE } from './reglages.js';

export const vue = { l: 640, h: VUE_H, g: 0, d: 0, b: 0 };
export function mesure() {
  const L = Math.max(1, window.innerWidth), H = Math.max(1, window.innerHeight), r = L / H;
  vue.h = VUE_H; vue.l = Math.min(920, Math.round(VUE_H * r));
  if (vue.l < SALLE.L + 6) { vue.l = SALLE.L + 6; vue.h = Math.round(vue.l / r); }
  const s = getComputedStyle(document.getElementById('marges')), k = vue.l / L;
  vue.g = Math.round((parseFloat(s.paddingLeft) || 0) * k); vue.d = Math.round((parseFloat(s.paddingRight) || 0) * k); vue.b = Math.round((parseFloat(s.paddingBottom) || 0) * k);
  return vue;
}
export function suitEcran(jeu) {
  const ajuste = () => {
    mesure();
    if (jeu.scale.width !== vue.l * ECH || jeu.scale.height !== vue.h * ECH) jeu.scale.resize(vue.l * ECH, vue.h * ECH);
    Object.assign(jeu.canvas.style, { width: '100%', height: '100%' });
    jeu.events.emit('ecran');
  };
  let t; const plusTard = () => { clearTimeout(t); t = setTimeout(ajuste, 120); };
  window.addEventListener('resize', plusTard); window.addEventListener('orientationchange', () => setTimeout(ajuste, 350)); window.visualViewport?.addEventListener('resize', plusTard);
  jeu.events.once('ready', ajuste);
}
// Prépare la caméra d'une scène : on travaille ensuite toujours en pixels de jeu.
export function cadre(scene) {
  const c = scene.cameras.main; c.setOrigin(0, 0).setZoom(ECH);
  const f = () => { c.setSize(vue.l * ECH, vue.h * ECH); scene.surEcran?.(); };
  scene.game.events.on('ecran', f); scene.events.once('shutdown', () => scene.game.events.off('ecran', f));
  c.setSize(vue.l * ECH, vue.h * ECH); return c;
}
