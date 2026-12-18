import { Fragment } from "react";
import {
  Activity,
  ArrowRight,
  Cloud,
  Code,
  Database,
  FlaskConical,
  Gauge,
  GitBranch,
  Hammer,
  Rocket,
} from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./workflow.css";

const RESUME = [
  { icone: Code, libelle: "Code" },
  { icone: GitBranch, libelle: "Git" },
  { icone: Rocket, libelle: "Pipeline CI" },
  { icone: FlaskConical, libelle: "Tests" },
  { icone: Hammer, libelle: "Image Docker" },
  { icone: Database, libelle: "Registre" },
  { icone: Cloud, libelle: "Cloud" },
  { icone: Activity, libelle: "Prometheus" },
  { icone: Gauge, libelle: "Grafana" },
];

const PRINCIPES = [
  {
    titre: "Automatiser ce qui est répétitif",
    texte:
      "Build, tests, déploiement, provisioning : tout ce qui se tape deux fois devient un script ou un pipeline — le Docker des sections 2 à 5 puis le CI/CD des sections 6 et 7.",
  },
  {
    titre: "Rendre l'invisible visible",
    texte:
      "Un environnement reproductible (IaC), des artefacts étiquetés, des métriques en continu : on ne pilote bien que ce que l'on voit — cloud et observabilité des sections 8 et 9.",
  },
  {
    titre: "Refermer la boucle, sans cesse",
    texte:
      "Le feedback de production guide le développement suivant. Le DevOps n'est pas une destination : c'est cette boucle, améliorée à chaque tour — la culture de la section 1.",
  },
];

export function BoucleFinale() {
  return (
    <SlideLayout
      sectionLabel="Le workflow DevOps complet"
      title="La boucle est bouclée — et elle ne s'arrête jamais"
      intro="Récapitulatif de la chaîne complète : chaque section de cette présentation est une étape de ce cycle. Relancez le lecteur précédent pour le rejouer ; voici ce qu'il faut en retenir."
    >
      <div className="boucle-resume" data-animate aria-label="Résumé de la chaîne DevOps">
        {RESUME.map((etape, index) => {
          const Icone = etape.icone;
          return (
            <Fragment key={etape.libelle}>
              <span className="boucle-etape">
                <Icone aria-hidden="true" />
                {etape.libelle}
              </span>
              {index < RESUME.length - 1 && (
                <span className="boucle-fleche" aria-hidden="true">
                  <ArrowRight />
                </span>
              )}
            </Fragment>
          );
        })}
        <p style={{ width: "100%", color: "var(--texte-secondaire)", fontSize: "0.9rem", fontWeight: 400 }}>
          …puis le feedback de Grafana et des utilisateurs revient au tout début : le code suivant.
        </p>
      </div>

      <div className="intro-colonnes" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {PRINCIPES.map((principe) => (
          <section key={principe.titre} className="compose-panneau" data-animate>
            <h3 className="compose-panneau-titre">{principe.titre}</h3>
            <p style={{ color: "var(--texte-secondaire)" }}>{principe.texte}</p>
          </section>
        ))}
      </div>

      <Callout variant="succes" titre="Merci — à vos questions">
        <p>
          Dix sections, une seule idée : <strong>un logiciel se construit, se teste, se déploie
          et s'améliore en boucle, outillée de bout en bout</strong>. Docker empaquette,
          le CI/CD automatise, le cloud héberge, Prometheus et Grafana observent — et
          l'équipe, au centre, pilote la boucle. C'est à vous maintenant : la prochaine
          itération commence par votre prochain commit.
        </p>
      </Callout>
    </SlideLayout>
  );
}
