import { useState } from "react";
import { ArrowLeft, ArrowRight, BellRing, Database, FileLineChart, Search } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import "./monitoring.css";

const ELEMENTS = {
  exporter: {
    icone: FileLineChart,
    titre: "Cibles et exporters (/metrics)",
    detail:
      "Chaque service ou machine expose ses métriques sur un endpoint HTTP /metrics, dans un format texte normalisé (nom, étiquettes, valeur). L'application peut le produire elle-même via une bibliothèque d'instrumentation ; pour tout le reste, des exporters spécialisés traduisent : node_exporter pour la machine (CPU, RAM, disque), mysqld_exporter ou redis_exporter pour les bases, blackbox_exporter pour sonder une URL de l'extérieur.",
  },
  prometheus: {
    icone: Database,
    titre: "Prometheus — le scraping et la base temporelle",
    detail:
      "Prometheus est le serveur central. Dans sa configuration (prometheus.yml), la section scrape_configs liste les cibles à interroger : toutes les 15 s par défaut (scrape_interval), il envoie un GET sur chaque /metrics, étiquette les séries (job, instance) et stocke les échantillons dans sa base de données temporelle (TSDB) locale, avec une rétention typique de 15 jours. Le modèle « pull » a deux vertus : Prometheus sait quelles cibles sont mortes (up == 0), et une cible ne peut pas inonder le serveur en poussant.",
  },
  requete: {
    icone: Search,
    titre: "PromQL et API de requête",
    detail:
      "Prometheus expose une API HTTP interrogeable en PromQL (langage de requête dédié, diapositive suivante). C'est cette API que Grafana interroge pour dessiner les tableaux de bord — et que les règles d'alerte utilisent pour calculer leurs conditions. Prometheus lui-même ne dessine rien : il stocke, calcule et répond.",
  },
  alertmanager: {
    icone: BellRing,
    titre: "Alertmanager — le routage des alertes",
    detail:
      "Prometheus évalue les règles d'alerte (diapositive 6) et, quand une condition tient depuis sa durée (« for »), envoie l'alerte à Alertmanager. Celui-ci groupe les alertes similaires, élimine les doublons (deduplication), sait les inhiber (une panne racine masque ses conséquences) et les route vers les bons canaux selon leur gravité : Slack, e-mail, PagerDuty pour réveiller l'astreinte.",
  },
};

function Noeud({ id, selectionId, onSelect }) {
  const element = ELEMENTS[id];
  const Icone = element.icone;
  return (
    <button
      type="button"
      className={id === selectionId ? "prom-noeud selectionne" : "prom-noeud"}
      aria-pressed={id === selectionId}
      onClick={() => onSelect(id)}
    >
      <Icone aria-hidden="true" />
      <span className="prom-noeud-titre">{element.titre}</span>
    </button>
  );
}

export function PrometheusArchitecture() {
  const [selectionId, setSelectionId] = useState("prometheus");
  const element = ELEMENTS[selectionId];

  return (
    <SlideLayout
      sectionLabel="Monitoring et observabilité"
      title="Prometheus : il « tire » les métriques, il ne les reçoit pas"
      intro="Prometheus fonctionne en pull (scraping) : il interroge périodiquement chaque cible sur son endpoint /metrics. Cliquez sur chaque pièce du schéma — cibles/exporters, serveur Prometheus, PromQL, Alertmanager."
    >
      <div className="prom-schema" data-animate>
        <Noeud id="exporter" selectionId={selectionId} onSelect={setSelectionId} />
        <span className="prom-fleche" aria-hidden="true">
          <span>GET /metrics</span>
          <ArrowLeft />
          <ArrowRight />
          <span>toutes les 15 s</span>
        </span>
        <Noeud id="prometheus" selectionId={selectionId} onSelect={setSelectionId} />
        <div className="prom-colonne">
          <Noeud id="requete" selectionId={selectionId} onSelect={setSelectionId} />
          <Noeud id="alertmanager" selectionId={selectionId} onSelect={setSelectionId} />
        </div>
      </div>

      <article className="outil-explication" key={selectionId} data-animate>
        <h3>{element.titre}</h3>
        <p>{element.detail}</p>
      </article>

      <p style={{ color: "var(--texte-secondaire)", maxWidth: "60rem", marginTop: "1rem" }} data-animate>
        <strong style={{ color: "var(--texte)" }}>À retenir :</strong> le sens des flèches est
        inhabituel — Prometheus va chercher les métriques au lieu de les recevoir. Conséquence
        pratique : une cible injoignable est elle-même une métrique (<code>up == 0</code>) et
        déclenche une alerte, là où un système « push » aurait simplement cessé de parler.
        À grande échelle, on fédère plusieurs Prometheus ou on externalise le stockage
        (remote_write vers Thanos, Mimir…) — le modèle de scraping reste le même.
      </p>
    </SlideLayout>
  );
}
