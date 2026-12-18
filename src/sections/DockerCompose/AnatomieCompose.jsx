import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import { ComposeCodeExplorer } from "./ComposeCodeExplorer.jsx";
import "./compose.css";

const CODE = `services:
  api:
    build: .
    ports:
      - "3000:3000"

networks:
  app-net:
    driver: bridge

volumes:
  mongo-data:`;

const BLOCS = [
  {
    id: "services",
    libelle: "services",
    lignes: [1, 2, 3, 4, 5],
    titre: "services — les conteneurs de la pile",
    paragraphes: [
      "C'est le cœur du fichier : chaque entrée de « services » devient un conteneur. Le nom du service (ici « api ») a une valeur spéciale : il devient le nom d'hôte DNS des autres conteneurs du même réseau — l'API joindra la base à l'adresse « mongo » sans connaître son IP.",
    ],
    liste: [
      "Chaque service correspond aux options d'un docker run : image ou build, ports, variables, volumes, dépendances…",
      "docker compose up crée un conteneur par service (et peut en lancer plusieurs exemplaires).",
      "La clé optionnelle « name » au tout début du fichier fixe le nom du projet (préfixe des conteneurs) ; par défaut, c'est le nom du dossier.",
    ],
  },
  {
    id: "networks",
    libelle: "networks",
    lignes: [6, 7, 8],
    titre: "networks — le réseau privé de la pile",
    paragraphes: [
      "Compose crée pour le projet un réseau dédié : tous les services qui y sont rattachés peuvent se joindre par leur nom de service. C'est l'équivalent du docker network create de la diapositive précédente, mais déclaré.",
    ],
    liste: [
      "driver: bridge = le pilote réseau par défaut de Docker (réseau interne comparable à une box locale).",
      "Si la section est absente, Compose crée un réseau par défaut et y rattache tout le monde : explicite vaut mieux qu'implicite quand on apprend.",
    ],
  },
  {
    id: "volumes",
    libelle: "volumes",
    lignes: [9, 10],
    titre: "volumes — les données persistantes nommées",
    paragraphes: [
      "Les volumes nommés sont déclarés ici, puis montés dans les services qui en ont besoin (par exemple mongo-data sur /data/db pour MongoDB). Ils survivent à la suppression des conteneurs : docker compose down les conserve, seule l'option -v les efface.",
    ],
    liste: [
      "Déclarer un volume nommé, c'est donner un nom stable et partageable à un stockage géré par Docker.",
      "Détail des montages et de la persistance : section 5.",
    ],
  },
];

export function AnatomieCompose() {
  return (
    <SlideLayout
      sectionLabel="Docker Compose"
      title="L'anatomie d'un fichier Compose"
      intro="Un fichier compose.yaml s'organise en trois grandes sections de premier niveau. Cliquez sur chacune pour la voir dans le fichier réel — c'est le squelette sur lequel les deux diapositives suivantes greffent l'exemple complet."
    >
      <ComposeCodeExplorer code={CODE} codeTitle="Squelette d'un compose.yaml" blocs={BLOCS} />
      <Callout variant="attention" titre="« version: » n'est plus nécessaire">
        <p>
          Les anciens tutoriels commencent par <code>version: "3.8"</code>. Avec
          Docker Compose v2 actuel, cette clé est <strong>obsolète</strong> :
          elle est ignorée (avec un avertissement). Les fichiers modernes
          s'en passent — commencez directement par <code>services:</code>.
        </p>
      </Callout>
    </SlideLayout>
  );
}
