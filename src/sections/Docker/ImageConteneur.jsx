import { Fragment, useState } from "react";
import { ArrowRight, Container, FileCode2, Layers, Database } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./docker.css";

const ETAPES = [
  {
    id: "dockerfile",
    icone: FileCode2,
    titre: "Dockerfile",
    resume: "La recette de l'image",
    commande: "docker build",
    detail:
      "Le Dockerfile est un fichier texte qui décrit, instruction par instruction, comment assembler l'image : partir de quelle base, quels fichiers copier, quelles commandes exécuter, sur quel port écouter. C'est le sujet de la section 3.",
  },
  {
    id: "image",
    icone: Layers,
    titre: "Image",
    resume: "Un modèle en lecture seule, en couches",
    commande: "docker build → image",
    detail:
      "L'image est le résultat figé du Dockerfile : un paquet en lecture seule, composé de couches superposées (base système, bibliothèques, code de l'application…). Elle ne s'exécute pas : elle sert de modèle pour créer des conteneurs. On peut en lancer des dizaines d'instances identiques.",
  },
  {
    id: "conteneur",
    icone: Container,
    titre: "Conteneur",
    resume: "Une instance en cours d'exécution",
    commande: "docker run",
    detail:
      "Un conteneur est une image démarrée : une copie isolée qui ajoute une fine couche inscriptible au-dessus de l'image. Tout ce que l'application modifie (logs, fichiers temporaires) va dans cette couche. Quand le conteneur s'arrête et qu'on le supprime, cette couche disparaît — l'image de départ, elle, reste intacte.",
  },
  {
    id: "registre",
    icone: Database,
    titre: "Registre",
    resume: "Le dépôt qui partage les images",
    commande: "docker push / pull",
    detail:
      "Un registre (registry) stocke et distribue les images, nommées par exemple nginx:latest ou ghcr.io/mon-projet/api:v2. Docker Hub est le registre public de référence ; chaque équipe peut aussi héberger un registre privé. On y pousse une image construite (push) et on la récupère sur une autre machine (pull).",
  },
];

const ANALOGIES = {
  dockerfile: "La recette de cuisine",
  image: "La recette figée, copiable à l'infini",
  conteneur: "Le plat effectivement préparé, une fois",
  registre: "Le classeur de recettes partagé",
};

/**
 * Schéma interactif du cycle image → conteneur → registre.
 * Cliquer sur une boîte affiche son explication détaillée.
 */
export function ImageConteneur() {
  const [selectionId, setSelectionId] = useState("image");
  const etape = ETAPES.find((item) => item.id === selectionId) ?? ETAPES[1];

  return (
    <SlideLayout
      sectionLabel="Introduction à Docker"
      title="Image, conteneur, registre : ne pas confondre"
      intro="Image et conteneur sont souvent mélangés. Pourtant, tout repose sur cette distinction : l'image est un modèle figé, le conteneur est une instance vivante. Cliquez sur chaque boîte."
    >
      <div className="schema-flux" data-animate role="tablist" aria-label="Cycle d'une image Docker">
        {ETAPES.map((item, index) => {
          const Icone = item.icone;
          return (
            <Fragment key={item.id}>
              <button
                type="button"
                role="tab"
                aria-selected={item.id === selectionId}
                className={
                  item.id === selectionId
                    ? "schema-boite selectionnee"
                    : "schema-boite"
                }
                onClick={() => setSelectionId(item.id)}
              >
                <Icone aria-hidden="true" />
                <span className="schema-boite-titre">{item.titre}</span>
                <span className="schema-boite resume">{item.resume}</span>
              </button>
              {index < ETAPES.length - 1 && (
                <span className="schema-fleche" aria-hidden="true">
                  <ArrowRight />
                  <span>{["docker build", "docker run", "docker push/pull"][index]}</span>
                </span>
              )}
            </Fragment>
          );
        })}
      </div>

      <article className="schema-detail" key={etape.id} data-animate>
        <h3>
          {etape.titre} <span style={{ color: "var(--texte-discret)", fontWeight: 400 }}>— {ANALOGIES[etape.id]}</span>
        </h3>
        <p>{etape.detail}</p>
      </article>

      <Callout titre="L'analogie du bâtiment">
        <p>
          L'<strong>image</strong> est le plan d'un architecte : réutilisable,
          immuable, partageable. Le <strong>conteneur</strong> est le bâtiment
          construit à partir de ce plan : on y vit, on y laisse des traces, on
          peut le démolir et en reconstruire un identique à partir du même plan.
          Le <strong>registre</strong> est l'agence où les plans sont archivés et
          redistribués.
        </p>
      </Callout>
    </SlideLayout>
  );
}
