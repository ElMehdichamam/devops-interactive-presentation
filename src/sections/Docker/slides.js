import { PourquoiDocker } from "./PourquoiDocker.jsx";
import { ImageConteneur } from "./ImageConteneur.jsx";
import { ConteneurVsMachineVirtuelle } from "./ConteneurVsMachineVirtuelle.jsx";
import { ArchitectureDocker } from "./ArchitectureDocker.jsx";
import { CommandesCreationObservation } from "./CommandesCreationObservation.jsx";
import { CommandesCycleDeVie } from "./CommandesCycleDeVie.jsx";

/**
 * Diapositives de la section 2 — Introduction à Docker.
 */
export const dockerSlides = [
  {
    id: "docker-pourquoi",
    sectionId: "docker",
    title: "Qu'est-ce que Docker, et pourquoi ?",
    Component: PourquoiDocker,
  },
  {
    id: "docker-concepts",
    sectionId: "docker",
    title: "Image, conteneur, registre : ne pas confondre",
    Component: ImageConteneur,
  },
  {
    id: "docker-vs-vm",
    sectionId: "docker",
    title: "Conteneurs et machines virtuelles",
    Component: ConteneurVsMachineVirtuelle,
  },
  {
    id: "docker-architecture",
    sectionId: "docker",
    title: "L'architecture du moteur Docker",
    Component: ArchitectureDocker,
  },
  {
    id: "docker-commandes-creation",
    sectionId: "docker",
    title: "Commandes : créer, lancer, observer",
    Component: CommandesCreationObservation,
  },
  {
    id: "docker-commandes-cycle",
    sectionId: "docker",
    title: "Commandes : piloter le cycle de vie",
    Component: CommandesCycleDeVie,
  },
];
