import { useState } from "react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./monitoring.css";

const PANNEAUX = [
  {
    id: "cpu",
    titre: "CPU machine (%)",
    valeur: "38 %",
    points: "0,14 18,10 16,12 17,9 15,13 19,8 17,11 16,10",
    requete: `100 - avg by (instance)
  (rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100`,
    texte:
      "Une jauge de saturation : node_exporter fournit node_cpu_seconds_total par mode (idle = inactif) ; 100 moins le taux d'idle donne l'utilisation réelle. Prometheus stocke, Grafana dessine — ce panneau est une requête PromQL derrière une visualisation.",
  },
  {
    id: "trafic",
    titre: "Requêtes / seconde",
    valeur: "214 req/s",
    points: "0,20 14,18 28,15 42,11 56,13 70,9 84,12 98,10",
    requete: `sum(rate(http_requests_total[5m]))`,
    texte:
      "Le débit total de l'API, toutes instances additionnées. C'est le contexte de tout le reste : une hausse d'erreurs pendant un pic de trafic ne se lit pas comme la même hausse à 3 h du matin.",
  },
  {
    id: "erreurs",
    titre: "Taux d'erreurs 5xx (%)",
    valeur: "0,8 %",
    points: "0,22 14,21 28,22 42,16 56,20 70,12 84,14 98,21",
    requete: `100 * sum(rate(http_requests_total{code=~"5.."}[5m]))
  / sum(rate(http_requests_total[5m]))`,
    texte:
      "Le ratio de la diapositive PromQL, en pourcentage. L'astreinte le surveille en premier : au-delà de quelques pourcents durablement, l'alerte de la diapositive 6 se déclenche.",
  },
  {
    id: "latence",
    titre: "Latence p95 (secondes)",
    valeur: "0,42 s",
    points: "0,16 14,15 28,17 42,12 56,14 70,11 84,13 98,15",
    requete: `histogram_quantile(0.95,
  sum(rate(http_request_duration_seconds_bucket[5m])) by (le))`,
    texte:
      "La lenteur vécue par 95 % des utilisateurs, reconstruite depuis l'histogramme. Si ce panneau grimpe alors que le trafic est stable, les traces (pilier 3) diront quel segment est en cause.",
  },
];

export function GrafanaDashboards() {
  const [selectedId, setSelectedId] = useState("erreurs");
  const panneau = PANNEAUX.find((item) => item.id === selectedId) ?? PANNEAUX[2];

  return (
    <SlideLayout
      sectionLabel="Monitoring et observabilité"
      title="Grafana : des requêtes PromQL aux tableaux de bord lisibles"
      intro="Grafana ne mesure rien : il interroge Prometheus (sa source de données) et dessine chaque panneau à partir d'une requête PromQL. Cliquez sur un panneau du tableau de bord pour voir la requête exacte derrière son graphique."
    >
      <div className="grafana-cadre" data-animate>
        <div className="grafana-entete">
          <p className="grafana-titre">Vue d'ensemble — application api</p>
          <p className="grafana-period">Dernière heure · rafraîchi toutes les 30 s · source Prometheus</p>
        </div>
        <div className="grafana-panneaux">
          {PANNEAUX.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === selectedId ? "grafana-panneau selectionne" : "grafana-panneau"}
              aria-pressed={item.id === selectedId}
              onClick={() => setSelectedId(item.id)}
            >
              <p className="grafana-panneau-titre">{item.titre}</p>
              <p className="grafana-valeur">{item.valeur}</p>
              <svg
                className="grafana-sparkline"
                viewBox="0 0 100 30"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polyline
                  points={item.points}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div className="intro-colonnes" data-animate>
        <CodeBlock title={`Requête PromQL — ${panneau.titre}`} label="panneau grafana" code={panneau.requete} />
        <article className="schema-detail" key={panneau.id}>
          <h3>{panneau.titre} : ce que ce panneau raconte</h3>
          <p>{panneau.texte}</p>
        </article>
      </div>

      <Callout titre="Un bon tableau de bord se lit en dix secondes">
        <p>
          Grafana offre aussi des <strong>variables</strong> (choisir l'environnement, l'instance —
          les requêtes s'adaptent), des <strong>annotations</strong> (marquer les déploiements sur
          les courbes) et des milliers de dashboards communautaires importables. Mais la règle
          reste celle-ci : un panneau par question (« mes utilisateurs ont-ils des erreurs ? »),
          un seuil visuel quand il y a une limite à ne pas franchir — et l'alerte qui réveille
          quelqu'un quand le panneau sort du vert, plutôt que de compter sur un humain pour le regarder.
        </p>
      </Callout>
    </SlideLayout>
  );
}
