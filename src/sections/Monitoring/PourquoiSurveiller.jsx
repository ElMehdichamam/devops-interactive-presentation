import { Fragment } from "react";
import { Activity, ArrowRight, BellRing, Eye, Gauge, Wrench } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./monitoring.css";

const BOUCLE = [
  {
    icone: Gauge,
    titre: "L'application tourne",
    texte: "Chaque requête, chaque erreur, chaque milliseconde de latence produit des signaux mesurables.",
  },
  {
    icone: Activity,
    titre: "On collecte",
    texte: "Logs, métriques et traces décrivent la production en continu — sans attendre les plaintes.",
  },
  {
    icone: Eye,
    titre: "On visualise",
    texte: "Des tableaux de bord montrent l'état réel du service, compréhensible en dix secondes.",
  },
  {
    icone: BellRing,
    titre: "On est alerté",
    texte: "Une règle détecte l'anomalie et prévient l'équipe avant que les utilisateurs ne s'en aperçoivent.",
  },
  {
    icone: Wrench,
    titre: "On corrige, on apprend",
    texte: "Le diagnostic utilise les mêmes signaux ; la correction repart en production… et dans le pipeline.",
  },
];

const QUESTIONS = [
  "L'application répond-elle ? (disponibilité, requêtes en erreur)",
  "Est-elle rapide ? (latence des réponses, percentiles)",
  "Est-elle saturée ? (CPU, mémoire, disque, connexions)",
  "Qu'est-ce qui vient de changer ? (déploiement récent, pic de trafic)",
];

export function PourquoiSurveiller() {
  return (
    <SlideLayout
      sectionLabel="Monitoring et observabilité"
      title="Pourquoi surveiller : la production ne s'arrête pas au déploiement"
      intro="Déployer n'est que le début : en production, tout peut dérailler en silence. Sans monitoring, on apprend les pannes par les utilisateurs — les pires témoins, et les plus tardifs. La supervision transforme la production en signaux exploitables."
    >
      <div className="supervision-flux" data-animate aria-label="La boucle de supervision en production">
        {BOUCLE.map((etape, index) => {
          const Icone = etape.icone;
          return (
            <Fragment key={etape.titre}>
              <div className="supervision-boite">
                <Icone aria-hidden="true" />
                <p className="supervision-titre">{etape.titre}</p>
                <p className="supervision-texte">{etape.texte}</p>
              </div>
              {index < BOUCLE.length - 1 && (
                <span className="supervision-fleche" aria-hidden="true">
                  <ArrowRight />
                </span>
              )}
            </Fragment>
          );
        })}
      </div>

      <div className="intro-colonnes">
        <section className="intro-panneau" data-animate aria-label="Les questions de la supervision">
          <h3 className="intro-panneau-titre">Les questions auxquelles surveiller sert à répondre</h3>
          <ul>
            {QUESTIONS.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </section>

        <section className="intro-panneau" data-animate aria-label="Le coût d'une supervision absente">
          <h3 className="intro-panneau-titre">Sans supervision, le prix se paie trois fois</h3>
          <ul>
            <li>
              <strong>En temps de détection :</strong> la panne est découverte par les clients —
              l'indicateur le plus coûteux qui soit.
            </li>
            <li>
              <strong>En temps de diagnostic :</strong> sans signaux, on devine, on redéploie « au
              hasard », on éteint des indicateurs au lieu des causes.
            </li>
            <li>
              <strong>En confiance :</strong> une équipe qui ne voit pas sa production déploie lentement
              et prudemment — l'inverse exact de l'agilité DevOps.
            </li>
          </ul>
        </section>
      </div>

      <Callout titre="La boucle DevOps se ferme ici">
        <p>
          Souvenez-vous de la section 1 : le feedback de production alimente le cycle de
          développement. Le monitoring est ce feedback, industrialisé :{" "}
          <strong>mesurer, visualiser, alerter, corriger</strong> — en continu, pas lors du
          prochain incident.
        </p>
      </Callout>
    </SlideLayout>
  );
}
