/**
 * Notions du vocabulaire CI/CD présentées dans l'explorateur interactif :
 * pipeline, étape (stage), tâche (job), runner, artefact,
 * variable d'environnement, déclencheur et flux automatisé.
 */
export const NOTIONS = [
  {
    nom: "Pipeline",
    resume: "La chaîne automatisée complète",
    definition:
      "Un pipeline est l'enchaînement automatisé des opérations qui transforment une modification de code en logiciel déployé : construction, tests, emballage, déploiement… Il se déclenche sur un événement (un push, une demande de fusion) et s'exécute sans intervention humaine, en suivant les règles écrites dans un fichier de configuration versionné avec le code (par exemple .gitlab-ci.yml).",
    exemple:
      "Push sur main → pipeline : tests unitaires → tests d'intégration → build de l'image Docker → déploiement en préproduction. Durée totale : quelques minutes, rapport détaillé consultable job par job.",
    attention:
      "Un pipeline n'est pas un simple script : c'est un processus structuré, observable (chaque étape a un statut, des logs, une durée) et rejouable à volonté.",
  },
  {
    nom: "Étape (stage)",
    resume: "Une phase du pipeline",
    definition:
      "Les pipelines se découpent en étapes (stages) séquentielles : les étapes s'exécutent dans l'ordre déclaré (build, puis test, puis deploy par exemple). À l'intérieur d'une même étape, les tâches peuvent s'exécuter en parallèle ; une étape ne démarre que si la précédente a réussi.",
    exemple:
      "stages: [build, test, deploy] — l'étape test ne commence que lorsque le build a produit son artefact, et deploy attend la réussite des tests.",
    attention:
      "Si une étape échoue, le pipeline s'arrête : c'est le principe de « porte » (gate). Les étapes suivantes ne tournent pas sur du code cassé.",
  },
  {
    nom: "Tâche (job)",
    resume: "L'unité de travail élémentaire",
    definition:
      "Un job est une unité de travail indépendante au sein d'une étape : une séquence de commandes shell (installer, tester, construire) exécutée sur un runner. Il a un nom, un statut (succès, échec, annulé), des logs et une durée propre. C'est le niveau de granularité auquel on lit un pipeline en échec : « quel job a planté, et pourquoi ? »",
    exemple:
      "Job « tests-unitaires » : script: [\"npm ci\", \"npm test\"] sur un runner Linux — échec au bout de 2 minutes, log indiquant le test fautif.",
    attention:
      "Des jobs bien découpés sont courts et ciblés : un échec se localise en quelques secondes, et les jobs indépendants d'une même étape tournent en parallèle.",
  },
  {
    nom: "Runner",
    resume: "La machine qui exécute les tâches",
    definition:
      "Un runner (agent, worker selon les plateformes) est la machine — physique, virtuelle ou conteneur éphémère — qui exécute réellement les jobs. Il reçoit l'ordre de lancer un job, récupère le code, exécute les commandes dans un environnement propre, puis remonte logs et résultats. Chaque job tourne dans un environnement neuf : aucun état ne traîne d'un run à l'autre.",
    exemple:
      "Un runner GitLab avec exécuteur Docker lance chaque job dans un conteneur tout neuf (par exemple node:20-alpine), puis le détruit à la fin.",
    attention:
      "La capacité des runners limite la vitesse des pipelines : trop peu de runners = files d'attente. C'est un dimensionnement à surveiller comme toute infrastructure.",
  },
  {
    nom: "Artefact",
    resume: "Le fichier produit et transmis",
    definition:
      "Un artefact est un fichier produit par un job et conservé pour la suite du pipeline : l'exécutable compilé, un rapport de tests, un dossier dist/, un journal de couverture… Il est stocké par la plateforme CI/CD et transmis aux jobs des étapes suivantes qui en ont besoin, sans avoir à le reconstruire.",
    exemple:
      "Le job build produit dist/ (artefact, conservé 1 semaine) ; le job deploy le récupère et le pousse sur le serveur, sans relancer le build.",
    attention:
      "Artefact ≠ secret et ≠ image Docker : pour les images, on utilise un registre de conteneurs (section 10). Et on fixe une durée de conservation aux artefacts, sinon le stockage grossit sans limite.",
  },
  {
    nom: "Variable d'environnement",
    resume: "La configuration injectée, jamais codée en dur",
    definition:
      "Les plateformes CI/CD injectent des variables d'environnement aux jobs : variables de configuration (adresse de la base de chaque environnement) et variables prédéfinies par la plateforme (identifiant du commit, nom de la branche…). Les secrets (mots de passe, jetons) sont stockés comme variables protégées et masquées dans les logs.",
    exemple:
      "MONGO_URL pointe vers la base de préproduction sur le pipeline de test, et vers la production sur celui de déploiement — le même code, deux environnements, zéro modification.",
    attention:
      "Jamais de secret dans le code ou dans le fichier de pipeline versionné : un secret y serait lisible par tous et resterait dans l'historique Git. Les variables protégées des paramètres du projet existent exactement pour cela.",
  },
  {
    nom: "Déclencheur (trigger)",
    resume: "L'événement qui lance le pipeline",
    definition:
      "Un déclencheur est l'événement qui démarre un pipeline ou un job : un push sur une branche, une demande de fusion (merge request), un tag de version, un horaire planifié (tests nocturnes), ou un clic manuel. Les règles de déclenchement font partie de la configuration du pipeline.",
    exemple:
      "Push sur main → pipeline complet. Tag v1.4.0 → pipeline de déploiement. Chaque nuit à 2 h → suite de tests d'intégration longue.",
    attention:
      "On ne déclenche pas tout, tout le temps : un pipeline de 20 minutes à chaque push de documentation gaspille des runners. Filtrer par branche, par fichiers modifiés et par type d'événement.",
  },
  {
    nom: "Flux automatisé (workflow)",
    resume: "L'ensemble coordonné des automatisations",
    definition:
      "Par « workflow », on désigne l'ensemble coordonné des automatisations d'un projet : les pipelines, leurs règles de déclenchement, leurs approbations et leurs enchaînements entre environnements. C'est le terme générique — GitHub Actions nomme littéralement « workflows » ses fichiers de pipeline, Jenkins parle de pipelines, GitLab aussi.",
    exemple:
      "Workflow d'une équipe : push sur branche de fonctionnalité → tests rapides ; merge request → tests complets + revue ; merge sur main → déploiement automatique en préproduction, manuel en production.",
    attention:
      "Un bon workflow se lit comme une politique d'équipe : ce qui est automatique, ce qui attend une validation humaine, et sur quels environnements. Il est documenté par sa configuration, versionnée avec le code.",
  },
];
