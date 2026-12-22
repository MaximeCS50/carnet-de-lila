// Fabrique la planche de choix. Usage : node essais-planche.mjs <fichier de sortie>
import { writeFileSync } from 'node:fs';
import { Toile, hasard } from './toile.mjs';
import { centre, ecris } from './police.mjs';
import { lila, max, jc, chat } from './essais-personnages.mjs';

const t = new Toile(1500, 1370), al = hasard(3);
t.rect(0, 0, 1500, 1370, '#231a2b');
const carte = (x, y, l, h, titre, sous) => {
  t.rect(x, y, l, h, '#120c18'); t.rect(x + 4, y + 4, l - 8, h - 8, '#3a2c46'); t.rect(x + 4, y + h - 74, l - 8, 70, '#2b2036');
  centre(t, titre, x + l / 2, y + h - 62, '#ffe9c9', 3); centre(t, sous, x + l / 2, y + h - 30, '#c7a9c9', 2);
};
const ombre = (cx, cy, rx, ry) => t.peint(t.forme().ovale(cx, cy, rx, ry), '#0d081288');
centre(t, 'Le Carnet de Lila : qui choisis-tu ?', 750, 26, '#ffd9a0', 5);
const TL = [['LILA 1', 'robe à fleurs, yeux brillants'], ['LILA 2', 'cheveux longs, yeux naturels'], ['LILA 3', 'chignon, yeux de cave']];
const TM = [['MAX 1', 't-shirt noir, petit chignon'], ['MAX 2', 't-shirt crème, regard calme'], ['MAX 3', 'sweat d’ado, cheveux lâchés']];
for (let i = 0; i < 3; i++) {
  const x = 24 + i * 326;
  carte(x, 90, 310, 430, ...TL[i]); ombre(x + 155, 438, 66, 8); t.colle(lila(i + 1), x + 11, 102 - 24, 6);
  carte(x, 540, 310, 430, ...TM[i]); ombre(x + 155, 888, 66, 8); t.colle(max(i + 1), x + 11, 552 - 24, 6);
}
carte(1002, 90, 474, 880, 'JC', 'le boss de l’étage 1'); ombre(1239, 690, 170, 18); t.colle(jc(), 1015, 290, 4);
// Scène à la taille du jeu
const s = new Toile(484, 122);
for (let y = 0; y < 122; y++) for (let x = 0; x < 484; x++) {
  const b = y < 30, j = b ? y % 10 === 0 || (x + (((y / 10) | 0) % 2) * 12) % 24 === 0 : (y - 30) % 23 === 0 || (x + (((y - 30) / 23) | 0) * 17) % 34 === 0;
  s.px(x, y, b ? (j ? '#2a1c2c' : y % 10 === 1 ? '#6d4a58' : '#543848') : j ? '#5a3f3d' : (y - 30) % 23 === 1 ? '#8d6a58' : '#7a5a4c');
}
for (let i = 0; i < 260; i++) s.px(al() * 484, 32 + al() * 90, al() < 0.5 ? '#6a4c42' : '#8f6d5b');
s.rect(0, 30, 484, 3, '#2a1c2c88');
const pose = (sp, x, y) => { s.peint(s.forme().ovale(x + sp.l / 2, y + sp.h - 2, sp.l * 0.3, 3), '#2a182488'); s.colle(sp, x, y - 0); };
[1, 2, 3].forEach((n, i) => { pose(lila(n), 4 + i * 96, 44); pose(max(n), 48 + i * 96, 46); });
pose(chat('minette'), 294, 78); pose(chat('curry'), 330, 78); s.colle(jc(), 368, 10);
[[46, 36], [142, 38]].forEach(([x, y]) => { s.texte(x, y, ['.KK.KK.', 'KRRKRRK', 'KRWRRRK', 'KRRRRRK', '.KRRRK.', '..KRK..', '...K...'], { K: '#4a1020', R: '#f0506a', W: '#fff' }); });
t.rect(18, 990, 1464, 372, '#120c18'); t.colle(s, 24, 993, 3);
writeFileSync(process.argv[2], t.png());
