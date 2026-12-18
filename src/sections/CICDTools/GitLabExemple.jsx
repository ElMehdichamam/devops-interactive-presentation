import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeExplorer } from "./CodeExplorer.jsx";
import "./cicd-outils.css";

const CODE = `stages:
  - build
  - test
  - deploy

variables:
  NODE_ENV: production

build-job:
  stage: build
  image: node:20-alpine
  script:
    - npm ci
    - npm run build
  artifacts:
    paths:
      - dist/
    expire_in: 1 week

test-job:
  stage: test
  image: node:20-alpine
  script:
    - npm test
  artifacts:
    paths:
      - coverage/
    expire_in: 1 week

deploy-job:
  stage: deploy
  image: alpine:3.20
  script:
    - echo "Déploiement de l'artefact dist/"
    - ./deploy.sh
  environment:
    name: production
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH
      when: manual`;

const BLOCS = [
  {
    id: "stages-variables",
    libelle: "stages + variables",
    lignes: [1, 2, 3, 4, 6, 7],
    titre: "stages et variables — le squelette du pipeline",
    liste: [
      "stages: déclare l'ordre des étapes : build, puis test, puis deploy. Ces noms devront correspondre exactement à la clé « stage » de chaque job.",
      "variables: NODE_ENV: production pose une variable disponible dans tous les jobs (surchargeable job par job). Les variables prédéfinies GitLab ($CI_COMMIT_BRANCH, $CI_PIPELINE_ID…) coexistent avec les vôtres.",
      "Les secrets ne vont jamais ici : ils se déclarent dans les paramètres du projet (Settings → CI/CD → Variables), masqués dans les logs et protégés sur les branches protégées.",
    ],
  },
  {
    id: "build",
    libelle: "job build + artefacts",
    lignes: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
    titre: "build-job — construire une fois, transmettre l'artefact",
    liste: [
      "image: node:20-alpine demande au runner (exécuteur Docker) de lancer ce job dans un conteneur Node 20 neuf : l'environnement du job est décrit dans le fichier, identique partout.",
      "script: est la liste des commandes du job — ici, l'installation reproductible (npm ci) puis le build de production.",
      "artifacts: paths: [dist/] conserve le dossier produit et le transmet aux jobs des étapes suivantes ; expire_in borne la conservation (1 semaine) pour ne pas stocker indéfiniment.",
      "Si ce job échoue, les étapes test et deploy ne démarrent même pas : la porte du pipeline est fermée.",
    ],
  },
  {
    id: "test",
    libelle: "job test",
    lignes: [20, 21, 22, 23, 24, 25, 26, 27, 28],
    titre: "test-job — la porte de qualité",
    paragraphes: [
      "Même structure, autre intention : ce job lance les tests automatiques (npm test) dans le même environnement Node épinglé. Ses artefacts de couverture (coverage/) sont conservés une semaine pour analyse — par exemple affichés dans l'interface GitLab.",
    ],
    liste: [
      "Un job peut déclarer plusieurs jobs-test en parallèle (unitaires ici, intégration dans un second job) : même étape, plusieurs runners, durée totale égale au plus long.",
      "Ici commence la différence entre CI et simple build : un test rouge bloque le pipeline avant tout déploiement.",
    ],
  },
  {
    id: "deploy",
    libelle: "job deploy (manuel)",
    lignes: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
    titre: "deploy-job — la livraison continue, avec approbation",
    liste: [
      "image: alpine:3.20 : un conteneur minimal suffit pour exécuter le script de déploiement (./deploy.sh) — qui, dans un vrai projet, pousse l'artefact dist/ reçu du job build vers le serveur cible.",
      "environment: name: production relie ce job à l'environnement GitLab « production » : historique des déploiements, URL affichée dans l'interface.",
      "rules: - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH restreint le job à la branche par défaut ; when: manual en fait une livraison continue : le pipeline prépare tout, un humain clique sur « déployer » (bouton ▶ dans l'interface).",
    ],
  },
];

export function GitLabExemple() {
  return (
    <SlideLayout
      sectionLabel="CI/CD : GitLab, Jenkins, GitHub Actions"
      title="GitLab CI/CD dans un fichier : build, test, deploy"
      intro="Un .gitlab-ci.yml complet pour notre application Node : trois étapes, un artefact transmis de build à deploy, et un déploiement manuel en production. Cliquez sur chaque bloc pour son explication."
    >
      <CodeExplorer
        code={CODE}
        codeTitle=".gitlab-ci.yml — pipeline complet"
        codeLabel="racine du dépôt"
        blocs={BLOCS}
      />
    </SlideLayout>
  );
}
