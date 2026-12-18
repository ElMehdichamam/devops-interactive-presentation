import { useState } from "react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { NOTIONS } from "./notions.js";
import "./cicd.css";

export function AnatomiePipeline() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const notion = NOTIONS[selectedIndex] ?? NOTIONS[0];

  return (
    <SlideLayout
      sectionLabel="CI/CD : les fondamentaux"
      title="L'anatomie d'un pipeline : huit notions à connaître"
      intro="Pipeline, étape, tâche, runner, artefact, variable, déclencheur, flux : ce vocabulaire revient dans toutes les plateformes (GitLab, Jenkins, GitHub Actions — section 7). Explorez chaque notion avant de lire un pipeline complet."
    >
      <div className="cicd-explorateur" data-animate>
        <ul className="cicd-liste" aria-label="Notions du vocabulaire CI/CD">
          {NOTIONS.map((item, index) => (
            <li key={item.nom}>
              <button
                type="button"
                className={index === selectedIndex ? "cicd-item selectionne" : "cicd-item"}
                aria-pressed={index === selectedIndex}
                onClick={() => setSelectedIndex(index)}
              >
                <span className="cicd-item-nom">{item.nom}</span>
                <span className="cicd-item-resume">{item.resume}</span>
              </button>
            </li>
          ))}
        </ul>

        <article className="cicd-detail" key={notion.nom}>
          <h3 className="cicd-detail-titre">{notion.nom}</h3>
          <h3>Définition</h3>
          <p>{notion.definition}</p>
          <h3>Exemple concret</h3>
          <p>{notion.exemple}</p>
          <h3>À retenir</h3>
          <p>{notion.attention}</p>
        </article>
      </div>
    </SlideLayout>
  );
}
