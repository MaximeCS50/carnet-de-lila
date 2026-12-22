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
  fin: { avant: [`Et puis on est rentrés.`, `Le canapé, un plaid, toi et moi.`, `Voilà tout ce que je voulais te raconter.`], message: `Joyeux Noël mon amour,\nde la part de ton compagnon pour la vie.`, souvenirs: `Les souvenirs que tu as ramassés`, rejouer: `Rejouer`, titre: `Fermer le carnet` },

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

  // Phrases propres à un étage ; elles remplacent celles du dessus.
  maxEtage: {
    2: { entree: [`Cinq ans, et tu vises toujours aussi bien.`, `Cette fois, je t'aide.`, `Paris, c'est mieux à deux.`, `Après ça, on prend un café ?`, `Je couvre ta gauche !`], vide: [`T'es trop forte.`, `Bientôt diplômée !`, `On n'a pas perdu la main.`], boss: [`Tu connais ton sujet par cœur !`], vulnerable: [`Il cherche ses mots, vas-y !`, `Maintenant, réponds avec le cœur !`], victoire: [`Ma psychologue préférée !`] },
  },

  // Pour chaque objet : le nom, le souvenir, puis ce qu'il change dans le jeu.
  objets: {
    baladeur: [`L'écouteur partagé`, `Un pour toi, un pour moi, la même chanson en boucle.`, `Tes cœurs partent plus vite.`],
    sweat: [`Le sweat de Max`, `Emprunté un soir de froid. Jamais rendu.`, `Tes cœurs sont plus gros et plus forts.`],
    scoubidou: [`Le scoubidou`, `Commencé en perm, jamais terminé.`, `Tes cœurs tournent vers leur cible.`],
    gloss: [`Ton gloss cerise`, `Max en a eu plein la joue. Il n'a rien dit.`, `Tes cœurs font plus d'effet.`],
    mot: [`Le petit mot de Max`, `« Tu veux être ma copine ? » Deux cases : Oui, et Oui.`, `Tu lances deux cœurs à la fois.`],
    baskets: [`Les baskets rouges de Max`, `Trois tailles trop grandes. Tu les gardes quand même.`, `Tu cours plus vite.`],
    gomme: [`La gomme gravée`, `« M + L », au compas. Pas très discret.`, `Tes cœurs rebondissent sur les murs.`],
    bracelet: [`Le bracelet de Lk`, `Ta meilleure amie veille sur toi, même ici.`, `Un cœur de vie en plus.`],
    stylo: [`Le stylo quatre couleurs`, `Celui des petits cœurs dans tes marges.`, `Tes cœurs traversent les ennemis.`],
    cafe: [`Le café de la machine`, `Pas bon. Indispensable.`, `Tes cœurs partent plus vite.`],
    surligneur: [`Le surligneur jaune`, `Tout est important. Donc tout est jaune.`, `Tes cœurs sont plus forts et traversent.`],
    ticket: [`Le ticket de métro`, `Changement à Châtelet. Courage.`, `Tu cours plus vite.`],
    echarpe: [`L'écharpe moutarde`, `Elle sent encore un peu son parfum à lui.`, `Un cœur de vie en plus.`],
    freud: [`Le gros livre de psycho`, `Neuf cents pages. Tu l'as vraiment lu.`, `Tes cœurs sont plus gros et plus forts.`],
    papillons: [`Les petits papiers collants`, `Un sur l'écran, un sur le frigo, un sur le chat.`, `Tu lances un cœur de plus.`],
    cle: [`La clé avec le mémoire`, `« memoire_final_v7_VRAIMENT_final »`, `Tes cœurs tournent vers leur cible.`],
    totebag: [`Le grand sac en toile`, `Il contient deux livres, un gilet et toute ta vie.`, `Tes cœurs vont plus loin.`],
    minette: [`Minette`, `Petite, grise, tout en poils. Elle décide de tout.`, `Elle attrape les tirs qui t'approchent.`],
    curry: [`Curry`, `Gros, roux, et persuadé d'être léger.`, `Il bondit sur les ennemis.`],
    diplome: [`Ton master de psychologie`, `Mention très bien. Bravo, Lila.`, `Des cœurs de toutes les couleurs, bien plus forts.`],
    max2: [`Max, version 2`, `Plus grand, plus barbu, toujours aussi bavard.`, `Il lance des cœurs avec toi.`],
    max: [`Max !`, `Il te suit partout. Il parle un peu trop.`],
  },
  souvenirs: {
    'souvenir-carnet': [`Le carnet de liaison`, `« Bavarde en classe. » Signé : tous les profs.`], 'souvenir-casquette': [`La casquette violette`, `La mode de l'époque. On ne juge pas.`], 'souvenir-plume': [`La plume du lac`, `Un cygne l'a laissée le jour du bisou.`],
    'souvenir-photomaton': [`Le photomaton`, `Trois photos, trois grimaces, aucune sérieuse.`], 'souvenir-marque': [`Le marque-page`, `Il est resté page 12 pendant tout un hiver.`], 'souvenir-plan': [`Le plan du métro`, `Tous les chemins mènent à Saint-Michel.`],
  },

  etages: {
    1: { chapitre: `Chapitre 1`, nom: `L'adolescence`, lieu: `Livry-Gargan`, fin: `Fin du chapitre 1` },
    2: { chapitre: `Chapitre 2`, nom: `Les retrouvailles`, lieu: `Paris, cinq ans plus tard`, fin: `Fin du chapitre 2` },
  },
  // La rencontre : personne ne parle. Seulement le carnet, au début et à la fin.
  college: {
    debut: `Un matin comme les autres, devant le collège.`,
    fin: `On ne s'est pas dit un mot, ce jour-là.`,
    fin2: `Mais ce regard, je l'ai gardé.`,
  },
  lac: {
    indice: `Il y a quelqu'un devant l'eau…`,
    debut: `Le lac Sévigné, un soir. Les lampadaires venaient de s'allumer.`,
    max: `Euh… tu as vu les cygnes ?`,
    lila: `Je ne regarde pas les cygnes.`,
    bisou: `Notre premier bisou.`,
    fin: `Depuis ce soir-là, je te suis partout.`,
  },
  retrouvailles: {
    debut: `Cinq ans ont passé. Paris est grand, et tu le traverses toute seule.`,
    indice: `Cette silhouette, devant la fontaine…`,
    place: `Place Saint-Michel. Tout le monde se donne rendez-vous ici.`,
    max1: `Lila ? C'est bien toi ?`,
    lila1: `Tu portes des lunettes, maintenant.`,
    max2: `C'est pour être sûr de ne plus te perdre de vue.`,
    lila2: `Cinq ans… et tu as déjà trouvé une phrase nulle.`,
    fin: `Cette fois, on ne s'est plus quittés.`,
    studio: `Ton petit studio. Quelqu'un t'attendait… même deux.`,
  },
  jury: { nom: `Le jury`, titre: `de mémoire`, complet: `Le jury de mémoire`,
    intro: [`Bonjour, mademoiselle. Vous avez vingt minutes.`, `J'ai annoté votre mémoire. Un peu. Partout.`, `Et moi, j'ai apporté mon tampon.`],
    copies: [`Page 12, une virgule !`, `Et vos sources ?`, `J'ai tout souligné.`], tampons: [`À REVOIR !`, `Et ça ? À REVOIR !`, `Tampon !`], questions: [`Une petite question…`, `Et Freud, dans tout ça ?`, `Vous êtes bien sûre ?`],
    fatigue: [`Hum… un verre d'eau.`, `Où est ma page…`, `Une seconde…`], protege: [`D'abord mes collègues.`, `Chacun son tour.`], reponses: [`Bien vu !`, `Répondu !`, `Et toc !`],
    convaincu: [`Bon. C'est excellent, je l'avoue.`, `D'accord, d'accord. Validé !`], notes: [`18/20 !`, `17/20 !`], seul: `Alors, voyons ça entre nous.`,
    fin: [`Le jury s'est mis d'accord.`, `Et ce n'est pas tous les jours.`, `Mention très bien. Félicitations, Lila !`] },
  jc: { nom: `JC`, titre: `le boss d'Antonin et Pierre Magne`, complet: `JC le boss d'Antonin et Pierre Magne`, cadeau: `Tiens, un cœur avant de commencer.`,
    intro: [`Alors, on vient jouer dans MON salon ?`, `Essuie tes pieds, je viens de laver le carrelage.`], cris: [`Han !`, `Prends ça !`, `Et une droite !`], sol: [`TREMBLEMENT !`, `Et HOP !`], fatigue: [`Pfff… pfff…`, `Deux… secondes…`, `Point de côté…`], colere: `Bon, là, j'enlève les gants !`,
    fin: [`Pfiou… Respect, petite.`, `Bon. Prends soin d'elle, le frisé.`] },
};
