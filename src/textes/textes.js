// TOUS les textes du jeu. Tu peux tout changer ici : garde les guillemets ` ` et les virgules.
// Une bulle de Max doit rester courte (moins de 45 lettres environ).
export const TEXTES = {
  titre: { nom: `Le Carnet de Lila`, sous: `Une aventure rien que pour toi`, jouer: `Ouvrir le carnet`, continuer: `Reprendre`, nouveau: `Nouvelle partie`,
    installer: `Plein écran : bouton Partager, puis « Sur l'écran d'accueil »`, clavier: `ZQSD pour bouger, flèches pour les cœurs` },
  aide: { tactile: [`Pouce gauche : marcher`, `Pouce droit : lancer des cœurs`], clavier: [`ZQSD : marcher`, `Flèches : lancer des cœurs`] },
  pause: { titre: `Pause`, reprendre: `Reprendre`, sonOui: `Son : oui`, sonNon: `Son : non`, quitter: `Fermer le carnet`, objets: `Dans tes poches`, rien: `Rien pour l'instant` },
  perdu: { titre: `Oh non, un gros chagrin…`, sous: `Un câlin, et on recommence ce chapitre.`, bouton: `Câlin` },
  passer: `Passer`,
  suite: `Touche pour continuer`,
  fin: { avant: [`Et puis on est rentrés.`, `Le canapé, les chats, toi et moi.`, `Voilà tout ce que je voulais te raconter.`], message: `Joyeux Noël mon amour,\nde la part de ton compagnon pour la vie.`, souvenirs: `Les souvenirs que tu as ramassés`, rejouer: `Rejouer`, titre: `Fermer le carnet` },

  // Les bulles de Max. Il en choisit une au hasard dans chaque liste.
  max: {
    entree: [`Je suis juste derrière toi !`, `Attention, ça a l'air fâché.`, `Tu gères. Moi, je porte la carte.`, `Vise bien, mon cœur.`, `Je surveille tes arrières.`, `Oh. Ils sont plusieurs.`],
    vide: [`T'es trop forte.`, `Même pas peur.`, `Et voilà le travail !`, `On fait une sacrée équipe.`, `Je t'avais dit que tu gérais.`],
    danger: [`Prends ton temps, je suis là.`, `Respire. On recule un peu ?`, `Bouge, ne reste pas dans un coin !`, `Il te faut un cœur, vite !`],
    aie: [`Hé ! On ne la touche pas !`, `Aïe. Bisou magique ?`],
    bonus: [`Oh, un cadeau ! C'est pour toi.`, `Prends-le, il est pour toi.`],
    secret: [`Une cachette ! J'en étais sûr.`],
    indice: [`Tu sens ce courant d'air ?`, `Ce mur sonne creux, non ?`],
    souvenir: [`Garde-le bien, celui-là.`, `Tu te rappelles ?`],
    boss: [`C'est JC… Évite ses poings !`],
    vulnerable: [`Il est essoufflé, vas-y !`, `Maintenant ! Bisous !`],
    victoire: [`Je n'ai jamais douté. Presque.`],
  },

  objets: {
    baladeur: [`Le vieux baladeur`, `Un écouteur chacun. Tes cœurs partent plus vite.`], barrette: [`La barrette étoile`, `Ça brille. Tes cœurs sont plus gros.`],
    scoubidou: [`Le scoubidou`, `Tout tordu : tes cœurs tournent vers leur cible.`], gloss: [`Le gloss cerise`, `Des bisous qui collent. Tes cœurs font plus d'effet.`],
    mot: [`Le mot plié en quatre`, `« Tu m'aimes ? Oui / Oui ». Deux cœurs à la fois.`], baskets: [`Les baskets dorées`, `Interdites en sport. Tu cours plus vite.`],
    gomme: [`La gomme bicolore`, `Le côté bleu troue la feuille. Tes cœurs rebondissent.`], bracelet: [`Le bracelet d'amitié`, `Un nœud, un vœu. Un cœur de plus.`],
    stylo: [`Le stylo quatre couleurs`, `Toutes les couleurs ! Tes cœurs traversent.`], max: [`Max !`, `Il te suit partout. Il parle un peu trop.`],
  },
  souvenirs: {
    'souvenir-carnet': [`Le carnet de liaison`, `« Bavarde en classe. » Signé : tous les profs.`], 'souvenir-casquette': [`La casquette violette`, `La mode de l'époque. On ne juge pas.`], 'souvenir-plume': [`La plume du lac`, `Un cygne l'a laissée le jour du bisou.`],
  },

  etages: {
    1: { chapitre: `Chapitre 1`, nom: `L'adolescence`, lieu: `Livry-Gargan`, fin: `Fin du chapitre 1` },
  },
  college: {
    debut: `Livry-Gargan. Un matin comme les autres, devant le collège.`,
    vu: `Et là, je t'ai vue.`,
    silence: `Plus de cour, plus de cloche, plus un bruit. Juste toi.`,
    max: `Bnj… Bonj… B…`,
    lila: `Hein ?`,
    sonnerie: `DRIIIING !`,
    fuite: `Je… j'ai maths !`,
    fin: `J'étais déjà amoureux. Je ne te l'ai juste pas dit tout de suite.`,
  },
  lac: {
    indice: `Il y a quelqu'un devant l'eau…`,
    debut: `Le lac Sévigné, un soir. Les lampadaires venaient de s'allumer.`,
    max: `Euh… tu as vu les cygnes ?`,
    lila: `Je ne regarde pas les cygnes.`,
    bisou: `Notre premier bisou.`,
    fin: `Depuis ce soir-là, je te suis partout.`,
  },
  jc: { nom: `JC`, titre: `Le gros costaud du gymnase`, cadeau: `Tiens, un cœur avant de commencer.`,
    intro: [`Alors, on vient jouer dans MON gymnase ?`, `Échauffe-toi bien, petite.`], cris: [`Han !`, `Prends ça !`, `Et une droite !`], sol: [`TREMBLEMENT !`, `Et HOP !`], fatigue: [`Pfff… pfff…`, `Deux… secondes…`, `Point de côté…`], colere: `Bon, là, j'enlève les gants !`,
    fin: [`Pfiou… Respect, petite.`, `Bon. Prends soin d'elle, le frisé.`] },
};
