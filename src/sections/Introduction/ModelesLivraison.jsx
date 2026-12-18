import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { ComparisonTable } from "../../components/ui/ComparisonTable.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./introduction.css";

const COLONNES = [
  { id: "cascade", label: "Cascade (Waterfall)" },
  { id: "agile", label: "Agile" },
  { id: "devops", label: "DevOps" },
];

const LIGNES = [
  {
    label: "Idée directrice",
    cells: [
      "Tout planifier au départ, puis exécuter les phases dans l'ordre, sans retour en arrière.",
      "Livrer par petites itérations et ajuster le produit à chaque retour du client.",
      "Faire collaborer développement et exploitation sur tout le cycle, avec une forte automatisation.",
    ],
  },
  {
    label: "Découpage du travail",
    cells: [
      "Phases séquentielles figées : analyse → conception → code → tests → production.",
      "Sprints courts (1 à 4 semaines) au sein de l'équipe de développement.",
      "Boucle continue : coder → tester → déployer → mesurer → améliorer, sans fin définie.",
    ],
  },
  {
    label: "Mise en production",
    cells: [
      "Événement rare et planifié des mois à l'avance ; gros changement, gros risque.",
      "Régulière, en fin de sprint — mais souvent encore manuelle.",
      "Fréquente, par petits lots automatisés et réversibles (retour arrière rapide).",
    ],
  },
  {
    label: "Collaboration",
    cells: [
      "Équipes séparées reliées par des documents et des passages de relais formels.",
      "L'équipe produit et les développeurs collaborent étroitement, au quotidien.",
      "Développeurs, exploitation, qualité et sécurité partagent les mêmes objectifs et alertes.",
    ],
  },
  {
    label: "Retour de l'utilisateur",
    cells: [
      "À la toute fin du projet, quand corriger coûte le plus cher.",
      "À chaque itération, via les démonstrations et les tests utilisateurs.",
      "En continu, grâce aux métriques et aux logs de la production réelle.",
    ],
  },
  {
    label: "Infrastructure",
    cells: [
      "Serveurs physiques achetés et gérés à part, loin du code.",
      "Souvent traitée comme une contrainte externe : l'agilité reste logicielle.",
      "Décrite en code (Infrastructure as Code), provisionnée sur le cloud et versionnée comme le logiciel.",
    ],
  },
];

export function ModelesLivraison() {
  return (
    <SlideLayout
      sectionLabel="Introduction au DevOps"
      title="Cascade, Agile, DevOps : trois modèles, trois réponses"
      intro="Ces modèles ne se remplacent pas entièrement les uns les autres : chacun répond à un type de problème. Mais il faut cesser de les confondre — en particulier Agile et DevOps."
    >
      <ComparisonTable columns={COLONNES} rows={LIGNES} />
      <Callout titre="Agile ≠ DevOps : le complément, pas le concurrent">
        <p>
          L'Agile optimise <strong>la construction du logiciel</strong> (itérations,
          feedback client). Le DevOps prolonge cette logique <strong>jusqu'à
          l'exploitation</strong> : infrastructure, déploiement et production font
          partie de la même boucle. Une équipe peut être Agile sans être DevOps —
          elle livrera vite… vers un déploiement manuel et angoissant.
        </p>
      </Callout>
    </SlideLayout>
  );
}
