import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import { ComposeCodeExplorer } from "./ComposeCodeExplorer.jsx";
import "./compose.css";

const CODE = `services:
  mongo:
    image: mongo:7
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_DATABASE: devopsdb
    volumes:
      - mongo-data:/data/db
    networks:
      - app-net

networks:
  app-net:
    driver: bridge

volumes:
  mongo-data:`;

const BLOCS = [
  {
    id: "image-ports-env",
    libelle: "image, ports, environment",
    lignes: [3, 4, 5, 6, 7],
    titre: "mongo — une image officielle, aucune construction",
    liste: [
      "image: mongo:7 télécharge l'image officielle MongoDB v7 depuis Docker Hub (pull automatique au premier up). Pas de build : rien à construire.",
      "ports: \"27017:27017\" expose la base sur la machine, utile en développement pour brancher un outil comme MongoDB Compass… mais à ne jamais faire en production publique : la base n'a pas à être joignable depuis Internet.",
      "MONGO_INITDB_DATABASE: devopsdb crée une base initiale nommée devopsdb au tout premier démarrage (volume vide). Format « carte » de environment, équivalent au format liste vu pour l'api.",
    ],
  },
  {
    id: "volume",
    libelle: "volumes (montage + déclaration)",
    lignes: [8, 9, 17, 18],
    titre: "Le volume nommé — les données survivent aux conteneurs",
    paragraphes: [
      "« mongo-data:/data/db » monte le volume nommé mongo-data sur le dossier de données de MongoDB dans le conteneur. La déclaration en bas du fichier (volumes: mongo-data) donne son existence légale au volume.",
    ],
    liste: [
      "Supprimez les conteneurs, relancez la pile : les données sont toujours là, car elles vivent dans le volume, pas dans le conteneur.",
      "docker compose down conserve les volumes nommés ; seul docker compose down -v les supprime (données perdues !).",
      "Les volumes anonymes créés par l'instruction VOLUME d'un Dockerfile sont à éviter ici : un volume nommé se retrouve, se sauvegarde et se nettoie facilement.",
    ],
  },
  {
    id: "network",
    libelle: "networks",
    lignes: [10, 11, 13, 14, 15],
    titre: "networks — un réseau privé pour les deux services",
    paragraphes: [
      "Le réseau app-net (driver bridge, le pilote par défaut) est déclaré en bas du fichier et les deux services y sont rattachés : api peut résoudre « mongo », et aucun des deux n'est joignable depuis l'extérieur autrement que par ses ports publiés.",
    ],
    liste: [
      "Sans section networks, Compose en crée un par défaut tout seul : la déclaration explicite rend l'intention lisible et permet plusieurs réseaux séparés (section 5).",
      "Résultat : deux conteneurs jetables, un réseau privé, un volume durable — exactement la pile de la diapositive « à la main », mais en 18 lignes versionnables.",
    ],
  },
];

export function ExempleMongoReseaux() {
  return (
    <SlideLayout
      sectionLabel="Docker Compose"
      title="L'exemple complet (2/2) : MongoDB, réseau et volume"
      intro="Seconde moitié de la pile : le service mongo et les deux déclarations partagées (réseau et volume). Ensemble avec la diapositive précédente, ce fichier complet démarre avec docker compose up --build."
    >
      <ComposeCodeExplorer code={CODE} codeTitle="compose.yaml — mongo, networks, volumes" blocs={BLOCS} />
      <Callout variant="succes" titre="La pile entière, en un fichier">
        <p>
          API Node.js construite localement, MongoDB officiel, réseau privé où
          les services se trouvent par leur nom, données persistées dans un
          volume nommé : ce <code>compose.yaml</code> est le fichier que chaque
          développeur de l'équipe clone et lance — <code>docker compose up</code>{" "}
          et tout fonctionne, partout, à l'identique.
        </p>
      </Callout>
    </SlideLayout>
  );
}
