// Chargement des images et petites aides d'affichage.
// Les images arrivent rangées sur quelques grandes planches (outils/dessin/rangement.mjs), puis chaque dessin retrouve son nom.
import { fichiers, dessins } from './images.json';
const POLICES = ['police', 'police-bord'], POIDS = Object.values(fichiers).reduce((n, p) => n + p, 0);
// noms : ne redemander que ces fichiers-là (voir « manquants »).
export function charge(scene, noms) {
  const v = `?v=${__IMAGES__}`, veut = (n) => !noms || noms.includes(n); // empreinte calculée dans vite.config.js
  scene.load.setPath('images/');
  for (const f of Object.keys(fichiers)) if (veut(f)) scene.load.image(f, `${f}.png${v}`);
  for (const p of POLICES) if (veut(p)) { if (scene.textures.exists(p)) scene.textures.remove(p); scene.load.bitmapFont(p, `${p}.png${v}`, `${p}.xml${v}`); }
}
// Avancement du chargement, de 0 à 1, selon le poids de ce qui est arrivé.
export function suit(scene, montre) { const vu = {}; scene.load.on('fileprogress', (f, p) => { if (!fichiers[f.key]) return; vu[f.key] = Math.max(vu[f.key] || 0, p); montre(Object.entries(vu).reduce((n, [k, q]) => n + fichiers[k] * q, 0) / POIDS); }); }
// Ce qui n'est pas arrivé (réseau capricieux) : on le redemande avant d'ouvrir le jeu.
export const manquants = (scene) => [...Object.keys(fichiers).filter((n) => !scene.textures.exists(n)), ...POLICES.filter((n) => !scene.cache.bitmapFont.exists(n))];
// Découpe les planches : tous les dessins d'une planche partagent la même image dans la mémoire du téléphone.
// On leur prête la « source » de la planche. Ne pas en créer une par dessin : Phaser renverrait chaque fois la planche entière à la puce graphique (8 Go en tout, le navigateur plante).
export function decoupe({ textures }) {
  for (const [nom, [l, h, n, planche, x, y, ligne]] of Object.entries(dessins)) {
    const t = textures.create(nom, []); t.source.push(textures.get(planche).source[0]);
    for (let i = 0; i < n; i++) t.add(n > 1 ? i : '__BASE', 0, x + (i % ligne) * (l + 2), y + Math.floor(i / ligne) * (h + 2), l, h);
  }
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
