import { PourquoiCompose } from "./PourquoiCompose.jsx";
import { AnatomieCompose } from "./AnatomieCompose.jsx";
import { ExempleApi } from "./ExempleApi.jsx";
import { ExempleMongoReseaux } from "./ExempleMongoReseaux.jsx";
import { CommandesCompose } from "./CommandesCompose.jsx";

/**
 * Diapositives de la section 4 — Docker Compose.
 */
export const dockerComposeSlides = [
  {
    id: "compose-pourquoi",
    sectionId: "docker-compose",
    title: "Qu'est-ce que Docker Compose ?",
    Component: PourquoiCompose,
  },
  {
    id: "compose-anatomie",
    sectionId: "docker-compose",
    title: "L'anatomie d'un fichier Compose",
    Component: AnatomieCompose,
  },
  {
    id: "compose-api",
    sectionId: "docker-compose",
    title: "L'exemple complet (1/2) : le service api",
    Component: ExempleApi,
  },
  {
    id: "compose-mongo-reseaux",
    sectionId: "docker-compose",
    title: "L'exemple complet (2/2) : MongoDB, réseau et volume",
    Component: ExempleMongoReseaux,
  },
  {
    id: "compose-commandes",
    sectionId: "docker-compose",
    title: "Les six commandes Compose du quotidien",
    Component: CommandesCompose,
  },
];
