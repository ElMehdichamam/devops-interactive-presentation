import { CodeBlock } from "../ui/CodeBlock.jsx";

const EXEMPLE_TERMINAL = `$ docker compose up -d
[+] Running 2/2
 ✔ Container app-dev   Started
 ✔ Container mongo-dev Started

$ docker ps
CONTAINER ID   IMAGE         PORTS
a1b2c3d4e5f6   app-dev       0.0.0.0:3000->3000/tcp

$ git push origin main
→ pipeline #42 : tests ✔ · build ✔ · déploiement ✔`;

const OBJECTIFS = [
  "Comprendre d'où vient le DevOps et pourquoi il a remplacé les anciens modèles",
  "Construire, relier et faire persister des conteneurs Docker",
  "Automatiser les tests et les déploiements avec un pipeline CI/CD",
  "Observer une application en production avec Prometheus et Grafana",
];

/** Diapositive de couverture — le terminal est le motif visuel de départ. */
export function CoverSlide() {
  return (
    <div className="couverture">
      <p className="diapositive-section" data-animate>
        Présentation interactive
      </p>
      <h1 className="couverture-titre" data-animate>
        Le DevOps, de la <span className="accent">ligne de commande</span> au
        cloud
      </h1>
      <p className="couverture-sous-titre" data-animate>
        Comment une idée écrite sur une machine de développeur devient une
        application déployée, surveillée et améliorée en continu — sans
        friction entre les équipes.
      </p>

      <div className="couverture-grille" data-animate>
        <ul className="couverture-objectifs">
          {OBJECTIFS.map((objectif) => (
            <li key={objectif}>
              <span className="puce" aria-hidden="true">
                →
              </span>
              <span>{objectif}</span>
            </li>
          ))}
        </ul>
        <CodeBlock
          title="Une séance typique"
          label="terminal"
          code={EXEMPLE_TERMINAL}
        />
      </div>
    </div>
  );
}
