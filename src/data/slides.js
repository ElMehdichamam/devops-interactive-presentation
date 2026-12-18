import { CoverSlide } from "../components/layout/CoverSlide.jsx";
import { introductionSlides } from "../sections/Introduction/slides.js";
import { dockerSlides } from "../sections/Docker/slides.js";
import { dockerfileSlides } from "../sections/Dockerfile/slides.js";
import { dockerComposeSlides } from "../sections/DockerCompose/slides.js";
import { networkingSlides } from "../sections/Networking/slides.js";
import { cicdSlides } from "../sections/CICD/slides.js";
import { cicdToolsSlides } from "../sections/CICDTools/slides.js";
import { monitoringSlides } from "../sections/Monitoring/slides.js";
import { cloudSlides } from "../sections/Cloud/slides.js";
import { devOpsWorkflowSlides } from "../sections/DevOpsWorkflow/slides.js";

/**
 * Registre ordonné des diapositives.
 * Chaque entrée peut fournir un `Component` (étape 3+) ; sans composant,
 * le shell affiche une diapositive temporaire de fondation (étape 2).
 */
export const SLIDES = [
  {
    id: "couverture",
    sectionId: null,
    title: "Couverture",
    Component: CoverSlide,
    accent: "#38bdf8",
  },
  ...introductionSlides,
  ...dockerSlides,
  ...dockerfileSlides,
  ...dockerComposeSlides,
  ...networkingSlides,
  ...cicdSlides,
  ...cicdToolsSlides,
  ...monitoringSlides,
  ...cloudSlides,
  ...devOpsWorkflowSlides,
];
