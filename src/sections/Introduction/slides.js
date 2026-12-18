import { QuEstCeQueDevOps } from "./QuEstCeQueDevOps.jsx";
import { DevOpsTimeline } from "./DevOpsTimeline.jsx";
import { ModelesLivraison } from "./ModelesLivraison.jsx";
import { PiliersDevOps } from "./PiliersDevOps.jsx";
import { BeneficesDefis } from "./BeneficesDefis.jsx";

/**
 * Diapositives de la section 1 — Introduction au DevOps.
 * Chaque diapositive est un composant hébergé dans ce dossier ;
 * la section est reliée au shell uniquement via ce registre.
 */
export const introductionSlides = [
  {
    id: "introduction-definition",
    sectionId: "introduction",
    title: "Qu'est-ce que le DevOps ?",
    Component: QuEstCeQueDevOps,
  },
  {
    id: "introduction-histoire",
    sectionId: "introduction",
    title: "Du cycle en cascade au DevOps",
    Component: DevOpsTimeline,
  },
  {
    id: "introduction-modeles",
    sectionId: "introduction",
    title: "Cascade, Agile, DevOps : trois modèles",
    Component: ModelesLivraison,
  },
  {
    id: "introduction-piliers",
    sectionId: "introduction",
    title: "Les cinq piliers techniques du DevOps",
    Component: PiliersDevOps,
  },
  {
    id: "introduction-benefices",
    sectionId: "introduction",
    title: "Bénéfices, défis et culture DevOps",
    Component: BeneficesDefis,
  },
];
