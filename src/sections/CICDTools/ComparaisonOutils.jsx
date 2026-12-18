import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { ComparisonTable } from "../../components/ui/ComparisonTable.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./cicd-outils.css";

const COLONNES = [
  { id: "gitlab", label: "GitLab CI/CD" },
  { id: "jenkins", label: "Jenkins" },
  { id: "github", label: "GitHub Actions" },
];

const LIGNES = [
  {
    label: "Principe",
    cells: [
      "Plateforme DevSecOps intégrée : dépôt, CI/CD, registre de conteneurs, suivi — SaaS (gitlab.com) ou auto-hébergée.",
      "Serveur CI/CD open source auto-hébergé, doyen du genre (2004), à administrer soi-même.",
      "CI/CD intégré au dépôt GitHub : SaaS, avec des runners hébergés par GitHub ou auto-hébergés.",
    ],
  },
  {
    label: "Fichier de configuration",
    cells: [
      ".gitlab-ci.yml à la racine : stages, jobs, runners Docker/Kubernetes, artefacts, règles.",
      "Jenkinsfile (Groovy déclaratif ou scripté) versionné, ou configuration par l'interface — à éviter.",
      ".github/workflows/*.yml : événements (on), jobs, steps, actions de la marketplace.",
    ],
  },
  {
    label: "Où ça tourne",
    cells: [
      "Shared runners GitLab ou vos runners enregistrés ; exécuteurs shell, Docker ou Kubernetes.",
      "Vos agents (machines/VM/conteneurs) étiquetés, pilotés par le contrôleur central.",
      "Runners hébergés GitHub (ubuntu/macos/windows) facturés à la minute, ou vos runners auto-hébergés.",
    ],
  },
  {
    label: "Écosystème",
    cells: [
      "Registre de conteneurs, scanning et politiques intégrés ; ensemble cohérent et documenté.",
      "Plus de 1 800 plugins : presque tout est possible — au prix d'une maintenance et d'une sécurité à surveiller.",
      "Marketplace d'actions réutilisables (checkout, setup-*, déploiements…) : assemblage rapide de workflows.",
    ],
  },
  {
    label: "Idéal pour",
    cells: [
      "Une équipe qui veut un tout-en-un maîtrisé, du commit au déploiement, avec des règles de sécurité intégrées.",
      "Des environnements hétérogènes, anciens ou très personnalisés, et des équipes qui ont les compétences d'administration.",
      "Des projets déjà sur GitHub qui veulent démarrer sans serveur à maintenir, avec des workflows simples et réutilisables.",
    ],
  },
  {
    label: "Points de vigilance",
    cells: [
      "L'auto-hébergement complet est lourd à exploiter ; certaines fonctions avancées sont payantes.",
      "Administration et mises à jour (contrôleur, agents, plugins) entièrement à votre charge ; sécurité à ne jamais négliger.",
      "Dépendance à la plateforme GitHub ; la facture de minutes croît vite sur les gros dépôts ; prudence avec les actions tierces.",
    ],
  },
];

export function ComparaisonOutils() {
  return (
    <SlideLayout
      sectionLabel="CI/CD : GitLab, Jenkins, GitHub Actions"
      title="GitLab, Jenkins, GitHub Actions : comment choisir ?"
      intro="Trois philosophies, un même pipeline dessous : des événements déclenchent des étapes, des étapes enchaînent des tâches, des runners exécutent, des artefacts se transmettent. La différence est dans l'hébergement, l'écosystème et qui administre quoi."
    >
      <ComparisonTable columns={COLONNES} rows={LIGNES} />
      <Callout titre="Le choix se fait au contexte, pas au dogme">
        <p>
          Votre forge actuelle (GitLab ? GitHub ? un parc Jenkins historique ?), vos
          contraintes de données (tout doit rester dans vos murs ?) et vos
          compétences d'administration décident presque toujours à votre place.
          Les concepts de la section 6 — étapes, tâches, runners, artefacts,
          variables, déclencheurs — se retrouvent <strong>à l'identique</strong>{" "}
          dans les trois syntaxes : apprendre l'un facilite les deux autres, et
          c'est le pipeline complet de la section 10 qui les réunira.
        </p>
      </Callout>
    </SlideLayout>
  );
}
