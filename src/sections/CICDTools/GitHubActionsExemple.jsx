import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeExplorer } from "./CodeExplorer.jsx";
import "./cicd-outils.css";

const CODE = `name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Installer Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - name: Installer les dependances
        run: npm ci
      - name: Lancer les tests
        run: npm test
      - name: Construire l'application
        run: npm run build
      - name: Conserver le build (artefact)
        uses: actions/upload-artifact@v4
        with:
          name: dist
          path: dist/`;

const BLOCS = [
  {
    id: "evenements",
    libelle: "on — les événements",
    lignes: [1, 3, 4, 5, 6],
    titre: "on — les événements qui déclenchent le workflow",
    paragraphes: [
      "Un fichier de GitHub Actions est un « workflow » : il vit dans .github/workflows/, se déclare en YAML, et démarre sur les événements listés sous la clé « on » — ici, un push sur main et toute pull request.",
    ],
    liste: [
      "Les événements (« on ») sont filtrables : branches, chemins de fichiers, tags, horaires (schedule), ou manuel (workflow_dispatch).",
      "Chaque événement fournit des variables de contexte ($GITHUB_SHA, $GITHUB_REF_NAME…) utilisables dans les jobs.",
      "Attention : « on » est lu comme le booléen true par certains parseurs YAML anciens — GitHub le sait gérer, mais c'est un classique des pièges d'outils tiers.",
    ],
  },
  {
    id: "job-runner",
    libelle: "jobs + runs-on",
    lignes: [8, 9, 10, 11],
    titre: "jobs et runs-on — les tâches et leurs machines",
    paragraphes: [
      "Chaque entrée de « jobs » est une tâche complète, exécutée sur la machine désignée par « runs-on » : ici ubuntu-latest, un runner hébergé par GitHub (VM Linux éphémère, détruite après le job). Les jobs sans dépendance explicite tournent en parallèle.",
    ],
    liste: [
      "Runners GitHub-hosted (ubuntu/macos/windows, facturés à la minute) ou auto-hébergés (vos machines, étiquetées comme chez GitLab et Jenkins).",
      "Une « matrice » (strategy.matrix) peut répéter le même job sur plusieurs versions/OS — par exemple Node 18, 20 et 22 en parallèle.",
      "Un job sans « needs » ne dépend de rien : les dépendances entre jobs se déclarent explicitement, comme le DAG GitLab moderne.",
    ],
  },
  {
    id: "steps-actions",
    libelle: "steps — les actions réutilisables",
    lignes: [12, 13, 14, 15, 16, 17],
    titre: "steps et actions — assembler des briques éprouvées",
    paragraphes: [
      "Checkout, puis installer Node : deux « steps » qui n'exécutent pas de shell, mais appellent des actions — des unités réutilisables (souvent en JavaScript ou Docker) publiées sur la marketplace GitHub. actions/checkout@v4 récupère le code, actions/setup-node@v4 installe la bonne version de Node (et active le cache npm).",
    ],
    liste: [
      "La version épinglée (@v4) est votre amie : elle rend le workflow reproductible et évite les surprises d'une mise à jour silencieuse.",
      "Les paramètres d'une action se passent dans « with » (ici node-version: 20 et cache: npm).",
      "Vérifier la provenance d'une action tierce : une action compromise lit vos secrets — la marketplace ne remplace pas la prudence.",
    ],
  },
  {
    id: "steps-run-artefact",
    libelle: "steps — run + artefact",
    lignes: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28],
    titre: "run et upload-artifact — vos commandes, et le résultat conservé",
    liste: [
      "run: npm ci / npm test / npm run build : vos propres commandes shell, exactement comme les script: de GitLab ou les sh de Jenkins. Un step en échec (code de sortie non nul) fait échouer le job entier.",
      "upload-artifact@v4 conserve le dossier dist/ comme artefact du workflow, téléchargeable depuis l'interface — le même rôle que les artifacts GitLab.",
      "Les secrets vivent dans les « secrets » du dépôt, injectés en variables (secrets.MONGODB_URL…) : jamais en dur dans le YAML versionné.",
    ],
  },
];

export function GitHubActionsExemple() {
  return (
    <SlideLayout
      sectionLabel="CI/CD : GitLab, Jenkins, GitHub Actions"
      title="GitHub Actions : un workflow YAML, des actions réutilisables"
      intro="GitHub Actions vit dans le dépôt GitHub lui-même : workflows YAML dans .github/workflows/, événements, jobs sur runners hébergés, et une marketplace d'actions réutilisables. Lisez ce workflow complet bloc par bloc — c'est le même pipeline que chez GitLab et Jenkins."
    >
      <CodeExplorer
        code={CODE}
        codeTitle="Workflow GitHub Actions — CI"
        codeLabel=".github/workflows/ci.yml"
        blocs={BLOCS}
      />
    </SlideLayout>
  );
}
