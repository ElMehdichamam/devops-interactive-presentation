import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import { ComposeCodeExplorer } from "./ComposeCodeExplorer.jsx";
import "./compose.css";

const CODE = `services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
      - PORT=3000
      - MONGO_URL=mongodb://mongo:27017/devopsdb
    depends_on:
      - mongo
    networks:
      - app-net`;

const BLOCS = [
  {
    id: "build-ports",
    libelle: "build + ports",
    lignes: [3, 4, 5],
    titre: "build et ports — d'où vient l'image, où elle s'expose",
    liste: [
      "build: . = construire l'image depuis le Dockerfile du dossier courant (celui de la section 3). Compose réutilise le cache de build à chaque up.",
      "ports: \"3000:3000\" publie le port 3000 du conteneur sur le port 3000 de la machine : format « hôte:conteneur ». C'est l'équivalent du docker run -p — et EXPOSE seul ne suffit jamais.",
      "Le service n'a pas de container_name : Compose génère un nom (projet-service-1). Bonne pratique, car un nom fixe interdit de lancer plusieurs exemplaires.",
    ],
  },
  {
    id: "environment",
    libelle: "environment",
    lignes: [6, 7, 8, 9],
    titre: "environment — la configuration injectée au conteneur",
    paragraphes: [
      "Chaque ligne « CLE=valeur » devient une variable d'environnement du conteneur, exactement comme docker run -e. Le format « liste » ci-dessus et le format « carte » (CLE: valeur, comme pour Mongo) sont tous deux valides.",
    ],
    liste: [
      "MONGO_URL=mongodb://mongo:27017/devopsdb : le « mongo » n'est PAS une adresse IP ni localhost — c'est le nom du service Mongo, résolu par le DNS interne du réseau app-net.",
      "localhost, dans un conteneur, désignerait le conteneur lui-même : piège classique. Entre conteneurs, on s'appelle par noms de services.",
      "Pour les valeurs sensibles, Compose lit aussi un fichier .env adjacent : on ne met jamais de secret en dur dans le compose.yaml versionné.",
    ],
  },
  {
    id: "dependances",
    libelle: "depends_on + networks",
    lignes: [10, 11, 12, 13],
    titre: "depends_on et networks — l'ordre et le voisinage",
    liste: [
      "depends_on: mongo ordonne le démarrage : le conteneur Mongo est lancé (et créé) avant l'API, et rejoint le même réseau.",
      "Attention à la nuance : « démarré » ne veut pas dire « prêt à accepter des connexions ». Une application bien écrite doit réessayer sa connexion quelques secondes (retry) plutôt que de planter au premier échec.",
      "networks: app-net rattache explicitement l'API au réseau privé de la pile — c'est ce rattachement qui rend le nom « mongo » résolvable.",
    ],
  },
];

export function ExempleApi() {
  return (
    <SlideLayout
      sectionLabel="Docker Compose"
      title="L'exemple complet (1/2) : le service api, ligne par ligne"
      intro="Voici la moitié « application » de notre pile réelle : un backend Node.js construit depuis le Dockerfile de la section 3. Chaque bloc est expliqué à droite — remarquez surtout le nom « mongo » dans l'URL de connexion."
    >
      <ComposeCodeExplorer code={CODE} codeTitle="compose.yaml — le service api" blocs={BLOCS} />
      <Callout titre="Le point qui change tout : les noms de services sont des adresses">
        <p>
          Sur le réseau <code>app-net</code>, Docker maintient un DNS interne :
          le nom d'un service (ici <code>mongo</code>) se résout vers l'adresse IP
          du conteneur correspondant. C'est ce qui permet de déplacer, recréer ou
          dupliquer les conteneurs sans jamais changer l'URL de connexion — on
          y revient en détail dans la section 5.
        </p>
      </Callout>
    </SlideLayout>
  );
}
