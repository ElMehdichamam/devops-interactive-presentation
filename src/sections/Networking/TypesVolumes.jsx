import { useState } from "react";
import { ArrowRight, Container, Database } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./reseaux-volumes.css";

const TYPES = [
  {
    id: "nomme",
    nom: "Volume nommé",
    resume: "Géré par Docker, persistant",
    titre: "Volume nommé — le stockage durable par défaut",
    description:
      "On donne un nom (mongo-data) et Docker crée et gère le stockage sur l'hôte, dans son espace dédié (/var/lib/docker/volumes/ sous Linux). Le conteneur le monte sur le dossier de son choix : -v mongo-data:/data/db. Docker s'occupe de l'emplacement, des droits et du cycle de vie ; vous ne manipulez que le nom.",
    exemple: "# Le volume nommé survit à tous les conteneurs créés depuis l'image\ndocker run -d --name mongo -v mongo-data:/data/db mongo:7\n\n# Dans Compose, il se déclare (section 4) :\n#   volumes: - mongo-data:/data/db   +   volumes: { mongo-data: }",
    casUsage:
      "Les données d'application en développement comme en production : bases de données, fichiers téléversés, caches à conserver. C'est le mécanisme à choisir par défaut dès que des données comptent.",
  },
  {
    id: "bind",
    nom: "Bind mount",
    resume: "Un dossier de l'hôte, monté tel quel",
    titre: "Bind mount — le dossier de l'hôte, en direct",
    description:
      "Ici, la source est un chemin explicite de la machine hôte : -v /home/dev/mon-projet:/app monte votre dossier projet dans le conteneur. Le contenu est le même des deux côtés, en temps réel : modifiez un fichier sur l'hôte, le conteneur le voit immédiatement — et inversement.",
    exemple: "# Développement : le code de l'hôte, vivant dans le conteneur\ndocker run -d --name api \\\n  -v /home/dev/mon-projet:/app \\\n  -w /app mon-api node server.js",
    casUsage:
      "Le développement local avec rechargement du code, le montage de fichiers de configuration, le partage ponctuel d'artefacts. En Compose, la forme courte « ./src:/app » est un bind mount.",
  },
  {
    id: "anonyme",
    nom: "Volume anonyme",
    resume: "Créé automatiquement, facile à perdre",
    titre: "Volume anonyme — créé par Docker, sans nom",
    description:
      "Docker crée un volume anonyme quand un Dockerfile déclare VOLUME /data, ou quand on monte un chemin du conteneur sans nommer de source (docker run -v /data …). Docker choisit alors un nom aléatoire sur l'hôte. Les données y sont conservées tant que le volume existe, mais rien ne permet de le retrouver facilement ensuite.",
    exemple: "# Volume anonyme : Docker invente le nom (long identifiant)\ndocker run -d -v /data mon-api\n\n# docker volume ls les liste… sans dire lequel sert à quoi",
    casUsage:
      "Ponctuellement utile (un cache jetable déclaré par l'image), mais les volumes anonymes s'accumulent et se perdent : préférez un volume nommé dès que les données doivent être retrouvées, sauvegardées ou partagées.",
  },
];

export function TypesVolumes() {
  const [selectedId, setSelectedId] = useState("nomme");
  const type = TYPES.find((item) => item.id === selectedId) ?? TYPES[0];

  return (
    <SlideLayout
      sectionLabel="Réseaux et volumes Docker"
      title="Volumes : trois façons de faire survivre les données"
      intro="La couche inscriptible d'un conteneur disparaît avec lui : tout ce qui compte doit vivre ailleurs. Docker offre trois mécanismes — choisissez-en un pour son fonctionnement et son cas d'usage."
    >
      <div className="persist-scene" data-animate aria-label="Schéma : le conteneur est supprimé, le volume persiste">
        <div className="persist-conteneur">
          <Container aria-hidden="true" />
          <p>Conteneur (créé, arrêté, supprimé)</p>
          <p style={{ fontSize: "0.85rem" }}>sa couche inscriptible disparaît avec lui</p>
        </div>
        <div className="persist-fleche">
          <ArrowRight aria-hidden="true" />
          <p>les données<br />restent</p>
        </div>
        <div className="persist-volume">
          <Database aria-hidden="true" />
          <p>Volume (nommé, bind ou anonyme)</p>
          <p style={{ fontSize: "0.85rem", fontWeight: 400 }}>survit aux conteneurs, se rattache au suivant</p>
        </div>
      </div>

      <div className="rv-explorateur" data-animate>
        <ul className="rv-liste" aria-label="Types de volumes Docker">
          {TYPES.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={item.id === selectedId ? "rv-item selectionne" : "rv-item"}
                aria-pressed={item.id === selectedId}
                onClick={() => setSelectedId(item.id)}
              >
                <span className="rv-item-nom">{item.nom}</span>
                <span className="rv-item-resume">{item.resume}</span>
              </button>
            </li>
          ))}
        </ul>

        <article className="rv-detail" key={type.id}>
          <h3 className="rv-detail-titre">{type.titre}</h3>
          <p style={{ marginTop: "0.5rem" }}>{type.description}</p>
          <CodeBlock title="Exemple" code={type.exemple} />
          <h3>Cas d'usage</h3>
          <p>{type.casUsage}</p>
        </article>
      </div>

      <Callout variant="attention" titre="Bind mount : puissant, donc à manier avec prudence">
        <p>
          Un bind mount donne au conteneur un accès <strong>en lecture et
          écriture aux fichiers réels de l'hôte</strong> au chemin choisi : un
          processus du conteneur peut les modifier — et les fichiers créés par
          root dans le conteneur apparaissent souvent comme appartenant à root
          sur l'hôte. Réserver les bind mounts au développement local et aux
          dossiers pensés pour cela ; en production, <strong>volumes nommés</strong>{" "}
          presque toujours.
        </p>
      </Callout>
    </SlideLayout>
  );
}
