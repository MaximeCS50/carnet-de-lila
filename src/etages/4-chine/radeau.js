// Le radeau de bambou, au coucher du soleil : on glisse tous les deux sur la rivière, et Lila prend une photo.
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { partie, sauve } from '../../moteur/sauvegarde.js';
const T = TEXTES.radeau, EAU = 128, G = 29, LARGE = 456, PONT = [257, 246], BARQUE = [257, 208];

export const radeau = {
  fond: 'radeau', sansNord: true, porteY: 262, bornes: { y0: 238 },
  monte(s, jeu) {
    // Le paysage, du plus loin au plus près ; chaque couche glisse à sa vitesse, et son reflet dans l'eau aussi.
    const pose = (n, y, p) => s.garde(jeu.add.image(s.ox + G, s.oy + y, `meuble-${n}`).setOrigin(0).setDepth(p)), bande = (n, l, h, v, p) => { const k = `meuble-${n}`, a = s.garde(jeu.add.tileSprite(s.ox + G, s.oy + EAU - h, LARGE, h, k).setOrigin(0).setDepth(p)), b = s.garde(jeu.add.tileSprite(s.ox + G, s.oy + EAU + h, LARGE, h, k).setOrigin(0).setDepth(p - 0.45).setScale(1, -1)); s.couches.push([a, v], [b, v]); return [a, b]; };
    s.couches = []; s.allure = 0; s.large = 0; s.ciel = pose('radeau-ciel', 9, -9); s.garde(jeu.add.image(s.ox + G, s.oy + EAU + 119, 'meuble-radeau-ciel').setOrigin(0).setScale(1, -1).setDepth(-9)); bande('radeau-loin', 456, 62, 5, -8); bande('radeau-pres', 640, 92, 14, -7); const r = bande('radeau-rive', 640, 26, 24, -6); r[0].y += 4; r[1].y -= 4; pose('radeau-eau', EAU, -5);
    s.barque = s.garde(jeu.add.container(s.ox + BARQUE[0], s.oy + BARQUE[1]).setDepth(-3)); s.barque.add(jeu.add.image(0, 0, 'meuble-bambou')); s.cormoran = jeu.add.image(-58, 4, 'en-cormoran', 0).setOrigin(0.5, 1); s.fanal = jeu.add.image(62, 0, 'lanterne-eau', 0); s.barque.add([s.cormoran, s.fanal]); s.lumiere = s.garde(jeu.add.image(0, 0, 'lueur').setTint(0xffb04a).setBlendMode('ADD').setAlpha(0.4).setScale(1.3).setDepth(-2.5));
    s.garde(jeu.add.image(s.ox + PONT[0], s.oy + PONT[1] + 6, 'meuble-ponton').setOrigin(0.5, 1).setDepth(1)); s.flottes = [[90, 168, 5], [170, 196, 8], [400, 176, 6], [452, 206, 9], [330, 158, 4]].map(([x, y, v]) => { const im = s.garde(jeu.add.image(s.ox + x, s.oy + y, 'lanterne-eau', 0).setDepth(-3.5).setScale(y > 190 ? 1 : 0.8)); return Object.assign(im, { X: x, v, k: Math.random() * 6 }); }); s.rides = s.garde(jeu.add.graphics().setDepth(-4)); s.sillage = []; if (!s.data.fait) s.rdv = { x: s.ox + PONT[0], y: s.oy + PONT[1] };
  },
  // Appelé à chaque image, même pendant la scène (voir ambiances de l'étage).
  coule(s, jeu, dt) {
    const t = s.ta, a = s.allure; for (const [c, v] of s.couches) c.tilePositionX += v * a * dt; s.barque.y = s.oy + BARQUE[1] + s.large + Math.sin(t * 1.4) * 1.2; s.barque.setAngle(Math.sin(t * 1.1) * 0.7); if (!s.surprise) s.cormoran.setFrame(Math.sin(t * 0.7) > 0.93 ? 1 : 0); s.fanal.setFrame(((t * 6) | 0) % 2); s.lumiere.setPosition(s.barque.x + 62, s.barque.y).setAlpha(0.32 + Math.sin(t * 7) * 0.06);
    for (const f of s.flottes) { f.X -= f.v * (0.4 + a * 1.6) * dt; if (f.X < G - 12) f.X = G + LARGE + 12; const bord = f.X < G + 10 || f.X > G + LARGE - 10; f.setPosition(s.ox + f.X, f.y0 ??= f.y).setFrame(((t * 5 + f.k) | 0) % 2).setVisible(!bord); f.y = f.y0 + Math.sin(t * 1.6 + f.k) * 1; }
    // Le sillage derrière le radeau, et le soleil qui danse sur l'eau
    if (a > 0.2 && Math.random() < dt * 7) s.sillage.push({ x: BARQUE[0] - 70, y: BARQUE[1] + s.large + (Math.random() - 0.5) * 30, t: 0 }); const g = s.rides.clear(); s.sillage = s.sillage.filter((r) => (r.t += dt) < 2.2); for (const r of s.sillage) { const X = r.x - r.t * 26 * a, l = 8 + r.t * 14; if (X - l > G) g.fillStyle(0xfff0d8, 0.5 * (1 - r.t / 2.2)).fillRect(s.ox + X - l, s.oy + r.y, l, 1); } for (let i = 0; i < 9; i++) { const y = EAU + 5 + i * 9, l = 5 + ((i * 7 + t * 9) % 15); g.fillStyle(0xfffbe0, 0.5 - i * 0.04).fillRect(s.ox + 265 - l / 2 + Math.sin(t * 2 + i) * 4, s.oy + y, l, 1); }
  },
  entre(s, jeu, premiere) { if (!s.data.fait && premiere) jeu.time.delayedCall(700, () => { if (jeu.salle === s && jeu.mode === 'jeu') jeu.ui.dire(T.indice, null, null, 3); }); },
  maj(s, jeu) {
    if (s.data.fait || jeu.mode !== 'jeu' || Math.hypot(jeu.lila.x - s.rdv.x, jeu.lila.y - s.rdv.y) > 30) return; s.data.fait = true; musique('tendre');
    new Cine(jeu, 'radeau').joue((c) => croisiere(c, s, jeu)).then(() => { if (!partie.souvenirs.includes('souvenir-photo')) { partie.souvenirs.push('souvenir-photo'); sauve(); } jeu.prendObjet('photo', () => { musique('guilin'); s.data.nettoyee = true; s.lache('coeur', s.ox + 206, s.oy + 262); }); });
  },
};

async function croisiere(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, M = m?.pantin, X = s.ox + BARQUE[0], Y = s.oy + BARQUE[1], f = jeu.effets; let abord = false;
  // À bord, ils montent et descendent avec l'eau.
  const place = () => { L.boite.setPosition(X - 16, Y + 6 + (s.barque.y - Y)); M?.boite.setPosition(X + 18, Y + 6 + (s.barque.y - Y)); }; c.anims.add((dt) => { if (!abord) return; L.anime(dt, 0); place(); });
  c.camera(s.ox + 257, s.oy + 160, 1.12, 1); const deux = [c.marche(L, X - 16, s.oy + PONT[1] - 2, 0.6)]; if (m) { m.x = X + 18; m.y = s.oy + PONT[1] - 2; m.dir = 'haut'; deux.push(c.marche(M, m.x, m.y, 0.7)); } await Promise.all(deux);
  // Hop, un petit saut chacun
  for (const p of [M, L]) { if (!p) continue; const x = p === L ? X - 16 : X + 18, b = p.boite; son('rebond'); await c.bouge(b, { x, y: Y - 14 }, 0.2, 'Quad.out'); b.setDepth(-2.8); await c.bouge(b, { y: Y + 6 }, 0.16, 'Quad.in'); son('eau'); f.eclat(x, Y + 12, { n: 6, image: P.goutte, teinte: 0xfff0d8, z: 2, v: 40, haut: 40, profondeur: -2 }); } abord = true; L.regarde('bas'); M?.regarde('bas'); L.boite.setDepth(-2.8); M?.boite.setDepth(-2.81);
  jeu.tweens.add({ targets: s, allure: 1, large: -17, duration: 2600, ease: 'Sine.inOut' }); son('eau'); c.camera(s.ox + 257, s.oy + 150, 1.18, 2.4); await c.attendre(1.2); await c.dire(T.debut); L.regarde('haut'); M?.regarde('haut'); await c.attendre(1.6); c.camera(X, Y - 40, 1.6, 1.6); M?.regarde('gauche'); if (m) await c.dire(T.max1, 'max-adulte'); L.regarde('droite'); await c.dire(T.lila1, 'lila-adulte'); if (m) { M.pose(4); await c.dire(T.max2, 'max-adulte'); M.pose(null); } await c.dire(T.lila2, 'lila-adulte');
  // La photo : le cormoran déploie ses ailes juste au mauvais moment
  L.regarde('bas'); M?.regarde('bas'); L.expression('joie'); M?.expression('joie'); await c.attendre(0.5); s.surprise = true; s.cormoran.setVisible(false); const oiseau = s.garde(jeu.add.image(X - 58, s.barque.y + 4, 'en-cormoran', 2).setOrigin(0.5, 1).setDepth(-2.7)); son('cormoran'); c.bouge(oiseau, { x: X + 1, y: s.barque.y + 20, scale: 1.12 }, 0.16, 'Quad.out'); await c.attendre(0.15); son('flash'); if (!c.saute) { const v = jeu.add.rectangle(s.ox - 300, s.oy - 200, 1200, 800, 0xffffff, 0.95).setOrigin(0).setDepth(4000); jeu.tweens.add({ targets: v, fillAlpha: 0, duration: 700, delay: 120, onComplete: () => v.destroy() }); } await c.attendre(1); await c.bouge(oiseau, { x: X - 58, y: s.barque.y + 4, scale: 1 }, 0.35); oiseau.setVisible(false); s.cormoran.setVisible(true).setFrame(0); s.surprise = false; L.expression('normal'); M?.expression('normal'); L.regarde('droite'); M?.regarde('gauche');
  await c.dire(T.lila3, 'lila-adulte'); if (m) await c.dire(T.max3, 'max-adulte'); L.expression('joie'); M?.expression('joie'); f.eclat(X, Y - 40, { n: 9, image: P.coeur, teinte: [0xff9aa8, 0xffc0cc], z: 10, v: 34, haut: 34, grav: 6, vie: 1.6, profondeur: -1 });
  // Tête contre tête, pendant que la rivière défile
  L.regarde('bas'); M?.regarde('bas'); jeu.tweens.add({ targets: L.boite, angle: 6, duration: 900 }); if (M) jeu.tweens.add({ targets: M.boite, angle: -5, duration: 900 }); c.camera(s.ox + 257, s.oy + 150, 1.1, 2.6); await c.attendre(2); await c.dire(T.fin); jeu.tweens.killTweensOf([L.boite, M?.boite].filter(Boolean)); L.boite.setAngle(0); M?.boite.setAngle(0); jeu.tweens.killTweensOf(s); if (c.saute) s.allure = s.large = 0; else jeu.tweens.add({ targets: s, allure: 0, large: 0, duration: 900 }); L.expression('normal'); M?.expression('normal'); await c.attendre(0.95); abord = false;
  // On descend sur l'autre rive
  for (const p of [L, M]) { if (!p) continue; const b = p.boite, x = p === L ? s.ox + 236 : s.ox + 284; son('rebond'); await c.bouge(b, { x, y: Y - 6 }, 0.18, 'Quad.out'); b.setDepth(100 + 256); await c.bouge(b, { y: s.oy + 258 }, 0.2, 'Quad.in'); } l.x = s.ox + 236; l.y = s.oy + 258; if (m) { m.x = s.ox + 284; m.y = s.oy + 258; } jeu.cortege.oublie();
}
