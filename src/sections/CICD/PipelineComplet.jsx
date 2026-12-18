import { useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import "./cicd.css";

const ETAPES_PIPELINE = [
  {
    libelle: "Push Git",
    titre: "1. Le développeur pousse son code",
    texte:
      "Tout commence par un git push sur la plateforme Git (GitLab, GitHub…). Le dépôt notifie aussitôt le système CI/CD : c'est le déclencheur. À partir de cet instant, le code est figé pour ce run — identifié par son SHA de commit — et ne dépendra plus du poste du développeur.",
  },
  {
    libelle: "Préparation",
    titre: "2. Préparation : un runner récupère le code",
    texte:
      "Un runner libre reçoit le job : il démarre dans un environnement propre (souvent un conteneur), clone le dépôt à la version exacte du commit, et injecte les variables d'environnement du projet. Zéro état hérité du run précédent : la reproductibilité commence ici.",
  },
  {
    libelle: "Build",
    titre: "3. Build : fabriquer le logiciel",
    texte:
      "Le pipeline compile le projet et installe ses dépendances de façon reproductible (npm ci avec le lockfile, par exemple). Si le code ne se construit pas, tout s'arrête là : inutile de tester ce qui ne compile pas.",
  },
  {
    libelle: "Tests",
    titre: "4. Tests automatiques : la porte de qualité",
    texte:
      "La batterie de tests tourne : unitaires (rapides, à chaque push), puis intégration, vérifications de style ou de sécurité selon les projets. Un seul échec fait échouer le pipeline — et le développeur reçoit le verdict en quelques minutes, avec les logs du job fautif, au lieu de le découvrir en production.",
  },
  {
    libelle: "Packaging",
    titre: "5. Packaging : produire l'artefact livrable",
    texte:
      "Le logiciel validé est emballé sous sa forme livrable : archive, exécutable ou — dans notre fil rouge — image Docker construite depuis le Dockerfile de la section 3 et poussée dans un registre. Cet artefact est unique : c'est lui, et aucun autre, qui sera déployé partout ensuite.",
  },
  {
    libelle: "Staging",
    titre: "6. Déploiement en préproduction (staging)",
    texte:
      "L'artefact est déployé sur un environnement de préproduction identique à la production (mêmes conteneurs, presque mêmes données). Des tests de bout en bout et des vérifications automatiques (« smoke tests » : l'API répond-elle, la base répond-elle ?) valident le comportement réel.",
  },
  {
    libelle: "Production",
    titre: "7. Production : livraison ou déploiement continu",
    texte:
      "C'est ici que les modèles de la diapositive 2 se séparent : en livraison continue, un humain clique sur « déployer » ; en déploiement continu, le pipeline déploie seul, le staging étant vert. Dans les deux cas, la version déployée est l'artefact unique de l'étape 5 : ce qui a été testé est ce qui est livré.",
  },
  {
    libelle: "Feedback",
    titre: "8. Feedback : la boucle se referme",
    texte:
      "Une fois en production, les métriques et les logs (section 8) surveillent la nouvelle version. S'ils parlent, on corrige et l'on republie en quelques minutes. S'ils crient, on peut revenir en arrière (rollback) vers la version précédente. Le feedback de production nourrit le prochain push : la boucle DevOps est bouclée.",
  },
];

export function PipelineComplet() {
  const [index, setIndex] = useState(0);
  const etape = ETAPES_PIPELINE[index];
  const progression = ((index + 1) / ETAPES_PIPELINE.length) * 100;

  return (
    <SlideLayout
      sectionLabel="CI/CD : les fondamentaux"
      title="Le pipeline complet : du commit à la production"
      intro="Suivez une modification de code à travers les huit étapes d'un pipeline typique, du push Git au feedback de production. Avancez et reculez librement avec les boutons."
    >
      <div data-animate>
        <ol className="pipeline-etapes" aria-label="Étapes du pipeline">
          {ETAPES_PIPELINE.map((item, i) => (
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
          aria-label="Progression dans le pipeline"
          aria-valuenow={index + 1}
          aria-valuemin={1}
          aria-valuemax={ETAPES_PIPELINE.length}
        >
          <div className="pipeline-progression-remplie" style={{ width: `${progression}%` }} />
        </div>

        <div className="pipeline-navigation">
          <button
            type="button"
            className="bouton"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            <ChevronLeft aria-hidden="true" /> Étape précédente
          </button>
          <button
            type="button"
            className="bouton bouton-primaire"
            disabled={index === ETAPES_PIPELINE.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            Étape suivante <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <p style={{ color: "var(--texte-discret)", fontSize: "0.9rem", marginTop: "1rem" }} data-animate>
        La section 10 rejouera cette chaîne complète de bout en bout, de la machine du développeur aux
        tableaux de bord — avec Docker, le registre et le cloud cette fois.
      </p>
    </SlideLayout>
  );
}
