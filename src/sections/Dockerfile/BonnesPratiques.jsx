import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./dockerfile.css";

const BONNES_PRATIQUES = [
  {
    titre: "Épingler les versions",
    texte:
      "FROM node:20-alpine plutôt que FROM node : le tag latest change sans prévenir et vos builds deviennent non reproductibles d'un jour à l'autre.",
  },
  {
    titre: "Dépendances d'abord, code ensuite",
    texte:
      "COPY package*.json puis RUN npm ci, et seulement après COPY . . : le cache saute l'installation des dépendances à chaque modification du code (diapositive précédente).",
  },
  {
    titre: "Toujours un .dockerignore",
    texte:
      "node_modules, .git, .env, artefacts de build : un contexte propre accélère les builds, préserve le cache et empêche les fuites de secrets.",
  },
  {
    titre: "Exécuter en non-root",
    texte:
      "Terminer par USER node (ou un uid explicite) : un processus compromis n'a alors pas les droits root dans le conteneur. Penser au COPY --chown pour la lisibilité des fichiers.",
  },
  {
    titre: "Une image légère, des dépendances de production seules",
    texte:
      "Variante alpine ou slim, npm ci --omit=dev, et suppression des fichiers temporaires dans la même couche RUN qui les crée ( && rm -rf /var/lib/apt/lists/* ). Pour les applications compilées, une construction multi-étapes (build complet dans une première image, seuls les artefacts finaux copiés dans l'image finale) divise la taille par plusieurs.",
  },
  {
    titre: "CMD en forme tableau, ENTRYPOINT pour le fixe",
    texte:
      "CMD [\"node\", \"server.js\"] : le processus est le PID 1 et reçoit les signaux d'arrêt (SIGTERM) — l'arrêt du conteneur est propre. Réserver ENTRYPOINT au programme fixe, CMD à ses arguments par défaut.",
  },
  {
    titre: "Aucun secret dans l'image",
    texte:
      "Ni ENV, ni ARG, ni fichier copié : une valeur inscrite dans le Dockerfile est lisible dans l'historique de l'image par quiconque la récupère. Les secrets se montent au démarrage (volumes, variables du pipeline), jamais pendant le build.",
  },
];

const ERREURS = [
  {
    titre: "COPY . . avant npm install",
    texte:
      "Chaque modification de code invalide la couche d'installation : rebuild complet à chaque commit, des minutes perdues à longueur de journée.",
  },
  {
    titre: "Croire qu'EXPOSE publie le port",
    texte:
      "EXPOSE ne fait que documenter : sans -p à docker run (ou ports: dans Compose), le service reste inaccessible depuis l'extérieur.",
  },
  {
    titre: "Confondre RUN et CMD",
    texte:
      "RUN s'exécute au build, une seule fois, pour préparer l'image. CMD (ou ENTRYPOINT) s'exécute à chaque démarrage du conteneur, pour lancer l'application.",
  },
  {
    titre: "Oublier npm ci et le lockfile",
    texte:
      "npm install seul peut résoudre des versions différentes selon le jour du build : seuls package-lock.json + npm ci garantissent la même installation partout.",
  },
  {
    titre: "ADD partout, sauf à bon escient",
    texte:
      "ADD télécharge des URL et décompresse des archives en silence : COPY suffit pour les fichiers locaux et reste prévisible.",
  },
  {
    titre: "Laisser tourner en root « parce que ça marche »",
    texte:
      "Par défaut, tout tourne en root dans le conteneur. Un simple USER node… à condition d'avoir pensé aux droits des fichiers copiés.",
  },
];

export function BonnesPratiques() {
  return (
    <SlideLayout
      sectionLabel="Dockerfile"
      title="Bonnes pratiques et erreurs fréquentes"
      intro="Un Dockerfile se relit comme du code : il sera rejoué par vos collègues et par le pipeline CI/CD des semaines plus tard. Voici ce qui distingue un Dockerfile robuste d'un Dockerfile qui « marche chez moi »."
    >
      <div className="intro-colonnes">
        <section className="intro-panneau" data-animate aria-label="Bonnes pratiques">
          <h3 className="intro-panneau-titre">Les bonnes pratiques</h3>
          <ul>
            {BONNES_PRATIQUES.map((item) => (
              <li key={item.titre}>
                <strong>{item.titre}.</strong> {item.texte}
              </li>
            ))}
          </ul>
        </section>

        <section className="intro-panneau" data-animate aria-label="Erreurs fréquentes">
          <h3 className="intro-panneau-titre">Les erreurs fréquentes</h3>
          <ul>
            {ERREURS.map((item) => (
              <li key={item.titre}>
                <strong>{item.titre}.</strong> {item.texte}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Callout variant="succes" titre="Le test en trois questions">
        <p>
          Avant de commiter un Dockerfile, demandez-vous : puis-je le relancer
          dans un mois et obtenir <strong>exactement</strong> la même image ?
          L'application tourne-t-elle <strong>sans privilèges root</strong> ?
          Aucun <strong>secret</strong> ne traîne-t-il dans les couches ? Si les
          trois réponses sont oui, votre Dockerfile est prêt pour la production —
          et pour Docker Compose, la section suivante.
        </p>
      </Callout>
    </SlideLayout>
  );
}
