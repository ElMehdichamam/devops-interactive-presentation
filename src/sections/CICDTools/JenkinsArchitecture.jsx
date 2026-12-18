import { useState } from "react";
import { ArrowRight, Bot, GitBranch, Puzzle, Server } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./cicd-outils.css";

const ELEMENTS = [
  {
    id: "controller",
    icone: Server,
    titre: "Contrôleur (controller)",
    detail:
      "Le serveur central Jenkins (anciennement « master ») : il héberge l'interface web, la configuration des pipelines et l'historique des exécutions. Il planifie les builds et distribue le travail aux agents — mais ne devrait jamais exécuter les jobs lui-même : un build compromis sur le contrôleur mettrait en danger tout le système.",
  },
  {
    id: "agent",
    icone: Bot,
    titre: "Agents",
    detail:
      "Les machines qui exécutent réellement les étapes : serveurs physiques, VM ou conteneurs éphémères créés à la demande (nuage, Kubernetes). Chaque agent se déclare avec des étiquettes (labels) décrivant ses capacités — linux, docker, gpu… — et le pipeline choisit l'agent adapté avec « agent { label 'linux' } ».",
  },
  {
    id: "depot",
    icone: GitBranch,
    titre: "Dépôt Git (déclencheurs)",
    detail:
      "Jenkins réagit aux événements : webhook poussé par GitLab/GitHub à chaque push, interrogation périodique du dépôt (polling), horaire planifié (cron), ou lancement manuel. À chaque déclenchement correspondant, le contrôleur crée une exécution (build) du pipeline.",
  },
  {
    id: "plugins",
    icone: Puzzle,
    titre: "Plugins",
    detail:
      "L'immense écosystème Jenkins (plus de 1 800 plugins) : intégrations aux nuages (AWS, Kubernetes), aux scanners de sécurité, aux systèmes de notification… C'est sa grande force — un Jenkins peut presque tout faire — et son coût : chaque plugin doit être mis à jour et sécurisé, sinon il devient une vulnérabilité.",
  },
];

export function JenkinsArchitecture() {
  const [selectedId, setSelectedId] = useState("controller");
  const element = ELEMENTS.find((item) => item.id === selectedId) ?? ELEMENTS[0];

  return (
    <SlideLayout
      sectionLabel="CI/CD : GitLab, Jenkins, GitHub Actions"
      title="Jenkins : un contrôleur qui distribue, des agents qui exécutent"
      intro="Jenkins est le doyen des outils CI/CD (2004, open source, auto-hébergé) : un serveur central coordonne des machines d'exécution. Cliquez sur chaque pièce du schéma — c'est la même logique que les runners GitLab, en auto-hébergé intégral."
    >
      <div className="jenkins-schema" data-animate role="group" aria-label="Architecture Jenkins">
        <button
          type="button"
          className={selectedId === "depot" ? "jenkins-noeud selectionne" : "jenkins-noeud"}
          aria-pressed={selectedId === "depot"}
          onClick={() => setSelectedId("depot")}
        >
          <GitBranch aria-hidden="true" />
          <span className="jenkins-noeud-titre">Dépôt Git</span>
          <span style={{ color: "var(--texte-secondaire)", fontSize: "0.85rem" }}>push → webhook</span>
        </button>
        <span className="jenkins-fleche" aria-hidden="true"><ArrowRight /></span>
        <button
          type="button"
          className={selectedId === "controller" ? "jenkins-noeud selectionne" : "jenkins-noeud"}
          aria-pressed={selectedId === "controller"}
          onClick={() => setSelectedId("controller")}
        >
          <Server aria-hidden="true" />
          <span className="jenkins-noeud-titre">Contrôleur Jenkins</span>
          <span style={{ color: "var(--texte-secondaire)", fontSize: "0.85rem" }}>planifie, orchestre, affiche</span>
        </button>
        <span className="jenkins-fleche" aria-hidden="true"><ArrowRight /></span>
        <button
          type="button"
          className={selectedId === "agent" ? "jenkins-noeud selectionne" : "jenkins-noeud"}
          aria-pressed={selectedId === "agent"}
          onClick={() => setSelectedId("agent")}
        >
          <Bot aria-hidden="true" />
          <span className="jenkins-noeud-titre">Agents (labels)</span>
          <span style={{ color: "var(--texte-secondaire)", fontSize: "0.85rem" }}>exécutent les étapes, en parallèle (executors)</span>
        </button>
        <button
          type="button"
          className={selectedId === "plugins" ? "jenkins-noeud selectionne" : "jenkins-noeud"}
          aria-pressed={selectedId === "plugins"}
          onClick={() => setSelectedId("plugins")}
        >
          <Puzzle aria-hidden="true" />
          <span className="jenkins-noeud-titre">Plugins</span>
          <span style={{ color: "var(--texte-secondaire)", fontSize: "0.85rem" }}>intégrations, cloud, sécurité…</span>
        </button>
      </div>

      <article className="outil-explication" key={element.id} data-animate>
        <h3>{element.titre}</h3>
        <p>{element.detail}</p>
      </article>

      <Callout titre="Pipeline as Code, à la Jenkins">
        <p>
          La configuration des jobs peut se faire dans l'interface web — fragile,
          non versionnée, vite ingérable. La pratique moderne est le{" "}
          <strong>pipeline as code</strong> : un fichier <code>Jenkinsfile</code>{" "}
          versionné avec le code décrit toutes les étapes, et Jenkins le relit à
          chaque exécution. La diapositive suivante lit un Jenkinsfile{" "}
          <strong>déclaratif</strong> complet, bloc par bloc.
        </p>
      </Callout>
    </SlideLayout>
  );
}
