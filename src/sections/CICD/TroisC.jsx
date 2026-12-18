import { useState } from "react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import "./cicd.css";

const MODES = [
  {
    id: "integration",
    libelle: "Intégration continue (CI)",
    titre: "Intégration continue — être sûr que le code se combine et fonctionne",
    positionSpectre: "12%",
    def:
      "Chaque développeur intègre son travail dans la branche principale commune au moins une fois par jour — et chaque intégration est vérifiée automatiquement : le code est construit, puis une batterie de tests (unitaires, intégration) tourne sur un runner. Si un test casse, le pipeline échoue immédiatement et personne ne fusionne du code rouge.",
    liste: [
      "Déclencheur : chaque push ou demande de fusion.",
      "Automatique : build + tests, à chaque fois, de la même façon.",
      "Objectif : la branche principale est toujours en état de marche (« verte »).",
      "Ne déploie rien sur les environnements utilisateurs, à ce stade.",
    ],
  },
  {
    id: "livraison",
    libelle: "Livraison continue (Continuous Delivery)",
    titre: "Livraison continue — toujours prêt à déployer, sur décision humaine",
    positionSpectre: "58%",
    def:
      "Le pipeline va plus loin : après les tests, il construit le logiciel (artefact ou image Docker) et le prépare pour chaque environnement, jusqu'à un clic de validation. La version qui sort du pipeline est déployable en production à tout instant — mais c'est un humain qui déclenche la mise en production, par exemple après une validation métier ou une fenêtre de déploiement choisie.",
    liste: [
      "Déclencheur : le pipeline CI, plus un bouton « déployer » manuel en production.",
      "Automatique : tout sauf le geste final de mise en production.",
      "Objectif : déployer quand on veut, sans préparation ni stress.",
      "L'approbation humaine reste le dernier filet — et l'historique garde la trace de qui a cliqué.",
    ],
  },
  {
    id: "deploiement",
    libelle: "Déploiement continu (Continuous Deployment)",
    titre: "Déploiement continu — la production automatique, si tout est vert",
    positionSpectre: "94%",
    def:
      "Étape ultime : il n'y a plus de clic humain. Chaque modification qui passe la totalité des tests est déployée en production automatiquement, quelques minutes après son écriture. Ce niveau exige une confiance élevée dans les tests, un retour arrière rapide et une surveillance continue : l'humain supervise le système au lieu de cliquer à chaque livraison.",
    liste: [
      "Déclencheur : pipeline entièrement vert, aucun humain dans la boucle.",
      "Automatique : tests, build, déploiement production, vérifications post-déploiement.",
      "Objectif : livrer la valeur aux utilisateurs dès qu'elle est prête.",
      "Prérequis : tests fiables, environnements reproductibles, rollback en une commande, monitoring attentif.",
    ],
  },
];

export function TroisC() {
  const [selectedId, setSelectedId] = useState("integration");
  const mode = MODES.find((item) => item.id === selectedId) ?? MODES[0];

  return (
    <SlideLayout
      sectionLabel="CI/CD : les fondamentaux"
      title="CI, livraison continue, déploiement continu : ne pas les confondre"
      intro="Trois concepts partagent le sigle « CI/CD », mais ils ne désignent pas la même chose. La différence tient en une question : jusqu'où l'automatisation va-t-elle, et où reste l'humain ? Cliquez sur chaque mode."
    >
      <div className="scenarios" data-animate role="group" aria-label="Modes de CI/CD">
        {MODES.map((item) => (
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

      <article className="schema-detail" key={mode.id} data-animate>
        <h3>{mode.titre}</h3>
        <p>{mode.def}</p>
        <ul style={{ marginTop: "0.6rem", paddingLeft: "1.2rem", color: "var(--texte-secondaire)", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
          {mode.liste.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </article>

      <div className="spectre" data-animate aria-hidden="true">
        <div className="spectre-barre">
          <div className="spectre-marqueur" style={{ left: mode.positionSpectre }} />
        </div>
        <div className="spectre-etiquettes">
          <span>Tests automatiques seulement (CI)</span>
          <span>Prêt à déployer, clic humain (livraison)</span>
          <span>Production automatique (déploiement)</span>
        </div>
      </div>

      <p style={{ color: "var(--texte-secondaire)", maxWidth: "60rem" }} data-animate>
        <strong style={{ color: "var(--texte)" }}>Le piège des noms :</strong> en
        anglais, « Continuous Delivery » et « Continuous Deployment » partagent
        le même sigle CD — ce sont pourtant deux niveaux différents. En français,
        on les distingue clairement : <strong>livraison</strong> (prêt, décision
        humaine) contre <strong>déploiement</strong> (automatique). Toute pipeline
        « CI/CD » sérieuse fait au minimum l'intégration continue ; la livraison
        et le déploiement continus sont des choix d'automatisation supplémentaires.
      </p>
    </SlideLayout>
  );
}
