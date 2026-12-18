import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Container,
  Cpu,
  Database,
  Server,
  Terminal,
} from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import "./docker.css";

const NOEUDS = {
  client: {
    titre: "Docker Client",
    icone: Terminal,
    exemple: "docker ps, docker run …",
    detail:
      "C'est l'interface que vous utilisez : la commande « docker » du terminal. Le client ne fait presque rien lui-même — il traduit vos options en requêtes envoyées au daemon via une API REST, par le socket Unix local (/var/run/docker.sock sur Linux) ou par le réseau si le daemon est distant.",
  },
  daemon: {
    titre: "Docker Daemon (dockerd)",
    icone: Server,
    exemple: "service qui écoute l'API, en continu",
    detail:
      "Le cerveau du moteur Docker : un service en arrière-plan qui reçoit les demandes du client et orchestre tout — construire des images, récupérer celles distantes, créer et surveiller les conteneurs, gérer réseaux et volumes. C'est lui qui répond « Up », « Exited » à docker ps.",
  },
  runtime: {
    titre: "containerd + runc",
    icone: Cpu,
    exemple: "démarre réellement les conteneurs",
    detail:
      "Pour créer concrètement un conteneur, le daemon délègue à containerd (gestion des cycles de vie, format d'image standard OCI), qui lance runc : c'est runc qui applique les namespaces et les cgroups du noyau Linux. Docker ne réinvente pas le conteneur, il orchestre des briques standards.",
  },
  conteneur: {
    titre: "Conteneurs en cours",
    icone: Container,
    exemple: "nginx · api · mongo en cours d'exécution",
    detail:
      "Chaque conteneur est un processus isolé du noyau hôte, avec son système de fichiers, son réseau virtuel et ses limites de ressources. Le daemon les surveille : si le processus principal se termine, le conteneur passe à l'état « Exited ».",
  },
  registre: {
    titre: "Registre d'images",
    icone: Database,
    exemple: "Docker Hub, ghcr.io, registre privé",
    detail:
      "Le dépôt distant où vivent les images : Docker Hub (public), GitHub Container Registry, ou un registre privé d'entreprise. Le daemon y télécharge les images avant de créer un conteneur (pull), et y dépose les images construites localement (push) pour les partager.",
  },
};

function Noeud({ id, selectionId, onSelect }) {
  const noeud = NOEUDS[id];
  const Icone = noeud.icone;
  return (
    <button
      type="button"
      className={
        id === selectionId ? "archi-noeud selectionne" : "archi-noeud"
      }
      aria-pressed={id === selectionId}
      onClick={() => onSelect(id)}
    >
      <span className="archi-noeud-titre">
        <Icone aria-hidden="true" />
        {noeud.titre}
      </span>
      <span className="archi-noeud-exemple">{noeud.exemple}</span>
    </button>
  );
}

/**
 * Diagramme d'architecture interactif : client → daemon → runtime → conteneur,
 * alimenté par le registre. Cliquer un élément explique son rôle.
 */
export function ArchitectureDocker() {
  const [selectionId, setSelectionId] = useState("daemon");
  const selection = NOEUDS[selectionId];

  return (
    <SlideLayout
      sectionLabel="Introduction à Docker"
      title="L'architecture du moteur Docker (Docker Engine)"
      intro="Quand vous tapez « docker run », plusieurs acteurs entrent en jeu. Cliquez sur chaque élément du schéma pour son rôle précis."
    >
      <div className="archi-grille" data-animate>
        <div className="archi-colonne">
          <Noeud id="client" selectionId={selectionId} onSelect={setSelectionId} />
        </div>

        <div className="archi-lien" aria-hidden="true">
          <ArrowRight />
          <span>requêtes API</span>
        </div>

        <div className="archi-hote">
          <span className="archi-hote-etiquette">machine hôte — Docker Engine</span>
          <Noeud id="daemon" selectionId={selectionId} onSelect={setSelectionId} />
          <Noeud id="runtime" selectionId={selectionId} onSelect={setSelectionId} />
          <Noeud id="conteneur" selectionId={selectionId} onSelect={setSelectionId} />
        </div>

        <div className="archi-lien" aria-hidden="true">
          <ArrowLeft />
          <ArrowRight />
          <span>pull / push</span>
        </div>

        <div className="archi-colonne">
          <Noeud id="registre" selectionId={selectionId} onSelect={setSelectionId} />
        </div>
      </div>

      <article className="schema-detail" key={selectionId} data-animate>
        <h3>{selection.titre}</h3>
        <p>{selection.detail}</p>
      </article>

      <p style={{ color: "var(--texte-secondaire)", maxWidth: "58rem", marginTop: "1.1rem" }} data-animate>
        <strong style={{ color: "var(--texte)" }}>À retenir :</strong> le client
        parle, le daemon décide, containerd/runc exécutent sur le noyau, et le
        registre fournit les images. C'est exactement ce schéma que les
        commandes des deux prochaines diapositives pilotent.
      </p>
    </SlideLayout>
  );
}
