import { useState } from "react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import "./cloud.css";

const CATEGORIES = [
  {
    id: "calcul",
    nom: "Calcul & conteneurs",
    resume: "Exécuter le code, sans gérer les machines",
    titre: "Calcul et conteneurs managés — votre image tourne, le fournisseur s'occupe des serveurs",
    texte:
      "Le cœur du déploiement moderne : on fournit une image Docker, la plateforme la fait tourner avec montée en charge automatique, supervision et remplacement en cas de panne. Deux nuances : serveurs « à la demande » toujours actifs (ECS, Container Apps) ou entièrement événementiel, démarré à la requête et facturé à la milliseconde (Cloud Run, Azure Container Apps en mode consommation).",
    fournisseurs: [
      ["AWS", "ECS avec Fargate, Lambda pour le sans-serveur par fonction."],
      ["Azure", "Azure Container Apps, App Service pour conteneurs, Azure Functions."],
      ["Google Cloud", "Cloud Run (conteneurs à la demande), Cloud Functions, Compute Engine pour les VM."],
    ],
  },
  {
    id: "kubernetes",
    nom: "Kubernetes managé",
    resume: "Des clusters, sans le plan de contrôle",
    titre: "Kubernetes managé — l'orchestration, sans administrer le cluster",
    texte:
      "Kubernetes (section 1) orchestre des conteneurs sur plusieurs machines : déploiement, équilibrage de charge, auto-réparation, montée en charge. Les versions managées des fournisseurs prennent en charge le plan de contrôle (API, ordonnancement) ; il reste à déployer vos applications sur les nœuds.",
    fournisseurs: [
      ["AWS", "EKS (Elastic Kubernetes Service)."],
      ["Azure", "AKS (Azure Kubernetes Service)."],
      ["Google Cloud", "GKE (Google Kubernetes Engine) — le pionnier, Google étant à l'origine de Kubernetes."],
    ],
  },
  {
    id: "cicd-registres",
    nom: "Registres & CI/CD cloud",
    resume: "Images versionnées, pipelines connectés",
    titre: "Registres d'images et CI/CD natifs — le tuyau du code à la production",
    texte:
      "Chaque fournisseur propose un registre privé d'images (authentifié, intégré à IAM) et des services de pipeline qui s'y connectent nativement : le CI construit l'image, la pousse dans le registre, et le déploiement la récupère — la chaîne de la section 10. Les pipelines externes (GitLab CI, GitHub Actions) s'y branchent avec des identifiants temporaires (voir diapositive suivante).",
    fournisseurs: [
      ["AWS", "ECR (registre) + CodePipeline/CodeBuild/CodeDeploy."],
      ["Azure", "ACR (Azure Container Registry) + Azure DevOps Pipelines."],
      ["Google Cloud", "Artifact Registry + Cloud Build."],
    ],
  },
  {
    id: "donnees",
    nom: "Données & stockage",
    resume: "Bases et objets, gérés et sauvegardés",
    titre: "Stockage et bases managées — la persistance sans l'exploitation",
    texte:
      "Les fournisseurs opèrent les moteurs à votre place : sauvegardes, réplication, correctifs, montée en charge. Le stockage d'objets (fichiers) est la brique universelle : images, sauvegardes, sites statiques. Pour une application conteneurisée, on monte donc presque toujours une base managée, jamais un Mongo/MySQL « maison » dans un conteneur de production.",
    fournisseurs: [
      ["AWS", "RDS/Aurora (relationnel), DocumentDB (Mongo-compatible), S3 (objets)."],
      ["Azure", "Azure SQL Database, Cosmos DB (multi-modèle), Blob Storage."],
      ["Google Cloud", "Cloud SQL, Firestore (NoSQL), Cloud Storage."],
    ],
  },
  {
    id: "reseau-secrets",
    nom: "Réseau, identités, secrets",
    resume: "VPC, IAM et coffres de secrets",
    titre: "Réseau, identités et secrets — le périmètre de sécurité",
    texte:
      "Trois briques inséparables : le réseau virtuel privé (VPC/VNet) qui isole vos ressources, la gestion d'identités et d'accès (IAM) qui dit qui peut faire quoi, et les coffres de secrets qui distribuent les identifiants aux applications au lieu de les coder en dur. C'est dans IAM que naissent les rôles temporaires utilisés par les pipelines.",
    fournisseurs: [
      ["AWS", "VPC, IAM, Secrets Manager / Systems Manager Parameter Store."],
      ["Azure", "VNet, Microsoft Entra ID (ex-Azure AD), Azure Key Vault."],
      ["Google Cloud", "VPC, IAM Google, Secret Manager."],
    ],
  },
  {
    id: "iac-observabilite",
    nom: "IaC & observabilité",
    resume: "Infrastructure en code, supervision native",
    titre: "Infrastructure as Code et observabilité natives",
    texte:
      "Les fournisseurs livrent leurs API d'infrastructure sous forme de code : fichiers déclaratifs relus, testés et appliqués par le pipeline — l'infrastructure devient reproductible. Leur observabilité native (métriques, logs, traces des services eux-mêmes) complète Prometheus/Grafana de la section 8.",
    fournisseurs: [
      ["AWS", "CloudFormation et AWS CDK ; CloudWatch (métriques, logs, alarmes)."],
      ["Azure", "ARM/Bicep ; Azure Monitor et Log Analytics."],
      ["Google Cloud", "Deployment Manager (historique) et surtout Terraform multi-cloud ; Cloud Monitoring / Cloud Logging."],
    ],
  },
];

export function ServicesDevOps() {
  const [selectedId, setSelectedId] = useState("calcul");
  const categorie =
    CATEGORIES.find((item) => item.id === selectedId) ?? CATEGORIES[0];

  return (
    <SlideLayout
      sectionLabel="Cloud computing et DevOps"
      title="Les services cloud qui servent le DevOps, chez les trois géants"
      intro="Derrière les noms propres, les mêmes catégories reviennent chez AWS, Azure et Google Cloud. Explorez chaque catégorie : son rôle pour le DevOps, et ses équivalents chez les trois fournisseurs."
    >
      <div className="svc-explorateur" data-animate>
        <ul className="svc-liste" aria-label="Catégories de services cloud pour le DevOps">
          {CATEGORIES.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={item.id === selectedId ? "svc-item selectionne" : "svc-item"}
                aria-pressed={item.id === selectedId}
                onClick={() => setSelectedId(item.id)}
              >
                <span className="svc-item-nom">{item.nom}</span>
                <span className="svc-item-resume">{item.resume}</span>
              </button>
            </li>
          ))}
        </ul>

        <article className="svc-detail" key={categorie.id}>
          <h3 className="svc-detail-titre">{categorie.titre}</h3>
          <p>{categorie.texte}</p>
          <div className="svc-fournisseurs">
            {categorie.fournisseurs.map(([nom, services]) => (
              <div key={nom} className="svc-fournisseur">
                <span className="svc-fournisseur-nom">{nom}</span>
                <span className="svc-fournisseur-services">{services}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </SlideLayout>
  );
}
