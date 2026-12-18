/**
 * Métadonnées des dix sections de la présentation.
 * Chaque section possède sa propre couleur d'accent, utilisée
 * dans tout le shell (barre de progression, sommaire, titres).
 */
export const SECTIONS = [
  {
    id: "introduction",
    titre: "Introduction au DevOps",
    description:
      "Comprendre pourquoi le DevOps a émergé : du cycle en cascade à la livraison continue.",
    accent: "#38bdf8",
  },
  {
    id: "docker",
    titre: "Introduction à Docker",
    description:
      "Images, conteneurs et moteur Docker : isoler une application de son environnement.",
    accent: "#22d3ee",
  },
  {
    id: "dockerfile",
    titre: "Dockerfile",
    description:
      "Construire une image couche par couche, avec un cache efficace et des pratiques sûres.",
    accent: "#60a5fa",
  },
  {
    id: "docker-compose",
    titre: "Docker Compose",
    description:
      "Orchestrer plusieurs conteneurs — un backend Node.js et sa base MongoDB — en une commande.",
    accent: "#818cf8",
  },
  {
    id: "reseaux-volumes",
    titre: "Réseaux et volumes Docker",
    description:
      "Faire communiquer les conteneurs entre eux et conserver leurs données durablement.",
    accent: "#34d399",
  },
  {
    id: "cicd-fondamentaux",
    titre: "CI/CD : les fondamentaux",
    description:
      "Intégration continue, livraison continue, déploiement continu : ne pas confondre les trois.",
    accent: "#a78bfa",
  },
  {
    id: "cicd-outils",
    titre: "CI/CD : GitLab, Jenkins, GitHub Actions",
    description:
      "Trois plateformes, trois philosophies — et comment choisir selon son contexte.",
    accent: "#c084fc",
  },
  {
    id: "monitoring",
    titre: "Monitoring et observabilité",
    description:
      "Logs, métriques et traces : voir ce qui se passe en production avant que les utilisateurs ne le remarquent.",
    accent: "#fbbf24",
  },
  {
    id: "cloud",
    titre: "Cloud computing et DevOps",
    description:
      "IaaS, PaaS, SaaS et les services cloud qui rendent le DevOps possible à grande échelle.",
    accent: "#fb923c",
  },
  {
    id: "workflow",
    titre: "Le workflow DevOps complet",
    description:
      "Du code écrit sur la machine du développeur jusqu'au tableau de bord Grafana, en une seule chaîne.",
    accent: "#f472b6",
  },
];

export function getSection(id) {
  return SECTIONS.find((section) => section.id === id) ?? null;
}
