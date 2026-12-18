import { useState } from "react";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import "./cicd-outils.css";

/**
 * Explorateur de fichier de pipeline ligne par ligne :
 * des boutons choisissent un bloc du fichier, ses lignes sont
 * mises en avant dans le code et expliquées à côté.
 *
 * @param {string} code Le fichier complet
 * @param {string} codeTitle Titre du bloc de code
 * @param {string} codeLabel Étiquette (nom du fichier)
 * @param {Array<{id: string, libelle: string, lignes: number[],
 *   titre: string, paragraphes?: string[], liste?: string[]}>} blocs
 */
export function CodeExplorer({ code, codeTitle, codeLabel, blocs }) {
  const [selectedId, setSelectedId] = useState(blocs[0].id);
  const bloc = blocs.find((item) => item.id === selectedId) ?? blocs[0];

  return (
    <div data-animate>
      <div className="outil-blocs" role="group" aria-label="Blocs du fichier de pipeline">
        {blocs.map((item) => (
          <button
            key={item.id}
            type="button"
            className={
              item.id === selectedId
                ? "outil-bloc-bouton selectionne"
                : "outil-bloc-bouton"
            }
            aria-pressed={item.id === selectedId}
            onClick={() => setSelectedId(item.id)}
          >
            {item.libelle}
          </button>
        ))}
      </div>

      <div className="outil-code-grille">
        <CodeBlock
          title={codeTitle}
          label={codeLabel}
          code={code}
          highlightLines={bloc.lignes}
        />
        <article className="outil-explication" key={bloc.id}>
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
