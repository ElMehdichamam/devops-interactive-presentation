import { PourquoiSurveiller } from "./PourquoiSurveiller.jsx";
import { ObservabilitePiliers } from "./ObservabilitePiliers.jsx";
import { PrometheusArchitecture } from "./PrometheusArchitecture.jsx";
import { PromQLFondamentaux } from "./PromQLFondamentaux.jsx";
import { GrafanaDashboards } from "./GrafanaDashboards.jsx";
import { Alertes } from "./Alertes.jsx";

/**
 * Diapositives de la section 8 — Monitoring et observabilité.
 */
export const monitoringSlides = [
  {
    id: "monitoring-pourquoi",
    sectionId: "monitoring",
    title: "Pourquoi surveiller la production ?",
    Component: PourquoiSurveiller,
  },
  {
    id: "monitoring-observabilite",
    sectionId: "monitoring",
    title: "Monitoring, observabilité et les trois piliers",
    Component: ObservabilitePiliers,
  },
  {
    id: "prometheus-architecture",
    sectionId: "monitoring",
    title: "Prometheus : scraping, exporters et TSDB",
    Component: PrometheusArchitecture,
  },
  {
    id: "promql-fondamentaux",
    sectionId: "monitoring",
    title: "PromQL : cinq gestes fondamentaux",
    Component: PromQLFondamentaux,
  },
  {
    id: "grafana-tableaux-de-bord",
    sectionId: "monitoring",
    title: "Grafana : des requêtes aux tableaux de bord",
    Component: GrafanaDashboards,
  },
  {
    id: "alertes-regles",
    sectionId: "monitoring",
    title: "Alertes : règles Prometheus et Alertmanager",
    Component: Alertes,
  },
];
