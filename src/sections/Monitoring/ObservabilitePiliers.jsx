import { useState } from "react";
import { Activity, ScrollText, Route } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./monitoring.css";

const PILIERS = [
  {
    id: "logs",
    icone: ScrollText,
    nom: "Logs",
    resume: "Les événements, en détail",
    titre: "Logs — raconter ce qui s'est passé",
    definition:
      "Un log est un enregistrement horodaté d'un événement discret : « connexion à la base échouée », « commande #4821 payée », « requête lente détectée ». Les logs racontent des histoires précises, ligne par ligne — au prix du volume : vite des gigaoctets par jour.",
    exemple: `{
  "horodatage": "2026-01-15T10:32:04.812Z",
  "niveau": "ERREUR",
  "service": "api",
  "message": "Connexion à MongoDB échouée",
  "trace_id": "a1b2c3d4",
  "delai_ms": 3000
}`,
    points: [
      "Usage : déboguer, auditer, comprendre un incident précis.",
      "Bonnes pratiques : format structuré (JSON), niveau explicite, identifiant de trace corrélable.",
      "Limites : coûteux à stocker et à fouiller quand ils grossissent ; on cherche dans le passé, on ne mesure pas le présent.",
    ],
  },
  {
    id: "metriques",
    icone: Activity,
    nom: "Métriques",
    resume: "Les nombres, en continu",
    titre: "Métriques — mesurer en permanence, à bas coût",
    definition:
      "Une métrique est une valeur numérique échantillonnée régulièrement : nombre de requêtes par seconde, taux d'erreurs, latence, CPU, mémoire. Pré-agrégées, elles se stockent et s'interrogent à très bas coût — c'est la matière première des tableaux de bord et des alertes.",
    exemple: `# Format d'exposition Prometheus : nom{étiquettes} valeur
http_requests_total{code="200", méthode="GET"} 128431
http_requests_total{code="500", méthode="GET"} 37
http_request_duration_seconds_bucket{le="0.5"} 98210`,
    points: [
      "Usage : tableaux de bord temps réel, alertes sur seuils, tendances et capacités.",
      "Quatre types de base : compteur (toujours croissant), jauge (monte et descend), histogramme (distributions de latence), résumé.",
      "Limites : ne disent pas « pourquoi » — elles signalent que quelque chose cloche, les logs et traces raconteront le détail.",
    ],
  },
  {
    id: "traces",
    icone: Route,
    nom: "Traces",
    resume: "Le voyage d'une requête, segment par segment",
    titre: "Traces — suivre une requête de service en service",
    definition:
      "Une trace suit une requête unique à travers tous les services traversés, découpée en « spans » (segments) chronologiques : l'API appelle l'authentification (12 ms), puis écrit en base (830 ms — voilà le goulot), puis appelle le paiement (90 ms). Le trace_id présent dans chaque span — et dans les logs — relie tout entre eux.",
    exemple: `TRACE a1b2c3d4 · POST /commandes · 1,24 s
├─ vérification du panier        8 ms
├─ authentification              12 ms
├─ INSERT commande (mongo)      830 ms   ← goulot identifié
└─ appel paiement               90 ms`,
    points: [
      "Usage : trouver LE segment lent ou fautif dans une architecture à micro-services.",
      "Exige une instrumentation : chaque service doit créer ses spans et propager le trace_id (standards OpenTelemetry).",
      "Limites : plus complexe à mettre en place ; on échantillonne souvent (1 requête sur 10 tracée) pour maîtriser le volume.",
    ],
  },
];

export function ObservabilitePiliers() {
  const [selectedId, setSelectedId] = useState("metriques");
  const pilier = PILIERS.find((item) => item.id === selectedId) ?? PILIERS[1];
  const Icone = pilier.icone;

  return (
    <SlideLayout
      sectionLabel="Monitoring et observabilité"
      title="Monitoring et observabilité : les trois piliers des signaux"
      intro="On confond souvent les deux mots. Le monitoring répond à des questions connues (« le service est-il en vie ? le CPU dépasse-t-il 90 % ? ») ; l'observabilité permet de répondre à des questions inédites, en fouillant des signaux riches et corrélés. Explorez les trois piliers."
    >
      <div className="obs-explorateur" data-animate>
        <ul className="obs-liste" aria-label="Les trois piliers de l'observabilité">
          {PILIERS.map((item) => {
            const ItemIcone = item.icone;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={item.id === selectedId ? "obs-item selectionne" : "obs-item"}
                  aria-pressed={item.id === selectedId}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span className="obs-item-nom">
                    <ItemIcone aria-hidden="true" /> {item.nom}
                  </span>
                  <span className="obs-item-resume">{item.resume}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <article className="obs-detail" key={pilier.id}>
          <h3 className="obs-detail-titre">
            <Icone size={22} aria-hidden="true" style={{ verticalAlign: "-4px", marginRight: "0.4rem", color: "var(--accent)" }} />
            {pilier.titre}
          </h3>
          <p style={{ marginTop: "0.6rem" }}>{pilier.definition}</p>
          <CodeBlock title="Exemple" code={pilier.exemple} />
          <h3>Forces et limites</h3>
          <ul>
            {pilier.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      </div>

      <Callout titre="Les trois piliers se complètent, ils ne se remplacent pas">
        <p>
          Les <strong>métriques</strong> disent <em>que</em> quelque chose va mal (et déclenchent
          l'alerte) ; les <strong>traces</strong> localisent <em>où</em> (quel service, quel segment) ;
          les <strong>logs</strong> expliquent <em>pourquoi</em> (le message d'erreur exact), reliés
          entre eux par le <code>trace_id</code>. C'est cette corrélation qui fait l'observabilité —
          et Prometheus, que nous allons détailler, est l'outil des métriques de référence.
        </p>
      </Callout>
    </SlideLayout>
  );
}
