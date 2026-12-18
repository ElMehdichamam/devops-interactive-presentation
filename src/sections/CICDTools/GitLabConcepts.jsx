import { Fragment } from "react";
import { ArrowRight, Hammer, Rocket, Server, FlaskConical } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./cicd-outils.css";

const ETAPES = [
  {
    icone: Hammer,
    titre: "Étape build",
    texte: "Les jobs de cette étape construisent le logiciel et produisent leurs artefacts (par exemple le dossier dist/).",
  },
  {
    icone: FlaskConical,
    titre: "Étape test",
    texte: "Les jobs démarrent seulement si build réussit ; entre eux, ils tournent en parallèle sur des runners distincts.",
  },
  {
    icone: Rocket,
    titre: "Étape deploy",
    texte: "Le déploiement attend le vert complet — et peut exiger une validation manuelle (when: manual) : livraison continue.",
  },
];

export function GitLabConcepts() {
  return (
    <SlideLayout
      sectionLabel="CI/CD : GitLab, Jenkins, GitHub Actions"
      title="GitLab CI/CD : une plateforme intégrée, un pipeline en étapes"
      intro="GitLab réunit dépôt Git, CI/CD, registre de conteneurs et suivi de projet dans une même plateforme (SaaS sur gitlab.com ou auto-hébergée). Son pipeline se déclare dans un fichier .gitlab-ci.yml à la racine du dépôt, découpé en étapes (stages) et en tâches (jobs) — le vocabulaire de la section 6, incarné."
    >
      <div className="outil-flux" data-animate aria-label="Exécution d'un pipeline GitLab en trois étapes">
        {ETAPES.map((etape, index) => {
          const Icone = etape.icone;
          return (
            <Fragment key={etape.titre}>
              <div className="outil-flux-boite">
                <Icone aria-hidden="true" />
                <p className="outil-flux-titre">{etape.titre}</p>
                <p className="outil-flux-texte">{etape.texte}</p>
              </div>
              {index < ETAPES.length - 1 && (
                <span className="outil-flux-fleche" aria-hidden="true">
                  <ArrowRight />
                </span>
              )}
            </Fragment>
          );
        })}
      </div>

      <div className="intro-colonnes">
        <section className="intro-panneau" data-animate aria-label="Exécution d'un pipeline GitLab">
          <h3 className="intro-panneau-titre">Comment s'exécute un pipeline</h3>
          <ul>
            <li>
              <strong>Déclenchement :</strong> un push, une demande de fusion, un tag ou un horaire
              planifié crée un pipeline pour le commit exact, avec ses variables prédéfinies
              ($CI_COMMIT_SHA, $CI_PIPELINE_ID…).
            </li>
            <li>
              <strong>Étapes séquentielles, tâches parallèles :</strong> l'étape suivante ne démarre
              que si tous les jobs de l'étape courante ont réussi ; les jobs d'une même étape
              tournent simultanément, chacun sur son runner.
            </li>
            <li>
              <strong>Échec = arrêt :</strong> un job rouge bloque les étapes suivantes et le
              pipeline, avec ses logs consultables job par job.
            </li>
            <li>
              <strong>Artefacts transmis :</strong> les fichiers produits par un job (dossier dist/,
              rapports de tests) sont conservés par GitLab et transmis aux jobs suivants, sans
              reconstruction.
            </li>
          </ul>
        </section>

        <section className="intro-panneau" data-animate aria-label="Les runners GitLab">
          <h3 className="intro-panneau-titre">Les runners : qui exécute les jobs</h3>
          <ul>
            <li>
              <strong>Shared runners :</strong> des machines mutualisées fournies par GitLab.com —
              zéro administration, idéales pour démarrer.
            </li>
            <li>
              <strong>Group/project runners :</strong> vos propres runners, enregistrés auprès de
              GitLab, pour vos besoins spécifiques (GPU, réseau interne, conformité).
            </li>
            <li>
              <strong>Exécuteurs :</strong> shell (direct sur la machine), Docker (chaque job dans un
              conteneur image:… neuf), Kubernetes (jobs éphémères dans un cluster) — l'exécuteur
              Docker est le plus courant : isolation et reproductibilité.
            </li>
            <li>
              <strong>Tags :</strong> on étiquette les runners (docker, linux, gpu…) et les jobs
              déclarent ceux qu'ils exigent.
            </li>
          </ul>
        </section>
      </div>

      <Callout titre="Variables : le point de passage des secrets">
        <p>
          Les variables se déclarent dans le fichier (<code>variables:</code>{" "}
          ci-dessous), dans les paramètres du projet — où les secrets sont stockés
          masqués et protégés — ou héritées de l'environnement du runner.{" "}
          <Server size={15} aria-hidden="true" style={{ verticalAlign: "-2px" }} />{" "}
          La diapositive suivante lit un <code>.gitlab-ci.yml</code> complet, bloc
          par bloc.
        </p>
      </Callout>
    </SlideLayout>
  );
}
