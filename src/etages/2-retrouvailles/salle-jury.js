// La soutenance : un cœur offert, le jury se présente, le combat, puis le diplôme et la page suivante.
import { Jury } from '../../boss/jury.js';
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique, apaise } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { posePage, majPage } from '../suite.js';
const T = TEXTES.jury;

export const salleJury = {
  fond: 'jury', boss: true, bornes: { y0: 138 }, solides: [[40, 262, 24, 18], [450, 262, 24, 18]],
  monte(s, jeu) { s.boss = new Jury(jeu, s.ox + 257); s.boss.installe(s); if (s.data.gagne) { s.boss.mort = true; s.boss.membres.forEach((m) => { m.sorti = true; m.expr = 4; }); posePage(s, jeu, 240); } },
  entre(s, jeu) {
    if (s.data.gagne) return; s.fermePortes(true); musique(null); const b = s.boss, [, p] = b.membres, X = s.ox + 257, Y = s.oy;
    new Cine(jeu, 'jury').joue(async (c) => {
      c.anims.add((dt) => b.anime(dt)); await c.attendre(0.4); await c.camera(X, Y + 104, 1.5, 0.9); son('claque'); p.expr = 1; await c.dire(T.intro[0], 'jury-1'); p.expr = 0; b.membres[0].expr = 1; await c.dire(T.intro[1], 'jury-0'); b.membres[0].expr = 0; b.membres[2].expr = 1; await c.dire(T.intro[2], 'jury-2'); b.membres[2].expr = 0; jeu.ui.versus(T.nom, T.titre); son('impact'); await c.attendre(1.9);
    }).then(() => { const l = jeu.lila; l.soigne(2); son('ramasse'); jeu.effets.eclat(l.x, l.y, { n: 12, image: P.coeur, teinte: 0xff9aa8, z: 26 }); jeu.effets.mot(l.x, l.y - 66, '+ ♥', 0xff9aa8); musique('jury'); apaise(false); b.membres.forEach((m) => { m.expr = 0; }); s.ennemis.push(...b.membres.map((m) => new Cible(m))); b.lance(); s.combat = true; jeu.max?.dit('boss', true); });
  },
  maj(s, jeu, dt) { if (s.combat && !s.boss.mort) s.boss.maj(dt, jeu.lila); else s.boss.anime(dt); majPage(s, jeu, dt); },
  gagne(s, jeu, boss) {
    const f = jeu.effets; s.data.gagne = s.data.nettoyee = true; s.combat = false; s.ennemis = []; musique(null); son('bossMort'); f.arret(0.25); f.secousse(5, 600); jeu.lila.inv = 99; jeu.ui.majBoss(boss); for (let i = 0; i < 8; i++) jeu.time.delayedCall(i * 130, () => f.eclat(s.ox + 130 + Math.random() * 254, s.oy + 130, { n: 14, image: [P.papier, P.coeur, P.etoile], teinte: [0xfff8ee, 0xff6a8a, 0xffd24a], z: 40, v: 120, haut: 130, vie: 1.1, profondeur: 104 }));
    jeu.time.delayedCall(1500, () => new Cine(jeu, 'jury-fin').joue(async (c) => { c.anims.add((dt) => boss.anime(dt)); boss.membres.forEach((m) => { m.expr = 4; m.sorti = true; }); await c.camera(s.ox + 257, s.oy + 104, 1.5, 0.8); await c.dire(T.fin[0], 'jury-1'); await c.dire(T.fin[1], 'jury-0'); await c.dire(T.fin[2], 'jury-1'); }).then(() => {
      son('victoire'); apaise(true); musique(jeu.etage.musique); jeu.lila.inv = 0; jeu.prendObjet('diplome', () => { s.fermePortes(false); s.lache('coeur', s.ox + 200, s.oy + 236); s.lache('coeur', s.ox + 314, s.oy + 236); posePage(s, jeu, 240); jeu.max?.dit('victoire', true); jeu.ui.carte(); });
    }));
  },
  demonte(s) { s.boss.detruit(); },
};
// Relie un examinateur aux tirs de Lila (le jury s'anime lui-même).
class Cible { constructor(m) { this.m = m; this.lourd = true; this.vx = this.vy = 0; this.r = m.r; this.hautCible = m.hautCible; this.mort = false; } get x() { return this.m.x; } get y() { return this.m.y; } get protege() { return this.m.protege(); } get faible() { return this.m.faible; } get actif() { return this.m.actif; } get pvMax() { return this.m.pvMax; } maj() {} touche(...a) { this.m.touche(...a); } detruit() {} }
