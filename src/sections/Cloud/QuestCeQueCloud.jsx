import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./cloud.css";

const CARACTERISTIQUES = [
  {
    titre: "À la demande, en libre-service",
    texte:
      "On provisionne une machine, un réseau ou une base depuis une console ou une API, en quelques minutes — sans ticket, sans attendre un datacenter.",
  },
  {
    titre: "Élasticité",
    texte:
      "Les ressources montent et descendent avec le trafic : 2 serveurs la nuit, 50 à l'heure de pointe, automatiquement si on le configure.",
  },
  {
    titre: "Facturation à l'usage",
    texte:
      "On paie ce que l'on consomme (secondes de calcul, gigaoctets stockés) au lieu d'acheter une capacité maximale « au cas où ».",
  },
  {
    titre: "Tout est programmable",
    texte:
      "Machines, réseaux, bases : chaque ressource se crée par API, donc par code — c'est l'Infrastructure as Code de la diapositive 5.",
  },
];

const AVANT = [
  "Acheter les serveurs des mois à l'avance, en estimant le trafic au plus juste — trop peu, et le site tombe ; trop, et le budget dort.",
  "Installer, câbler, maintenir le matériel ; garanties, pannes, renouvellements : une équipe entière sur l'infrastructure.",
  "Mois de délai entre « il nous faut un serveur » et le serveur en production.",
];

const APRES = [
  "Créer la même machine en 2 minutes par API, la détruire quand elle ne sert plus.",
  "Tester une idée ce week-end, fermer l'environnement lundi : coût de l'essai, quelques euros.",
  "Dimensionner au réel : la facture suit le trafic, pas les anticipations.",
];

export function QuestCeQueCloud() {
  return (
    <SlideLayout
      sectionLabel="Cloud computing et DevOps"
      title="Le cloud : l'infrastructure devient un service programmable"
      intro="Le cloud computing, c'est la location à la demande de ressources informatiques (calcul, stockage, réseaux, bases) chez un fournisseur, accessibles par Internet et pilotables par API. Quatre propriétés changent tout pour le DevOps."
    >
      <div className="intro-colonnes" data-animate>
        {CARACTERISTIQUES.map((item) => (
          <section key={item.titre} className="compose-panneau" style={{ padding: "1rem 1.2rem" }}>
            <h3 className="compose-panneau-titre" style={{ fontSize: "1.02rem", marginBottom: "0.45rem" }}>
              {item.titre}
            </h3>
            <p style={{ color: "var(--texte-secondaire)" }}>{item.texte}</p>
          </section>
        ))}
      </div>

      <div className="intro-colonnes" style={{ marginTop: "1.25rem" }}>
        <section className="intro-panneau" data-animate aria-label="Avant le cloud">
          <h3 className="intro-panneau-titre">Avant : l'infrastructure comme investissement lourd</h3>
          <ul>
            {AVANT.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
        <section className="intro-panneau" data-animate aria-label="Avec le cloud">
          <h3 className="intro-panneau-titre">Avec le cloud : l'infrastructure comme consommable</h3>
          <ul>
            {APRES.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      </div>

      <Callout titre="Pourquoi le DevOps et le cloud sont indissociables">
        <p>
          Le DevOps suppose des environnements <strong>reproductibles et jetables</strong> :
          le cloud les fournit par API. Sans cloud, l'Infrastructure as Code et les
          déploiements automatisés se heurtent au matériel réel ; avec lui, un pipeline peut
          créer un environnement complet, le tester, le détruire — et ne payer que les minutes
          réellement consommées.
        </p>
      </Callout>
    </SlideLayout>
  );
}
