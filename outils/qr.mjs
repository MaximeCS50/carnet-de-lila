// Fabrique le QR code à imprimer. Usage : npm run qr
// Deux images dans le dossier « qr-code », à côté de « jeu » (jamais en ligne) :
//   qr-code.png : le code tout simple ; carte-a-imprimer.png : une carte postale (148 x 105 mm) dessinée par nos scripts.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32 } from 'node:zlib';
import QR from 'qrcode';
import { Toile } from './dessin/toile.mjs';
import { ecris, largeur } from './dessin/police.mjs';
import { QUI, tete, corps } from './dessin/personnages.mjs';
import { chat } from './dessin/essais-personnages.mjs';
import { titre } from './dessin/titre.mjs';

const ADRESSE = 'https://maximecs50.github.io/carnet-de-lila/';
const code = QR.create(ADRESSE, { errorCorrectionLevel: 'Q' }).modules, N = code.size, NOIR = '#241428', BLANC = '#fffdf6';
// Le code, avec sa marge blanche obligatoire de 4 carrés tout autour.
const dessine = (t, x, y, k, noir, blanc) => { t.rect(x, y, (N + 8) * k, (N + 8) * k, blanc); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (code.get(j, i)) t.rect(x + (i + 4) * k, y + (j + 4) * k, k, k, noir); return t; };
// Texte avec un contour sombre, pour rester lisible sur le décor.
const ecrit = (t, s, cx, y, c, k = 1) => { const x = Math.round(cx - (largeur(s) * k) / 2); for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1], [0, 2], [1, 2], [-1, 2]]) ecris(t, s, x + a, y + b, '#1a1028', k); ecris(t, s, x, y, c, k); };
const COEUR = ['.oo.oo.', 'ooooooo', 'ooooooo', '.ooooo.', '..ooo..', '...o...'], coeur = (t, x, y, c, k = 1) => COEUR.forEach((l, j) => [...l].forEach((o, i) => { if (o === 'o') t.rect(x + i * k, y + j * k, k, k, c); }));
const debout = (t, qui, x, y, e) => { t.peint(t.forme().ovale(x, y - 1, 17, 5), '#0c081466'); t.colle(corps(QUI[qui], 'bas', 0), x - 24, y - 26); t.colle(tete(QUI[qui], 'bas', e), x - 24, y - 59); };

function carte() {
  const L = 350, H = 248, t = new Toile(L, H), fond = titre(), X = 548, Y = 32; for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) t.px(x, y, fond.lit(x + X, y + Y));
  for (let y = 0; y < H; y++) for (let x = 172; x < L; x++) t.px(x, y, `#140c24${Math.round(Math.min(1, (x - 172) / 26) * 120).toString(16).padStart(2, '0')}`); // le côté droit s'assombrit derrière le code
  // La feuille du carnet, avec le code au milieu
  const k = 4, c = (N + 8) * k, x = L - c - 12, y = 52; t.rect(x - 3, y + 3, c + 10, c + 8, '#0c081488').rect(x - 6, y - 6, c + 12, c + 12, NOIR).rect(x - 5, y - 5, c + 10, c + 10, '#e8506a').rect(x - 3, y - 3, c + 6, c + 6, BLANC); dessine(t, x, y, k, NOIR, BLANC);
  for (const [a, b] of [[x - 9, y - 9], [x + c - 5, y - 9], [x - 9, y + c - 3], [x + c - 5, y + c - 3]]) { for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) coeur(t, a + i, b + j, NOIR, 2); coeur(t, a, b, '#ff7a90', 2); t.rect(a + 3, b + 2, 2, 2, '#ffd0d8'); }
  const m = x + c / 2; ecrit(t, 'The Binding of Lilo', m, 9, '#ffe0a0', 2); ecrit(t, 'Un jeu rien que pour toi', m, 32, '#ffc8d0'); ecrit(t, "Vise avec l'appareil photo,", m, y + c + 8, '#fff6e6'); ecrit(t, 'puis tourne ton téléphone.', m, y + c + 19, '#fff6e6');
  // Nous deux, et les chats
  t.colle(chat('minette'), 12, 206); debout(t, 'lila-adulte', 64, 236, 'joie'); debout(t, 'max-adulte', 103, 236, 'normal'); /* son chignon cache la boule du poteau */ t.colle(chat('curry'), 126, 208, 1, true); for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) coeur(t, 76 + i, 158 + j, NOIR, 2); coeur(t, 76, 158, '#ff7a90', 2); coeur(t, 90, 146, '#ffc0cc'); coeur(t, 69, 143, '#ffc0cc'); return t;
}

// Note dans l'image sa taille sur le papier : 300 points par pouce, pour s'imprimer à la bonne dimension.
const papier = (png) => { const d = Buffer.alloc(21); d.writeUInt32BE(9, 0); d.write('pHYs', 4); d.writeUInt32BE(11811, 8); d.writeUInt32BE(11811, 12); d[16] = 1; d.writeUInt32BE(crc32(d.subarray(4, 17)), 17); return Buffer.concat([png.subarray(0, 33), d, png.subarray(33)]); };
const dossier = join(dirname(fileURLToPath(import.meta.url)), '../../qr-code'), agrandi = (t, k) => new Toile(t.l * k, t.h * k).colle(t, 0, 0, k); mkdirSync(dossier, { recursive: true });
writeFileSync(join(dossier, 'qr-code.png'), papier(dessine(new Toile((N + 8) * 40, (N + 8) * 40), 0, 0, 40, '#000000', '#ffffff').png()));
writeFileSync(join(dossier, 'carte-a-imprimer.png'), papier(agrandi(carte(), 5).png()));
console.log(`QR code vers ${ADRESSE}\nImages dans : ${dossier}`);
