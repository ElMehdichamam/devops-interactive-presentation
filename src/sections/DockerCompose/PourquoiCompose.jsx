import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./compose.css";

const SANS_COMPOSE = `# Sans Compose : tout à la main, dans le bon ordre…
docker network create app-net

docker run -d --name mongo --network app-net \\
  -v mongo-data:/data/db mongo:7

docker build -t mon-api .

docker run -d --name api --network app-net \\
  -p 3000:3000 \\
  -e MONGO_URL=mongodb://mongo:27017/devopsdb \\
  -e PORT=3000 \\
  mon-api`;

const AVEC_COMPOSE = `# Avec Compose : la même pile, décrite en une fois
# dans un fichier compose.yaml versionné avec le code…
$ docker compose up --build -d

# …puis pilotée en une commande
$ docker compose ps
$ docker compose logs -f api
$ docker compose down`;

export function PourquoiCompose() {
  return (
    <SlideLayout
      sectionLabel="Docker Compose"
      title="Qu'est-ce que Docker Compose, et pourquoi orchestrer ?"
      intro="Une application réelle n'est presque jamais un seul conteneur : une API, une base de données, parfois un cache, un frontal… Compose décrit toute cette pile dans un seul fichier YAML, et la démarre en une commande."
    >
      <div className="compose-deux-colonnes">
        <div data-animate>
          <CodeBlock
            title="Sans Compose : la pile à la main"
            label="terminal"
            code={SANS_COMPOSE}
            caption="Réseau à créer, ordre de démarrage à respecter, variables à répéter, noms à retenir : fragile, illisible, impossible à partager tel quel."
          />
          <div className="compose-panneau" style={{ marginTop: "1rem" }}>
            <h3 className="compose-panneau-titre">Ce qui coince, concrètement</h3>
            <ul>
              <li><strong>L'ordre compte :</strong> la base doit exister sur le réseau avant l'API, sinon elle ne la trouve pas.</li>
              <li><strong>Rien n'est reproductible :</strong> deux développeurs tapent deux variantes de la commande, avec deux résultats différents.</li>
              <li><strong>À arrêter proprement ?</strong> Il faut se souvenir de chaque conteneur, de chaque volume, de chaque réseau créé.</li>
            </ul>
          </div>
        </div>

        <div data-animate>
          <CodeBlock
            title="Avec Compose : la pile déclarée"
            label="terminal"
            code={AVEC_COMPOSE}
            caption="Un seul fichier versionné décrit services, réseau et volumes : tout le monde démarre exactement la même pile, de la même façon."
          />
          <Callout titre="Orchestrateur local, pas cluster">
            <p>
              Docker Compose orchestre des conteneurs <strong>sur une seule
              machine</strong> : il excelle pour le développement et les petites
              piles. Pour déployer sur plusieurs serveurs en production, on
              utilise ensuite des orchestrateurs de cluster comme Kubernetes
              (section 9) — avec les mêmes images Docker.
            </p>
          </Callout>
        </div>
      </div>
    </SlideLayout>
  );
}
