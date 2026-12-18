import { useState } from "react";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import "./dockerfile.css";

/**
 * Explorateur d'instructions Dockerfile : liste à gauche,
 * détail (syntaxe, rôle, exemple, vigilance) à droite.
 */
export function InstructionExplorer({ instructions }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const instruction = instructions[selectedIndex] ?? instructions[0];

  return (
    <div className="instr-explorateur" data-animate>
      <ul className="instr-liste" aria-label="Instructions Dockerfile">
        {instructions.map((item, index) => (
          <li key={item.nom}>
            <button
              type="button"
              className={
                index === selectedIndex ? "instr-item selectionne" : "instr-item"
              }
              aria-pressed={index === selectedIndex}
              onClick={() => setSelectedIndex(index)}
            >
              <span className="instr-nom">{item.nom}</span>
              <span className="instr-resume">{item.resume}</span>
            </button>
          </li>
        ))}
      </ul>

      <article className="instr-detail" key={instruction.nom}>
        <h3 className="instr-detail-titre">{instruction.nom}</h3>

        <h3>Syntaxe</h3>
        <p className="instr-syntaxe">{instruction.syntaxe}</p>

        <h3>Rôle</h3>
        <p>{instruction.role}</p>

        <CodeBlock title="Exemple" code={instruction.exemple} />

        <p className="instr-attention">Point de vigilance</p>
        <p className="instr-attention-texte">{instruction.attention}</p>
      </article>
    </div>
  );
}
