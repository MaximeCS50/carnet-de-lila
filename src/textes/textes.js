// TOUS les textes du jeu. Tu peux tout changer ici : garde les guillemets ` ` et les virgules.
// Une bulle de Max doit rester courte (moins de 45 lettres environ).
export const TEXTES = {
  titre: { nom: `The Binding of Lilo`, sous: `Une aventure rien que pour toi`, jouer: `Ouvrir le carnet`, continuer: `Reprendre`, nouveau: `Nouvelle partie`, essai: `Essai`, essaiAide: `Mode essai : la vraie partie ne bouge pas`,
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
    2: { entree: [`Toutes ces années, et tu vises toujours aussi bien.`, `Cette fois, je t'aide.`, `Paris, c'est mieux à deux.`, `Après ça, on prend un café ?`, `Je couvre ta gauche !`], vide: [`T'es trop forte.`, `Bientôt diplômée !`, `On n'a pas perdu la main.`], boss: [`Tu connais ton sujet par cœur !`], vulnerable: [`Il cherche ses mots, vas-y !`, `Maintenant, réponds avec le cœur !`], victoire: [`Ma psychologue préférée !`] },
    // Étage 3 : une phrase par lieu (le nom du décor), puis les phrases générales
    3: { entree: [`On devait juste acheter une lampe.`, `Attention derrière toi, mon cœur.`], vide: [`Place nette !`, `T'es trop forte.`, `Livraison effectuée.`, `Allez, on continue la balade.`, `Prochaine visite ?`],
      champ: [`La tour Eiffel ! Et presque personne devant.`], canal: [`Le canal. Après, on s'assoit au bord ?`], marche: [`Deux euros les trois… trois quoi ?`], passage: [`J'adore ces passages. On ne sait jamais où ça sort.`], toits: [`Ne regarde pas en bas. Regarde-moi.`], musee: [`Chut. Ici, même les tableaux te regardent.`], magasin: [`On vient pour une lampe. UNE lampe.`], puces: [`Rien d'utile ici. J'adore. Prends-le !`], fromagerie: [`Respire par la bouche. Oh, un cadeau !`], grenier: [`Une cachette sous les toits !`],
      boss: [`Regarde les feux avant de traverser !`], vulnerable: [`Il prend sa pause, vas-y !`, `Maintenant, mon cœur !`], victoire: [`Un RER à l'heure. C'est historique.`] },
    // Étage 4 : la Thaïlande, une phrase par lieu, puis les phrases générales
    4: { entree: [`On devait juste acheter de l'eau.`, `Il fait 38. À l'ombre. Il n'y a pas d'ombre.`, `Je te suis. Enfin, je fonds derrière toi.`, `Derrière toi, mon cœur !`], vide: [`T'es trop forte.`, `On l'a bien mérité, notre kra pao.`, `Je propose une pause. Avec clim.`, `Trois semaines comme ça ? Je signe.`, `Allez, encore une petite rue.`],
      soi: [`On traverse ? Regarde des deux côtés. Deux fois.`], passerelle: [`Un scooter. Sur la passerelle. Évidemment.`], plantes: [`Non, elle ne rentre pas dans la valise. Quoique…`], animaux: [`Ne regarde pas les lapins. NE REGARDE PAS LES…`], arun: [`Cache tes lunettes, il y a des singes.`], palais: [`La statue a bougé. Je te jure qu'elle a bougé.`], yaowarat: [`Ça sent tellement bon que j'ai faim des yeux.`], cuisine: [`On prend un de chaque ? Un de CHAQUE ?`],
      kraprao: [`Devine ce qu'on mange ce soir.`], superette: [`On entre juste pour la clim. Cinq minutes.`], 'jardin-varan': [`Chut… un dragon. Un petit. Enfin, un moyen.`],
      boss: [`Les ventilateurs ! Va les allumer !`], vulnerable: [`Il est planté, vas-y !`, `Maintenant, mon cœur !`], ventilo: [`De l'air, vite !`, `Le ventilateur, là-bas !`, `Respire par la bouche !`], victoire: [`On a goûté un roi. Il était délicieux.`] },
    // Étage 5 : la Chine, une phrase par lieu, puis les phrases générales
    5: { entree: [`C'était sur la carte, ça ?`, `Je te suis. Mon téléphone est à plat.`, `Souris, je filme !`, `Derrière toi, mon cœur !`], vide: [`T'es trop forte.`, `On mange quoi, maintenant ?`, `J'ai tout filmé. À l'envers.`, `Allez, encore un petit quartier.`, `Je note : ne plus énerver le quartier.`],
      ruelle: [`Ça sent la brioche. Et les ennuis.`], baie: [`Quand le tramway sonne, on s'écarte !`], tours: [`Lève la tête : les drones écrivent ton nom !`], ecrans: [`Tiens, on passe à la télé.`], riviere: [`On dirait une peinture. Avec des moustiques.`], rizieres: [`Le buffle nous regarde. Non : il TE regarde.`], escaliers: [`Quatre cents marches. Et un seul Max.`], fondue: [`Un métro qui traverse un immeuble. Normal.`],
      'maison-the': [`On s'assoit cinq minutes ?`], 'marche-nuit': [`Choisis ! Enfin… choisis vite, j'ai faim.`], grotte: [`Une grotte arc-en-ciel ! Fais un vœu.`],
      boss: [`Vise quand il souffle !`], vulnerable: [`Il manque d'air, vas-y !`, `Maintenant, mon cœur !`], lait: [`Un verre de lait, là-bas !`, `Du lait ! Vite !`, `Du lait ! Ça éteint tout !`], victoire: [`Tu as calmé un poulet en feu. Avec du lait.`] },
    // Étage 6 : dans la boule à neige, une phrase par lieu, puis les phrases générales
    6: { entree: [`Tout est mignon, ici. Et tout nous attaque.`, `Je n'ai plus d'orteils. Mais je te suis !`, `Derrière toi, mon cœur !`, `On m'avait dit « Noël au calme ».`, `Je porte les paquets. Tous les paquets.`], vide: [`T'es trop forte.`, `Et zéro décoration cassée. Bon, deux.`, `Tu as de la neige sur le nez. Bouge pas.`, `Un de moins sur la liste du père Noël.`, `On mange quoi, au réveillon ?`, `Je ne sens plus mes mains. Tiens-les, pour voir ?`],
      village: [`On est DANS la boule à neige ?!`], 'pain-epice': [`J'ai léché un mur. Je recommande.`], 'lac-gele': [`Je sais très bien patiner. Regarde pas.`], 'gare-noel': [`Voie 24 et demie. Fonce dans le mur, il paraît.`], 'grande-salle': [`Alohom… Non, rien. Ça ne marche jamais.`], foret: [`Son nez clignote. Il tourne à droite, tu crois ?`],
      vitrines: [`Une boutique à ton nom ! Mon compte en banque a peur.`], atelier: [`Jour J moins un. Ici, personne n'a dormi.`], manege: [`Je te gagne une peluche. Ou je me ruine. Les deux.`], tour: [`Ce chapeau vient de ronfler.`], 'jardin-neige': [`Cette maison doit se voir depuis l'espace.`], igloo: [`Attends… c'est LUI ?`],
      boss: [`Vise quand son nœud se défait !`], vulnerable: [`Il est épuisé, vas-y !`, `Maintenant, mon cœur !`], victoire: [`Tout ça pour un plaid. Ça valait le coup.`] },
  },

  // Les quartiers de Bangkok et les villes de Chine : le numéro de l'image, le nom, la petite phrase (et « plaque » pour les plaques de rue)
  villes: { sk: [0, `Sukhumvit`, `La rue de notre hôtel`, 'plaque'], ck: [1, `Chatuchak`, `Le marché où l'on se perd exprès`, 'plaque'], pn: [2, `Phra Nakhon`, `Le vieux Bangkok, tout en or`, 'plaque'], yw: [3, `Yaowarat`, `Chinatown, quand la nuit tombe`, 'plaque'],
    hk: [0, `Hong Kong`, `Le port aux parfums`], sz: [1, `Shenzhen`, `La ville du futur`], gl: [2, `Guilin`, `La rivière et la brume`], cq: [3, `Chongqing`, `La ville qui monte, qui monte`] },

  // Pour chaque objet : le nom, le souvenir, puis ce qu'il change dans le jeu.
  objets: {
    baladeur: [`L'écouteur partagé`, `Un pour toi, un pour moi, la même chanson en boucle.`, `Tes cœurs partent plus vite.`],
    sweat: [`Le sweat de Max`, `Emprunté un soir de froid. Jamais rendu.`, `Tes cœurs sont plus gros et plus forts.`],
    scoubidou: [`Le scoubidou`, `Commencé en perm, jamais terminé.`, `Tes cœurs tournent vers leur cible.`],
    mot: [`Le petit mot de Max`, `« Tu veux être ma copine ? » Deux cases : Oui, et Oui.`, `Tu lances deux cœurs à la fois.`],
    baskets: [`Les baskets rouges de Max`, `Trois tailles trop grandes. Tu les gardes quand même.`, `Tu cours plus vite.`],
    gomme: [`La gomme gravée`, `« M + L », au compas. Pas très discret.`, `Tes cœurs rebondissent sur les murs.`],
    bracelet: [`Le bracelet de Lk`, `Ta meilleure amie veille sur toi, même ici.`, `Un cœur de vie en plus.`],
    stylo: [`Le stylo quatre couleurs`, `Celui des petits cœurs dans tes marges.`, `Tes cœurs traversent les ennemis.`],
    cafe: [`Le café crème du matin`, `Brûlant. Indispensable.`, `Tes cœurs partent plus vite.`],
    surligneur: [`Le surligneur jaune`, `Tout est important. Donc tout est jaune.`, `Tes cœurs sont plus forts et traversent.`],
    ticket: [`Le ticket de métro`, `Changement à Châtelet. Courage.`, `Tu cours plus vite.`],
    echarpe: [`L'écharpe moutarde`, `Elle sent encore un peu son parfum à lui.`, `Un cœur de vie en plus.`],
    freud: [`Le gros livre de psycho`, `Neuf cents pages. Tu l'as vraiment lu.`, `Tes cœurs sont plus gros et plus forts.`],
    papillons: [`Les petits papiers collants`, `Un sur l'écran, un sur le frigo, un sur le chat.`, `Tu lances un cœur de plus.`],
    cle: [`La clé avec le mémoire`, `« memoire_final_v7_VRAIMENT_final »`, `Tes cœurs tournent vers leur cible.`],
    totebag: [`Le grand sac en toile`, `Il contient deux livres, un gilet et toute ta vie.`, `Tes cœurs vont plus loin.`],
    divan: [`Le divan de poche`, `Une place, tout confort. On y perd surtout ses clés.`, `Un cœur de vie en plus.`],
    carnet: [`Le carnet qui note tout seul`, `Il écrit « intéressant… » même quand c'est faux.`, `Tes cœurs partent plus vite.`],
    mouchoirs: [`La boîte de mouchoirs infinie`, `Elle a tout entendu. Elle ne dira rien.`, `Tu lances un cœur de plus.`],
    encre: [`La tache d'encre`, `Un papillon ? Un chat ? Non : une tache.`, `Tes cœurs rebondissent sur les murs.`],
    pendule: [`La pendule des cinquante minutes`, `« On va s'arrêter là pour aujourd'hui. »`, `Tes cœurs vont plus vite et plus loin.`],
    tasse: [`La tasse « Hmm, hmm »`, `Deux mots, et tout le monde se sent compris.`, `Tes cœurs sont plus gros et plus forts.`],
    plante: [`La plante confidente`, `Elle sait tout sur tout le monde. Arrose-la bien.`, `Tes cœurs tournent vers leur cible.`],
    lunettes: [`Les lunettes de psy`, `Surtout utiles pour regarder par-dessus.`, `Tes cœurs traversent les ennemis.`],
    plaque: [`Ta plaque dorée`, `« Lila, psychologue. » Ça en jette.`, `Un cœur de vie en plus, et des cœurs plus forts.`],
    billets: [`Deux billets pour Bangkok`, `Le hublot pour toi, les biscuits pour lui.`, `Tu cours plus vite, et te voilà en pleine forme.`],
    pantalon: [`Le pantalon à éléphants`, `Tout le monde a le même. On l'a acheté quand même.`, `Tu cours plus vite.`],
    malai: [`Le collier de jasmin`, `Il sent bon le premier matin.`, `Un cœur de vie en plus.`],
    thethai: [`Le thé thaï glacé`, `Orange fluo, trois sucres. Un par jour, minimum.`, `Tes cœurs partent plus vite.`],
    coco: [`La noix de coco`, `Une coco, deux pailles. Et une seule qui boit.`, `Tu lances un cœur de plus.`],
    baume: [`Le baume qui pique`, `Moustiques, courbatures, chagrins : il soigne tout.`, `Tes cœurs sont plus forts et traversent.`],
    ventilo: [`Le ventilateur de poche`, `Le troisième en une semaine. Il fait ce qu'il peut.`, `Tes cœurs vont plus vite et plus loin.`],
    minituktuk: [`Le mini tuk-tuk`, `Fabriqué avec des canettes. Lui aussi connaît un raccourci.`, `Tes cœurs rebondissent sur les murs.`],
    mongkol: [`Le bandeau du champion`, `Offert par un gecko très bon perdant.`, `Tes cœurs sont plus gros et plus forts.`],
    sai: [`Le fil blanc du temple`, `Noué à ton poignet, avec un vœu dedans.`, `Un cœur de vie en plus, et te voilà en pleine forme.`],
    perles: [`Le thé aux perles`, `Moitié thé, moitié billes. On ne sait jamais qui gagne.`, `Un cœur de vie en plus.`],
    eventail: [`L'éventail du marché`, `Trois secondes d'air frais, une minute de style.`, `Tu lances un cœur de plus.`],
    baguettes: [`Les baguettes de voyage`, `Toi, tu maîtrises. Max, lui, plante ses raviolis.`, `Tes cœurs traversent les ennemis.`],
    cerfvolant: [`Le cerf-volant`, `Il voulait voir la mer. Il a surtout vu un arbre.`, `Tes cœurs vont plus vite et plus loin.`],
    panda: [`Le panda en peluche`, `Acheté « pour offrir ». Il dort dans notre lit.`, `Tes cœurs tournent vers leur cible.`],
    piment: [`Le piment « tout doux »`, `Le vendeur a ri. Beaucoup. C'était un signe.`, `Tes cœurs sont plus gros et bien plus forts.`],
    chapeau: [`Le chapeau de paille pointu`, `Contre la pluie, le soleil et les mauvaises coiffures.`, `Tes cœurs rebondissent sur les murs.`],
    noeud: [`Le nœud porte-bonheur`, `Un seul fil, sans début ni fin. Comme nous.`, `Tes cœurs partent plus vite.`],
    photo: [`La photo du radeau`, `Floue, décadrée, un cormoran au milieu. Parfaite.`, `Un cœur de vie en plus, et des cœurs plus forts.`],
    'bonnet-noel': [`Le bonnet de Noël`, `Le pompon ne sert à rien. C'est le plus important.`, `Tes cœurs partent plus vite et plus fort.`],
    pull: [`Le pull moche`, `Affreux. Magnifique. Il gratte un peu.`, `Un cœur de vie en plus.`],
    'chocolats-chauds': [`Les deux chocolats chauds`, `Un pour toi, un pour moi. Bon, un et demi pour toi.`, `Tes cœurs partent beaucoup plus vite.`],
    'sucre-orge': [`Le sucre d'orge`, `Tout tordu, tout collant, parfait.`, `Tes cœurs tournent vers leur cible.`],
    'guirlande-lumineuse': [`La guirlande lumineuse`, `Démêlée en un temps record : toute une soirée.`, `Un cœur de plus, et toutes les couleurs.`],
    epice: [`Le biscuit de pain d'épices`, `Il sourit. On n'ose plus le manger.`, `Des cœurs plus gros et bien plus forts.`],
    baguette: [`La baguette de sorcier`, `C'est la baguette qui choisit. Elle t'a choisie.`, `Tes cœurs traversent les ennemis.`],
    grelot: [`Le grelot du traîneau`, `On t'entend arriver de loin. Ils ont peur.`, `Tes cœurs volent plus loin et plus vite.`],
    patins: [`Les patins à glace`, `Main dans la main. Surtout pour moi.`, `Tu cours plus vite.`],
    'flocon-porte': [`Le flocon en cristal`, `Il n'y en a pas deux pareils. Je connais ça.`, `Tu lances un cœur de plus.`],
    'boule-sapin': [`Notre première boule de Noël`, `Un sapin… pour le sapin. Choisi à deux.`, `Un cœur de vie en plus, et des cœurs plus forts.`],
    minette: [`Minette`, `Petite, grise, tout en poils. Elle décide de tout.`, `Elle attrape les tirs qui t'approchent.`],
    curry: [`Curry`, `Gros, roux, et persuadé d'être léger.`, `Il bondit sur les ennemis.`],
    diplome: [`Ton master de psychologie`, `Mention très bien. Bravo, Lila.`, `Des cœurs de toutes les couleurs, bien plus forts.`],
    max2: [`Max, version 2`, `Plus grand, plus barbu, toujours aussi bavard.`, `Il lance des cœurs avec toi.`],
    max: [`Max !`, `Il te suit partout. Il parle un peu trop.`],
  },
  souvenirs: {
    'souvenir-carnet': [`Le carnet de liaison`, `« Bavarde en classe. » Signé : tous les profs.`], 'souvenir-casquette': [`La casquette violette`, `La mode de l'époque. On ne juge pas.`], 'souvenir-plume': [`La plume du lac`, `Un cygne l'a laissée le jour du bisou.`],
    'souvenir-photomaton': [`Le photomaton`, `Trois photos, trois grimaces, aucune sérieuse.`], 'souvenir-marque': [`Le marque-page`, `Il est resté page 12 pendant tout un hiver.`], 'souvenir-plan': [`Le plan du métro`, `Tous les chemins mènent à Saint-Michel.`],
    'souvenir-cles': [`Les clés de chez nous`, `Deux trousseaux, une seule porte. Enfin.`], 'souvenir-vinyle': [`Notre premier vinyle`, `Acheté avant la table, avant les chaises, avant tout.`], 'souvenir-raclette': [`La première raclette`, `Par terre, sur un carton. La meilleure de toutes.`],
    'souvenir-serviette': [`L'éléphant en serviette`, `On n'a jamais osé le déplier.`], 'souvenir-elephant': [`Le petit éléphant en bois`, `Marchandé dix minutes. On a payé plein tarif.`], 'souvenir-ticket': [`Le ticket du taxi-bateau`, `Trois pièces, et tout le fleuve avec.`], 'souvenir-recette': [`La recette du kra pao`, `« Beaucoup de basilic. » C'est tout ce qui est écrit.`],
    'souvenir-avent': [`Le calendrier de l'avent`, `Vingt-quatre cases, vidées le premier décembre. Je ne dirai pas par qui.`], 'souvenir-boule': [`Notre première boule`, `Toujours accrochée en premier. Toujours de travers.`], 'souvenir-feu': [`Le feu d'artifice du 31`, `Le même quai, le même froid, la même main.`], 'souvenir-paquet': [`La photo de famille`, `Cinq boss, un paquet vide, et Max qui cligne des yeux.`],
    'souvenir-voyage': [`Notre carnet de voyage`, `Quatre villes, deux écritures, beaucoup de taches.`], 'souvenir-photo': [`La photo du radeau`, `Floue, décadrée, un cormoran au milieu. Parfaite.`], 'souvenir-lampion': [`Le petit lampion`, `On a mis un vœu dedans. Il s'est déjà réalisé.`], 'souvenir-telepherique': [`Le ticket du téléphérique`, `La ville tout en bas, et ta main dans la mienne.`], 'souvenir-cristal': [`L'éclat de la grotte`, `Il change de couleur quand tu souris. Je crois.`],
  },

  etages: {
    1: { chapitre: `Chapitre 1`, nom: `L'adolescence`, lieu: `Livry-Gargan`, fin: `Fin du chapitre 1` },
    2: { chapitre: `Chapitre 2`, nom: `Les retrouvailles`, lieu: `Paris, des années plus tard`, fin: `Fin du chapitre 2` },
    3: { chapitre: `Chapitre 3`, nom: `L'emménagement`, lieu: `Paris, chez nous`, fin: `Fin du chapitre 3` },
    4: { chapitre: `Chapitre 4`, nom: `Notre voyage en Thaïlande`, lieu: `Bangkok, trois semaines au soleil`, fin: `Fin du chapitre 4` },
    5: { chapitre: `Chapitre 5`, nom: `Notre voyage en Chine`, lieu: `Quelque part au-dessus des nuages`, fin: `Fin du chapitre 5` },
    6: { chapitre: `Dernier chapitre`, nom: `Notre Noël`, lieu: `Chez nous, un soir de décembre`, fin: `Fin du carnet` },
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
    debut: `Des années ont passé. Paris est grand, et tu le traverses toute seule.`,
    indice: `Cette silhouette, devant la fontaine…`,
    place: `Place Saint-Michel. Tout le monde se donne rendez-vous ici.`,
    max1: `Lila ? C'est bien toi ?`,
    lila1: `Tu portes des lunettes, maintenant.`,
    max2: `C'est pour être sûr de ne plus te perdre de vue.`,
    lila2: `Tout ce temps… et tu as déjà trouvé une phrase nulle.`,
    fin: `Cette fois, on ne s'est plus quittés.`,
    studio: `Ta chambre. Quelqu'un t'attendait… même deux.`,
  },
  // Notre appartement : une bulle de Max par objet regardé.
  appartement: {
    debut: `Des cartons partout, et deux prénoms sur la sonnette.`, bienvenue: `Bienvenue chez nous ! Fais le tour, regarde.`, cles: `Tiens, j'oubliais le plus important…`, sortie: `Bon. Il nous manque une lampe. On sort ?`,
    affiche: `Cent films à voir. On en a vu trois.`, platine: `La platine d'abord. Les priorités, quoi.`, canape: `Testé par des professionnels de la sieste.`, tele: `Promis : un seul épisode.`, etagere: `Par couleur ? Par taille ? Par terre ?`, penderie: `Ça, c'est ton côté. Et ça aussi.`, plante: `Elle pousse plus vite qu'on ne déballe.`, raclette: `Pas de chaises, mais une raclette. Ça va.`, boule: `Une lampe branchée ! Plus que neuf.`, cartons: `Carton « divers ». Ils s'appellent tous « divers ».`, valise: `Déjà prête à repartir, celle-là ?`, fenetre: `Vue sur cour. Et sur l'arbre rouge.`,
  },
  cabinet: { indice: `Ton cabinet. Et déjà un premier patient…`,
    pigeon1: `Rou… Docteur, personne ne m'aime.`, lila1: `Psychologue. Et… on vous court après, peut-être ?`, pigeon2: `Tous les jours ! Des enfants, surtout.`, lila2: `Et pourtant, vous revenez toujours.`, pigeon3: `…Rou ! C'est EXACTEMENT ça !`, lila3: `On va s'arrêter là pour aujourd'hui.`, pigeon4: `Merci, docteur ! Je vous règle en miettes.`, fin: `Première séance, premier patient guéri.` },
  rer: { nom: `Le RER B`, titre: `et son conducteur, jamais à l'heure`, complet: `Le conducteur du RER B`,
    intro: [`Mesdames et messieurs, ce train est en retard.`, `La raison ? Vous. Vous avez l'air heureux, ça bloque la ligne.`, `Éloignez-vous de la bordure du quai. Ou pas. Je préviens, c'est tout.`],
    tickets: [`Contrôle des tickets !`, `Votre titre de transport !`, `Ticket ! Et ticket !`], depart: [`Attention au départ !`, `En voiture !`, `Celui-là ne s'arrête pas !`], siffle: [`TRIIIIIT !`, `Fermeture des portes !`], fatigue: [`Panne… de conducteur…`, `Pause café. Cinq minutes.`, `Mon dos…`, `Je suis en grève… un peu.`], pointe: `HEURE DE POINTE !`, plaintes: [`Hé ! Mon uniforme !`, `Je le signale !`],
    voie: `Voie`, danger: `Éloignez-vous de la voie`, dans: [`dans 2 min`, `dans 2 h`, `bientôt`, `peut-être`, `demain`, `un jour`, `hier`], prochain: `Prochain train`,
    // Les annonces qui défilent sur le grand panneau
    annonces: [`Retard de 12 min : le train cherche ses clés.`, `Train sans arrêt. Et sans excuse non plus.`, `Le prochain train est déjà parti. Hier.`, `Incident : un pigeon a validé pour tout le monde.`, `Terminus avancé : ici.`, `Retard de 7 min, ou de 7 jours.`, `Trafic normal. C'est une blague.`, `Le conducteur prend son goûter.`, `Ralentissement : feuilles mortes. Très mortes.`, `Train supprimé. Mais avec le sourire.`, `Veuillez patienter pendant que nous patientons.`, `Merci de ne pas tenter de comprendre.`, `Le train de 8 h 02 arrivera à 8 h 02. Demain.`, `Un objet oublié a été retrouvé : la patience.`],
    fini: `Train à l'heure. Ceci n'est pas une erreur.`, fin: [`Pfff… Bon. Exceptionnellement, ce train sera à l'heure.`, `Terminus : l'aéroport. Bon voyage, tous les deux !`], max: `Au fait… regarde ce que j'ai dans ma poche.` },
  // ---------- Étage 4 : Bangkok ----------
  // Le hall de l'hôtel : une bulle de Max par chose regardée.
  hall: {
    debut: `Bangkok. Trois semaines, deux valises, et l'hôtel aux papillons.`, bienvenue: `On pose les valises. Fais le tour !`, serviette: `Oh ! Quelqu'un nous attendait dans la chambre.`, sortie: `Allez, dehors. Crème solaire !`,
    fresque: `Un éléphant et mille papillons. On dort dans un tableau.`, reception: `« Sawasdee kha ! » Elle le dit beaucoup mieux que moi.`, ascenseur: `Tout en haut, il y a la piscine. On la garde pour le soir.`, interdit: `« Durian interdit. » C'est quoi, un durian ? Un groupe de rock ?`, gouter: `Le goûter est offert. Tous les jours. Je ne repars plus.`, canape: `Assieds-toi. Voilà. On ne se relèvera jamais.`,
  },
  kraprao: { serveuse: `Deux kra pao, œuf au plat, pas trop piquants ?`, max1: `Elle connaît notre commande par cœur.`, lila1: `Max. C'est le quatorzième de la semaine.`, max2: `Et le treizième était déjà parfait.`, lila2: `…Bon. Un quinzième ?`, effet: `En pleine forme !` },
  superette: { frigos: `Ouvre la porte. Reste devant. Ne bouge plus. Dix minutes.`, chips: `Chips à l'algue, à la crevette, au poulpe. Et… nature ?`, toasts: `Le toast au fromage de trois heures du matin. Un classique.`, caisse: `On venait pour une bouteille d'eau. Bilan : neuf articles.` },
  varan: { varan: `Il a surtout l'air d'avoir bien déjeuné.`, cygnes: `Encore des cygnes. Ils nous suivent depuis le collège.`, lotus: `Il s'est ouvert quand tu es passée. Si, si.` },
  fleuve: { indice: `Le petit taxi du fleuve nous attend au ponton…`, debut: `Le Chao Phraya, en fin de journée. Un taxi, mais qui flotte.`, max1: `Mets-toi au bord. C'est la meilleure place.`, lila1: `Max… tu savais que ça éclaboussait ?`, max2: `Je l'avais lu. J'ai préféré te laisser la surprise.`, lila2: `Tu es trempé.`, max3: `Toi aussi. On est assortis.`,
    vue: `Et puis, derrière les toits…`, lila3: `Oh.`, max4: `Il est immense.`, silence: `On n'a plus rien dit. Même moi.`, fin: `Au temple, on t'a noué un fil blanc au poignet. Avec un vœu.` },
  ring: { avant: `Mesdames et messieurs ! Ce soir, au Rajadamnern…`, lila: `Max. Pourquoi il y a mon nom sur l'affiche ?`, max: `J'ai coché une case. Je croyais que c'était pour les places.`, manches: [[`Round 1`, `le gecko, et son cousin`], [`Round 2`, `toute la famille`]], ko: `K.-O. !`, tokay: [`To-kay !`, `Kay !`, `Tokay !`], fin: `Championne du ring. Et de mon cœur.` },
  durian: { nom: `Le Durian royal`, titre: `roi des fruits, interdit partout`, complet: `Le Durian royal`,
    soir: `Le dernier soir, on a eu la piscine pour nous tout seuls.`, lila0: `On reste jusqu'à quand ?`, max0: `Jusqu'à ce qu'on soit tout fripés.`, lila1: `Trois semaines. C'est passé comme un tuk-tuk.`, max1: `On reviendra. Promis.`, odeur1: `…Max. C'est toi, cette odeur ?`, odeur2: `Non. Enfin… je ne crois pas.`,
    intro: [`QUI a mis un panneau avec MA TÊTE dessus ?!`, `Interdit à l'hôtel ! Interdit au métro ! Interdit dans les TAXIS !`, `Moi, le ROI des fruits ! Vous allez SENTIR ma colère !`], max: `Techniquement, on la sent déjà.`,
    piquants: [`Garde royale, FEU !`, `Ça pique ? Tant mieux !`], roule: [`Place au roi !`, `Dégagez la voie royale !`], nuage: [`Respirez un grand coup !`, `Parfum royal !`, `Eau de moi-même !`], saut: [`Le roi s'envole !`, `Attention en bas !`], bombe: [`LA BOMBE !`, `Interdit de plonger ? ENCORE un panneau !`], princes: [`À moi, mes princes !`, `Les enfants ! On attaque !`], fatigue: [`Aïe… je suis planté…`, `Pouf… je suis trop mûr…`, `Mes pauvres piquants…`], plaintes: [`Hé ! Ma moustache !`, `Un peu de respect !`], vent: [`Mon parfum !`, `Qui a allumé ça ?!`, `Brrr ! Ma couronne !`], pique: [`Ça pue !`, `Beurk !`, `Aïe, aïe !`],
    phase2: `Attention… je commence à mûrir.`, phase3: `Je suis PARFAITEMENT MÛR !`,
    fin: [`Allez-y. Bouchez-vous le nez. Tout le monde le fait.`, `Vous… vous m'avez GOÛTÉ ?`, `Ils s'arrêtent tous à l'odeur. Personne n'avait jamais goûté.`, `Prenez le toit. Prenez tout le ciel. C'est le roi qui offre.`], lila: `Je peux goûter ?`, max2: `…C'est bon. C'est TRÈS bon.`, lila2: `On dirait une crème brûlée.`, lila3: `Fais un vœu.`, max3: `Déjà fait. Il est juste à côté de moi.`, lila4: `On repart où, la prochaine fois ?`, max4: `La Chine ?` },
  // ---------- Étage 5 : la Chine ----------
  // Dans l'avion : une bulle de Max par chose regardée.
  avion: {
    debut: `Nous voilà dans les nuages. Toi côté hublot, évidemment.`, bienvenue: `On a des heures devant nous. Fais le tour !`, carnet: `Tiens, un carnet tout neuf. On note tout ?`, sortie: `On descend ! Ça y est, on y est presque.`, turbulence: `Ce n'est rien. Juste un nuage un peu gros.`,
    hublot: `Regarde, la Chine ! Ou un nuage. Un beau nuage.`, dormeur: `Il dort depuis le parking.`, panda: `Ce passager a payé plein tarif.`, enfants: `Un écouteur chacun. Ça me rappelle quelqu'un.`, guide: `« Sans piment », ça se dit… ah. Page arrachée.`, film: `On lance le film en même temps ? Trois, deux…`, passeports: `Ta photo : parfaite. La mienne : évadé.`, coussin: `Mon épaule fait aussi coussin. C'est gratuit.`, carte: `Hong Kong, Shenzhen, Guilin, Chongqing. Et toi.`, lait: `Du lait. Ça calme le piment. Retiens bien ça.`,
  },
  maisonThe: { max1: `D'abord le regarder. Ensuite le sentir. Ensuite…`, lila1: `Attendre qu'il refroidisse. Max ?`, max2: `…Trop tard. Ma langue est partie sans moi.`, effet: `En pleine forme !` },
  // Les étals du marché de nuit
  marche: { pandas: `Non. On n'a pas la place. Bon, un seul.`, eventails: `Il est très chic, sur toi. Sur moi, on dirait un paon.`, lampions: `Celui-là brille un peu comme toi le dimanche.`, cerfsvolants: `J'en avais un petit. Il vit dans un arbre, maintenant.` },
  radeau: { indice: `Un radeau de bambou nous attend au bord de l'eau…`, debut: `La rivière, un soir. Même les montagnes se taisaient.`,
    max1: `On dirait que quelqu'un les a peintes.`, lila1: `Max. Arrête de faire semblant de ramer.`, max2: `Je ne rame pas. Je pose pour la photo.`, lila2: `Alors souris. Un, deux…`, lila3: `Le cormoran est net. Toi, tu es tout flou.`, max3: `Normal. C'est toi que je regardais.`, fin: `J'aurais voulu que la rivière soit plus longue.` },
  poulet: { nom: `Le Poulet de Chongqing`, titre: `en feu, et très, très piquant`, complet: `Le Poulet de Chongqing`, avant: `Ça sent bon. Ça sent… fort. Ça pique les yeux.`,
    intro: [`COT ?! Qui a commandé « sans piment » ?`, `Ici, « sans piment », ça veut dire : un peu moins de piment.`, `TROP TARD ! C'est servi !`], max: `Pardon, monsieur… on peut avoir juste du riz ?`,
    piments: [`Goûtez-moi ça !`, `Un peu de sauce ?`, `Bon appétit !`], bond: [`Cot… cot… HOP !`, `Attention, dessous !`], huile: [`L'huile est chaude !`, `Ça frémit…`], charge: [`Chaud devant !`, `Service rapide !`], pluie: [`Supplément piment !`, `Offert par la maison !`], fatigue: [`Pfff… j'ai… chaud…`, `De l'air… cot…`, `Ma crête fume…`], plaintes: [`Hé ! Mes plumes !`, `COT !`],
    phase2: `Bon. Je monte le feu.`, phase3: `NIVEAU DOUZE ! PERSONNE N'A FINI LE NIVEAU DOUZE !`, mouille: [`Du LAIT ?! C'est de la triche !`, `Brrr ! C'est froid !`], pique: [`Ça pique !`, `Chaud, chaud, chaud !`, `Ma langue !`],
    fin: [`Cot… en fait… c'est moi… qui ai la langue en feu…`, `Oh. Alors c'est ça, la fraîcheur.`, `On ne m'avait jamais offert un verre de lait.`, `La prochaine fois, je vous fais du riz. Promis. Cot.`], lila: `Tiens. Bois doucement.`, max2: `On rentre à la maison ?`, lila2: `On rentre à la maison.` },
  jury: { nom: `Le jury`, titre: `de mémoire`, complet: `Le jury de mémoire`,
    intro: [`Bonjour, mademoiselle. Vous avez vingt minutes.`, `J'ai annoté votre mémoire. Un peu. Partout.`, `Et moi, j'ai apporté mon tampon.`],
    copies: [`Page 12, une virgule !`, `Et vos sources ?`, `J'ai tout souligné.`], tampons: [`À REVOIR !`, `Et ça ? À REVOIR !`, `Tampon !`], questions: [`Une petite question…`, `Et Freud, dans tout ça ?`, `Vous êtes bien sûre ?`],
    fatigue: [`Hum… un verre d'eau.`, `Où est ma page…`, `Une seconde…`], protege: [`D'abord mes collègues.`, `Chacun son tour.`], reponses: [`Bien vu !`, `Répondu !`, `Et toc !`],
    convaincu: [`Bon. C'est excellent, je l'avoue.`, `D'accord, d'accord. Validé !`], notes: [`18/20 !`, `17/20 !`], seul: `Alors, voyons ça entre nous.`,
    fin: [`Le jury s'est mis d'accord.`, `Et ce n'est pas tous les jours.`, `Mention très bien. Félicitations, Lila !`] },
  // ---------- Étage 6 : Noël ----------
  noel: {
    debut: `Décembre. On avait dit « juste deux ou trois guirlandes ».`, bienvenue: `J'ai un peu décoré. Un peu beaucoup. Fais le tour !`,
    tele: `La nouvelle série des sorciers. « Un épisode et au lit. » Menteurs.`, films: `L'affiche des cent films. On en est à quatre. On progresse.`, chocolats: `Ils sont pour toi. J'en ai goûté un. Ou six.`, sapin: `Il n'est pas de travers. C'est l'appartement qui penche.`, plaid: `Le plaid ! Un par couple. C'est là que ça se complique.`,
    boule1: `Elle est à toi, cette boule à neige ?`, boule2: `Je croyais qu'elle était à toi.`, boule3: `…Bon. Secoue-la, pour voir ?`, boule4: `Euh… Lila ? Il neige. Dans le salon.`, boule5: `Donne-moi la main !`, dehors: `C'est comme ça qu'on a raté le dîner.`,
  },
  // Le grand rangement : le placard qui explose, puis le calendrier gagné. « dit » : ce que Max marmonne sous le tas quand on prend cet objet.
  rangement: { titre: `Range tout !`, aide: `Fais glisser chaque chose à sa place`, compte: (n, total) => `${n} / ${total}`, gagne: `Nickel !`, gagne2: `Même Max est à sa place.`, effet: `Le plein de chocolat !`,
    debut1: `Tiens. C'est propre, ici.`, debut2: `J'ai tout rangé. Tout seul. Ne me remercie pas.`, debut3: `Tout ? Et où ça ?`, debut4: `…N'ouvre pas le placard.`, debut5: `Il respire, ou c'est moi ?`, debut6: `…Je gère.`,
    dit: { manteau: `Ah. On respire mieux.`, guirlande: `Doucement, je crois que je suis branché.`, coussin: `Non ! Pas le coussin, j'étais bien.`, chaussette: `Elle était propre. Presque.`, livres: `Celui-là, je l'ai presque lu.`, cadre: `Nous, bien au milieu.`, tasse: `Il reste du chocolat, dedans ?`, plante: `Elle est vivante ? …Moi aussi, merci.`, pull: `Celui avec le renne. Le meilleur.` },
    touche: [`Eh ! Ça chatouille.`, `Moi, je supervise.`, `Les chaussettes d'abord.`], chat1: `Curry. Non. Curry…`, chat2: `Cette fois, ce n'est PAS moi !`, dernier: `Je ne suis pas un objet.`, porte: `Repose-moi ! …Non, continue, c'est bien.`, tombe: `Aïe. Le fauteuil, c'est là-bas.`,
    fin1: `Bravo ! Tu as gagné… le calendrier de l'avent.`, fin2: `Une case par jour, chacun son tour. Promis ?`, fin3: `Promis.`, plus: `Cinq minutes plus tard`, fin4: `Lila. On est le PREMIER décembre.`, fin5: `J'ai pris de l'avance.`, fin6: `Et moi, j'ai quoi ?`, fin7: `Toi, tu as la joie d'offrir.`,
  },
  // Notre première boule de Noël, accrochée ensemble
  sapin: {
    indice: `Encore chez nous. Et là-bas, un sapin tout nu.`, debut: `Notre premier Noël ici. On avait un sapin, et rien à mettre dessus.`,
    max1: `Ferme les yeux. Tends les mains. Et ne la secoue pas.`, lila1: `C'est lourd. C'est petit. …Tu m'as offert un caillou ?`, max2: `Presque. Ouvre.`,
    boule: `La boule qu'on avait choisie ensemble, le jour de l'emménagement.`, lila2: `Un sapin… à accrocher sur le sapin.`, max3: `Je sais. On était très fatigués.`, lila3: `Je l'adore. Porte-moi, c'est trop haut.`,
    lila4: `Elle est de travers.`, max4: `Le sapin aussi. C'est une équipe.`, lila5: `Comme nous.`, fin: `Depuis, c'est toujours elle qu'on accroche en premier.`,
  },
  // La tour du Choixpeau (vrais noms gardés exprès, à la demande de Maxime)
  chapeau: {
    chapeau1: `ZZZ… pas Serpentard… Hein ? Encore des Moldus ?`, lila1: `Max. MAX. C'est le Choixpeau.`,
    chapeau2: `Hmm… Loyale. Gourmande. Et patiente… TRÈS patiente.`, lila2: `Ça, c'est à cause de lui.`, maison: `POUFSOUFFLE !`, lila3: `La maison à côté des cuisines ? PARFAIT.`,
    max1: `Pas Serpentard, pas Serpentard, pas Serpentard…`, chapeau3: `Rusé ? Non. Studieux ? HA HA HA ! Et courageux…`, chapeau4: `Attendez. Il ose lui piquer ses CHOCOLATS ? Quel courage !`, maison2: `GRYFFONDOR !`,
    lila4: `Il fait QUOI, avec mes chocolats ?`, chapeau5: `Oups. Bonne chance, mon garçon.`, apres: `Gryffondor. Et en danger.`,
  },
  // La bataille de boules de neige
  bataille: {
    max1: `Je te préviens : j'étais champion de boules de neige.`, lila1: `Champion de quoi ? De ton immeuble ?`, max2: `Je n'étais pas prêt ! Ça ne compte pas !`, lila2: `Tu vises les voisins ?`, max3: `Lila. Lila, elle est plus grosse que toi.`, lila3: `Dis bonjour aux voisins.`,
    lila4: `…Max ?`, max4: `J'ai de la neige à des endroits que je ne connaissais pas.`, lila5: `Bouge pas, je cherche une carotte.`, max5: `On dit match nul ?`, lila6: `On dit que tu fais le dîner.`,
  },
  // Les cinq vitrines du grand magasin : un chapitre du carnet dans chacune
  vitrines: {
    indice: `Ces vitrines… c'est nous, dedans ?`,
    livry: `Nous, au collège. Ma casquette aurait dû rester secrète.`, paris: `Saint-Michel. J'avais préparé une phrase. Elle était nulle.`, appartement: `Les cartons. Il en reste un. On ne l'ouvrira jamais.`, thailande: `Trente-huit degrés. Là, tout de suite, ça me manque.`, chine: `Deux pandas et moi. Cherche l'erreur.`,
  },
  igloo: { indice: `Chut. Ne le réveille pas trop.` },
  // Le 31 décembre, sur les quais de Grenelle
  quai31: {
    debut: `Et le trente et un, on a notre rituel : les quais de Grenelle.`, max1: `Vingt minutes à pied, j'avais dit.`, lila1: `Ça fait une heure et demie, Max.`, max2: `J'avais dit vingt minutes de TON point de vue. Mais regarde…`, compte: [`3`, `2`, `1`], annee: `Bonne année !`,
    lila2: `Bonne année, mon amour.`, max3: `Fais un vœu. Vite, j'ai froid.`, lila3: `Que tu mettes un vrai manteau.`, fin: `Même quai, même froid. On reviendra tous les ans.`,
  },
  paquet: { nom: `Le Grand Paquet`, titre: `refuse absolument d'être ouvert`, complet: `Le Grand Paquet`, avant: `Je n'ai rien commandé de cette taille. Je crois.`,
    intro: [`Pas un pas de plus ! Je vois bien que vous lorgnez mon ruban.`, `Vous savez ce qui arrive, aux paquets, le vingt-cinq ?`, `Personne. N'ouvrira. CE PAQUET !`], max: `On les ouvre ? C'est… c'est un peu le principe.`,
    rubans: [`Pas touche au ruban !`, `Bas les pattes !`, `Et un tour de nœud !`], bond: [`FRAGILE ! C'est écrit !`, `Haut ! Bas ! HOP !`], pluie: [`Prenez ceux-là, à la place !`, `J'en ai plein d'autres !`], plaintes: [`Mon papier !`, `Ça se froisse !`, `Pas le scotch !`],
    deborde: [`Non ! Pas le couvercle !`, `Oups. Ça déborde encore…`, `Mais qui pousse, là-dedans ?!`, `Ça sent bizarre, tout d'un coup…`, `C'est chaud ! C'EST CHAUD !`],
    surprises: { jc: `Surprise, minus ! Ho ! Ho ! Ho !`, jury: `Cette lettre au père Noël manque de sources.`, conducteur: `Terminus Pôle Nord ! Tout le monde descend !`, durian: `J'ai mis un bonnet. Je sens toujours aussi fort.`, poulet: `COT ?! Qui a parlé de DINDE ?` },
    fatigue: [`Ouf… mon nœud se défait…`, `Attendez… je me recolle…`, `Une seconde… un bout de scotch…`], dernier: `Bon. Il ne reste plus que moi.`,
    fin: [`Bon, d'accord. J'ai peur qu'on m'ouvre et qu'on soit déçu.`, `Une fois, un copain contenait des chaussettes. On ne l'a jamais revu.`], lila: `On adore les chaussettes.`, fin2: `…Vraiment ? Alors allez-y. Tirez. Doucement, je suis chatouilleux.`, fin3: `HI HI ! Oh ! Attention, ils sortent tous en même temps !`,
    // Les anciens boss reviennent, un par un
    retour: { jc: `JC ! Présent ! Et cette année, j'ai été SAGE.`, jury: `Entrée : 20. Atterrissage : 19 et demi.`, conducteur: `Pour une fois, je suis à l'heure. Notez-le.`, durian: `Sa Majesté offre le dessert. Ouvrez les fenêtres.`, poulet: `Cot. Je suis venu avec mon lait.` },
    photo: `Tout le monde sur la photo ! On se serre ! Non, pas toi, le Durian.`, cheese: `Trois, deux, un… DURIAN !`, legende: `Noël en famille`, cligne: `J'ai cligné des yeux. On la refait ?`, non: `NON !`,
    fond: `Attendez ! Il reste un truc, tout au fond.`, max2: `Un plaid. UN plaid. Pour deux.`, lila2: `Dernier arrivé au canapé n'a pas de couverture.`, rentre1: `J'ai les pieds dans la neige, moi.`, rentre2: `Allez, viens. On rentre.`, fin4: `Joyeux Noël, vous deux ! …Quelqu'un veut un carton ?` },
  // Les mosaïques à flasher au téléphone, dans Paris (étages 2 et 3) : phrases, album et noms.
  mosaiques: {
    premiere: `Un petit envahisseur en mosaïque ! Il y en a d'autres, bien cachés dans Paris.`,
    max: [`Encore un ! T'as un radar.`, `Je ne l'avais même pas vu.`, `On fait tout Paris pour les trouver ?`, `Attends… Ça y est, flashé !`, `Celui-là est presque aussi beau que toi.`],
    bravo: `Paris est à toi !`, bravo2: `Tu as flashé les seize mosaïques.`, bravo3: `Tes cœurs deviennent des envahisseurs`,
    album: `Mosaïques de Paris`, points: `points`, reste: (n) => (n > 1 ? `Il t'en reste ${n} à trouver.` : n ? `Plus qu'une à trouver !` : `Tu les as toutes. Reine de Paris !`), retour: `Retour`,
    noms: { rue: `Le béret`, quai: `La péniche`, metro: `La rame`, montmartre: `Le chat noir`, jardin: `La fleur`, 'saint-michel': `Le cœur`, universite: `La diplômée`, cave: `La chauve-souris`, champ: `La tour`, canal: `Le canard`, marche: `La fraise`, passage: `Le robot`, toits: `La soucoupe`, musee: `L'envahisseuse`, magasin: `La lampe`, grenier: `Nous deux` },
  },
  // Les gens qu'on croise : un mot chacun, dit une seule fois quand la salle est calme. { décor: { personne: phrase } }
  gens: {
    // Dans la boule à neige
    village: { marchande_noel: `Vin chaud ! À ce prix-là, il est surtout chaud.`, marchand_epices: `Goûtez tout. Enfin, pas les murs.` }, igloo: { pere_noel: `Vous ne m'avez pas vu. Et toi, Max, je sais pour la case 23.` },
    // Paris, la première fois
    rue: { garcon: `Un café ? Dans cinq minutes. Ou dix.`, parisienne: `À Paris, regarde bien les murs. Ils ont des secrets.`, monsieur_baguette: `La deuxième, c'est pour la route.` },
    quai: { bouquiniste: `Celui-ci finit bien. J'ai vérifié.` },
    cafe: { garcon: `Installez-vous. Enfin, si vous trouvez une chaise.` }, bistrot: { chef: `Le secret ? Du beurre. Et après, un peu de beurre.` }, boulangerie: { boulangere: `Attention, les baguettes sont nerveuses ce matin.` },
    montmartre: { peintre: `Ne bouge plus… Voilà ! Tu as bougé.` }, fleuriste: { fleuriste: `Celui-là est pour toi. Je ne dirai pas de qui.` }, 'saint-michel': { accordeoniste: `Ici, tout le monde attend quelqu'un. C'est ma place préférée.` },
    // Paris, l'emménagement
    marche: { maraicher: `Les tomates ? Très fraîches. Un peu trop.`, maraichere: `Goûte ! Mais fais attention, elles roulent.`, poissonniere: `Il est frais, mon poisson ! Il m'a pincée, même.` }, puces: { brocanteur: `Tout a une histoire, ici. Même la poussière.` }, fromagerie: { fromager: `Celui qui sent le plus fort est le plus gentil.` },
    canal: { accordeoniste: `Une petite valse, pour les amoureux ?` },
    // Bangkok
    kraprao: { cuisinier: `Moyen piquant, c'est déjà beaucoup.` }, superette: { caissier: `Vous revoilà ! Des toasts, comme hier ?` }, arun: { moine: `Marchez doucement. Le reste vient tout seul.` },
    cuisine: { cuisinier: `Kra pao ? Je savais. Je vous reconnais.`, vendeur_brochettes: `Une achetée, une… achetée.`, mamie_thai: `Mangue et riz gluant. Le meilleur dessert du monde.`, vendeuse_jus: `Avec beaucoup de glace. Beaucoup.` },
    // Chine
    rizieres: { fermiere: `Mille marches. Je les fais avant le petit-déjeuner.` },
  },
  jc: { nom: `JC`, titre: `le boss d'Antonin et Pierre Magne`, complet: `JC le boss d'Antonin et Pierre Magne`, cadeau: `Tiens, un cœur avant de commencer.`,
    intro: [`Alors, on vient jouer dans MON salon ?`, `Essuie tes pieds, je viens de laver le carrelage.`], cris: [`Han !`, `Prends ça !`, `Et une droite !`], sol: [`TREMBLEMENT !`, `Et HOP !`], fatigue: [`Pfff… pfff…`, `Deux… secondes…`, `Point de côté…`], colere: `Bon, là, j'enlève les gants !`,
    fin: [`Pfiou… Respect, petite.`, `Bon. Prends soin d'elle, le frisé.`] },
};
