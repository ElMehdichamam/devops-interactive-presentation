import { Fragment } from "react";
import { ArrowRight, FileCode2, FolderOpen, Hammer, Layers } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./dockerfile.css";

const ETAPES_BUILD = [
  {
    icone: FolderOpen,
    titre: "Le contexte de build",
    texte:
      "docker build . envoie à Docker tout le contenu du dossier courant (le contexte) : le Dockerfile ET les fichiers du projet. Tout ce qui part dans le contexte peut être copié dans l'image.",
  },
  {
    icone: FileCode2,
    titre: "Le Dockerfile",
    texte:
      "Un fichier texte sans extension, à la racine du projet, qui décrit l'image à construire : une instruction par ligne, lues de haut en bas. C'est la recette de l'image (section 2).",
  },
  {
    icone: Hammer,
    titre: "docker build",
    texte:
      "La commande qui lance la construction : le daemon Docker lit le Dockerfile et exécute chaque instruction dans l'ordre, en réutilisant le cache quand c'est possible (diapositive 3).",
  },
  {
    icone: Layers,
    titre: "Les couches de l'image",
    texte:
      "Chaque instruction produit une couche superposée aux précédentes. L'image finale est la pile de ces couches — c'est elle que docker run démarrera, ou que l'on poussera dans un registre.",
  },
];

const EXEMPLE = `# Construire l'image « mon-api » à partir du Dockerfile du dossier courant
$ docker build -t mon-api .

# Lancer un conteneur depuis cette image
$ docker run -d --name api -p 3000:3000 mon-api`;

export function QuEstCeQueDockerfile() {
  return (
    <SlideLayout
      sectionLabel="Dockerfile"
      title="Qu'est-ce qu'un Dockerfile, comment construit-on une image ?"
      intro="Un Dockerfile est une recette déclarative : il décrit l'image couche par couche, et docker build la réalise. En quatre étapes, de votre projet local à l'image prête à exécuter."
    >
      <div className="df-etapes" data-animate>
        {ETAPES_BUILD.map((etape, index) => {
          const Icone = etape.icone;
          return (
            <Fragment key={etape.titre}>
              <div className="df-etape-boite">
                <Icone aria-hidden="true" />
                <p className="df-etape-titre">{etape.titre}</p>
                <p className="df-etape-texte">{etape.texte}</p>
              </div>
              {index < ETAPES_BUILD.length - 1 && (
                <span className="df-fleche" aria-hidden="true">
                  <ArrowRight />
                </span>
              )}
            </Fragment>
          );
        })}
      </div>

      <div className="intro-colonnes">
        <div data-animate>
          <CodeBlock
            title="Construire puis lancer"
            label="terminal"
            code={EXEMPLE}
            caption="Le point donne le dossier courant comme contexte : c'est là que Docker cherche le Dockerfile et les fichiers à copier."
          />
        </div>
        <div data-animate>
          <Callout titre="Déclaratif, pas impératif">
            <p>
              Le Dockerfile ne dit pas « comment » exécuter pas à pas comme un
              script shell : il <strong>déclare l'état final voulu</strong>{" "}
              (quelle base, quels fichiers, quelle commande de démarrage). La
              construction peut alors être mise en cache, rejouée et relue en
              équipe, comme du code.
            </p>
          </Callout>
          <Callout variant="attention" titre="L'erreur de débutant à éviter">
            <p>
              Modifier le Dockerfile ne modifie <strong>jamais</strong> une image
              déjà construite : il faut relancer <code>docker build</code>. Et
              une image modifiée exige un <strong>nouveau conteneur</strong>{" "}
              (<code>docker run</code>) — les conteneurs en cours ne sont pas
              mis à jour.
            </p>
          </Callout>
        </div>
      </div>
    </SlideLayout>
  );
}
