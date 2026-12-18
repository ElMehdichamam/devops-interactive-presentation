import { SlideLayout } from "../layout/SlideLayout.jsx";
import { Callout } from "./Callout.jsx";

/**
 * Diapositive temporaire de l'étape 2 (fondation).
 * Elle sera remplacée par le contenu pédagogique réel à l'étape 3,
 * section par section, sans toucher au shell de présentation.
 */
export function PlaceholderSlide({ section }) {
  return (
    <SlideLayout
      sectionLabel={section.titre}
      title={section.titre}
      intro={section.description}
    >
      <div className="placeholder-carte" data-animate>
        <p>
          Cette section est reliée au système de navigation : flèches du clavier,
          boutons précédent et suivant, sommaire et barre de progression
          fonctionnent déjà.
        </p>
        <p>
          Le contenu pédagogique complet de cette section — explications, exemples
          de code et diagrammes animés — sera ajouté à l'étape 3, une section à la
          fois.
        </p>
      </div>
      <Callout titre="Étape 2 — fondation terminée">
        <p>
          Le shell de présentation est en place. Aucun contenu de section n'est
          encore écrit : c'est volontaire, pour valider d'abord la navigation et
          les animations.
        </p>
      </Callout>
    </SlideLayout>
  );
}
