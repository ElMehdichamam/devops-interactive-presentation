import { useState } from "react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./monitoring.css";

const REQUETES = [
  {
    id: "selecteur",
    libelle: "Choisir une série",
    requete: `up{job="api"}`,
    titre: "Le sélecteur : nom de métrique et étiquettes",
    texte:
      "Une série temporelle est identifiée par un nom (up) et des étiquettes (labels) : job=\"api\" ne garde que les cibles du job api. La requête retourne un vecteur instantané : une valeur par série, au moment présent.",
    resultat:
      "Résultat lu : 1 pour chaque instance api joignable, 0 pour une instance morte — la métrique « up » de base de toute supervision.",
  },
  {
    id: "rate",
    libelle: "Dériver un compteur (rate)",
    requete: `rate(http_requests_total[5m])`,
    titre: "rate() : transformer un compteur en débit",
    texte:
      "http_requests_total est un compteur : il ne fait qu'augmenter. rate(x[5m]) prend la fenêtre des 5 dernières minutes, calcule l'augmentation totale et la divise par la durée : on obtient des requêtes par seconde. Il gère même les remises à zéro (redémarrage du service) sans produire de valeur négative absurbe.",
    resultat:
      "Résultat lu : un débit — 42 requêtes/s, par exemple — comparable d'une fenêtre à l'autre, la base de presque tous les graphiques et seuils.",
  },
  {
    id: "agregation",
    libelle: "Agréger par étiquette",
    requete: `sum by (code) (rate(http_requests_total[5m]))`,
    titre: "sum by() : regrouper les séries selon un critère",
    texte:
      "rate() produit une série par combinaison d'étiquettes (code, méthode, instance…). sum by (code) additionne les débits en ne gardant que l'étiquette code : on obtient « 200 : 40 req/s, 500 : 3 req/s ». C'est l'opérateur qui transforme des centaines de séries en un graphique lisible.",
    resultat:
      "Résultat lu : un débit par code de réponse — la matière des panneaux « taux d'erreurs » des dashboards.",
  },
  {
    id: "pourcentage",
    libelle: "Calculer un ratio",
    requete: `sum(rate(http_requests_total{code=~"5.."}[5m]))
  / sum(rate(http_requests_total[5m]))`,
    titre: "Les ratios : erreurs rapportées au trafic total",
    texte:
      "On divise le débit des réponses 5xx (sélectionnées par l'expression régulière code=~\"5..\", qui épouse 500, 502, 503…) par le débit total. Le résultat est un taux d'erreurs entre 0 et 1 : indépendant du volume de trafic, donc comparable entre la nuit creuse et la pointe de midi.",
    resultat:
      "Résultat lu : 0.04 signifie 4 % de requêtes en erreur — exactement la condition de l'alerte de la diapositive 6.",
  },
  {
    id: "histogramme",
    libelle: "Percentiles de latence",
    requete: `histogram_quantile(0.95,
  sum(rate(http_request_duration_seconds_bucket[5m])) by (le))`,
    titre: "histogram_quantile : la latence du 95e percentile",
    texte:
      "Les latences sont enregistrées en histogramme : des compteurs par tranche (« le » = less-or-equal, lenteur inférieure ou égale à X secondes). histogram_quantile(0.95, …) reconstruit le percentile : 95 % des requêtes ont répondu en moins de cette durée. C'est la mesure honnête de la lenteur vécue — la moyenne, elle, cache les requêtes catastrophiques.",
    resultat:
      "Résultat lu : p95 = 0.42 s signifie que 95 % des requêtes répondent en moins de 0,42 s ; les 5 % restants sont le terrain de chasse des traces.",
  },
];

export function PromQLFondamentaux() {
  const [selectedId, setSelectedId] = useState("rate");
  const requete = REQUETES.find((item) => item.id === selectedId) ?? REQUETES[1];

  return (
    <SlideLayout
      sectionLabel="Monitoring et observabilité"
      title="PromQL : interroger les séries en cinq gestes"
      intro="PromQL est le langage de requête de Prometheus : sélectionner, dériver, agréger, diviser, quantifier. Chaque requête ci-dessous est un geste fondamental — cliquez sur chacun pour le voir, son explication et le résultat qu'il produit."
    >
      <div className="scenarios" data-animate role="group" aria-label="Gestes PromQL fondamentaux">
        {REQUETES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === selectedId ? "scenario-bouton selectionne" : "scenario-bouton"}
            aria-pressed={item.id === selectedId}
            onClick={() => setSelectedId(item.id)}
          >
            {item.libelle}
          </button>
        ))}
      </div>

      <div className="intro-colonnes" data-animate>
        <CodeBlock title="Requête PromQL" label="requête" code={requete.requete} />
        <article className="schema-detail" key={requete.id}>
          <h3>{requete.titre}</h3>
          <p>{requete.texte}</p>
          <p style={{ marginTop: "0.6rem" }}>
            <strong style={{ color: "var(--texte)" }}>{requete.resultat}</strong>
          </p>
        </article>
      </div>

      <Callout titre="Deux réflexes à emporter">
        <p>
          D'abord, on ne lit presque jamais un compteur brut : on lit son{" "}
          <code>rate()</code> — un débit. Ensuite, une métrique sans étiquettes
          maîtrisées explose (« cardinalité ») : <code>code</code> et{" "}
          <code>méthode</code> sont précieuses, mais l'identifiant d'utilisateur
          en étiquette créerait une série par personne — l'anti-pattern classique
          qui sature Prometheus.
        </p>
      </Callout>
    </SlideLayout>
  );
}
