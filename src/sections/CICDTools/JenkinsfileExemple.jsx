import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeExplorer } from "./CodeExplorer.jsx";
import "./cicd-outils.css";

const CODE = `pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                sh 'npm ci'
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                input message: 'Déployer en production ?'
                sh './deploy.sh production'
            }
        }
    }

    post {
        always {
            echo 'Pipeline terminé'
        }
        failure {
            echo "Échec : le pipeline s'est arrêté avant la production"
        }
    }
}`;

const BLOCS = [
  {
    id: "pipeline-agent",
    libelle: "pipeline + agent",
    lignes: [1, 2],
    titre: "pipeline et agent — le cadre déclaratif",
    paragraphes: [
      "Un Jenkinsfile déclaratif s'ouvre toujours par le bloc « pipeline { … } » : c'est la syntaxe structurée recommandée (l'alternative « scripted » est du Groovy libre, plus puissante mais moins lisible et moins sûre).",
    ],
    liste: [
      "agent any : exécuter ce pipeline sur n'importe quel agent libre du contrôleur. En pratique, on préfère « agent { label 'linux' } » pour cibler une machine capable.",
      "Chaque étape tourne dans un espace de travail (workspace) propre à l'agent, qui est nettoyé/réutilisé selon la configuration.",
    ],
  },
  {
    id: "build-test",
    libelle: "stages Build et Test",
    lignes: [4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16],
    titre: "stages — Build puis Test, en séquence",
    liste: [
      "À l'intérieur de « stages », chaque « stage('…') { steps { … } } » est une étape nommée du pipeline, exécutée dans l'ordre déclaré.",
      "steps contient les actions : l'étape sh lance des commandes shell sur l'agent — installer les dépendances (npm ci) puis construire.",
      "Si une étape échoue (commande non nulle), Jenkins arrête le pipeline : l'étape Test parallèle à l'échec n'attendra pas, et Deploy ne démarrera jamais.",
    ],
  },
  {
    id: "deploy",
    libelle: "stage Deploy + validation",
    lignes: [18, 19, 20, 21, 22, 23],
    titre: "Deploy — la validation humaine avant la production",
    liste: [
      "input message: 'Déployer en production ?' met le pipeline en pause et attend un clic (ou une réponse d'API) dans l'interface Jenkins : c'est le modèle « livraison continue » de la section 6, en une ligne.",
      "La ligne suivante ne s'exécute donc qu'après approbation : sh './deploy.sh production'.",
      "On peut restreindre qui peut approuver (submitter) et ajouter un délai maximal (timeout) après lequel le pipeline s'abandonne proprement.",
    ],
  },
  {
    id: "post",
    libelle: "post — toujours exécuté",
    lignes: [26, 27, 28, 29, 30, 31, 32, 33],
    titre: "post — les actions de fin, quel que soit le résultat",
    liste: [
      "always : s'exécute dans tous les cas (succès, échec, abandon) — par exemple publier les rapports ou archiver les artefacts.",
      "failure : seulement en cas d'échec — notification à l'équipe (Slack, e-mail via plugins), ici un simple echo dans les logs.",
      "C'est aussi ici que vivent les notifications et le nettoyage : la fin du pipeline est une partie du pipeline, pas un réflexe humain.",
    ],
  },
];

export function JenkinsfileExemple() {
  return (
    <SlideLayout
      sectionLabel="CI/CD : GitLab, Jenkins, GitHub Actions"
      title="Un Jenkinsfile déclaratif réaliste, bloc par bloc"
      intro="Le même pipeline que chez GitLab, écrit en Jenkinsfile : agent, étapes Build/Test, validation humaine avant Deploy, et bloc post de fin. Cliquez sur chaque bloc — seuls l'agent, les étapes et les étapes de validation changent de syntaxe, la logique est la même."
    >
      <CodeExplorer
        code={CODE}
        codeTitle="Jenkinsfile — pipeline déclaratif"
        codeLabel="racine du dépôt"
        blocs={BLOCS}
      />
    </SlideLayout>
  );
}
