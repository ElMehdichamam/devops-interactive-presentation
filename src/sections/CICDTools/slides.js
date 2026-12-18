import { GitLabConcepts } from "./GitLabConcepts.jsx";
import { GitLabExemple } from "./GitLabExemple.jsx";
import { JenkinsArchitecture } from "./JenkinsArchitecture.jsx";
import { JenkinsfileExemple } from "./JenkinsfileExemple.jsx";
import { GitHubActionsExemple } from "./GitHubActionsExemple.jsx";
import { ComparaisonOutils } from "./ComparaisonOutils.jsx";

/**
 * Diapositives de la section 7 — CI/CD : GitLab, Jenkins, GitHub Actions.
 */
export const cicdToolsSlides = [
  {
    id: "gitlab-concepts",
    sectionId: "cicd-outils",
    title: "GitLab CI/CD : plateforme intégrée et pipeline en étapes",
    Component: GitLabConcepts,
  },
  {
    id: "gitlab-exemple",
    sectionId: "cicd-outils",
    title: "GitLab : un .gitlab-ci.yml complet, ligne par ligne",
    Component: GitLabExemple,
  },
  {
    id: "jenkins-architecture",
    sectionId: "cicd-outils",
    title: "Jenkins : contrôleur, agents et plugins",
    Component: JenkinsArchitecture,
  },
  {
    id: "jenkinsfile-exemple",
    sectionId: "cicd-outils",
    title: "Jenkins : un Jenkinsfile déclaratif, bloc par bloc",
    Component: JenkinsfileExemple,
  },
  {
    id: "github-actions-exemple",
    sectionId: "cicd-outils",
    title: "GitHub Actions : un workflow complet, bloc par bloc",
    Component: GitHubActionsExemple,
  },
  {
    id: "cicd-comparaison",
    sectionId: "cicd-outils",
    title: "GitLab, Jenkins, GitHub Actions : comment choisir ?",
    Component: ComparaisonOutils,
  },
];
