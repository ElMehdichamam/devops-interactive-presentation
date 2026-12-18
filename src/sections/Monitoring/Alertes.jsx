import { useState } from "react";
import { ArrowRight, BellRing, Mail, MessageSquare } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import "./monitoring.css";

const CODE = `groups:
  - name: api
    interval: 30s
    rules:
      - alert: TauxErreursEleve
        expr: |
          sum(rate(http_requests_total{code=~"5.."}[5m]))
          / sum(rate(http_requests_total[5m])) > 0.05
        for: 5m
        labels:
          severity: critical
        annotations:
          summary: "Taux d'erreurs 5xx supérieur à 5 % sur l'API"
          runbook_url: "https://wiki.exemple.fr/runbooks/api-erreurs"`;

const BLOCS = [
  {
    id: "expr",
    libelle: "expr — la condition",
    lignes: [5, 6, 7, 8],
    titre: "expr : la condition PromQL qui définit « ça va mal »",
    texte:
      "La règle calcule en permanence le taux d'erreurs 5xx (le ratio de la diapositive PromQL) : dès qu'il dépasse 5 %, l'alerte passe en état « pending » (en attente). Le nom TauxErreursEleve (en ASCII, sans accents) identifie la règle partout — Alertmanager, notifications, historique.",
  },
  {
    id: "for",
    libelle: "for + labels — durée et gravité",
    lignes: [9, 10, 11],
    titre: "for et labels : éviter les alertes qui clignotent",
    texte:
      "« for: 5m » exige que la condition tienne 5 minutes entières avant de déclencher : un pic de 30 secondes ne réveille personne, une dégradation durable si. La label severity: critical dit à Alertmanager de router vers l'astreinte (appel, SMS) plutôt que vers un simple message Slack lu le lendemain.",
  },
  {
    id: "annotations",
    libelle: "annotations — le contexte utile",
    lignes: [12, 13, 14],
    titre: "annotations : dire quoi, et où est le mode d'emploi",
    texte:
      "La notification ne doit jamais être juste « ça ne va pas » : summary explique la situation en une phrase lisible à 3 h du matin, runbook_url pointe vers le mode d'emploi de l'incident (que vérifier, comment revenir en arrière). Une alerte sans runbook est une alerte qui révèle des gens paniqués plutôt qu'elle ne les guide.",
  },
  {
    id: "interval",
    libelle: "interval — le rythme d'évaluation",
    lignes: [1, 2, 3, 4],
    titre: "groups et interval : à quelle fréquence évaluer",
    texte:
      "Les règles sont regroupées (groups) et évaluées à un rythme propre (interval: 30s ici) : assez souvent pour réagir vite, pas en continu pour ne pas charger Prometheus. Prometheus surveille les métriques ; Alertmanager transforme les alertes déclenchées en notifications groupées, dédoublonnées et routées.",
  },
];

export function Alertes() {
  const [selectedId, setSelectedId] = useState("expr");
  const bloc = BLOCS.find((item) => item.id === selectedId) ?? BLOCS[0];

  return (
    <SlideLayout
      sectionLabel="Monitoring et observabilité"
      title="Alertes : des règles écrites, testées, actionnables"
      intro="Une bonne alerte est du code : une condition PromQL, une durée, une gravité et un mode d'emploi. Cliquez sur chaque bloc de cette règle Prometheus réelle — elle tonne exactement quand le panneau « taux d'erreurs » de Grafana franchit 5 % durablement."
    >
      <div className="outil-blocs" data-animate role="group" aria-label="Blocs de la règle d'alerte">
        {BLOCS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === selectedId ? "outil-bloc-bouton selectionne" : "outil-bloc-bouton"}
            aria-pressed={item.id === selectedId}
            onClick={() => setSelectedId(item.id)}
          >
            {item.libelle}
          </button>
        ))}
      </div>

      <div className="intro-colonnes" data-animate>
        <CodeBlock
          title="Règle d'alerte Prometheus"
          label="api-alertes.yml"
          code={CODE}
          highlightLines={bloc.lignes}
        />
        <article className="schema-detail" key={bloc.id}>
          <h3>{bloc.titre}</h3>
          <p>{bloc.texte}</p>
        </article>
      </div>

      <div className="supervision-flux" data-animate style={{ marginTop: "1.25rem" }} aria-label="Du déclenchement à la notification">
        <div className="supervision-boite">
          <BellRing aria-hidden="true" />
          <p className="supervision-titre">Prometheus déclenche</p>
          <p className="supervision-texte">Condition vraie pendant 5 minutes : l'alerte passe en « firing ».</p>
        </div>
        <span className="supervision-fleche" aria-hidden="true"><ArrowRight /></span>
        <div className="supervision-boite">
          <MessageSquare aria-hidden="true" />
          <p className="supervision-titre">Alertmanager regroupe et route</p>
          <p className="supervision-texte">Alertes similaires groupées, doublons supprimés, gravité lue dans les labels.</p>
        </div>
        <span className="supervision-fleche" aria-hidden="true"><ArrowRight /></span>
        <div className="supervision-boite">
          <Mail aria-hidden="true" />
          <p className="supervision-titre">L'équipe est prévenue</p>
          <p className="supervision-texte">Slack pour les avertissements, appel vers l'astreinte pour les critiques — avec le runbook joint.</p>
        </div>
      </div>
    </SlideLayout>
  );
}
