import { useState } from "react";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import "./compose.css";

/**
 * Explorateur de fichier Compose ligne par ligne :
 * des boutons choisissent un bloc du YAML, le code correspondant
 * est mis en avant et son explication s'affiche à côté.
 *
 * @param {string} code Le fichier compose.yaml complet
 * @param {string} codeTitle Titre du bloc de code
 * @param {Array<{id: string, libelle: string, lignes: number[],
 *   titre: string, paragraphes?: string[], liste?: string[]}>} blocs
 */
export function ComposeCodeExplorer({ code, codeTitle, blocs }) {
  const [selectedId, setSelectedId] = useState(blocs[0].id);
  const bloc = blocs.find((item) => item.id === selectedId) ?? blocs[0];

  return (
    <div data-animate>
      <div className="compose-blocs" role="group" aria-label="Blocs du fichier Compose">
        {blocs.map((item) => (
          <button
            key={item.id}
            type="button"
            className={
              item.id === selectedId
                ? "compose-bloc-bouton selectionne"
                : "compose-bloc-bouton"
            }
            aria-pressed={item.id === selectedId}
            onClick={() => setSelectedId(item.id)}
          >
            {item.libelle}
          </button>
        ))}
      </div>

      <div className="compose-code-grille">
        <CodeBlock title={codeTitle} label="compose.yaml" code={code} highlightLines={bloc.lignes} />
        <article className="compose-explication" key={bloc.id}>
          <h3>{bloc.titre}</h3>
          {bloc.paragraphes?.map((paragraphe) => (
            <p key={paragraphe}>{paragraphe}</p>
          ))}
          {bloc.liste && (
            <ul>
              {bloc.liste.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </article>
      </div>
    </div>
  );
}
