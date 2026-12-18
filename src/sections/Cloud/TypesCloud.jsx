import { useState } from "react";
import { ArrowLeftRight, Building2, Cloud } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import "./cloud.css";

const TYPES = [
  {
    id: "public",
    nom: "Cloud public",
    resume: "Partagé, élastique, facturé à l'usage",
    titre: "Cloud public — la capacité des géants, en libre-service",
    texte:
      "Les ressources sont hébergées chez le fournisseur (AWS, Azure, Google Cloud…), mutualisées entre clients, et se provisionnent en quelques minutes via API, dans des régions du monde entier. C'est le modèle des sections précédentes : élasticité et démarrage immédiat, contre une dépendance au fournisseur et une attention à la souveraineté des données selon les réglementations.",
    exemples: "Usage type : démarrer un projet, absorber un trafic imprévisible, tester à grande échelle sans datacenter.",
    schema: "public",
  },
  {
    id: "prive",
    nom: "Cloud privé",
    resume: "Dédié à une organisation, chez elle ou chez un tiers",
    titre: "Cloud privé — les mêmes API, dans son propre périmètre",
    texte:
      "L'infrastructure est dédiée à une seule organisation : sur ses propres machines (datacenter interne, clusters virtualisés type VMware/OpenStack) ou hébergée chez un tiers mais isolée. On y gagne contrôle, conformité et localisation des données ; on y perd l'élasticité infinie — et l'on finance soi-même l'exploitation, comme avant déjà.",
    exemples: "Usage type : administrations, banques, données règlementées qui ne peuvent pas sortir du périmètre.",
    schema: "prive",
  },
  {
    id: "hybride",
    nom: "Cloud hybride",
    resume: "Public + privé, interconnectés et pilotables ensemble",
    titre: "Cloud hybride — la bonne charge au bon endroit",
    texte:
      "L'organisation combine cloud privé et public, reliés par un réseau cohérent et des outils communs : les systèmes sensibles restent dans le privé, les pics de charge débordent vers le public, les environnements de test vivent dans le public pendant que la production reste interne. La difficulté est réelle — réseaux, identités et sécurité doivent être unifiés des deux côtés.",
    exemples:
      "Usage type DevOps : runners et données internes dans le privé, déploiements publics orchestrés par le même pipeline de CI/CD (section 7), avec les mêmes outils d'infrastructure (Kubernetes, Terraform).",
    schema: "hybride",
  },
];

function SchemaType({ type }) {
  if (type === "prive") {
    return (
      <div className="type-schema">
        <div className="type-boite">
          <Building2 aria-hidden="true" />
          <p>Datacenter de l'organisation</p>
          <p style={{ color: "var(--texte-secondaire)", fontSize: "0.85rem" }}>cloud privé, accès réservé</p>
        </div>
      </div>
    );
  }
  if (type === "hybride") {
    return (
      <div className="type-schema">
        <div className="type-boite">
          <Building2 aria-hidden="true" />
          <p>Privé — données sensibles</p>
        </div>
        <span className="type-lien">
          <ArrowLeftRight aria-hidden="true" />
          <span>réseau + identités unifiés</span>
        </span>
        <div className="type-boite accent">
          <Cloud aria-hidden="true" />
          <p>Public — élasticité, tests</p>
        </div>
      </div>
    );
  }
  return (
    <div className="type-schema">
      <div className="type-boite accent">
        <Cloud aria-hidden="true" />
        <p>Cloud public (AWS · Azure · GCP)</p>
        <p style={{ color: "var(--texte-secondaire)", fontSize: "0.85rem" }}>régions mondiales, API libre-service</p>
      </div>
    </div>
  );
}

export function TypesCloud() {
  const [selectedId, setSelectedId] = useState("hybride");
  const type = TYPES.find((item) => item.id === selectedId) ?? TYPES[2];

  return (
    <SlideLayout
      sectionLabel="Cloud computing et DevOps"
      title="Cloud public, privé, hybride : où vivent les ressources ?"
      intro="La deuxième question après « quel modèle de service » est « hébergé où ? ». Trois réponses, trois compromis entre élasticité, contrôle et complexité — cliquez sur chacune."
    >
      <div className="scenarios" data-animate role="group" aria-label="Types de cloud">
        {TYPES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === selectedId ? "scenario-bouton selectionne" : "scenario-bouton"}
            aria-pressed={item.id === selectedId}
            onClick={() => setSelectedId(item.id)}
          >
            {item.nom}
          </button>
        ))}
      </div>

      <SchemaType type={type.schema} />

      <article className="schema-detail" key={type.id} data-animate>
        <h3>{type.titre}</h3>
        <p>{type.texte}</p>
        <p style={{ marginTop: "0.6rem" }}>
          <strong style={{ color: "var(--texte)" }}>{type.exemples}</strong>
        </p>
      </article>
    </SlideLayout>
  );
}
