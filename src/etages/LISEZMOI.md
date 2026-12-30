# Étages

Un sous-dossier par étage : salles, décors, ordre des moments d'histoire.

- `1-livry` : collège, lac, salon de JC. `2-retrouvailles` : Saint-Michel, chambre de Lila (chats), soutenance ; lieux, monstres et meubles de Paris dans `index.js` ; ce qui bouge dans le paysage (métro, bateau-mouche, moulin, jet d'eau) dans `ambiances.js`.
- `3-appartement` : notre appartement (`depart.js`, une ligne par objet à regarder), le cabinet (`cabinet.js`), le quai du RER (`quai-rer.js`) ; les lieux de Paris, leurs monstres et leurs meubles sont dans `index.js`.
- `4-thailande` : le hall de l'hôtel (`hall.js`), le taxi du fleuve et le grand bouddha (`fleuve.js`), le ring et ses rounds (`ring.js`), le toit avec la piscine, le boss et les lanternes (`piscine.js`), le restaurant de kra pao, la supérette et le jardin aux varans (`haltes.js`). Les quatre quartiers, leurs monstres et leurs meubles sont dans `index.js` ; ce qui bouge dans chaque décor est dans `ambiances.js`.
- `5-chine` : l'avion (`depart.js`), le radeau et la photo (`radeau.js`), la maison de thé, le marché de nuit et la grotte (`haltes.js`), la marmite du Poulet et le feu d'artifice (`marmite.js`). Les quatre villes, leurs monstres et leurs meubles sont dans `index.js` ; ce qui bouge dans chaque décor (néons, bateaux, drones, brume) est dans `ambiances.js`.
- `6-noel` : la boule à neige. Le salon et la chute dans la boule (`depart.js`), le grand rangement et le calendrier gagné (`rangement.js` : la liste CHOSES dit où va chaque objet), la scène de notre première boule (`sapin.js`), la balade du 31 (`quai31.js`), la tour du Choixpeau, la bataille de neige et l'igloo secret (`haltes.js`), la clairière du Grand Paquet (`clairiere.js`), la sortie des anciens boss et la photo de famille (`retour.js`). Les lieux, leurs monstres et leurs meubles sont dans `index.js` ; la neige, les lumières, le manège et la glace qui glisse dans `ambiances.js`.
- `gens.js` : les gens du décor (serveurs, vendeurs, passants, hôtesse…). Ils respirent, clignent des yeux, font un geste quand Lila approche et disent un mot une fois. Leur place : table `gens` dans l'`index.js` de chaque étage ; leur phrase : `src/textes/textes.js`, partie `gens` ; leur dessin : `outils/dessin/pnj.mjs`. Règle : jamais un dans chaque salle à monstres (seulement derrière un stand, au fond du décor, ou dans une salle sans ennemis).
- `invaders.js` : les 16 mosaïques à flasher, cachées dans Paris (étages 2 et 3). Une ligne par lieu : place et points. Leur dessin : `outils/dessin/invaders.mjs` ; leurs noms et l'album : `textes.js`, partie `mosaiques`.
- `vivant.js` : la boîte à outils des décors qui bougent (lumières, vapeur, pétales, métro ou bateau qui passe), utilisée par les fichiers `ambiances.js`.
- `plans.js` : la place des meubles dans les salles ordinaires (commun à tous les étages). Peu de meubles, sur les côtés, pour garder de la place et tirer librement.
- `regards.js` : les petites étoiles à regarder de près (une phrase de Max par objet).
- `suite.js` : la page qui mène au chapitre suivant (étages 1 à 5). `fin.js` : la scène de fin, où l'on arrive directement depuis la clairière du dernier boss.

**À modifier :** le sous-dossier de l'étage concerné.

**Exemples de demande :** « Ajoute un banc dans la salle du lac Sévigné. » « Déplace la mosaïque du canal un peu plus à gauche. » « Change la phrase du boulanger. »
