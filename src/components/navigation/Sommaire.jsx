import { useEffect, useRef } from "react";
import { X } from "lucide-react";

/**
 * Panneau « Sommaire » : permet de sauter directement à une section,
 * ce qui est indispensable pour un présentateur en classe.
 * Fermeture : bouton, clic sur le fond, ou touche Échap (gérée par le shell).
 */
export function Sommaire({ open, items, currentIndex, onSelect, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div className="sommaire-fond" onClick={onClose}>
      <nav
        className="sommaire zone-defilante"
        aria-label="Sommaire de la présentation"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sommaire-entete">
          <h2 className="sommaire-titre">Sommaire</h2>
          <button
            type="button"
            className="bouton"
            onClick={onClose}
            ref={closeRef}
            aria-label="Fermer le sommaire"
          >
            <X size={16} aria-hidden="true" />
            Fermer
          </button>
        </div>

        <ul className="sommaire-liste">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={
                  item.index === currentIndex
                    ? "sommaire-item courant"
                    : "sommaire-item"
                }
                style={{ "--couleur-section": item.accent }}
                aria-current={item.index === currentIndex ? "true" : undefined}
                onClick={() => onSelect(item.index)}
              >
                <span className="nom">{item.titre}</span>
                {item.description && (
                  <span className="description">{item.description}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
