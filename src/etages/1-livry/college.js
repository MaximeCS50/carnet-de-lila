// Devant le collège : la première fois qu'ils se voient. Personne ne parle, tout passe par les regards.
import { Pantin } from '../../personnages/lila.js';
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
const T = TEXTES.college;

export const college = {
  fond: 'college', sansNord: true, bornes: { y0: 126 }, solides: [[58, 172, 22, 16], [436, 172, 22, 16]],
  monte(s, jeu) { if (!s.data.fait) { s.max = new Pantin(jeu, 'max-ado', s.ox + 300, s.oy + 146); s.max.boite.setDepth(100 + 146); s.max.regarde('bas'); } },
  entre(s, jeu) { if (!s.data.fait) { s.data.fait = true; new Cine(jeu, 'college').joue((c) => rencontre(c, s, jeu)); } },
  maj(s, jeu, dt) { s.max?.anime(dt, 0); },
  demonte(s) { s.max?.detruit(); },
};

async function rencontre(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, M = s.max, X = s.ox, Y = s.oy, f = jeu.effets, k = l.x < X + 257 ? 1 : -1, cx = X + 257, y = Y + 176; // k : sens de marche de Lila
  const enMarche = new Set(); c.anims.add((dt) => [L, M].forEach((p) => { if (!enMarche.has(p)) p.anime(dt, 0); }));
  // Marche ; « tete » permet de regarder ailleurs que devant soi.
  const va = async (p, x, yy, t, tete) => { enMarche.add(p); const m = c.marche(p, x, yy, t); if (tete) p.regarde(tete, p.dirCorps); await m; enMarche.delete(p); if (p === L) { l.x = x; l.y = yy; } };
  const vers = (sens) => (sens > 0 ? 'droite' : 'gauche'), petitCoeur = (p) => f.eclat(p.boite.x, p.boite.y, { n: 1, image: P.coeur, teinte: 0xff8aa2, z: 64, v: 4, haut: 26, grav: 4, vie: 1.5 });
  let petales = 0; c.anims.add((dt) => { if ((petales += dt) > 0.22) { petales = 0; f.eclat(cx + (Math.random() - 0.3) * 260, Y + 190 + Math.random() * 60, { n: 1, image: P.coeur, teinte: [0xf2a8bc, 0xffd0dc], z: 110, v: 26, haut: -14, grav: 14, vie: 2.6, taille: 0.67 }); } });
  musique('tendre'); c.camera(cx, Y + 132, 1, 0.6); c.dire(T.debut); await Promise.all([va(L, cx - k * 130, y, 1.7), va(M, cx + k * 130, y - 6, 1.7)]); L.regarde(vers(k)); M.regarde('bas'); await c.attendre(1.3); jeu.ui.tait();
  // Ils avancent l'un vers l'autre, chacun dans ses pensées.
  c.camera(cx, Y + 146, 1.7, 2); await Promise.all([va(L, cx - k * 46, y, 1.5), va(M, cx + k * 46, y - 6, 1.5)]);
  // Ils se croisent : tout ralentit.
  jeu.ui.teinte(0xffc0b0, 0.14); son('coeur'); await Promise.all([va(L, cx + k * 34, y, 3), va(M, cx - k * 34, y - 6, 3)]); await c.attendre(0.1);
  // Elle se retourne ; lui ne voit rien.
  await Promise.all([va(L, cx + k * 48, y, 1.1, vers(-k)), va(M, cx - k * 48, y - 6, 1.1)]); L.regarde(vers(k)); await c.attendre(0.35);
  // Il se retourne ; trop tard.
  M.regarde(vers(k), vers(-k)); await c.attendre(1); M.regarde(vers(-k)); await c.attendre(0.45);
  // Et là, tous les deux en même temps.
  L.regarde(vers(-k), vers(k)); M.regarde(vers(k), vers(-k)); await c.attendre(0.75); son('coeur'); petitCoeur(L); petitCoeur(M); c.camera(cx, Y + 142, 1.95, 1.2); await c.attendre(1.2);
  L.expression('cligne'); await c.attendre(0.12); L.expression('joie'); await c.attendre(0.25); M.expression('joie'); await c.attendre(0.9);
  // Pris sur le fait : chacun regarde ailleurs.
  L.expression('normal').regarde(vers(k)); M.expression('normal').regarde(vers(-k)); await c.attendre(0.7); son('sonnerie'); jeu.ui.teinte(0, 0); await c.attendre(0.5);
  c.camera(cx, Y + 134, 1, 1.1); await va(M, cx, Y + 118, 1); await va(M, cx, Y + 92, 0.5); await c.bouge(M.boite, { alpha: 0 }, 0.25); M.detruit(); s.max = null; enMarche.add(M);
  L.regarde('haut'); await c.dire(T.fin); L.regarde('bas').expression('joie'); petitCoeur(L); son('coeur'); await c.dire(T.fin2);
  c.anims.clear(); L.expression('normal'); c.camera(cx, Y + 158, 1, 0.3); await c.attendre(0.3); musique(jeu.etage.musique);
}
