import { WorkflowComplet } from "./WorkflowComplet.jsx";
import { BoucleFinale } from "./BoucleFinale.jsx";

/**
 * Diapositives de la section 10 — Le workflow DevOps complet.
 * La diapositive principale est un lecteur rejouable et contrôlable
 * étape par étape (lecture/pause, précédent/suivant, recommencer).
 */
export const devOpsWorkflowSlides = [
  {
    id: "workflow-complet",
    sectionId: "workflow",
    title: "Le workflow DevOps complet, étape par étape",
    Component: WorkflowComplet,
  },
  {
    id: "workflow-boucle",
    sectionId: "workflow",
    title: "La boucle est bouclée",
    Component: BoucleFinale,
  },
];
