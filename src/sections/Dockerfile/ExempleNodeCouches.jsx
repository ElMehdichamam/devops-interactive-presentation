import { useState } from "react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./dockerfile.css";

const CODE = `# 1. Image de base : Node.js 20, variante Alpine (légère)
FROM node:20-alpine

# 2. Répertoire de travail dans l'image
WORKDIR /app

# 3. Dépendances d'abord : package.json + lockfile
COPY package*.json ./
RUN npm ci --omit=dev

# 4. Le code source de l'application
COPY . .

# 5. Configuration d'exécution
ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["node", "server.js"]`;

/**
 * Chaque étape du Dockerfile = une couche de l'image.
 * `rebuildFrom` (scénario) est l'indice à partir duquel le cache est invalidé :
 * une couche modifiée invalide toutes celles construites après elle.
 */
const COUCHES = [
  {
    id: "base",
    titre: "FROM node:20-alpine",
    lignes: [1, 2],
    texte:
      "La couche de base : un système minimal Alpine avec Node.js 20 préinstallé. Elle sert de fondation à toutes les couches suivantes — et elle est partagée par toutes les images Node du projet.",
    explication:
      "FROM pose la première pierre. Tant que cette ligne ne change pas, Docker réutilise l'image de base déjà présente sur la machine : aucun téléchargement, aucune reconstruction.",
  },
  {
    id: "workdir",
    titre: "WORKDIR /app",
    lignes: [4, 5],
    texte:
      "Une couche de métadonnées qui crée /app et fixe le répertoire courant pour la suite des instructions et pour le démarrage.",
    explication:
      "WORKDIR ne copie aucun fichier : il prépare simplement le dossier de travail. Petit, rapide, et presque toujours en cache.",
  },
  {
    id: "copie-deps",
    titre: "COPY package*.json ./",
    lignes: [7, 8],
    texte:
      "Copie uniquement les fichiers de dépendances (package.json et package-lock.json) dans l'image, AVANT le code source.",
    explication:
      "C'est LE truc qui rend le cache efficace : ces deux fichiers changent rarement. Tant qu'ils sont inchangés, le cache de cette couche — et de la suivante — reste valide, même si vous modifiez votre code toute la journée.",
  },
  {
    id: "npm-ci",
    titre: "RUN npm ci --omit=dev",
    lignes: [9],
    texte:
      "Installe exactement les dépendances du lockfile (npm ci, reproductible), sans les dépendances de développement (--omit=dev) : l'image de production est plus légère.",
    explication:
      "C'est typiquement l'étape la plus longue du build. Bien placée après la copie des seuls fichiers de dépendances, elle est sautée par le cache dès que package.json et le lockfile n'ont pas changé.",
  },
  {
    id: "copie-source",
    titre: "COPY . .",
    lignes: [11, 12],
    texte:
      "Copie tout le contexte restant (le code source) dans l'image, dans /app. Tout ce que .dockerignore exclut n'entre pas dans l'image.",
    explication:
      "Cette couche change à chaque modification du code — c'est normal et c'est rapide à reconstruire. Placer COPY . . AVANT l'installation des dépendances détruirait le cache de npm ci à chaque ligne de code modifiée.",
  },
  {
    id: "runtime",
    titre: "ENV · EXPOSE · USER · CMD",
    lignes: [14, 15, 16, 17, 18],
    texte:
      "Les réglages d'exécution : mode production, port documenté 3000, utilisateur non-root « node », et commande de démarrage du conteneur.",
    explication:
      "Ces instructions ne copient rien : elles décrivent comment l'image se comportera au lancement. USER node évite d'exécuter l'application en root ; CMD démarre le serveur.",
  },
];

const SCENARIOS = [
  {
    id: "premier-build",
    libelle: "Premier build",
    rebuildFrom: 0,
    resume:
      "Aucune couche en cache : Docker télécharge la base et exécute tout, instruction par instruction. C'est le build le plus lent — une seule fois.",
  },
  {
    id: "aucun-changement",
    libelle: "Aucune modification",
    rebuildFrom: COUCHES.length,
    resume:
      "Rien n'a changé dans le projet ni dans le Dockerfile : Docker réutilise intégralement le cache, couche par couche. Le build se termine en quelques secondes.",
  },
  {
    id: "code-modifie",
    libelle: "server.js modifié",
    rebuildFrom: 4,
    resume:
      "Seul le code a changé : les couches dépendances restent en cache (npm ci est sauté !), seules la copie du code et les couches suivantes sont reconstruites — quelques secondes.",
  },
  {
    id: "dependances-modifiees",
    libelle: "package.json modifié",
    rebuildFrom: 2,
    resume:
      "Une dépendance a été ajoutée : la couche COPY package*.json est invalidée, et tout ce qui suit (npm ci, copie du code, réglages) est reconstruit. C'est le prix d'un changement de dépendances — environ une fois par semaine, pas à chaque commit.",
  },
];

export function ExempleNodeCouches() {
  const [scenarioId, setScenarioId] = useState("code-modifie");
  const [selectionId, setSelectionId] = useState("npm-ci");

  const scenario =
    SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[2];
  const coucheSelectionnee =
    COUCHES.find((item) => item.id === selectionId) ?? COUCHES[3];
  const lignesMisesEnAvant = coucheSelectionnee.lignes;

  return (
    <SlideLayout
      sectionLabel="Dockerfile"
      title="Un Dockerfile Node.js complet, ses couches et son cache"
      intro="Cliquez sur une couche pour voir les lignes du Dockerfile qui la produisent. Puis changez de scénario : le cache de build se recalcule en direct — c'est la mécanique qui rend les builds quotidiens rapides."
    >
      <div className="scenarios" data-animate role="group" aria-label="Scénario de reconstruction">
        {SCENARIOS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={
              item.id === scenarioId
                ? "scenario-bouton selectionne"
                : "scenario-bouton"
            }
            aria-pressed={item.id === scenarioId}
            onClick={() => setScenarioId(item.id)}
          >
            {item.libelle}
          </button>
        ))}
      </div>

      <p style={{ color: "var(--texte-secondaire)", maxWidth: "60rem" }} data-animate>
        {scenario.resume}
      </p>

      <div className="couches-grille">
        <div data-animate>
          <CodeBlock
            title="Dockerfile — application Node.js"
            label="build : docker build -t mon-api ."
            code={CODE}
            highlightLines={lignesMisesEnAvant}
          />
        </div>

        <div data-animate>
          <ul className="couches-pile" aria-label="Couches de l'image, de la base au sommet">
            {/* Pile affichée du sommet (dernière couche) vers la base (FROM) */}
            {[...COUCHES].reverse().map((couche) => {
              const indexReel = COUCHES.indexOf(couche);
              const reconstruite = indexReel >= scenario.rebuildFrom;
              return (
                <li key={couche.id}>
                  <button
                    type="button"
                    className={[
                      "couche-item",
                      couche.id === selectionId ? "selectionnee" : "",
                      reconstruite ? "reconstruite" : "cache",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-pressed={couche.id === selectionId}
                    onClick={() => setSelectionId(couche.id)}
                  >
                    <span className="couche-titre-ligne">
                      <span className="couche-titre">{couche.titre}</span>
                      <span
                        className={
                          reconstruite
                            ? "couche-badge reconstruite"
                            : "couche-badge cache"
                        }
                      >
                        {reconstruite ? "reconstruite" : "cache"}
                      </span>
                    </span>
                    <span className="couche-texte">{couche.texte}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <article className="couches-explication" key={coucheSelectionnee.id} data-animate>
        <h3>{coucheSelectionnee.titre} — pourquoi c'est placé là</h3>
        <p>{coucheSelectionnee.explication}</p>
      </article>

      <Callout titre="La règle du cache, en une phrase">
        <p>
          Docker met chaque couche <strong>en cache selon son contenu</strong>{" "}
          (instruction + fichiers copiés) : dès qu'une couche change,{" "}
          <strong>toutes les suivantes sont reconstruites</strong>, même si on ne
          les a pas touchées. D'où l'ordre du Dockerfile ci-dessus : poser d'abord
          ce qui change rarement (dépendances), copier ensuite ce qui change
          souvent (code source).
        </p>
      </Callout>
    </SlideLayout>
  );
}
