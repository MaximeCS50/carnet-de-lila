// Le ring du Rajadamnern : une affiche, une case cochée par erreur, et deux rounds contre une famille de geckos.
import { Cine } from '../../moteur/cinematique.js';
import { creeEnnemi } from '../../ennemis/base.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique, apaise } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { partie } from '../../moteur/sauvegarde.js';
const T = TEXTES.ring;
// Les adversaires de chaque round : leur place sur le ring.
const ROUNDS = [[[110, 150], [404, 150]], [[90, 140], [424, 140], [257, 128]]];

export const ring = {
  fond: 'ring', sansNord: true,
  entre(s, jeu) {
    if (s.data.fait) return; s.data.nettoyee = false; s.fermePortes(true); musique('sarama'); apaise(true); new Cine(jeu, 'ring').joue(async (c) => {
      const l = jeu.lila, m = jeu.max; son('foule'); c.camera(s.ox + 257, s.oy + 120, 1.15, 1.2); await c.attendre(0.6); await c.dire(T.avant); c.camera(l.x, l.y - 30, 1.5, 0.7); if (m) { m.pantin.regarde('haut'); await c.dire(T.lila, 'lila-adulte'); await c.dire(T.max, 'max-adulte'); } son('clocheRing'); await c.attendre(0.3);
    }).then(() => { apaise(false); round(s, jeu, 0); });
  },
  maj(s, jeu) { if (!s.combat || s.ennemis.length) return; s.combat = false; if (s.numero < ROUNDS.length - 1) { son('clocheRing'); son('foule'); jeu.effets.mot(jeu.lila.x, jeu.lila.y - 66, '♥', 0xff9aa8); jeu.lila.soigne(1); jeu.time.delayedCall(1700, () => { if (jeu.salle === s) round(s, jeu, s.numero + 1); }); } else gagne(s, jeu); },
};
function round(s, jeu, n) {
  s.numero = n; jeu.ui.versus(...T.manches[n]); son('clocheRing'); jeu.time.delayedCall(900, () => { if (jeu.salle !== s) return; for (const [x, y] of ROUNDS[n]) s.ennemis.push(creeEnnemi(jeu, 'gecko', s.ox + x, s.oy + y, 0.8 + Math.random() * 0.4)); s.combat = true; });
}
function gagne(s, jeu) {
  const l = jeu.lila, f = jeu.effets; son('clocheRing'); son('foule'); son('victoire'); f.arret(0.12); f.secousse(3, 300); jeu.tirs.vide(); jeu.ui.versus(T.ko, T.fin); for (let i = 0; i < 9; i++) jeu.time.delayedCall(i * 130, () => { if (jeu.salle === s) f.eclat(s.ox + 60 + Math.random() * 394, s.oy + 110 + Math.random() * 60, { n: 12, image: [P.papier, P.etoile, P.coeur], teinte: [0xff5a7a, 0xffd84a, 0x6ac8ff, 0xffffff], z: 90, v: 80, haut: 60, vie: 1.6 }); });
  jeu.time.delayedCall(2300, () => { if (jeu.salle !== s) return; jeu.prendObjet('mongkol', () => { s.data.fait = s.data.nettoyee = true; s.fermePortes(false); apaise(true); jeu.ui.carte(); s.lache('coeur', s.ox + 230, s.oy + 220); s.lache(partie.souvenirs.length % 2 ? 'doudou' : 'coeur', s.ox + 284, s.oy + 220); l.inv = 0.5; }); });
}
