import { useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Bloc de code volontairement simple et fiable :
 * pas de coloration syntaxique personnalisée. Le code est présenté
 * en monospace avec numéros de ligne, bouton « Copier » et mise en
 * avant optionnelle de certaines lignes pendant les explications
 * ligne par ligne (étape 3).
 *
 * @param {string} title     Titre affiché dans l'en-tête (ex. « Dockerfile »)
 * @param {string} label     Étiquette du langage ou du contexte (ex. « bash »)
 * @param {string} code      Le code à afficher
 * @param {number[]} highlightLines  Numéros de ligne (1-basés) à mettre en avant
 * @param {string} caption   Explication affichée sous le bloc
 */
export function CodeBlock({
  title,
  label,
  code,
  highlightLines = [],
  caption,
}) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\n$/, "").split("\n");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <figure className="bloc-code">
      {(title || label) && (
        <figcaption className="bloc-code-entete">
          <span className="bloc-code-titre">{title}</span>
          <span className="bloc-code-actions">
            {label && <span className="bloc-code-etiquette">{label}</span>}
            <button
              type="button"
              className="bouton-copier"
              onClick={handleCopy}
              aria-label="Copier le code"
            >
              {copied ? (
                <>
                  <Check size={13} aria-hidden="true" /> Copié
                </>
              ) : (
                <>
                  <Copy size={13} aria-hidden="true" /> Copier
                </>
              )}
            </button>
          </span>
        </figcaption>
      )}
      <pre aria-label={title ?? "Bloc de code"}>
        <code>
          {lines.map((line, i) => (
            <span
              key={i}
              className={
                highlightLines.includes(i + 1)
                  ? "bloc-code-ligne mise-en-avant"
                  : "bloc-code-ligne"
              }
            >
              <span className="bloc-code-numero" aria-hidden="true">
                {i + 1}
              </span>
              <span className="bloc-code-contenu">{line || " "}</span>
            </span>
          ))}
        </code>
      </pre>
      {caption && <p className="bloc-code-pied">{caption}</p>}
    </figure>
  );
}
