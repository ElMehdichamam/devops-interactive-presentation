import { useState } from "react";
import { ArrowRight, Ban, Globe, Monitor, Server } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./reseaux-volumes.css";

const PRESETS = [
  {
    id: "web",
    etiquette: "-p 8080:80",
    noeudDepart: "localhost:8080",
    noeudArrivee: "nginx :80",
    bloque: false,
    titre: "8080:80 — deux ports différents, un seul accès",
    texte:
      "Le format est « port_hôte:port_conteneur » : l'utilisateur ouvre localhost:8080 sur sa machine, Docker relaie la connexion vers le port 80 du conteneur nginx. Les deux numéros n'ont aucune raison d'être identiques : 80 est le port d'écoute historique de nginx dans le conteneur, 8080 est libre sur l'hôte (et évite les conflits avec un éventuel serveur déjà installé sur le port 80).",
    exemple: "# Publier le port 80 du conteneur sur le 8080 de l'hôte\ndocker run -d --name web -p 8080:80 nginx\n\n# Depuis le navigateur ou curl, sur la machine hôte :\n# http://localhost:8080",
  },
  {
    id: "local",
    etiquette: "127.0.0.1:27017:27017",
    noeudDepart: "127.0.0.1:27017",
    noeudArrivee: "mongo :27017",
    bloque: false,
    titre: "127.0.0.1:port — publié, mais seulement en local",
    texte:
      "En ajoutant l'adresse 127.0.0.1 avant les ports, la publication n'écoute que sur l'interface locale de l'hôte : joignable depuis cette machine uniquement, interdite depuis le réseau. C'est le réglage idéal pour une base de données en développement : accessible à vos outils locaux (Compass, mongosh), invisible depuis l'extérieur — alors qu'un simple « 27017:27017 » l'exposerait à tout le réseau.",
    exemple: "# Base joignable en local uniquement (développement)\ndocker run -d --name mongo \\\n  -p 127.0.0.1:27017:27017 mongo:7",
  },
  {
    id: "non-publie",
    etiquette: "(aucun -p)",
    noeudDepart: "hôte : injoignable",
    noeudArrivee: "mongo :27017",
    bloque: true,
    titre: "Sans -p : invisible de l'hôte, joignable entre conteneurs",
    texte:
      "Sans publication, le service n'existe pas vu de l'hôte : aucun port n'est ouvert, aucun outil local ne peut l'atteindre. Mais les autres conteneurs du même réseau continuent de le joindre par son nom et son port interne (mongo:27017). C'est exactement la posture de production souhaitée pour une base de données : joignable par l'api, invisible du reste du monde.",
    exemple: "# Aucun port publié : l'hôte ne peut pas joindre Mongo,\n# mais l'api le peut, via le réseau app-net\ndocker run -d --name mongo --network app-net mongo:7",
  },
];

export function PortMapping() {
  const [selectedId, setSelectedId] = useState("web");
  const preset = PRESETS.find((item) => item.id === selectedId) ?? PRESETS[0];

  return (
    <SlideLayout
      sectionLabel="Réseaux et volumes Docker"
      title="Publier les ports : la porte entre l'hôte et le conteneur"
      intro="Un conteneur vit sur un réseau privé : sans publication, l'hôte ne peut pas l'atteindre. Choisissez une publication pour suivre le trajet d'une connexion, de la machine hôte jusqu'au processus dans le conteneur."
    >
      <div className="ports-presets" data-animate role="group" aria-label="Formes de publication de ports">
        {PRESETS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === selectedId ? "ports-preset selectionne" : "ports-preset"}
            aria-pressed={item.id === selectedId}
            onClick={() => setSelectedId(item.id)}
          >
            {item.etiquette}
          </button>
        ))}
      </div>

      <div className="ports-flux" data-animate>
        <div className="ports-noeud">
          <Monitor aria-hidden="true" />
          <p className="ports-noeud-nom">Machine hôte</p>
          <p className="ports-noeud-detail">{preset.noeudDepart}</p>
        </div>
        <div className={preset.bloque ? "ports-fleche bloque" : "ports-fleche"}>
          {preset.bloque ? <Ban aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
          <span>{preset.bloque ? "aucune publication" : "relais Docker (NAT)"}</span>
        </div>
        <div className="ports-noeud">
          <Server aria-hidden="true" />
          <p className="ports-noeud-nom">Conteneur</p>
          <p className="ports-noeud-detail">{preset.noeudArrivee}</p>
        </div>
        <div className="ports-fleche">
          <Globe aria-hidden="true" />
          <span>réseau du conteneur</span>
        </div>
      </div>

      <article className="schema-detail" key={preset.id} data-animate>
        <h3>{preset.titre}</h3>
        <p>{preset.texte}</p>
        <CodeBlock title="Commande" code={preset.exemple} />
      </article>

      <Callout titre="EXPOSE documente, -p publie, le réseau relie">
        <p>
          Trois notions à ne plus confondre : <code>EXPOSE</code> dans le
          Dockerfile <strong>annonce</strong> le port d'écoute (documentation) ;
          <code> -p</code> au lancement <strong>ouvre</strong> ce port sur l'hôte
          (publication) ; le <strong>réseau commun</strong> permet aux conteneurs
          de se joindre directement, ports internes, sans rien publier du tout.
        </p>
      </Callout>
    </SlideLayout>
  );
}
