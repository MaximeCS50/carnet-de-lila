// Le taxi du fleuve : le Chao Phraya en fin de journée, une éclaboussure, et l'immense bouddha doré qui apparaît derrière les toits.
import { Cine } from '../../moteur/cinematique.js';
import { P } from '../../moteur/effets.js';
import { son } from '../../audio/sons.js';
import { musique } from '../../audio/musique.js';
import { TEXTES } from '../../textes/textes.js';
import { partie, sauve } from '../../moteur/sauvegarde.js';
const T = TEXTES.fleuve, EAU = 128, G = 29, LARGE = 456, PONT = [257, 250], BATEAU = [252, 226], LEVE = { x: 257, y: 31 }, QUARTIER = 360, CLAIRIERE = 263; // « clairière » : le trou entre les maisons, dans l'image fleuve-pres

export const fleuve = {
  fond: 'fleuve', sansNord: true, porteY: 262, bornes: { y0: 240 },
  monte(s, jeu) {
    // Le paysage, du plus loin au plus près ; chaque couche glisse à sa vitesse, et son reflet dans l'eau aussi.
    const pose = (n, y, p) => s.garde(jeu.add.image(s.ox + G, s.oy + y, `meuble-${n}`).setOrigin(0).setDepth(p)), bande = (n, h, v, p, dx = 0) => { const k = `meuble-${n}`, a = s.garde(jeu.add.tileSprite(s.ox + G, s.oy + EAU - h, LARGE, h, k).setOrigin(0).setDepth(p)), b = s.garde(jeu.add.tileSprite(s.ox + G, s.oy + EAU + h, LARGE, h, k).setOrigin(0).setDepth(p - 0.45).setScale(1, -1)); for (const c of [a, b]) { c.tilePositionX = dx; s.couches.push([c, v, n]); } return [a, b]; };
    s.couches = []; s.allure = 0; s.large = 0; pose('fleuve-ciel', 9, -9); s.garde(jeu.add.image(s.ox + G, s.oy + EAU + 119, 'meuble-fleuve-ciel').setOrigin(0).setScale(1, -1).setDepth(-9)); bande('fleuve-loin', 78, 7, -8, 60);
    // Le bouddha attend sous la ligne d'eau : il se lèvera derrière les maisons
    s.aura = s.garde(jeu.add.image(0, 0, 'halo').setTint(0xffe08a).setBlendMode('ADD').setAlpha(0).setScale(1.5, 1.25).setDepth(-7.62)); s.flamme = s.garde(jeu.add.image(0, 0, 'meuble-flamme-bouddha').setOrigin(0.5, 1).setDepth(-7.61)); s.grand = s.garde(jeu.add.image(0, 0, 'meuble-bouddha').setOrigin(0.5, 0).setDepth(-7.6)); s.reflet = s.garde(jeu.add.image(0, 0, 'meuble-bouddha').setOrigin(0.5, 0).setScale(1, -1).setDepth(-7.55)); s.or = { ...(s.data.fait ? LEVE : { x: 150, y: 156 }) };
    bande('fleuve-pres', 92, 24, -7, s.data.fait ? CLAIRIERE - LARGE / 2 : 40); const r = bande('fleuve-rive', 24, 40, -6); r[0].y += 5; r[1].y -= 5; pose('fleuve-eau', EAU, -5); s.eclat = s.garde(jeu.add.image(s.ox + 257, s.oy + 172, 'halo').setTint(0xffd878).setBlendMode('ADD').setAlpha(0).setScale(1.3, 0.62).setDepth(-4.6));
    const im = (n, p, i) => s.garde(jeu.add.image(0, 0, n, i).setOrigin(0.5, 1).setDepth(p)); s.bache = im('meuble-bache-fleuve', -3.2); s.pilote = im('pnj-pilote', -3.1, 0); s.barre = im('meuble-barre-pilote', -3); s.coque = im('meuble-taxi-fleuve', -2.6); s.garde(jeu.add.image(s.ox + PONT[0], s.oy + PONT[1] - 4, 'meuble-ponton-fleuve').setOrigin(0.5, 1).setDepth(1)); s.rides = s.garde(jeu.add.graphics().setDepth(-4)); s.sillage = []; if (!s.data.fait) s.rdv = { x: s.ox + PONT[0], y: s.oy + PONT[1] };
  },
  // Appelé à chaque image, même pendant la scène (voir ambiances de l'étage).
  coule(s, jeu, dt) {
    const t = s.ta, a = s.allure; for (const [c, v, n] of s.couches) if (n !== s.guide) c.tilePositionX -= v * a * dt; // la proue est à gauche : le paysage file vers la droite
    const y = s.oy + BATEAU[1] + s.large + Math.sin(t * 1.6) * 1.3, x = s.ox + BATEAU[0]; s.pont = y; s.coque.setPosition(x, y).setAngle(Math.sin(t * 1.2) * 0.5); s.bache.setPosition(x + 6, y - 27); s.pilote.setPosition(x + 76, y - 12).setFrame(t % 9 < 1.6 ? 1 : t % 3.4 < 0.13 ? 2 : 0); s.barre.setPosition(x + 104, y - 6 + (Math.floor(t * 14) % 2));
    const o = s.or, top = o.y + Math.sin(t * 0.5) * 0.5; const vu = Math.max(0, EAU - 2 - top); s.grand.setPosition(s.ox + o.x, s.oy + top).setCrop(0, 0, 212, vu).setVisible(vu > 0); s.reflet.setPosition(s.ox + o.x, s.oy + 2 * EAU - top).setCrop(0, 0, 212, vu).setVisible(vu > 0); s.flamme.setPosition(s.ox + o.x, s.oy + top + 3).setCrop(0, 0, 16, Math.max(0, Math.min(26, vu + 23))).setVisible(vu + 23 > 0); s.aura.setPosition(s.ox + o.x, s.oy + top + 50); if (parfois(dt, 5 * Math.min(1, s.aura.alpha * 3))) jeu.effets.eclat(s.ox + o.x + (Math.random() - 0.5) * 130, s.oy + 40 + Math.random() * 70, { n: 1, image: P.etoile, teinte: 0xfff4b0, z: 0, v: 0, haut: 4, grav: 0, vie: 0.8, taille: 0.6, profondeur: -7.5 });
    // Le sillage derrière le bateau, et le soleil qui danse sur l'eau
    if (a > 0.2 && Math.random() < dt * 14 * a) s.sillage.push({ x: BATEAU[0] + 90, y: BATEAU[1] + s.large - 6 + (Math.random() - 0.5) * 16, t: 0 }); const g = s.rides.clear(); s.sillage = s.sillage.filter((r) => (r.t += dt) < 1.6); for (const r of s.sillage) { const X = r.x + r.t * 30 * a, l = 8 + r.t * 18; if (X + l < G + LARGE) g.fillStyle(0xffffff, 0.55 * (1 - r.t / 1.6)).fillRect(s.ox + X, s.oy + r.y, l, 1); } for (let i = 0; i < 9; i++) { const Y = EAU + 5 + i * 9, l = 5 + ((i * 7 + t * 9) % 15); g.fillStyle(0xfffbe0, 0.5 - i * 0.04).fillRect(s.ox + 257 - l / 2 + Math.sin(t * 2 + i) * 4, s.oy + Y, l, 1); }
  },
  entre(s, jeu, premiere) { if (!s.data.fait && premiere) jeu.time.delayedCall(700, () => { if (jeu.salle === s && jeu.mode === 'jeu') jeu.ui.dire(T.indice, null, null, 3); }); },
  maj(s, jeu) {
    if (s.data.fait || jeu.mode !== 'jeu' || Math.hypot(jeu.lila.x - s.rdv.x, jeu.lila.y - s.rdv.y) > 30) return; s.data.fait = true; musique('temple');
    new Cine(jeu, 'fleuve').joue((c) => croisiere(c, s, jeu)).then(() => { jeu.tweens.killTweensOf(s.couches.map(([q]) => q)); for (const [q, , n] of s.couches) if (n === 'fleuve-pres') q.tilePositionX = CLAIRIERE - LARGE / 2 + QUARTIER * Math.round((q.tilePositionX - CLAIRIERE + LARGE / 2) / QUARTIER); s.allure = s.large = 0; Object.assign(s.or, LEVE); s.aura.setAlpha(0.6); if (!partie.souvenirs.includes('souvenir-ticket')) { partie.souvenirs.push('souvenir-ticket'); sauve(); } jeu.prendObjet('sai', () => { s.data.nettoyee = true; s.lache('coeur', s.ox + 200, s.oy + 264); }); });
  },
};
const parfois = (dt, n) => Math.random() < dt * n;

async function croisiere(c, s, jeu) {
  const l = jeu.lila, L = l.pantin, m = jeu.max, M = m?.pantin, X = s.ox + BATEAU[0], f = jeu.effets, AS = 19; let abord = false; const place = () => { L.boite.setPosition(X - 22, s.pont - AS); M?.boite.setPosition(X + 22, s.pont - AS); }; c.anims.add((dt) => { if (!abord) return; L.anime(dt, 0); place(); });
  c.camera(s.ox + 257, s.oy + 170, 1.1, 1); const deux = [c.marche(L, X - 22, s.oy + PONT[1] - 4, 0.6)]; if (m) { m.x = X + 22; m.y = s.oy + PONT[1] - 4; m.dir = 'haut'; deux.push(c.marche(M, m.x, m.y, 0.7)); } await Promise.all(deux);
  // Hop, à bord
  for (const p of [M, L]) { if (!p) continue; const x = p === L ? X - 22 : X + 22, b = p.boite; son('rebond'); await c.bouge(b, { x, y: s.oy + BATEAU[1] - 34 }, 0.2, 'Quad.out'); b.setDepth(-3); await c.bouge(b, { y: s.oy + BATEAU[1] - AS }, 0.16, 'Quad.in'); son('eau'); } abord = true; for (const p of [L, M]) { p?.regarde('bas'); p?.ombre.setVisible(false); } L.boite.setDepth(-2.9); M?.boite.setDepth(-2.91);
  jeu.tweens.add({ targets: s, allure: 1, large: -16, duration: 2400, ease: 'Sine.inOut' }); son('mobylette'); c.camera(s.ox + 257, s.oy + 150, 1.16, 2.4); await c.attendre(1.2); await c.dire(T.debut); L.regarde('gauche'); await c.attendre(0.9); c.camera(X, s.oy + 164, 1.55, 1.4); M?.regarde('gauche'); if (m) await c.dire(T.max1, 'max-adulte');
  // Splash
  jeu.tweens.add({ targets: s, allure: 2, duration: 900 }); son('mobylette'); await c.attendre(0.6); son('plouf'); f.secousse(3, 260); for (let i = 0; i < 4; i++) f.eclat(X - 60 + i * 34, s.oy + 206, { n: 16, image: P.goutte, teinte: [0xfff0d8, 0xc8d8ff, 0xffffff], z: 10, v: 110, haut: 130, vie: 0.8, profondeur: -2 }); L.expression('mal'); M?.expression('mal'); await c.attendre(0.8); L.expression('normal'); M?.expression('normal'); L.regarde('droite'); await c.dire(T.lila1, 'lila-adulte'); if (m) { await c.dire(T.max2, 'max-adulte'); await c.dire(T.lila2, 'lila-adulte'); L.expression('joie'); M.expression('joie'); await c.dire(T.max3, 'max-adulte'); } L.expression('normal'); M?.expression('normal');
  // Derrière les toits…
  jeu.tweens.add({ targets: s, allure: 0.7, duration: 1800 }); c.camera(s.ox + 257, s.oy + 128, 1.08, 2.6); L.regarde('bas'); M?.regarde('bas'); await c.dire(T.vue); son('dong'); c.bouge(s.aura, { alpha: 0.75 }, 6); jeu.tweens.add({ targets: s.eclat, alpha: 0.5, duration: 6000 }); // Les maisons s'écartent : on vise la prochaine clairière, pile au milieu quand il est levé
  const maisons = s.couches.filter(([, , n]) => n === 'fleuve-pres').map(([q]) => q), t0 = maisons[0].tilePositionX, but = CLAIRIERE - LARGE / 2 + QUARTIER * Math.floor((t0 - 70 - CLAIRIERE + LARGE / 2) / QUARTIER); s.guide = 'fleuve-pres'; if (c.saute) for (const q of maisons) q.tilePositionX = but; else jeu.tweens.add({ targets: maisons, tilePositionX: but, duration: 8000, ease: 'Sine.out' }); jeu.tweens.add({ targets: s, large: -3, duration: 5000, ease: 'Sine.inOut' });
  c.bouge(s.or, LEVE, 8, 'Sine.inOut'); await c.attendre(3.4); L.regarde('haut'); M?.regarde('haut'); await c.attendre(1.2); son('dong'); await c.attendre(3.4); jeu.tweens.add({ targets: s, allure: 0.12, duration: 1600 });
  await c.dire(T.lila3, 'lila-adulte'); if (m) await c.dire(T.max4, 'max-adulte'); await c.attendre(1.4); son('dong'); f.eclat(s.ox + 257, s.oy + 90, { n: 26, image: [P.etoile, P.rond], teinte: [0xfff4b0, 0xffd868], z: 0, v: 70, haut: 40, grav: 14, vie: 2, taille: 0.7, profondeur: -4 }); jeu.tweens.add({ targets: L.boite, angle: 5, duration: 900 }); if (M) jeu.tweens.add({ targets: M.boite, angle: -4, duration: 900 }); await c.dire(T.silence); await c.attendre(1.2); await c.dire(T.fin);
  // On descend sur l'autre rive
  jeu.tweens.killTweensOf([L.boite, M?.boite].filter(Boolean)); L.boite.setAngle(0); M?.boite.setAngle(0); jeu.tweens.killTweensOf(s); if (c.saute) s.allure = s.large = 0; else jeu.tweens.add({ targets: s, allure: 0, large: 0, duration: 900 }); await c.attendre(0.95); abord = false; for (const p of [L, M]) p?.ombre.setVisible(true);
  for (const p of [L, M]) { if (!p) continue; const b = p.boite, x = p === L ? s.ox + 236 : s.ox + 284; son('rebond'); await c.bouge(b, { x, y: s.oy + BATEAU[1] - 34 }, 0.18, 'Quad.out'); b.setDepth(100 + 258); await c.bouge(b, { y: s.oy + 260 }, 0.2, 'Quad.in'); } l.x = s.ox + 236; l.y = s.oy + 260; if (m) { m.x = s.ox + 284; m.y = s.oy + 260; } jeu.cortege.oublie();
}
