// Range tous les dessins en planches (images côte à côte) et fabrique la police du jeu.
import { porteNoel } from './portes-noel.mjs';
import { FETE_NOEL } from './noel-fete.mjs';
import { FINAL_NOEL } from './noel-final.mjs';
import { rangement, MEUBLES_RANGEMENT, BAZAR } from './noel-rangement.mjs';
import { OBSTACLES_FETE, MEUBLES_FETE, teteChapeau } from './accessoires-fete.mjs';
import { ANCIENS } from './anciens.mjs';
import { Toile } from './toile.mjs';
import { TOUS, lettre } from './police.mjs';
import { DIRS, EXPR, QUI, tete, corps, caseAcc, accTete, accCorps } from './personnages.mjs';
import { chat } from './essais-personnages.mjs';
import { FONDS } from './decors-livry.mjs';
import { OBSTACLES, socle } from './accessoires-livry.mjs';
import { ENNEMIS, imagesEnnemi } from './ennemis-livry.mjs';
import * as JC from './jc.mjs';
import { FONDS2 } from './decors-paris.mjs';
import { rue, colonne, boucheMetro, bancParis } from './paris-rue.mjs';
import { saintMichel } from './paris-fontaine.mjs';
import { DEHORS, quaiDevant, bateauMouche, ailes, voilier, VOILIERS } from './paris-dehors.mjs';
import { DEDANS, rameMetro } from './paris-dedans.mjs';
import { OBSTACLES2 } from './accessoires-paris.mjs';
import { ENNEMIS2 } from './ennemis-paris.mjs';
import * as Ju from './jury.mjs';
import * as O from './objets.mjs';
import * as Sc from './scenes.mjs';
import { salon } from './notre-salon.mjs';
import { titre } from './titre.mjs';
import { LIEUX_JOUR } from './lieux-jour.mjs';
import { LIEUX_JOUR2 } from './lieux-jour2.mjs';
import { LIEUX_JOUR3 } from './lieux-jour3.mjs';
import { marche, magasin, montgolfiere, canards, oiseau } from './marche-magasin.mjs';
import { invader, NOMS_INVADERS, telephone, telephoneMain, tirsInvaders } from './invaders.mjs';
import { marionnette } from './guignol.mjs';
import { CHEZ_NOUS, MEUBLES } from './chez-nous.mjs';
import { OBSTACLES3 } from './accessoires-jour.mjs';
import { ENNEMIS3 } from './ennemis-jour.mjs';
import * as J from './objets-jour.mjs';
import * as G from './gare.mjs';
import { VILLES_HK } from './villes-hk.mjs';
import { VILLES_SZ } from './villes-sz.mjs';
import { VILLES_GL } from './villes-gl.mjs';
import { VILLES_CQ, bouillon } from './villes-cq.mjs';
import { VOYAGE, MEUBLES_AVION } from './voyage.mjs';
import { NOMS_PNJ, gens, tetePNJ } from './pnj.mjs';
import { HALTES, COUCHES_RADEAU, lanterneEau } from './haltes.mjs';
import { OBSTACLES4, PAYSAGE4, libellule } from './accessoires-chine.mjs';
import { ENNEMIS4 } from './ennemis-chine.mjs';
import * as V from './objets-chine.mjs';
import * as Po from './poulet.mjs';
import * as BV from './bangkok-ville.mjs';
import * as BM from './bangkok-marche.mjs';
import * as BT from './bangkok-temples.mjs';
import * as BN from './bangkok-nuit.mjs';
import * as BH from './bangkok-haltes.mjs';
import { OBSTACLES_TH, MEUBLES_TH } from './accessoires-thai.mjs';
import { ENNEMIS_TH } from './ennemis-thai.mjs';
import * as TH from './objets-thai.mjs';
import * as Du from './durian.mjs';
import { DEHORS_NOEL } from './noel-dehors.mjs';
import { DEDANS_NOEL } from './noel-dedans.mjs';
import { ENNEMIS_NOEL, tirsNoel } from './ennemis-noel.mjs';
import { OBSTACLES_NOEL, MEUBLES_NOEL } from './accessoires-noel.mjs';
import * as No from './objets-noel.mjs';
import * as Pa from './paquet.mjs';
accTete.bonnet = No.accBonnet; accCorps.pull = No.accPull;
accTete.chapeau = V.accChapeau; accTete.mongkol = TH.accMongkol; Object.assign(accCorps, { pantalon: TH.accPantalon, malai: TH.accMalai, sai: TH.accSai });
const FONDS_TH = { hall: BV.hall, soi: BV.soi, passerelle: BV.passerelle, plantes: BM.plantes, animaux: BM.animaux, fleuve: BT.fleuve, arun: BT.arun, palais: BT.palais, yaowarat: BN.yaowarat, cuisine: BN.cuisine, ring: BN.ring, kraprao: BH.kraprao, superette: BH.superette, 'jardin-varan': BH.jardin, piscine: BH.piscine };

const MEUBLES_PARIS = { colonne, 'bouche-metro': boucheMetro, 'banc-paris': bancParis, 'quai-devant': quaiDevant, 'bateau-mouche': bateauMouche, 'rame-paris': rameMetro, ailes, voiliers: () => VOILIERS.map((c) => voilier(c)), montgolfiere, canards, oiseau, marionnette };

const bande = (images) => { const l = Math.max(...images.map((i) => i.l)), h = Math.max(...images.map((i) => i.h)), t = new Toile(l * images.length, h); images.forEach((im, i) => t.colle(im, i * l + ((l - im.l) >> 1), h - im.h)); return { toile: t, l, h, n: images.length }; };
const miroir = (i) => { const t = new Toile(i.l, i.h); t.colle(i, 0, 0, 1, true); return t; };
// Rassemble plusieurs listes de dessins, et refuse deux dessins du même nom (l'un effacerait l'autre).
const tous = (...listes) => { const r = {}; for (const l of listes) for (const [n, f] of Object.entries(l)) { if (r[n]) throw new Error(`Deux dessins s'appellent « ${n} » : renomme le plus récent.`); r[n] = f; } return Object.entries(r); };
const icone = (f) => { const t = new Toile(30, 30); f(t); return t.contour('#2a1a24'); };

// Police : une image et un fichier XML que Phaser sait lire. bord = contour sombre autour des lettres.
function police(bord) {
  const LG = 512, HC = 15, places = []; let x = 1, y = 0; // deux pixels vides entre les lignes : sinon la suivante déborde sous le texte agrandi
  for (const c of TOUS) { const g = lettre(c); if (x + g.l + 3 > LG) { x = 1; y += HC + 2; } places.push([c, g, x, y]); x += g.l + 4; }
  const t = new Toile(LG, y + HC);
  for (const [, g, X, Y] of places) { if (bord) g.pts.forEach(([a, b]) => { for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) t.px(X + a + i, Y + 4 + b + j, '#1e1226'); }); g.pts.forEach(([a, b]) => t.px(X + a, Y + 4 + b, '#ffffff')); }
  const nom = bord ? 'police-bord' : 'police', cars = places.map(([c, g, X, Y]) => `<char id="${c.codePointAt(0)}" x="${X - 1}" y="${Y}" width="${g.l + 2}" height="${HC}" xoffset="-1" yoffset="0" xadvance="${g.l + 1}" page="0" chnl="15"/>`);
  return { nom, toile: t, xml: `<?xml version="1.0"?>\n<font><info face="${nom}" size="15"/><common lineHeight="13" base="11" scaleW="${LG}" scaleH="${t.h}" pages="1"/><pages><page id="0" file="${nom}.png"/></pages><chars count="${cars.length}">\n${cars.join('\n')}\n</chars></font>\n` };
}

// part = [k, n] : ne dessine qu'une image sur n (pour répartir le travail entre plusieurs cœurs de l'ordinateur).
export function planches(part = [0, 1]) {
  const p = {}, vus = new Set(), met = (nom, dessine) => { if (vus.has(nom)) throw new Error(`Image déjà dessinée : ${nom}`); vus.add(nom); if (vus.size % part[1] === part[0]) p[nom] = bande([dessine()].flat()); };
  for (const [nom, q] of Object.entries(QUI)) { met(`tete-${nom}`, () => DIRS.flatMap((d) => EXPR.map((e) => tete(q, d, e)))); met(`corps-${nom}`, () => DIRS.flatMap((d) => [0, 1, 2, 3, 4].map((i) => corps(q, d, i)))); }
  for (const n of Object.keys(accTete)) met(`acc-${n}`, () => DIRS.flatMap((d) => EXPR.map(() => caseAcc('tete', n, d, 0))));
  for (const n of Object.keys(accCorps)) met(`acc-${n}`, () => DIRS.flatMap((d) => [0, 1, 2, 3, 4].map((i) => caseAcc('corps', n, d, i))));
  for (const n of ['minette', 'curry']) { met(n, () => chat(n)); met(`objet-${n}`, () => chat(n)); }
  for (const [n, f] of tous(FONDS, FONDS2, { rue, 'saint-michel': saintMichel }, DEHORS, DEDANS, LIEUX_JOUR, LIEUX_JOUR2, LIEUX_JOUR3, { marche, magasin }, CHEZ_NOUS, G.FONDS_GARE, VILLES_HK, VILLES_SZ, VILLES_GL, VILLES_CQ, VOYAGE, HALTES, FONDS_TH, DEHORS_NOEL, DEDANS_NOEL, FETE_NOEL, FINAL_NOEL, { rangement })) met(`fond-${n}`, () => f());
  for (const [n, f] of tous(OBSTACLES, OBSTACLES2, OBSTACLES3, OBSTACLES4, OBSTACLES_TH, OBSTACLES_NOEL, OBSTACLES_FETE)) met(`obs-${n}`, () => f());
  met('socle', () => socle());
  for (const [n, e] of tous(ENNEMIS, ENNEMIS2, ENNEMIS3, ENNEMIS4, ENNEMIS_TH, ENNEMIS_NOEL)) met(`en-${n}`, () => imagesEnnemi(e));
  met('jc-corps', () => JC.corpsJC()); met('jc-tete', () => [0, 1, 2, 3, 4].map(JC.teteJC)); met('jc-poing', () => [JC.poingJC(0), JC.poingJC(1)]); met('jc-manche', () => JC.mancheJC());
  met('jury', () => [0, 1, 2].flatMap((n) => [0, 1, 2, 3, 4].map((e) => Ju.examinateur(n, e)))); met('jury-bureau', () => Ju.bureauJury()); met('jury-tampon', () => Ju.tampon()); met('jury-marque', () => Ju.marque()); met('jury-question', () => [Ju.bulleQuestion(0), Ju.bulleQuestion(1)]); met('copie', () => O.copie()); met('tirs-paris', () => O.tirsParis());
  for (const [n, f] of tous(O.OBJETS, J.OBJETS3, V.OBJETS4, TH.OBJETS_TH, No.OBJETS_NOEL)) met(`objet-${n}`, () => icone(f));
  for (const [n, f] of tous(O.SOUVENIRS, J.SOUVENIRS3, V.SOUVENIRS4, TH.SOUVENIRS_TH, No.SOUVENIRS_NOEL)) met(n, () => icone(f));
  for (const [n, f] of Object.entries(O.PICKUPS)) met(`ramasse-${n}`, () => f()); met('ramasse-lait', () => V.lait());
  for (const [n, f] of tous(MEUBLES, MEUBLES_PARIS, MEUBLES_AVION, PAYSAGE4, COUCHES_RADEAU, MEUBLES_TH, MEUBLES_NOEL, MEUBLES_FETE, MEUBLES_RANGEMENT)) met(`meuble-${n}`, () => f()); for (const [n, f] of Object.entries(BAZAR)) met(`bazar-${n}`, () => f()); // ce qui traîne, dans le grand rangement
  for (const n of NOMS_PNJ) met(`pnj-${n}`, () => [0, 1, 2].map((i) => gens(n, i))); met('tete-serveuse', () => tetePNJ('serveuse')); // les gens : repos, geste, yeux fermés
  for (const n of NOMS_INVADERS) met(`invader-${n}`, () => invader(n)); met('telephone', () => telephone()); met('telephone-main', () => telephoneMain()); met('tirs-invaders', () => tirsInvaders()); // les mosaïques à flasher
  met('lueur', () => V.lueur()); met('halo', () => V.lueur(300, 210));
  met('conducteur', () => [0, 1, 2, 3, 4, 5, 6, 7].map(G.conducteur)); met('tete-conducteur', () => G.teteConducteur()); met('rer-motrice', () => [G.motrice(), miroir(G.motrice()), G.motrice(true), miroir(G.motrice(true))]); met('rer-wagon', () => G.wagon()); met('feu', () => [G.feu(false), G.feu(true)]); met('patient', () => [0, 1, 2, 3].map(J.patient)); met('tete-patient', () => J.tetePatient()); met('tete-patient-gueri', () => J.tetePatient(true)); met('tirs-jour', () => J.tirsJour());
  // Étage 4 : ce qui bouge en Chine, puis le Poulet et tout son piment
  const n4 = [0, 1, 2, 3]; met('libellule', () => [libellule(0), libellule(1)]); met('bouillon', () => n4.map(bouillon)); met('lanterne-eau', () => [lanterneEau(0), lanterneEau(1)]); met('sceau', () => Object.keys(V.SCEAUX).map(V.sceau)); met('tirs-chine', () => V.tirsChine()); met('eclabousse', () => V.eclabousse());
  for (const ph of [0, 1, 2]) met(`poulet-${ph + 1}`, () => Array.from({ length: Po.POSES }, (_, i) => Po.poulet(ph, i))); met('poulet-calme', () => [0, 1, 2, 10, 11].map((i) => Po.poulet(3, i))); met('tete-poulet', () => Po.tetePoulet()); met('tete-poulet-calme', () => Po.tetePoulet(true));
  met('feu-crete', () => n4.map(Po.crete)); met('feu-queue', () => n4.map(Po.queue)); met('brasier', () => n4.map(Po.brasier)); met('flammeche', () => n4.map(Po.flammeche)); met('flaque', () => n4.map(Po.flaque)); met('zone-huile', () => Po.zone()); met('geyser', () => n4.map(Po.geyser)); met('piment-ciel', () => [Po.pimentCiel(0), Po.pimentCiel(1)]); met('verre-lait', () => [0, 1, 2].map(Po.verre));
  // Étage Thaïlande : ce qui bouge à Bangkok, puis le Durian royal
  const n2 = [0, 1], n3 = [0, 1, 2]; met('varan', () => n3.map(BH.varan)); met('eau-piscine', () => n4.map(BH.eauPiscine)); met('ascenseur', () => n3.map(BH.ascenseur)); met('lanterne-ciel', () => n2.map(BH.lanterneCiel)); met('plaque', () => TH.PLAQUES.map(TH.plaque)); met('tirs-thai', () => TH.tirsThai());
  for (const ph of n3) met(`durian-${ph + 1}`, () => Array.from({ length: Du.POSES }, (_, i) => Du.durian(ph, i))); met('durian-calme', () => [0, 1, 2, 9, 10, 11].map((i) => Du.durian(3, i))); met('durian-boule', () => n3.map(Du.boule)); met('durian-ouvert', () => Du.ouvert()); met('tete-durian', () => Du.teteDurian()); met('tete-durian-calme', () => Du.teteDurian(true)); met('epines', () => n4.map(Du.epinesSol)); met('riz', () => n4.map(Du.rizSol)); met('ventilateur', () => n4.map(Du.ventilateur)); met('vague', () => n4.map(Du.vague));
  // Étage de Noël : ce qu'on se lance, puis le Grand Paquet et ses surprises
  met('tirs-noel', () => tirsNoel(Toile, '#2a1a24')); for (const u of n3) met(`paquet-${u + 1}`, () => Array.from({ length: Pa.FACES }, (_, e) => Pa.corpsPaquet(u, e))); met('paquet-couvercle', () => n3.map(Pa.couvercle)); met('paquet-interieur', () => Pa.interieur()); met('ressort', () => Pa.ressort()); for (const [n, f] of Object.entries(Pa.SURPRISES)) met(`surprise-${n}`, () => f());
  for (const [n, f] of Object.entries(ANCIENS)) met(`ancien-${n}`, () => f()); met('tete-chapeau', () => teteChapeau());
  met('ruban', () => Pa.ruban()); met('bout-ruban', () => Pa.boutRuban()); met('cadeau-ciel', () => Pa.cadeauCiel()); met('tete-paquet', () => Pa.tetePaquet()); met('tete-paquet-content', () => Pa.tetePaquet(true)); met('plaid', () => Pa.plaid());
  met('tirs', () => O.tirs()); met('tirs-ennemis', () => O.tirsEnnemis()); met('hud-coeurs', () => O.hud()); met('particules', () => O.particules()); met('taches', () => O.taches()); met('ombre', () => O.ombreSol()); met('fente', () => O.fente()); met('page', () => O.page());
  for (const s of ['haut', 'bas', 'cote']) met(`porte-noel-${s}`, () => ['normale', 'boss', 'bonus', 'secrete'].flatMap((g) => [porteNoel(g, s, false), porteNoel(g, s, true)]));
  for (const s of ['haut', 'bas', 'cote']) met(`porte-${s}`, () => ['normale', 'boss', 'bonus', 'secrete'].flatMap((g) => [O.porte(g, s, false), O.porte(g, s, true)]));
  met('manche', () => O.manche()); met('pommeau', () => [O.pommeau(false), O.pommeau(true)]); met('pause', () => O.boutonPause()); met('carte', () => O.carte());
  met('fond-salon-noel', () => salon({ noel: true })); met('titre', () => titre()); met('motif', () => Sc.motif()); met('icone', () => Sc.icone()); met('couple', () => Sc.couple()); met('carton', () => Sc.carton()); met('table', () => Sc.tableBasse());
  return { planches: p, polices: [police(false), police(true)] };
}
