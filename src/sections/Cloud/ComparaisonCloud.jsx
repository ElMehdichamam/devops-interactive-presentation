import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { ComparisonTable } from "../../components/ui/ComparisonTable.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./cloud.css";

const COLONNES = [
  { id: "aws", label: "AWS (Amazon)" },
  { id: "azure", label: "Microsoft Azure" },
  { id: "gcp", label: "Google Cloud (GCP)" },
];

const LIGNES = [
  {
    label: "Point de départ",
    cells: [
      "2006 : le pionnier et le plus large catalogue de services ; l'écosystème le plus étendu et le plus de régions.",
      "L'allié des entreprises Microsoft : intégration naturelle Windows, .NET, Microsoft 365 et des datacenters hybrides.",
      "Né de l'infrastructure interne de Google : données massives, IA et (à l'origine) Kubernetes — GKE fut le premier Kubernetes managé.",
    ],
  },
  {
    label: "Conteneurs & Kubernetes",
    cells: [
      "ECS/Fargate (conteneurs sans serveurs à gérer), EKS pour Kubernetes, ECR pour les images.",
      "Container Apps (consommation), AKS pour Kubernetes, ACR pour les images.",
      "Cloud Run (conteneurs à la demande, facturés au plus juste), GKE, Artifact Registry.",
    ],
  },
  {
    label: "CI/CD & IaC natifs",
    cells: [
      "CodePipeline/CodeBuild/CodeDeploy ; CloudFormation et le AWS CDK (infrastructure en code TypeScript/Python…).",
      "Azure DevOps Pipelines ; ARM/Bicep pour l'infrastructure déclarative.",
      "Cloud Build ; Terraform y est la voie recommandée (Deployment Manager est l'offre historique, dépréciée).",
    ],
  },
  {
    label: "Forces reconnues",
    cells: [
      "Profondeur de catalogue inégalée, communauté et documentation immenses, recrutement aisé.",
      "Hybridation public/privé (Azure Arc), conformité et présence entreprise ; souveraineté européenne (Azure Local, partenariats).",
      "Réseau mondial privé de Google, data/IA de pointe (BigQuery, Vertex AI), ingénierie open source (Kubernetes, Terraform côté HashiCorp).",
    ],
  },
  {
    label: "À considérer",
    cells: [
      "Complexité du catalogue : s'y perdre est facile ; la facture exige un pilotage rigoureux des ressources.",
      "Réputation historiquement derrière AWS/GCP sur certains services cloud-natifs ; la plateforme DevOps peut sembler imbriquée dans l'écosystème Microsoft.",
      "Part de marché plus réduite : moins de prestataires spécialisés, décisions parfois perçues comme « Google-first » en open source.",
    ],
  },
];

export function ComparaisonCloud() {
  return (
    <SlideLayout
      sectionLabel="Cloud computing et DevOps"
      title="AWS, Azure, Google Cloud : trois géants, trois profils"
      intro="Les trois fournisseurs couvrent les mêmes catégories de services de la diapositive précédente — les écarts sont dans l'origine, l'écosystème et les services signatures. Il n'y a pas de « meilleur » cloud dans l'absolu, il y a un contexte."
    >
      <ComparisonTable columns={COLONNES} rows={LIGNES} />
      <Callout titre="Choisir (et rester libre de changer)">
        <p>
          On choisit d'abord selon le <strong>contexte</strong> : l'existant de l'entreprise
          (Microsoft partout ? applications Google ?), les contraintes de conformité et de
          localisation, les compétences de l'équipe. Et l'on garde une porte de sortie :
          des conteneurs standards, une IaC portable (Terraform), des pipelines forge-agnostiques
          (GitLab CI, GitHub Actions) rendent le changement de fournisseur coûteux mais
          possible — c'est exactement pour cela que nous avons construit toute la présentation
          sur des standards ouverts (Docker, CI/CD, Prometheus) plutôt que sur un catalogue.
        </p>
      </Callout>
    </SlideLayout>
  );
}
