import { PourquoiReseau } from "./PourquoiReseau.jsx";
import { TypesReseaux } from "./TypesReseaux.jsx";
import { CommunicationConteneur } from "./CommunicationConteneur.jsx";
import { PortMapping } from "./PortMapping.jsx";
import { TypesVolumes } from "./TypesVolumes.jsx";
import { GestionVolumes } from "./GestionVolumes.jsx";

/**
 * Diapositives de la section 5 — Réseaux et volumes Docker.
 */
export const networkingSlides = [
  {
    id: "reseaux-pourquoi",
    sectionId: "reseaux-volumes",
    title: "Pourquoi les conteneurs ont-ils besoin d'un réseau ?",
    Component: PourquoiReseau,
  },
  {
    id: "reseaux-types",
    sectionId: "reseaux-volumes",
    title: "Les types de réseaux Docker",
    Component: TypesReseaux,
  },
  {
    id: "reseaux-communication",
    sectionId: "reseaux-volumes",
    title: "Communication de conteneur à conteneur",
    Component: CommunicationConteneur,
  },
  {
    id: "reseaux-ports",
    sectionId: "reseaux-volumes",
    title: "Publier les ports : la porte entre l'hôte et le conteneur",
    Component: PortMapping,
  },
  {
    id: "volumes-types",
    sectionId: "reseaux-volumes",
    title: "Volumes : trois façons de faire survivre les données",
    Component: TypesVolumes,
  },
  {
    id: "volumes-gestion",
    sectionId: "reseaux-volumes",
    title: "Gérer les données au quotidien",
    Component: GestionVolumes,
  },
];
