// Les petits envahisseurs en mosaïque collés dans Paris (étages 2 et 3), à flasher avec le téléphone.
// Tous sont inventés pour ce jeu. Une lettre = un carreau de 2 pixels ; « . » = rien. Où ils sont collés : src/etages/invaders.js.
import { Toile, hasard, melange } from './decor.mjs';
const N = '#2c2438', BL = '#fffaf0';
// Un motif : ses couleurs, puis son dessin ligne par ligne.
export const MOTIFS = {
  rue: [{ R: '#e0405a', S: '#a82848', B: '#4a9ae0', N, C: '#ffd24a' }, `
    ....RRR....
    ..RRRRRRR..
    .SSSSSSSSS.
    ..BBBBBBB..
    .BNNBBBNNB.
    BBNNBBBNNBB
    B.BBBCBBB.B
    B..BBBBB..B
    ..BB...BB..`], // le béret
  quai: [{ R: '#e0405a', W: BL, N, B: '#3a7ac8', Y: '#ffd24a', M: '#8a5a3c' }, `
    .....RRR...
    .....R.....
    ..WWWWWWW..
    ..WNWWWNW..
    ..WWWWWWW..
    BBBBBBBBBBB
    .BYBBYBBYB.
    ..BBBBBBB..
    .B..B.B..B.`], // la péniche
  metro: [{ V: '#2f9a80', W: '#c8f0f8', N, Y: '#ffe08a', K: '#4a4a62' }, `
    ..VVVVVVV..
    .VWWWWWWWV.
    .VWNWWWNWV.
    .VWNWWWNWV.
    .VVVVVVVVV.
    .VYVVNVVYV.
    .VVVVVVVVV.
    .K.K.K.K.K.`], // la rame
  montmartre: [{ N: '#2a2238', Y: '#ffd24a', P: '#ff8aa8', V: '#4a3c64' }, `
    N.....N....
    NN...NN....
    NNNNNNN...N
    NYNNNYN...N
    NNNPNNN..NN
    .NNNNNNNNN.
    ..NNNNNNNN.
    ..NNVNNNNN.
    ..N.N..N.N.`], // le chat noir
  jardin: [{ P: '#ff7aa8', R: '#e0508a', Y: '#ffd24a', N, V: '#4a9a5a' }, `
    ..PP.P.PP..
    .PPPRPRPPP.
    .PRYYYYYRP.
    PPYNYYYNYPP
    .RYYYYYYYR.
    PPYYNNNYYPP
    .PRYYYYYRP.
    ..PPRPRPP..
    ..V..V..V..`], // la fleur
  'saint-michel': [{ R: '#f04a64', C: '#ff9aaa', S: '#c02c50', N }, `
    ..RR...RR..
    .RCRR.RRRR.
    RCRRRRRRRRR
    RRRNRRRNRRR
    RRRNRRRNRRR
    .RRRRRRRRS.
    ..RRRRRSS..
    .R..RRS..R.
    R....R....R`], // le cœur
  universite: [{ N: '#2a3058', B: '#4a5a9a', V: '#9a6ad0', W: BL, K: '#1c1830', Y: '#ffd24a' }, `
    ....BBB....
    ..NNNNNNN..
    NNNNNNNNNNN
    ..NVVVVVN.Y
    .VWWVVVWWVY
    .VWKVVVWKVY
    .VVVVKVVVV.
    ..VVVVVVV..
    .V.V.V.V.V.`], // la diplômée
  cave: [{ Y: '#ffc83c', O: '#e08a24', C: '#fff0a0', N }, `
    ...Y.....Y...
    ...YY...YY...
    Y..YYYYYYY..Y
    YY.YNYYYNY.YY
    YYYYNYYYNYYYY
    OYYYYYCYYYYYO
    OYOYYYYYYYOYO
    O...OYYYO...O
    .....C.C.....`], // la chauve-souris dorée
  champ: [{ O: '#c87840', C: '#ffc888', N, R: '#f04a64' }, `
    .....R.....
    .....C.....
    ....COO....
    ....COO....
    ...CNONO...
    ...CNONO...
    ..CCOOOOO..
    ..CO...OO..
    .CO.....OO.
    CCO.....OOO`], // la tour
  canal: [{ Y: '#ffd23c', O: '#f08a30', N, C: '#fff4b0', B: '#4ab0d8' }, `
    ...YYYY....
    ..YYYYYY...
    ..YYYNYYOO.
    ..YYYNYYOOO
    Y..YYYYY...
    YY.YYYYYY..
    YYYYCCYYYY.
    .YYCCCYYYY.
    ..YYYYYYY..
    BB.BB.BB.BB`], // le canard
  marche: [{ R: '#f0405a', S: '#c02848', V: '#4aa050', N, Y: '#ffe08a' }, `
    ....VVV....
    ..VVVVVVV..
    .RRVRVRVRR.
    RRRRRRRRRRR
    RYRNRRRNRYR
    RRRNRRRNRRS
    .RRRRYRRRS.
    ..RYRRRYS..
    ...RRRSS...
    ..R..R..R..`], // la fraise
  passage: [{ M: '#74606a', A: '#b0704c', C: '#fff0d4', N, Y: '#e8b050' }, `
    .....Y.....
    ..MMMMMMM..
    .MCCCCCCCM.
    .MCNCCCNCM.
    .MCCCCCCCM.
    ..MMMMMMM..
    A.AAYAYAA.A
    AAAAAAAAAAA
    ..AA...AA..
    ..MM...MM..`], // le robot du marchand de jouets
  toits: [{ V: '#7ad06a', N, W: '#d8f4ff', S: '#7a8ab0', G: '#c0cce4', Y: '#ffd24a', R: '#ff6a7a' }, `
    ....WWW....
    ..WWVVVWW..
    ..WNVVVNW..
    ..WVVVVVW..
    .GGGGGGGGG.
    GSYSSRSSYSG
    .SSSSSSSSS.
    ...Y.Y.Y...
    ..Y..Y..Y..`], // la soucoupe
  musee: [{ H: '#6a4234', O: '#e89a3c', P: '#ffd8bc', N, R: '#e0506a', B: '#3a4a8a', J: '#ffb0a0' }, `
    ....HHH....
    ....HHH....
    ..HHHHHHH..
    .HOOHHHOOH.
    .HOOOHOOOH.
    .HPPPPPPPH.
    .HPNPPPNPH.
    .HJNPPPNJH.
    ..PPPRPPP..
    .B.BBBBB.B.
    B..B.B.B..B`], // l'envahisseuse
  magasin: [{ Y: '#ffe08a', O: '#f0a840', N, G: '#8a94a8', C: '#fffae0' }, `
    ...OOOOO...
    ..OYYYYYO..
    ..YNYYYNY..
    .OYNYYYNYO.
    .YYYYNYYYY.
    OYCCCCCCCYO
    .....G.....
    .....G.....
    ...GGGGG...
    ..G..G..G..`], // la lampe
  grenier: [{ B: '#4a9ae0', D: '#2f6ab0', P: '#ff8ab0', S: '#d85a8a', N, R: '#f0405a' }, `
    .....R.R.....
    .....RRR.....
    .BBB..R..PPP.
    BBBBB...PPPPP
    BNBNB...PNPNP
    BBBBD...PPPPS
    .BBDDBPSPPS..
    .B.B.....P.P.
    BB.BB...PP.PP`], // nous deux
};
// Un carreau : un reflet en haut à gauche, un bord plus sombre en bas à droite, et jamais tout à fait la même teinte.
export function invader(nom) {
  const [c, dessin] = MOTIFS[nom], g = dessin.trim().split('\n').map((s) => s.trim()), l = Math.max(...g.map((s) => s.length)), t = new Toile(l * 2 + 2, g.length * 2 + 2), al = hasard(nom.length * 31 + l);
  g.forEach((s, j) => [...s].forEach((q, i) => { if (q === '.') return; if (!c[q]) throw new Error(`Carreau inconnu « ${q} » dans ${nom}`); const k = al(), m = melange(c[q], k < 0.5 ? '#000000' : '#ffffff', Math.abs(k - 0.5) * 0.22), X = 1 + i * 2, Y = 1 + j * 2; t.rect(X, Y, 2, 2, m); t.px(X, Y, melange(m, '#ffffff', 0.3)); t.px(X + 1, Y + 1, melange(m, '#1a1230', 0.24)); }));
  return t.contour('#2a2036');
}
// Le téléphone de Lila : petit dans sa main, puis en grand quand une mosaïque est flashée (l'écran reste vide, le jeu y pose l'image et les points).
export function telephoneMain() { const t = new Toile(12, 18); t.ombre(t.forme().rect(2, 1, 8, 15).rect(1, 2, 10, 13), ['#1c1a30', '#3a3658', '#7a74a0'], { bas: 1, droite: 1 }); t.rect(3, 3, 6, 10, '#8ae0ff'); t.rect(3, 3, 6, 3, '#d8f8ff'); t.rect(5, 14, 2, 1, '#a8a0c8'); return t.contour('#140e22'); }
export function telephone() {
  const L = 126, H = 58, t = new Toile(L, H); t.ombre(t.forme().rect(3, 1, L - 6, H - 2).rect(1, 3, L - 2, H - 6).rect(2, 2, L - 4, H - 4), ['#12101f', '#2c2844', '#6a648c'], { bas: 2, droite: 2, haut: 1, gauche: 1 });
  t.rect(7, 5, L - 18, H - 10, '#141a38'); for (let j = 0; j < H - 10; j++) for (let i = 0; i < L - 18; i++) if ((i + j * 3) % 7 === 0) t.px(7 + i, 5 + j, '#1c2448'); // l'écran
  for (let j = 0; j < 40; j++) for (let i = 0; i < 46; i++) { const r = Math.floor(j / 6), u = (i + (r % 2) * 6) % 12; t.px(11 + i, 9 + j, u === 11 || j % 6 === 5 ? '#a89a8c' : u === 0 || j % 6 === 0 ? '#f0e6d4' : (r * 5 + ((i + (r % 2) * 6) / 12 | 0) * 3) % 7 === 0 ? '#d2c4b0' : '#ded2be'); } // le mur vu par l'appareil
  for (const [x, y, a, b] of [[11, 9, 1, 1], [56, 9, -1, 1], [11, 48, 1, -1], [56, 48, -1, -1]]) { t.rect(a > 0 ? x : x - 6, y, 7, 1, '#ffffff'); t.rect(x, b > 0 ? y : y - 6, 1, 7, '#ffffff'); }
  t.rect(L - 9, H / 2 - 5, 5, 10, '#4a4468'); t.rect(L - 9, H / 2 - 5, 5, 1, '#8a84ac'); return t.contour('#0c0818');
}
// Ce que lance Lila quand elle a flashé toute la ville : de minuscules envahisseurs.
export const tirsInvaders = () => [['#ff5a78', '#ffc0cc'], ['#ff9a3c', '#ffe0a8'], ['#ffd23c', '#fff6b8'], ['#5ad07a', '#c8f8c8'], ['#4ab0f0', '#c8ecff'], ['#b07af0', '#e4d0ff']].map(([c, h]) => { const t = new Toile(20, 18), g = ['..C...C..', '...CCC...', '..CCCCC..', '.CC.C.CC.', 'CCCCCCCCC', 'C.CCCCC.C', 'C.C...C.C', '...C.C...']; g.forEach((s, j) => [...s].forEach((q, i) => { if (q === 'C') t.px(5 + i, 5 + j, j < 3 ? h : c); })); return t.contour('#5a1c34'); });
export const NOMS_INVADERS = Object.keys(MOTIFS);
