// Chargement de toutes les planches et petites aides d'affichage.
import planches from './images.json';
export { planches };
export function charge(scene) {
  const v = `?v=${__IMAGES__}`; // empreinte calculée dans vite.config.js
  scene.load.setPath('images/');
  for (const [nom, [l, h, n]] of Object.entries(planches)) if (n > 1) scene.load.spritesheet(nom, `${nom}.png${v}`, { frameWidth: l, frameHeight: h }); else scene.load.image(nom, `${nom}.png${v}`);
  scene.load.bitmapFont('police', `police.png${v}`, `police.xml${v}`); scene.load.bitmapFont('police-bord', `police-bord.png${v}`, `police-bord.xml${v}`);
}
// Texte en pixels. k = taille (les tiers restent nets : 1, 4/3, 5/3, 2…), largeur = retour à la ligne.
export function texte(scene, x, y, s, { k = 1, teinte = 0xffffff, bord = true, centre = true, largeur = 0 } = {}) {
  const police = bord ? 'police-bord' : 'police', t = scene.add.bitmapText(Math.round(x), Math.round(y), police, largeur ? coupe(scene, s, largeur / k) : s, 15 * k).setTint(teinte);
  if (centre) t.setOrigin(0.5, 0.5).setCenterAlign(); return t;
}
export function mesureTexte(scene, s) { const c = scene.cache.bitmapFont.get('police').data.chars; let n = 0; for (const x of s) n += (c[x.codePointAt(0)] || c[63]).xAdvance; return n; }
export function coupe(scene, s, max) {
  return s.split('\n').map((para) => { const r = []; let l = ''; for (const m of para.split(/ (?![!?:;»])/)) { const e = l ? `${l} ${m}` : m; if (l && mesureTexte(scene, e) > max) { r.push(l); l = m; } else l = e; } r.push(l); return r.join('\n'); }).join('\n');
}
