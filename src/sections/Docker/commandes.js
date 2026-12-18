/**
 * Données des commandes Docker présentées dans les diapositives 5 et 6.
 * Chaque commande suit la même structure : syntaxe, description,
 * options essentielles, exemple concret et cas d'usage.
 */

export const COMMANDES_CREATION_OBSERVATION = [
  {
    name: "docker create",
    resume: "Crée un conteneur sans le démarrer",
    syntaxe: "docker create [OPTIONS] IMAGE [COMMAND] [ARG...]",
    description:
      "Crée un nouveau conteneur à partir d'une image, avec la configuration choisie (nom, ports, volumes, variables), mais ne le démarre pas. Le conteneur existe, à l'état « Created », en attente d'un docker start.",
    options: [
      { syntaxe: "--name nom", description: "Donne un nom explicite au conteneur (sinon Docker en génère un au hasard)." },
      { syntaxe: "-p, --publish hote:conteneur", description: "Publie un port du conteneur sur l'hôte, par exemple -p 8080:80." },
      { syntaxe: "-e, --env CLE=VALEUR", description: "Définit une variable d'environnement dans le conteneur." },
      { syntaxe: "-v, --volume source:cible", description: "Monte un volume ou un dossier de l'hôte dans le conteneur (section 5)." },
    ],
    exemple: "# Créer un conteneur nommé web, sans le démarrer\ndocker create --name web -p 8080:80 nginx\n\n# Réponse : l'identifiant complet du conteneur créé\na1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2",
    casUsage:
      "Préparer un conteneur avec une configuration précise avant de décider du moment de son démarrage — par exemple dans un script qui enchaîne création, vérifications, puis démarrage.",
  },
  {
    name: "docker run",
    resume: "Crée ET démarre un conteneur (create + start)",
    syntaxe: "docker run [OPTIONS] IMAGE [COMMAND] [ARG...]",
    description:
      "La commande la plus utilisée au quotidien : elle crée un conteneur à partir de l'image, puis le démarre immédiatement. C'est un raccourci qui combine docker create et docker start. Par défaut, elle occupe le terminal jusqu'à l'arrêt du conteneur.",
    options: [
      { syntaxe: "-d, --detach", description: "Démarre le conteneur en arrière-plan et rend le terminal libre (mode recommandé au quotidien)." },
      { syntaxe: "-it", description: "Mode interactif avec terminal : -i garde l'entrée ouverte, -t alloue un faux terminal. Indispensable pour ouvrir un shell." },
      { syntaxe: "--rm", description: "Supprime automatiquement le conteneur dès son arrêt. Parfait pour les conteneurs éphémères (tests, one-shot)." },
      { syntaxe: "--name nom", description: "Nomme le conteneur pour le retrouver facilement dans les autres commandes." },
      { syntaxe: "-p hote:conteneur", description: "Redirige un port de l'hôte vers le conteneur (par exemple -p 3000:3000 pour une API Node.js)." },
    ],
    exemple: "# Lancer un serveur nginx en arrière-plan, accessible sur le port 8080\ndocker run -d --name web -p 8080:80 nginx\n\n# Vérifier qu'il répond\ncurl http://localhost:8080",
    casUsage:
      "Démarrer rapidement n'importe quelle application conteneurisée : serveur web, base de données, outil ponctuel (avec --rm), shell de débogage (avec -it).",
  },
  {
    name: "docker ps",
    resume: "Liste les conteneurs en cours d'exécution",
    syntaxe: "docker ps [OPTIONS]",
    description:
      "Affiche les conteneurs démarrés : identifiant, image utilisée, commande exécutée, temps de fonctionnement, état et ports publiés. C'est la première commande à lancer pour savoir « ce qui tourne sur ma machine ».",
    options: [
      { syntaxe: "-a, --all", description: "Inclut aussi les conteneurs arrêtés ou créés mais jamais démarrés. Indispensable pour retrouver un conteneur arrêté." },
      { syntaxe: "-q, --quiet", description: "N'affiche que les identifiants : utile dans les scripts pour enchaîner les opérations." },
      { syntaxe: "--filter statut=...", description: "Filtre par état, par exemple --filter status=exited pour ne voir que les conteneurs arrêtés." },
    ],
    exemple: "# Tous les conteneurs, y compris arrêtés\ndocker ps -a\n\n# Exemple de sortie (résumée)\nCONTAINER ID   IMAGE    COMMAND                  STATUS          PORTS\n8f3a1b2c4d5e   nginx    \"/docker-entrypoint.sh\"   Up 2 minutes    0.0.0.0:8080->80/tcp",
    casUsage:
      "Faire l'inventaire de son environnement, vérifier qu'un service tourne, récupérer son nom ou son identifiant avant un docker logs, un docker exec ou un docker stop.",
  },
  {
    name: "docker inspect",
    resume: "Affiche la configuration complète d'un conteneur",
    syntaxe: "docker inspect [OPTIONS] CONTENEUR [CONTENEUR...]",
    description:
      "Affiche, au format JSON, l'intégralité de la configuration d'un conteneur (ou d'une image, d'un réseau, d'un volume) : état, adresses IP, variables d'environnement, montages, ports, logs. C'est l'outil de diagnostic par excellence.",
    options: [
      { syntaxe: "--format format", description: "Extrait un champ précis avec un gabarit Go, par exemple --format '{{.State.Status}}' pour n'afficher que l'état." },
      { syntaxe: "-s, --size", description: "Ajoute la taille des données du conteneur au rapport." },
    ],
    exemple: "# Voir l'adresse IP d'un conteneur sur le réseau bridge par défaut\ndocker inspect --format '{{.NetworkSettings.IPAddress}}' web\n\n# Vue complète (JSON) pour diagnostiquer un problème\n# -> état, réseau, volumes montés, variables, redémarrages…",
    casUsage:
      "Comprendre pourquoi un conteneur ne répond pas : est-il vraiment démarré ? Son IP ou ses ports sont-ils ceux attendus ? Quels volumes sont montés ? inspect répond à tout, sans rien modifier.",
  },
  {
    name: "docker logs",
    resume: "Consulte les sorties du conteneur",
    syntaxe: "docker logs [OPTIONS] CONTENEUR",
    description:
      "Affiche ce que le processus principal du conteneur a écrit sur ses sorties standard et d'erreur (stdout/stderr) — exactement comme si l'on regardait le journal de l'application. Docker conserve ces logs et permet de les relire à tout moment.",
    options: [
      { syntaxe: "-f, --follow", description: "Suit les logs en temps réel, comme tail -f : la commande ne se termine pas tant que le conteneur tourne." },
      { syntaxe: "--tail nombre", description: "N'affiche que les N dernières lignes, par exemple --tail 100 pour éviter un journal de plusieurs gigaoctets." },
      { syntaxe: "-t, --timestamps", description: "Préfixe chaque ligne par son horodatage." },
      { syntaxe: "--since durée", description: "Limite aux logs récents, par exemple --since 10m pour les 10 dernières minutes." },
    ],
    exemple: "# Suivre les 50 dernières lignes en temps réel\ndocker logs -f --tail 50 web\n\n# Retrouver une erreur précise dans les logs récents\ndocker logs --since 5m web",
    casUsage:
      "Le premier réflexe lorsqu'un conteneur ne démarre pas ou se comporte mal : les erreurs de l'application y sont presque toujours écrites. Indispensable en développement comme en production.",
  },
];

export const COMMANDES_CYCLE_DE_VIE = [
  {
    name: "docker start",
    resume: "Démarre un conteneur existant mais arrêté",
    syntaxe: "docker start [OPTIONS] CONTENEUR [CONTENEUR...]",
    description:
      "Démarre un conteneur qui a déjà été créé (par docker create ou un docker run précédent) puis arrêté. Contrairement à docker run, aucune nouvelle création : on repart de l'exact même conteneur, avec son état et sa configuration d'origine.",
    options: [
      { syntaxe: "-a, --attach", description: "Attache le terminal au conteneur démarré pour voir ses logs en direct." },
      { syntaxe: "-i, --interactive", description: "Garde l'entrée standard ouverte (utile pour un conteneur qui attend une saisie)." },
    ],
    exemple: "# Redémarrer le conteneur web créé plus tôt, sans le recréer\ndocker start web\n\n# Plusieurs conteneurs d'un coup\ndocker start web api db",
    casUsage:
      "Relancer un service arrêté volontairement (maintenance, machine mise en veille) sans perdre sa configuration ni les données de sa couche inscriptible.",
  },
  {
    name: "docker stop",
    resume: "Arrête un conteneur proprement (SIGTERM, puis SIGKILL)",
    syntaxe: "docker stop [OPTIONS] CONTENEUR [CONTENEUR...]",
    description:
      "Arrête un conteneur en douceur : Docker envoie d'abord le signal SIGTERM au processus principal pour lui laisser le temps de se terminer proprement (fermer les connexions, finir les écritures). Si le processus ne répond pas après le délai prévu (10 secondes par défaut), Docker envoie SIGKILL, qui ne peut pas être ignoré.",
    options: [
      { syntaxe: "-t, --time secondes", description: "Définit le délai d'attente avant SIGKILL. Utile pour les applications lentes à s'arrêter (-t 30) ou celles qui doivent mourir vite (-t 2)." },
    ],
    exemple: "# Arrêt propre avec 5 secondes de grâce\ndocker stop -t 5 web\n\n# Arrêter tous les conteneurs en cours d'exécution\ndocker stop $(docker ps -q)",
    casUsage:
      "Arrêter un service avant une mise à jour, une maintenance ou pour libérer des ressources — toujours proprement, pour éviter les bases corrompues et les données à moitié écrites.",
  },
  {
    name: "docker restart",
    resume: "Redémarre un conteneur (stop puis start)",
    syntaxe: "docker restart [OPTIONS] CONTENEUR [CONTENEUR...]",
    description:
      "Combine un arrêt propre (comme docker stop) et un redémarrage immédiat (comme docker start), sur le même conteneur. La configuration et les données locales sont conservées — seul le processus redémarre.",
    options: [
      { syntaxe: "-t, --time secondes", description: "Délai accordé à l'arrêt avant SIGKILL, comme pour docker stop." },
    ],
    exemple: "# Recharger la configuration d'un serveur après modification\ndocker restart web\n\n# Redémarrer toute la pile arrêtée puis relancée ensemble\ndocker restart web api db",
    casUsage:
      "Prendre en compte un changement de configuration, appliquer une correction d'urgence sans recréer le conteneur, ou réinitialiser un processus bloqué.",
  },
  {
    name: "docker exec",
    resume: "Exécute une commande DANS un conteneur démarré",
    syntaxe: "docker exec [OPTIONS] CONTENEUR COMMANDE [ARG...]",
    description:
      "Exécute une commande supplémentaire à l'intérieur d'un conteneur déjà démarré, sans le redémarrer ni créer de nouveau conteneur. C'est l'outil de débogage quotidien : ouvrir un shell dans le conteneur pour inspecter ses fichiers, ses variables et ses processus.",
    options: [
      { syntaxe: "-it", description: "Terminal interactif : indispensable pour obtenir un shell (bash) utilisable. Sur les images minimales sans bash, utiliser sh." },
      { syntaxe: "-u, --user utilisateur", description: "Exécute la commande avec un autre utilisateur que celui par défaut (par exemple root, pour diagnostiquer)." },
      { syntaxe: "-e, --env CLE=VALEUR", description: "Ajoute une variable d'environnement pour cette commande uniquement." },
    ],
    exemple: "# Ouvrir un shell dans le conteneur api\ndocker exec -it api bash\n\n# Commande ponctuelle, sans shell interactif\ndocker exec api env | sort\n# -> affiche les variables d'environnement du conteneur",
    casUsage:
      "Diagnostiquer un conteneur en production : vérifier ses fichiers, tester la connectivité réseau depuis l'intérieur, ou lancer une migration ponctuelle — sans jamais le redémarrer.",
  },
  {
    name: "docker pause",
    resume: "Gèle temporairement un conteneur (processus suspendus)",
    syntaxe: "docker pause CONTENEUR [CONTENEUR...]",
    description:
      "Suspend l'exécution de tous les processus du conteneur (le noyau les fige via le freezer des cgroups) : le conteneur reste en mémoire, conserve son état et son réseau, mais ne consomme plus de CPU et ne traite plus rien. Ce n'est ni un arrêt, ni une suppression.",
    options: null,
    exemple: "# Geler un conteneur le temps d'une sauvegarde, sans le tuer\ndocker pause db\n\n# Vérifier son état\ndocker ps\n# -> le conteneur apparaît avec le statut « Up … (Paused) »",
    casUsage:
      "Geler brièvement un processus le temps d'une opération délicate (sauvegarde à froid, inspection mémoire) puis le reprendre exactement où il s'était arrêté avec docker unpause.",
  },
  {
    name: "docker unpause",
    resume: "Reprend un conteneur précédemment mis en pause",
    syntaxe: "docker unpause CONTENEUR [CONTENEUR...]",
    description:
      "Reprend l'exécution des processus gelés par docker pause, exactement à l'endroit où ils s'étaient arrêtés : mêmes variables en mémoire, mêmes connexions réseau ouvertes. Le pendant indispensable de docker pause.",
    options: null,
    exemple: "# Reprendre le conteneur gelé pour la sauvegarde\ndocker unpause db\n\n# docker ps confirme : statut revenu à « Up »",
    casUsage:
      "Terminer une pause temporaire (sauvegarde, diagnostic) et rendre le service à ses utilisateurs sans aucun redémarrage ni perte d'état.",
  },
  {
    name: "docker rm",
    resume: "Supprime un conteneur arrêté",
    syntaxe: "docker rm [OPTIONS] CONTENEUR [CONTENEUR...]",
    description:
      "Supprime définitivement un conteneur et sa couche inscriptible locale. Par précaution, Docker refuse de supprimer un conteneur démarré : il faut d'abord l'arrêter (docker stop), sauf à forcer avec -f. Les volumes nommés et les images ne sont pas affectés.",
    options: [
      { syntaxe: "-f, --force", description: "Force la suppression même si le conteneur est démarré : Docker l'arrête brutalement (SIGKILL) puis le supprime. À réserver aux cas bloqués." },
      { syntaxe: "-v", description: "Supprime aussi les volumes anonymes associés au conteneur. Attention : données perdues — les volumes nommés, eux, sont conservés." },
    ],
    exemple: "# Nettoyage courant : arrêter puis supprimer\ndocker stop web && docker rm web\n\n# Supprimer tous les conteneurs arrêtés d'un coup\ndocker rm $(docker ps -aq)",
    casUsage:
      "Faire disparaître les conteneurs éphémères d'un poste de développement ou d'un serveur, pour garder un environnement propre et éviter les conflits de noms et de ports.",
  },
];
