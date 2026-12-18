import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Barre basse : progression globale, aide clavier et boutons Précédent / Suivant.
 */
export function Controls({
  onPrevious,
  onNext,
  isFirst,
  isLast,
  progressPercent,
}) {
  return (
    <footer className="barre-basse">
      <div
        className="progression"
        role="progressbar"
        aria-label="Progression de la présentation"
        aria-valuenow={Math.round(progressPercent)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="progression-remplie"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
      <div className="commandes">
        <div className="groupe">
          <button
            type="button"
            className="bouton"
            onClick={onPrevious}
            disabled={isFirst}
            aria-label="Diapositive précédente"
          >
            <ChevronLeft aria-hidden="true" />
            Précédent
          </button>
        </div>
        <p className="aide">
          Flèches ← → ou espace pour naviguer · S pour le sommaire
        </p>
        <div className="groupe">
          <button
            type="button"
            className="bouton bouton-primaire"
            onClick={onNext}
            disabled={isLast}
            aria-label="Diapositive suivante"
          >
            Suivant
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
