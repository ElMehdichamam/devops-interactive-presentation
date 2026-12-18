/**
 * Instructions Dockerfile présentées dans l'explorateur interactif.
 * Chaque instruction : syntaxe, rôle, exemple d'utilisation et point de vigilance.
 */
export const INSTRUCTIONS = [
  {
    nom: "FROM",
    resume: "Image de base — toujours la première",
    syntaxe: "FROM [--plateforme=...] image[:tag] [AS nom]",
    role: "Définit l'image de départ sur laquelle toutes les couches suivantes s'empilent. C'est la fondation de l'image construite : par exemple FROM node:20-alpine part d'une image Node.js 20 minimale. Sans FROM, il n'y a aucune base. L'option AS nomme une étape de construction (utile pour les constructions multi-étapes, voir les bonnes pratiques).",
    exemple: "# Image de base explicite et reproductible\nFROM node:20-alpine",
    attention:
      "Éviter « latest » : son contenu change sans préavis, vos builds deviennent non reproductibles. Préférer un tag précis comme node:20-alpine ou node:20.12-alpine.",
  },
  {
    nom: "WORKDIR",
    resume: "Répertoire de travail dans l'image",
    syntaxe: "WORKDIR /chemin",
    role: "Définit le répertoire courant pour toutes les instructions suivantes et pour la commande de démarrage. Si le répertoire n'existe pas, il est créé. C'est l'équivalent d'un « cd /app && mkdir -p /app » combinés, en une instruction.",
    exemple: "# Toutes les instructions suivantes travaillent dans /app\nWORKDIR /app",
    attention:
      "Un chemin relatif est interprété par rapport au WORKDIR précédent. Utiliser un chemin absolu clair (/app) évite les surprises.",
  },
  {
    nom: "COPY",
    resume: "Copie des fichiers du contexte dans l'image",
    syntaxe: "COPY [--chown=user:groupe] source... destination",
    role: "Copie des fichiers ou dossiers du contexte de build (votre projet local) vers l'image construite. C'est ainsi que le code de l'application entre dans l'image. Les jokers sont autorisés : COPY package*.json ./ copie package.json et package-lock.json.",
    exemple: "# Dépendances d'abord (cache) : package.json et le lockfile\nCOPY package*.json ./\n\n# Puis le reste du code\nCOPY . .",
    attention:
      "COPY ne lit que des fichiers locaux. C'est l'instruction à privilégier dans la grande majorité des cas : prévisible et sans effet de bord.",
  },
  {
    nom: "ADD",
    resume: "Comme COPY, plus téléchargement et décompression",
    syntaxe: "ADD [--chown=user:groupe] source... destination",
    role: "Variante de COPY avec deux comportements supplémentaires : une source distante (URL http/https) est téléchargée dans l'image, et une archive locale (.tar, .tar.gz…) est automatiquement décompressée à la copie.",
    exemple: "# Cas légitime : une archive à décompresser dans l'image\nADD app.tar.gz /app/",
    attention:
      "Ces magies sont souvent des surprises : préférer COPY pour les fichiers locaux et expliciter le téléchargement/décompression. Réserver ADD aux archives locales et aux URL maîtrisées.",
  },
  {
    nom: "RUN",
    resume: "Exécute une commande PENDANT le build",
    syntaxe: "RUN commande  |  RUN [\"commande\", \"arg\", ...]",
    role: "Exécute une commande pendant la construction de l'image, dans une couche intermédiaire : installer des dépendances (npm ci), compiler, créer des fichiers. Le résultat de RUN est figé dans la couche produite. RUN ne s'exécute qu'une fois, au build — pas au démarrage du conteneur.",
    exemple: "# Installer les dépendances exactement selon le lockfile\nRUN npm ci --omit=dev",
    attention:
      "Ne pas confondre avec CMD : RUN prépare l'image au build, CMD démarre l'application au lancement. Et chaque RUN crée une couche : regrouper les commandes liées avec && quand c'est pertinent.",
  },
  {
    nom: "CMD",
    resume: "Commande par défaut au démarrage du conteneur",
    syntaxe: "CMD [\"commande\", \"arg\", ...]  |  CMD commande arg...",
    role: "Définit la commande exécutée quand le conteneur démarre — sauf si l'utilisateur en donne une autre avec docker run image commande. La forme tableau (exec) est recommandée : le processus devient le PID 1 du conteneur et reçoit correctement les signaux (SIGTERM à l'arrêt).",
    exemple: "# Démarre le serveur Node.js par défaut\nCMD [\"node\", \"server.js\"]",
    attention:
      "CMD peut être entièrement remplacée au lancement : docker run mon-image bash lance bash, pas la CMD. C'est précisément le rôle d'ENTRYPOINT de ne pas se laisser remplacer (voir ci-dessous).",
  },
  {
    nom: "ENTRYPOINT",
    resume: "Commande fixe, toujours exécutée au démarrage",
    syntaxe: "ENTRYPOINT [\"commande\", \"arg\", ...]",
    role: "Définit la commande principale toujours exécutée au démarrage du conteneur. Contrairement à CMD, elle n'est pas remplacée par les arguments de docker run : au contraire, ces arguments sont ajoutés à la fin de l'ENTRYPOINT. Idéal pour un script de démarrage maison.",
    exemple: "# Le script de démarrage est fixe, on peut lui passer des arguments\nENTRYPOINT [\"node\", \"server.js\"]\n# docker run mon-image --port 4000  ->  node server.js --port 4000",
    attention:
      "Combinaison fréquente : ENTRYPOINT fixe le « programme », CMD fournit ses arguments par défaut modifiables. ENTRYPOINT seul suffit quand il n'y a rien à paramétrer.",
  },
  {
    nom: "EXPOSE",
    resume: "Documente le port écouté (n'ouvre rien)",
    syntaxe: "EXPOSE port[/protocole] ...",
    role: "Indique que l'application écoutera sur ce port dans le conteneur. Purement documentaire : cela renseigne la personne qui lit le Dockerfile et permet à certains outils d'afficher le port prévu.",
    exemple: "# L'application Node.js écoute sur le port 3000\nEXPOSE 3000",
    attention:
      "Piège classique : EXPOSE ne publie pas le port vers l'hôte ! Pour accéder au service depuis l'extérieur, il faut toujours docker run -p 3000:3000 (ou ports: dans Compose).",
  },
  {
    nom: "ENV",
    resume: "Variables d'environnement persistantes",
    syntaxe: "ENV CLE=VALEUR [CLE2=VALEUR2 ...]",
    role: "Définit des variables d'environnement présentes dans l'image : elles sont visibles par les instructions suivantes du build ET par l'application au démarrage. Par exemple NODE_ENV=production ou PORT=3000.",
    exemple: "ENV NODE_ENV=production \\\n    PORT=3000",
    attention:
      "Jamais de secret en ENV (mot de passe, clé API) : la valeur est lisible dans l'historique de l'image (docker history) par quiconque récupère l'image. Les secrets se montent au runtime, jamais en dur dans le Dockerfile.",
  },
  {
    nom: "ARG",
    resume: "Variables de build, utilisables pendant la construction",
    syntaxe: "ARG CLE[=VALEUR_PAR_DEFAUT]",
    role: "Déclare une variable utilisable pendant le build uniquement — par exemple pour choisir la version de l'image de base ou un paramètre variant selon l'environnement de construction. Elle se renseigne avec docker build --build-arg CLE=valeur. ARG déclarée avant FROM peut même paramétrer le tag de l'image de base.",
    exemple: "# Version de Node choisie au build, pas en dur\nARG NODE_VERSION=20-alpine\nFROM node:${NODE_VERSION}",
    attention:
      "ARG n'existe pas au démarrage du conteneur : si l'application a besoin de la valeur à l'exécution, il faut la recopier avec ENV NOM=${NOM}. Et comme ENV, jamais de secret en ARG (visible dans l'historique).",
  },
  {
    nom: "USER",
    resume: "Utilisateur exécutant l'application",
    syntaxe: "USER utilisateur[:groupe]  |  USER uid:gid",
    role: "Définit l'utilisateur sous lequel tourneront les processus du conteneur (RUN, CMD, ENTRYPOINT). Par défaut, Docker exécute tout en root dans le conteneur — ce qui est dangereux : un processus compromis a alors tous les droits dans le conteneur.",
    exemple: "# Exécuter l'application avec l'utilisateur « node » de l'image officielle\nUSER node",
    attention:
      "Toujours terminer le Dockerfile par USER non-root, et s'assurer que les fichiers copiés sont lisibles par cet utilisateur (COPY --chown=node:node si besoin).",
  },
  {
    nom: "VOLUME",
    resume: "Déclare un point de montage persistant",
    syntaxe: "VOLUME [\"/chemin\"]  |  VOLUME /chemin ...",
    role: "Déclare un répertoire du conteneur destiné à recevoir des données persistantes. Si l'utilisateur ne monte pas explicitement de volume à cet endroit, Docker crée un volume anonyme pour y stocker les données — la couche inscriptible du conteneur, elle, disparaîtrait à la suppression.",
    exemple: "# Les données applicatives vivront dans un volume\nVOLUME /data",
    attention:
      "En pratique, on préfère déclarer les volumes au lancement (docker run -v ou volumes: dans Compose) : un VOLUME dans le Dockerfile crée des volumes anonymes faciles à oublier et à nettoyer. Mieux vaut le réserver aux cas où le chemin de données est intrinsèque à l'application.",
  },
];
