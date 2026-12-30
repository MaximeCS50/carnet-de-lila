// Essais seulement (jamais publié) : va dans une salle, approche Lila du rendez-vous et filme la scène.
// await scene(6, 'sapin', 40) : une image gardée toutes les 40, à relire avec page(n).
window.scene = async (etage, fond, pas = 40, images = 9000, { max = 2, boss } = {}) => {
  await window.montre(etage, fond, 257, 262, { images: 20, max, prepare: (s, j) => { s.data.fait = s.data.fait && false; void j; } }); const s = window.J().salle; if (s.rdv) { const l = window.J().lila; l.x = s.rdv.x; l.y = s.rdv.y; } void boss;
  await window.turbo(8, null, { joue: false }); return window.film(images, pas, () => window.J().mode === 'jeu' || window.J().mode === 'pause');
};
// await finBoss(6, 40) : va chez le boss, passe l'arrivée, le bat d'un coup et filme sa scène de fin.
window.finBoss = async (etage, pas = 40, images = 16000) => {
  const vus = window.partie.vus; await window.etageVite(etage, ['diplome']); window.partie.vus = [...(vus || [])]; window.partie.max = 2; const j = window.J(); window.vaA('boss'); await window.turbo(9000, () => { const g = window.J(); if (g.mode === 'cine' && Math.random() < 0.1) window.cmd.surTape?.(); return g.salle.lieu.boss && g.mode === 'jeu' && g.salle.ennemis.length; }, { joue: false });
  const b = j.salle.boss; j.lila.inv = 999; b.phase = 5; b.pv = 0.5; b.faible = true; b.touche(50); await window.turbo(140, null, { joue: false }); return window.film(images, pas, () => window.J().mode === 'pause' || (window.J().mode === 'jeu' && window.J().salle.page));
};
// await passe(6, 'avent') : rejoue une scène en touchant « Passer » à un moment au hasard ; rend ce qui serait resté de travers.
window.passeScene = async (etage, fond, tours = 6) => {
  const bilan = []; for (let i = 0; i < tours; i++) { await window.etageVite(etage, ['diplome']); window.partie.vus = ['rangement', 'rangement-fin', 'chapeau', 'bataille', 'sapin', 'quai31', 'paquet', 'paquet-fin', 'boule-neige']; if (fond === 'fin') await window.finBoss(etage, 1e9, 5 + Math.random() * 2400); else await window.scene(etage, fond, 1e9, 5 + Math.random() * 1500); const j = window.J(), bouton = j.ui.btnPasser?.[1]; if (j.mode !== 'cine') { bilan.push('déjà finie'); continue; } bouton?.action(); await window.turbo(400, () => j.mode === 'jeu', { joue: false }); await window.turbo(30, null, { joue: false }); const L = j.lila.pantin, M = j.max?.pantin; bilan.push([j.mode, j.vise.z, L.boite.visible, L.poseFixe ?? '-', L.expr, L.boite.angle, M?.boite.visible, M?.poseFixe ?? '-', M?.expr, j.dialogue ? 'dialogue' : ''].join(' ')); } return bilan;
};
