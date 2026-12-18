import { useState } from "react";
import { ArrowRight, Ban, Cloud, Container, Network } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import "./reseaux-volumes.css";

const TYPES = [
  {
    id: "bridge",
    nom: "bridge",
    resume: "Réseau virtuel par défaut",
    titre: "Bridge — le réseau par défaut de chaque conteneur",
    description:
      "Sans option --network, Docker rattache chaque conteneur au réseau bridge par défaut : un commutateur virtuel créé sur l'hôte. Chaque conteneur reçoit une adresse IP privée (172.17.0.x) et peut joindre l'extérieur via la liaison NAT de l'hôte, comme les machines d'un réseau local derrière une box. Pour être joignable depuis l'hôte, le conteneur doit en plus publier ses ports (-p).",
    exemple: "# Réseau bridge par défaut, port publié sur l'hôte\ndocker run -d --name web -p 8080:80 nginx\n\n# Le conteneur reçoit une IP privée, atteignable via localhost:8080",
    limites:
      "Sur le bridge par défaut, les conteneurs se joignent par leur adresse IP, pas par leur nom : Docker n'y fournit pas de résolution DNS par nom de conteneur. C'est la limite qui motive les réseaux personnalisés.",
    schema: "bridge",
  },
  {
    id: "custom",
    nom: "custom bridge",
    resume: "Réseau nommé, avec DNS par nom",
    titre: "Réseau personnalisé — le réseau des piles Compose",
    description:
      "On crée son propre bridge nommé (docker network create app-net), puis on y rattache les conteneurs concernés. Docker y ajoute une découverte de services : chaque conteneur est joignable par son nom (ou le nom du service dans Compose), résolu en IP par son DNS interne. Un conteneur peut appartenir à plusieurs réseaux, et les piles isolées ne se voient pas entre elles.",
    exemple: "# Créer le réseau privé de la pile, puis y rattacher les services\ndocker network create app-net\n\ndocker run -d --name mongo --network app-net mongo:7\ndocker run -d --name api --network app-net \\\n  -e MONGO_URL=mongodb://mongo:27017/devopsdb mon-api",
    limites:
      "C'est LA configuration de référence pour le développement et les piles multi-conteneurs (Compose crée un tel réseau automatiquement). Deux variantes avancées existent pour d'autres besoins : overlay (réseau multi-hôtes, pour les clusters) et macvlan (le conteneur obtient une vraie adresse du réseau physique).",
    schema: "custom",
  },
  {
    id: "host",
    nom: "host",
    resume: "Le conteneur partage le réseau de l'hôte",
    titre: "Host — pas de réseau propre, l'hôte directement",
    description:
      "Avec --network host, le conteneur n'a pas son propre namespace réseau : il partage celui de la machine hôte. Il écoute donc directement sur les ports de l'hôte (un serveur sur le port 3000 du conteneur est sur le port 3000 de la machine), sans IP privée ni publication à configurer.",
    exemple: "# Le conteneur écoutera sur les vrais ports de l'hôte\ndocker run -d --network host mon-api",
    limites:
      "Rapide et simple pour des outils ponctuels, mais sans aucune isolation réseau : conflits de ports possibles avec l'hôte et les autres conteneurs, et surface d'exposition maximale. Principalement un sujet Linux ; sur macOS/Windows, Docker Desktop interpose sa propre machine virtuelle.",
    schema: "host",
  },
  {
    id: "none",
    nom: "none",
    resume: "Aucun réseau — isolement maximal",
    titre: "None — le conteneur coupé de tout réseau",
    description:
      "Avec --network none, le conteneur ne reçoit aucune interface réseau, hormis l'interface loopback (127.0.0.1) à l'intérieur de lui-même. Il ne peut ni joindre d'autres conteneurs, ni l'hôte, ni Internet : isolement total.",
    exemple: "# Un traitement batch qui n'a besoin d'aucun accès réseau\ndocker run --rm --network none mon-script",
    limites:
      "Utile pour les tâches ponctuelles sans besoin réseau (traitement de fichiers, calculs) et les contextes de sécurité exigeants. Inutile — et bloquant — dès que le conteneur doit appeler quoi que ce soit.",
    schema: "none",
  },
];

function SchemaReseau({ type }) {
  if (type === "none") {
    return (
      <div className="schema-reseau">
        <span className="schema-reseau-noeud">conteneur</span>
        <span className="schema-reseau-lien"><Ban aria-hidden="true" /> loopback seul (127.0.0.1)</span>
        <span className="schema-reseau-legende">aucune interface externe : ni hôte, ni conteneurs, ni Internet</span>
      </div>
    );
  }
  if (type === "host") {
    return (
      <div className="schema-reseau">
        <span className="schema-reseau-noeud accent">hôte + conteneur : même réseau</span>
        <span className="schema-reseau-lien"><ArrowRight aria-hidden="true" /> ports de l'hôte en direct</span>
        <span className="schema-reseau-noeud">localhost:3000 (hôte)</span>
        <span className="schema-reseau-legende">le conteneur et l'hôte partagent exactement les mêmes interfaces et ports</span>
      </div>
    );
  }
  if (type === "custom") {
    return (
      <div className="schema-reseau">
        <span className="schema-reseau-noeud">api</span>
        <span className="schema-reseau-lien"><ArrowRight aria-hidden="true" /> app-net (DNS: « mongo »)</span>
        <span className="schema-reseau-noeud">mongo</span>
        <span className="schema-reseau-legende">réseau nommé : les conteneurs se trouvent par leur nom, IP gérée par Docker</span>
      </div>
    );
  }
  return (
    <div className="schema-reseau">
      <span className="schema-reseau-noeud">web (bridge)</span>
      <span className="schema-reseau-lien"><ArrowRight aria-hidden="true" /> NAT via l'hôte</span>
      <span className="schema-reseau-noeud">Internet / hôte · -p 8080:80</span>
      <span className="schema-reseau-legende">bridge par défaut : IP privée 172.17.x.x, accès externe via l'hôte, ports publiés manuellement</span>
    </div>
  );
}

export function TypesReseaux() {
  const [selectedId, setSelectedId] = useState("custom");
  const type = TYPES.find((item) => item.id === selectedId) ?? TYPES[1];

  return (
    <SlideLayout
      sectionLabel="Réseaux et volumes Docker"
      title="Les types de réseaux Docker : bridge, host, none, personnalisés"
      intro="Quatre pilotes de réseau couvrent la quasi-totalité des besoins. Choisissez un type dans la liste : schéma, fonctionnement, limites et commande associée s'affichent à droite."
    >
      <div className="rv-explorateur" data-animate>
        <ul className="rv-liste" aria-label="Types de réseaux Docker">
          {TYPES.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={item.id === selectedId ? "rv-item selectionne" : "rv-item"}
                aria-pressed={item.id === selectedId}
                onClick={() => setSelectedId(item.id)}
              >
                <span className="rv-item-nom">{item.nom}</span>
                <span className="rv-item-resume">{item.resume}</span>
              </button>
            </li>
          ))}
        </ul>

        <article className="rv-detail" key={type.id}>
          <h3 className="rv-detail-titre">{type.titre}</h3>
          <SchemaReseau type={type.schema} />
          <p>{type.description}</p>
          <CodeBlock title="Exemple" code={type.exemple} />
          <h3>Limites et nuances</h3>
          <p>{type.limites}</p>
        </article>
      </div>

      <p style={{ color: "var(--texte-discret)", fontSize: "0.9rem", marginTop: "1rem" }} data-animate>
        <Network size={15} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "0.35rem" }} />
        <Container size={15} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "0.35rem" }} />
        <Cloud size={15} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "0.35rem" }} />
        En Compose (section 4), le réseau personnalisé est créé automatiquement : les services d'un même fichier
        se trouvent par leur nom, sans docker network à taper à la main.
      </p>
    </SlideLayout>
  );
}
