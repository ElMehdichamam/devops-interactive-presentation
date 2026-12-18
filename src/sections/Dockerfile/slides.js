import { QuEstCeQueDockerfile } from "./QuEstCeQueDockerfile.jsx";
import { InstructionsDockerfile } from "./InstructionsDockerfile.jsx";
import { ExempleNodeCouches } from "./ExempleNodeCouches.jsx";
import { DockerignoreContexte } from "./DockerignoreContexte.jsx";
import { BonnesPratiques } from "./BonnesPratiques.jsx";

/**
 * Diapositives de la section 3 — Dockerfile.
 */
export const dockerfileSlides = [
  {
    id: "dockerfile-definition",
    sectionId: "dockerfile",
    title: "Qu'est-ce qu'un Dockerfile ?",
    Component: QuEstCeQueDockerfile,
  },
  {
    id: "dockerfile-instructions",
    sectionId: "dockerfile",
    title: "Les douze instructions d'un Dockerfile",
    Component: InstructionsDockerfile,
  },
  {
    id: "dockerfile-exemple-node",
    sectionId: "dockerfile",
    title: "Un Dockerfile Node.js complet, couches et cache",
    Component: ExempleNodeCouches,
  },
  {
    id: "dockerfile-dockerignore",
    sectionId: "dockerfile",
    title: ".dockerignore et contexte de build",
    Component: DockerignoreContexte,
  },
  {
    id: "dockerfile-bonnes-pratiques",
    sectionId: "dockerfile",
    title: "Bonnes pratiques et erreurs fréquentes",
    Component: BonnesPratiques,
  },
];
