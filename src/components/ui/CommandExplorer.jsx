import { useState } from "react";
import { CodeBlock } from "./CodeBlock.jsx";
import "./CommandExplorer.css";

/**
 * Explorateur de commandes interactif et réutilisable
 * (Docker, Docker Compose, CI/CD…).
 *
 * @param {Array<{
 *   name: string,          ex. « docker ps »
 *   resume: string,        libellé court dans la liste
 *   syntaxe: string,       syntaxe complète
 *   description: string,   à quoi ça sert
 *   options: Array<{syntaxe: string, description: string}> | null,
 *   exemple: string,       exemple concret
 *   casUsage: string,      quand l'utiliser
 * }>} commands
 */
export function CommandExplorer({ commands }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const commande = commands[selectedIndex] ?? commands[0];

  return (
    <div className="explorateur-commandes" data-animate>
      <ul className="explorateur-liste" aria-label="Liste des commandes">
        {commands.map((item, index) => (
          <li key={item.name}>
            <button
              type="button"
              className={
                index === selectedIndex
                  ? "explorateur-commande selectionnee"
                  : "explorateur-commande"
              }
              aria-pressed={index === selectedIndex}
              onClick={() => setSelectedIndex(index)}
            >
              <span className="explorateur-commande-nom">{item.name}</span>
              <span className="explorateur-commande-resume">{item.resume}</span>
            </button>
          </li>
        ))}
      </ul>

      <article className="explorateur-detail" key={commande.name}>
        <h3 className="explorateur-detail-titre">{commande.name}</h3>

        <h3>Syntaxe</h3>
        <p className="explorateur-syntaxe">{commande.syntaxe}</p>

        <h3>À quoi ça sert</h3>
        <p>{commande.description}</p>

        {commande.options && (
          <>
            <h3>Options essentielles</h3>
            <ul className="explorateur-options">
              {commande.options.map((option) => (
                <li key={option.syntaxe}>
                  <code>{option.syntaxe}</code>
                  {option.description}
                </li>
              ))}
            </ul>
          </>
        )}

        <CodeBlock title="Exemple" code={commande.exemple} />

        <h3>Cas d'usage</h3>
        <p>{commande.casUsage}</p>
      </article>
    </div>
  );
}
