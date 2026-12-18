import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { ComparisonTable } from "../../components/ui/ComparisonTable.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./reseaux-volumes.css";

const COLONNES = [
  { id: "nomme", label: "Volume nommé" },
  { id: "bind", label: "Bind mount" },
  { id: "anonyme", label: "Volume anonyme" },
];

const LIGNES = [
  {
    label: "Où vivent les données",
    cells: [
      "Espace géré par Docker sur l'hôte ; vous ne manipulez que le nom.",
      "Un chemin explicite de la machine hôte, visible des deux côtés.",
      "Espace géré par Docker, sous un nom aléatoire généré.",
    ],
  },
  {
    label: "Survie du conteneur",
    cells: [
      "Oui : le volume persiste, il se rattache au prochain conteneur.",
      "Oui : ce sont vos fichiers hôte, indépendants du conteneur.",
      "Oui, tant que le volume n'est pas supprimé — mais difficile à retrouver.",
    ],
  },
  {
    label: "Cas d'usage typique",
    cells: [
      "Données d'application et bases en développement comme en production.",
      "Code source en développement, configurations, artefacts partagés.",
      "Cache jetable déclaré par l'image ; rarement un choix délibéré.",
    ],
  },
  {
    label: "Commande type",
    cells: [
      "-v mongo-data:/data/db",
      "-v /home/dev/projet:/app",
      "-v /data (dans le conteneur, sans source)",
    ],
  },
];

const COMMANDES = `# Lister les volumes de la machine
$ docker volume ls
DRIVER    VOLUME NAME
local     mongo-data
local     8c1f… (anonyme, orphelin probable)

# Inspecter un volume nommé : chemin réel, point de montage…
$ docker volume inspect mongo-data

# Supprimer un volume inutilisé (refusé s'il est encore monté)
$ docker volume rm mongo-data

# Nettoyage global des volumes inutilisés : à manier comme down -v !
$ docker volume prune`;

const SAUVEGARDE = `# Sauvegarder le contenu d'un volume nommé dans un fichier…
$ docker run --rm -v mongo-data:/data -v "$PWD":/backup \\
    alpine tar czf /backup/mongo-data.tar.gz -C /data .

# …et le restaurer dans un nouveau volume
$ docker volume create mongo-restaure
$ docker run --rm -v mongo-restaure:/data -v "$PWD":/backup \\
    alpine tar xzf /backup/mongo-data.tar.gz -C /data`;

export function GestionVolumes() {
  return (
    <SlideLayout
      sectionLabel="Réseaux et volumes Docker"
      title="Gérer les données au quotidien : choisir et entretenir"
      intro="Trois mécanismes, trois philosophies : le tableau tranche l'essentiel, puis les commandes pour inspecter, nettoyer et sauvegarder — parce qu'un volume oublié est une bombe à retardement de disque… et de données."
    >
      <ComparisonTable columns={COLONNES} rows={LIGNES} />

      <div className="intro-colonnes">
        <div data-animate>
          <CodeBlock
            title="Inspecter et nettoyer les volumes"
            label="terminal"
            code={COMMANDES}
          />
        </div>
        <div data-animate>
          <CodeBlock
            title="Sauvegarder / restaurer un volume nommé"
            label="terminal"
            code={SAUVEGARDE}
            caption="Un conteneur alpine éphémère monte le volume et le dossier courant : tar fait le reste. Même principe pour restaurer après un sinistre."
          />
        </div>
      </div>

      <Callout variant="succes" titre="La règle de choix, en une phrase">
        <p>
          Des <strong>données qui comptent</strong> → volume <strong>nommé</strong> ;
          du <strong>code en développement</strong> → bind mount ; du{" "}
          <strong>jetable</strong> → volume anonyme, voire rien du tout. Et
          rappelez-vous le cycle de vie : un conteneur supprimé perd sa couche
          inscriptible, <code>docker compose down</code> conserve les volumes
          nommés, <code>docker compose down -v</code> les efface — la commande
          qui protège vos données est aussi celle qui peut les détruire.
        </p>
      </Callout>
    </SlideLayout>
  );
}
