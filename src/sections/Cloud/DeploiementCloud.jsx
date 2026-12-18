import { useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./cloud.css";

const ETAPES = [
  {
    libelle: "Image & registre",
    titre: "1. Le CI construit l'image, le registre la conserve",
    texte:
      "Le pipeline (GitLab CI, GitHub Actions…) construit l'image Docker depuis le Dockerfile, la teste, puis la pousse dans le registre du fournisseur (ECR, ACR ou Artifact Registry), étiquetée par la version ou le SHA du commit. Le registre devient la source unique des artefacts déployables : pas d'image « construite à la main sur un serveur ».",
  },
  {
    libelle: "IaC",
    titre: "2. L'Infrastructure as Code prépare le terrain",
    texte:
      "Avant ou pendant le déploiement, le code d'infrastructure (Terraform, Bicep, CDK, CloudFormation) décrit et met à jour l'environnement cible : réseau privé, base managée, service de conteneurs, règles d'accès. Le même code, versionné, recrée le même environnement en staging et en production — fini les clics dans la console, impossibles à reproduire.",
  },
  {
    libelle: "Identités temporaires",
    titre: "3. Le pipeline s'authentifie avec des identifiants temporaires",
    texte:
      "Le job de déploiement n'utilise jamais de clé d'accès permanente stockée dans le dépôt : il présente sa preuve d'identité au fournisseur (OIDC avec GitHub/GitLab, fédération d'identités), qui lui délivre un rôle temporaire, limité à exactement les opérations de déploiement, expirant en quelques minutes. Même compromis, l'impact est borné dans le temps et dans les droits.",
  },
  {
    libelle: "Déploiement managé",
    titre: "4. La plateforme déploie et fait tourner le conteneur",
    texte:
      "La nouvelle image est livrée au service cible : ECS Fargate, Azure Container Apps, Cloud Run, ou un cluster Kubernetes managé (EKS, AKS, GKE). La plateforme lance les conteneurs, répartit le trafic, remplace les instances défaillantes et étend le nombre d'exemplaires selon la charge — c'est le PaaS de la diapositive 2, appliqué à nos conteneurs de la section 2.",
  },
  {
    libelle: "Boucle & rollback",
    titre: "5. Supervision cloud et retour arrière en une commande",
    texte:
      "Les métriques et logs natifs du fournisseur (CloudWatch, Azure Monitor, Cloud Monitoring) rejoignent Prometheus/Grafana de la section 8. Et comme les versions sont des images étiquetées dans le registre, revenir en arrière est un redéploiement de l'étiquette précédente — le rollback du pipeline complet de la section 6, en version cloud.",
  },
];

export function DeploiementCloud() {
  const [index, setIndex] = useState(0);
  const etape = ETAPES[index];
  const progression = ((index + 1) / ETAPES.length) * 100;

  return (
    <SlideLayout
      sectionLabel="Cloud computing et DevOps"
      title="Conteneurs, CI/CD et IaC : la chaîne de déploiement cloud"
      intro="Assembler les sections précédentes dans le cloud donne une chaîne précise, du commit au conteneur en production. Suivez-la en cinq étapes contrôlables."
    >
      <div data-animate>
        <ol className="pipeline-etapes" aria-label="Étapes du déploiement cloud">
          {ETAPES.map((item, i) => (
            <li key={item.libelle}>
              <button
                type="button"
                className={i === index ? "pipeline-etape-bouton selectionne" : "pipeline-etape-bouton"}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                <span className="pipeline-numero">
                  {i < index ? <Check aria-hidden="true" /> : i + 1}
                </span>
                {item.libelle}
              </button>
            </li>
          ))}
        </ol>

        <article className="pipeline-detail" key={index}>
          <h3>{etape.titre}</h3>
          <p>{etape.texte}</p>
        </article>

        <div
          className="pipeline-progression"
          role="progressbar"
          aria-label="Progression dans la chaîne de déploiement"
          aria-valuenow={index + 1}
          aria-valuemin={1}
          aria-valuemax={ETAPES.length}
        >
          <div className="pipeline-progression-remplie" style={{ width: `${progression}%` }} />
        </div>

        <div className="pipeline-navigation">
          <button type="button" className="bouton" disabled={index === 0} onClick={() => setIndex(index - 1)}>
            <ChevronLeft aria-hidden="true" /> Étape précédente
          </button>
          <button
            type="button"
            className="bouton bouton-primaire"
            disabled={index === ETAPES.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            Étape suivante <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <Callout titre="IaC : l'infrastructure se relit comme du code">
        <p>
          Le fichier d'infrastructure (Terraform, Bicep, CDK…) joue pour les serveurs le rôle
          du Dockerfile pour les conteneurs : <strong>déclaratif, versionné, relu en équipe,
          appliqué par le pipeline</strong>. C'est ce qui rend un environnement entier
          reproductible — et sa suppression aussi simple que sa création.
        </p>
      </Callout>
    </SlideLayout>
  );
}
