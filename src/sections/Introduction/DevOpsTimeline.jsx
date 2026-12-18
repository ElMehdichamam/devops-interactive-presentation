import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.js";
import "./introduction.css";

const ETAPES = [
  {
    id: "cascade",
    annee: "1970",
    libelle: "Cycle en cascade",
    titre: "Le modèle en cascade (waterfall)",
    detail:
      "L'article de Winston Royce (1970), souvent cité comme l'origine du modèle en cascade, décrit un développement rigoureusement séquentiel : analyse, conception, réalisation, tests, puis mise en production. On ne passe à l'étape suivante que lorsque la précédente est terminée — comme l'eau qui ne remonte jamais une cascade.",
    consequence:
      "L'utilisateur ne voit le produit qu'à la fin. Si le besoin a changé entre-temps — ou a été mal compris — des mois de travail sont à refaire.",
  },
  {
    id: "agile",
    annee: "2001",
    libelle: "Manifeste Agile",
    titre: "Le manifeste Agile (2001)",
    detail:
      "Dix-sept spécialistes du logiciel signent le Manifeste Agile : privilégier les individus et les interactions, un logiciel opérationnel, la collaboration avec le client et l'adaptation au changement. Concrètement, on livre par petites itérations (les sprints) et on ajuste le cap à chaque retour.",
    consequence:
      "Le développement devient rapide et réactif. Mais l'infrastructure et la mise en production restent souvent manuelles, lentes et à part — le goulot d'étranglement se déplace.",
  },
  {
    id: "cloud",
    annee: "2006",
    libelle: "Cloud public (AWS EC2)",
    titre: "L'infrastructure devient programmable (2006)",
    detail:
      "Amazon lance EC2 : une machine virtuelle se paramètre et se loue en quelques minutes via une API, sans acheter de serveurs. L'infrastructure cesse d'être un bien physique rare pour devenir une ressource logicielle, décrite par du code.",
    consequence:
      "On peut enfin créer et détruire des environnements à la demande — c'est la condition technique qui rendra l'Infrastructure as Code et les tests automatisés réalistes.",
  },
  {
    id: "devopsdays",
    annee: "2009",
    libelle: "Naissance du mouvement DevOps",
    titre: "Le mouvement DevOps prend forme (2009)",
    detail:
      "Après des conférences Velocity et des échanges passionnés sur l'automatisation des déploiements, Patrick Debois organise à Gand (Belgique) les premiers DevOps Days. L'idée qui s'y partage : briser le mur entre développeurs et exploitation, et traiter la production comme une responsabilité commune.",
    consequence:
      "Le DevOps naît comme un mouvement culturel et technique, pas comme un produit. Les pratiques (CI/CD, automatisation, observabilité) émergent des retours d'expérience des équipes.",
  },
  {
    id: "docker",
    annee: "2013",
    libelle: "Docker et les conteneurs",
    titre: "Docker simplifie les conteneurs (2013)",
    detail:
      "Docker est publié : une application et tout ce dont elle a besoin (bibliothèques, réglages) sont empaquetés dans une image unique et portable. La même image tourne sur le poste du développeur, en test et en production — fini, « ça marche sur ma machine ».",
    consequence:
      "Les environnements deviennent reproductibles et les déploiements prévisibles : un pilier technique majeur du DevOps moderne (sections 2 à 5 de cette présentation).",
  },
  {
    id: "kubernetes",
    annee: "2015",
    libelle: "Kubernetes 1.0",
    titre: "L'orchestration à grande échelle (2015)",
    detail:
      "Google publie Kubernetes 1.0, un outil pour orchestrer des centaines ou des milliers de conteneurs : les déployer, les surveiller, les remplacer automatiquement en cas de panne et adapter leur nombre à la charge.",
    consequence:
      "Les équipes peuvent exploiter des infrastructures complexes en continu, avec des plateformes partagées — le terrain de jeu du DevOps et du cloud actuels.",
  },
];

/**
 * Frise historique interactive : la ligne se dessine à l'entrée de la
 * diapositive (GSAP), chaque étape est cliquable et affiche son explication.
 */
export function DevOpsTimeline() {
  const [selectionId, setSelectionId] = useState(ETAPES[0].id);
  const reducedMotion = usePrefersReducedMotion();
  const racineRef = useRef(null);
  const etapeSelectionnee =
    ETAPES.find((etape) => etape.id === selectionId) ?? ETAPES[0];

  useLayoutEffect(() => {
    if (reducedMotion || !racineRef.current) return undefined;
    const contexte = gsap.context(() => {
      gsap.fromTo(
        ".frise-ligne",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: "power2.out" },
      );
      gsap.fromTo(
        ".frise-etape",
        { autoAlpha: 0, y: 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          delay: 0.2,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
    }, racineRef.current);
    return () => contexte.revert();
  }, [reducedMotion]);

  return (
    <SlideLayout
      sectionLabel="Introduction au DevOps"
      title="Du cycle en cascade au DevOps"
      intro="En cinquante ans, la façon de livrer du logiciel a suivi l'évolution des besoins : livrer juste, puis vite, puis en continu. Cliquez sur chaque étape pour son détail."
    >
      <div className="frise" ref={racineRef} data-animate>
        <div className="frise-piste">
          <div className="frise-ligne" aria-hidden="true" />
          <div
            className="frise-etapes"
            role="tablist"
            aria-label="Étapes historiques du développement logiciel"
          >
            {ETAPES.map((etape) => (
              <button
                key={etape.id}
                type="button"
                role="tab"
                aria-selected={etape.id === selectionId}
                className={
                  etape.id === selectionId
                    ? "frise-etape selectionnee"
                    : "frise-etape"
                }
                onClick={() => setSelectionId(etape.id)}
              >
                <span className="frise-point" aria-hidden="true" />
                <span className="frise-annee">{etape.annee}</span>
                <span className="frise-libelle">{etape.libelle}</span>
              </button>
            ))}
          </div>
        </div>

        <article className="frise-detail" key={etapeSelectionnee.id}>
          <h3 className="frise-detail-titre">
            {etapeSelectionnee.annee} — {etapeSelectionnee.titre}
          </h3>
          <p>{etapeSelectionnee.detail}</p>
          <p className="frise-consequence">
            <strong>Conséquence : </strong>
            {etapeSelectionnee.consequence}
          </p>
        </article>
      </div>
    </SlideLayout>
  );
}
