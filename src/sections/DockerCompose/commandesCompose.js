/**
 * Commandes Docker Compose présentées dans l'explorateur interactif,
 * même structure que les commandes Docker de la section 2.
 */
export const COMMANDES_COMPOSE = [
  {
    name: "docker compose up",
    resume: "Construit et démarre toute la pile",
    syntaxe: "docker compose up [OPTIONS] [SERVICE...]",
    description:
      "La commande centrale : elle crée le réseau du projet, les volumes nommés, construit les images absentes (ou périmées) des services qui ont un build:, télécharge les images officielles, puis démarre tous les conteneurs dans l'ordre des depends_on. Sans argument, elle démarre toute la pile ; avec des noms de services, seulement ceux-là (et leurs dépendances).",
    options: [
      { syntaxe: "-d, --detach", description: "Démarre en arrière-plan et rend le terminal : le mode quotidien, pour continuer à travailler pendant que la pile tourne." },
      { syntaxe: "--build", description: "Force la reconstruction des images des services avec build: avant le démarrage — indispensable après une modification du Dockerfile ou du code." },
      { syntaxe: "--force-recreate", description: "Recrée systématiquement les conteneurs même s'ils existent déjà (au lieu de réutiliser leur état)." },
    ],
    exemple: "# Démarrer toute la pile, en reconstruisant l'image de l'api\n$ docker compose up --build -d\n\n# Démarrer uniquement la base (utile pendant le développement)\n$ docker compose up -d mongo",
    casUsage:
      "Le démarrage quotidien d'un projet : chez un nouveau développeur, en CI, ou après un git pull. C'est la commande qui remplace les quatre docker run manuels de la première diapositive.",
  },
  {
    name: "docker compose down",
    resume: "Arrête la pile et supprime ses conteneurs",
    syntaxe: "docker compose down [OPTIONS] [SERVICE...]",
    description:
      "Arrête les conteneurs du projet puis les supprime, ainsi que le réseau du projet. Par défaut, les volumes nommés sont conservés (vos données de base restent intactes pour le prochain up) et les images construites restent sur la machine.",
    options: [
      { syntaxe: "-v, --volumes", description: "Supprime AUSSI les volumes nommés déclarés dans le fichier : la base de données est intégralement effacée. Réserver aux nettoyages volontaires." },
      { syntaxe: "--remove-orphans", description: "Supprime les conteneurs du projet qui ne correspondent plus à aucun service du fichier (après renommage ou retrait d'un service)." },
      { syntaxe: "--rmi all", description: "Supprime en plus les images construites par Compose pour ce projet." },
    ],
    exemple: "# Arrêter la pile (données conservées)\n$ docker compose down\n\n# Arrêter ET effacer la base de données (repartir de zéro)\n$ docker compose down -v",
    casUsage:
      "Terminer une session de travail proprement, ou remettre un environnement à zéro avant un test complet. L'opposé exact de docker compose up.",
  },
  {
    name: "docker compose build",
    resume: "Reconstruit les images sans démarrer les conteneurs",
    syntaxe: "docker compose build [OPTIONS] [SERVICE...]",
    description:
      "Construit (ou reconstruit) les images des services qui déclarent un build:, sans rien démarrer. Le cache de build de Docker s'applique comme pour docker build : seules les couches invalidées sont reconstruites. Pratique pour valider un Dockerfile avant de lancer la pile, ou pour préparer les images à l'avance.",
    options: [
      { syntaxe: "--no-cache", description: "Ignore complètement le cache de build : chaque instruction est rejouée. Lent, mais garantit qu'aucune vieille couche ne se cache dans le résultat." },
      { syntaxe: "--pull", description: "Récupère d'abord les versions à jour des images de base (FROM) avant de construire." },
    ],
    exemple: "# Reconstruire uniquement l'api, sans la redémarrer\n$ docker compose build api\n\n# Reconstruction complète, cache ignoré\n$ docker compose build --no-cache api",
    casUsage:
      "Vérifier qu'un Dockerfile modifié produit bien une image valide, ou préparer des images dans une étape de CI séparée du déploiement.",
  },
  {
    name: "docker compose logs",
    resume: "Affiche les logs de tous les services, préfixés",
    syntaxe: "docker compose logs [OPTIONS] [SERVICE...]",
    description:
      "Agrège les logs de tous les conteneurs du projet en un seul flux, chaque ligne étant préfixée par le nom du service (api-1 | …). C'est l'équivalent multi-conteneurs de docker logs : on y voit l'API et Mongo réagir en même temps.",
    options: [
      { syntaxe: "-f, --follow", description: "Suit les logs en temps réel et ne se termine pas tant que les conteneurs tournent : idéal pour observer un démarrage." },
      { syntaxe: "--tail nombre", description: "Limite chaque service aux N dernières lignes — indispensable pour ne pas noyer le terminal sous l'historique de Mongo." },
      { syntaxe: "--since durée", description: "Limite aux logs des dernières minutes, par exemple --since 2m pour ce qui vient de se passer." },
    ],
    exemple: "# Suivre uniquement l'api, en temps réel\n$ docker compose logs -f --tail 50 api\n\n# Voir les deux services depuis leur démarrage\n$ docker compose logs",
    casUsage:
      "Diagnostiquer une pile qui ne démarre pas, vérifier qu'une requête traverse bien l'API jusqu'à la base, ou surveiller le comportement de tous les services d'un coup d'œil.",
  },
  {
    name: "docker compose ps",
    resume: "Liste l'état des conteneurs du projet",
    syntaxe: "docker compose ps [OPTIONS] [SERVICE...]",
    description:
      "Affiche les conteneurs appartenant au projet Compose courant : service, état (running/exited), ports publiés. Contrairement à docker ps, il ne montre que les conteneurs de CE projet — pas ceux des autres piles ouvertes sur la machine.",
    options: [
      { syntaxe: "-a, --all", description: "Inclut les conteneurs arrêtés du projet (par défaut, seuls les conteneurs démarrés sont listés)." },
      { syntaxe: "-q, --quiet", description: "N'affiche que les identifiants de conteneurs, pour les scripts." },
      { syntaxe: "--status statut", description: "Filtre par état, par exemple --status exited pour les conteneurs en échec." },
    ],
    exemple: "# État de la pile en cours\n$ docker compose ps\n\n# Y compris les conteneurs arrêtés (recherche d'un plantage)\n$ docker compose ps -a",
    casUsage:
      "Le contrôle rapide après un up ou un down : qui tourne, qui est tombé, sur quels ports. Le réflexe avant un docker compose logs ou exec.",
  },
  {
    name: "docker compose exec",
    resume: "Exécute une commande dans un conteneur de la pile",
    syntaxe: "docker compose exec [OPTIONS] SERVICE COMMANDE [ARGS...]",
    description:
      "Le docker exec de la section 2, adapté à Compose : on désigne le service (pas le nom du conteneur, qui est généré) et Compose trouve le conteneur correspondant dans le projet. La commande tourne dans le conteneur démarré, sans le redémarrer.",
    options: [
      { syntaxe: "-u, --user utilisateur", description: "Exécute la commande sous un autre utilisateur du conteneur." },
      { syntaxe: "-e, --env CLE=VALEUR", description: "Ajoute une variable d'environnement pour cette commande uniquement." },
      { syntaxe: "-w, --workdir chemin", description: "Définit le répertoire de travail de la commande dans le conteneur." },
      { syntaxe: "-T", description: "Désactive l'allocation d'un terminal — utile dans les scripts et les pipelines, où il n'y a pas d'écran." },
    ],
    exemple: "# Shell dans le conteneur de l'api\n$ docker compose exec api bash\n\n# Client MongoDB dans le conteneur de la base\n$ docker compose exec mongo mongosh devopsdb",
    casUsage:
      "Déboguer la pile de l'intérieur : inspecter les fichiers de l'api, interroger la base avec mongosh, vérifier les variables réellement injectées — sans connaître les noms générés des conteneurs.",
  },
];
