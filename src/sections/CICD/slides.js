import { PourquoiCICD } from "./PourquoiCICD.jsx";
import { TroisC } from "./TroisC.jsx";
import { AnatomiePipeline } from "./AnatomiePipeline.jsx";
import { PipelineComplet } from "./PipelineComplet.jsx";
import { BeneficesLimites } from "./BeneficesLimites.jsx";

/**
 * Diapositives de la section 6 — CI/CD : les fondamentaux.
 */
export const cicdSlides = [
  {
    id: "cicd-pourquoi",
    sectionId: "cicd-fondamentaux",
    title: "Pourquoi automatiser la livraison ?",
    Component: PourquoiCICD,
  },
  {
    id: "cicd-trois-c",
    sectionId: "cicd-fondamentaux",
    title: "CI, livraison continue, déploiement continu",
    Component: TroisC,
  },
  {
    id: "cicd-anatomie",
    sectionId: "cicd-fondamentaux",
    title: "L'anatomie d'un pipeline : huit notions",
    Component: AnatomiePipeline,
  },
  {
    id: "cicd-pipeline-complet",
    sectionId: "cicd-fondamentaux",
    title: "Le pipeline complet : du commit à la production",
    Component: PipelineComplet,
  },
  {
    id: "cicd-benefices",
    sectionId: "cicd-fondamentaux",
    title: "Ce que le CI/CD apporte — et ce qu'il exige",
    Component: BeneficesLimites,
  },
];
