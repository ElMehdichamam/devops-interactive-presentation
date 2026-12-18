import {
  Activity,
  Bot,
  Cloud,
  FileCode2,
  RefreshCw,
} from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./introduction.css";

const PILIERS = [
  {
    icone: FileCode2,
    titre: "Infrastructure as Code (IaC)",
    texte:
      "L'infrastructure (machines, réseaux, bases de données) est décrite dans des fichiers versionnés, relus en équipe et appliqués automatiquement. On peut recréer un environnement complet à l'identique — et savoir exactement ce qui a changé, ligne par ligne.",
    exemple: "terraform plan",
  },
  {
    icone: Bot,
    titre: "Automatisation",
    texte:
      "Tout ce qui est répétitif et sujet à l'erreur humaine — construire le projet, lancer les tests, déployer, provisionner — est confié à des scripts. Les humains gardent les décisions et la supervision.",
    exemple: "script de déploiement",
  },
  {
    icone: RefreshCw,
    titre: "Intégration et livraison continues (CI/CD)",
    texte:
      "À chaque modification du code, des tests automatiques vérifient que tout fonctionne encore (CI). Si oui, le logiciel est préparé puis déployé automatiquement (CD), sans intervention manuelle. La section 6 détaille ces trois notions.",
    exemple: "push → tests → déploiement",
  },
  {
    icone: Cloud,
    titre: "Cloud et conteneurs",
    texte:
      "Les ressources se louent à la demande dans le cloud, et les applications sont empaquetées dans des conteneurs portables (Docker). Le même artefact tourne du poste du développeur à la production, à l'identique.",
    exemple: "docker compose up",
  },
  {
    icone: Activity,
    titre: "Observabilité",
    texte:
      "On ne pilote que ce que l'on mesure : logs, métriques et traces décrivent l'état réel de la production en continu. C'est ce retour mesuré qui ferme la boucle DevOps et guide les prochaines améliorations.",
    exemple: "Prometheus + Grafana",
  },
];

export function PiliersDevOps() {
  return (
    <SlideLayout
      sectionLabel="Introduction au DevOps"
      title="Les cinq piliers techniques du DevOps"
      intro="Derrière le mot « culture », le DevOps repose sur cinq piliers techniques concrets. Ce sont eux que cette présentation va explorer un par un, dans l'ordre."
    >
      <ul className="piliers-liste">
        {PILIERS.map((pilier) => {
          const Icone = pilier.icone;
          return (
            <li key={pilier.titre} className="piliers-element" data-animate>
              <span className="piliers-icone" aria-hidden="true">
                <Icone />
              </span>
              <div>
                <h3 className="piliers-titre">{pilier.titre}</h3>
                <p className="piliers-texte">{pilier.texte}</p>
              </div>
              <code className="piliers-exemple">{pilier.exemple}</code>
            </li>
          );
        })}
      </ul>
      <Callout titre="Le fil conducteur de la présentation">
        <p>
          Docker (sections 2 à 5) rend les applications portables, le CI/CD
          (sections 6 et 7) les teste et les déploie automatiquement, le
          monitoring (section 8) les observe, et le cloud (section 9) fournit
          l'infrastructure. La section 10 assemble tout en une seule chaîne.
        </p>
      </Callout>
    </SlideLayout>
  );
}
