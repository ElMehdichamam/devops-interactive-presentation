import { QuestCeQueCloud } from "./QuestCeQueCloud.jsx";
import { ModelesService } from "./ModelesService.jsx";
import { TypesCloud } from "./TypesCloud.jsx";
import { ServicesDevOps } from "./ServicesDevOps.jsx";
import { DeploiementCloud } from "./DeploiementCloud.jsx";
import { ComparaisonCloud } from "./ComparaisonCloud.jsx";

/**
 * Diapositives de la section 9 — Cloud computing et DevOps.
 */
export const cloudSlides = [
  {
    id: "cloud-definition",
    sectionId: "cloud",
    title: "Le cloud : l'infrastructure comme service programmable",
    Component: QuestCeQueCloud,
  },
  {
    id: "cloud-modeles",
    sectionId: "cloud",
    title: "IaaS, PaaS, SaaS : qui gère quoi ?",
    Component: ModelesService,
  },
  {
    id: "cloud-types",
    sectionId: "cloud",
    title: "Cloud public, privé, hybride",
    Component: TypesCloud,
  },
  {
    id: "cloud-services-devops",
    sectionId: "cloud",
    title: "Les services cloud pour le DevOps, chez AWS, Azure et GCP",
    Component: ServicesDevOps,
  },
  {
    id: "cloud-deploiement",
    sectionId: "cloud",
    title: "Conteneurs, CI/CD et IaC : la chaîne de déploiement cloud",
    Component: DeploiementCloud,
  },
  {
    id: "cloud-comparaison",
    sectionId: "cloud",
    title: "AWS, Azure, Google Cloud : trois géants, trois profils",
    Component: ComparaisonCloud,
  },
];
