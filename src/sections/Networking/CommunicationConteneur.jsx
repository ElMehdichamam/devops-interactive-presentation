import { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Container, Database, Globe } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./reseaux-volumes.css";

const ETAPES = [
  {
    libelle: "1 · L'api veut joindre la base",
    noeudActif: "api",
    flecheActive: null,
    titre: "L'application ne connaît qu'un nom : « mongo »",
    texte:
      "Dans notre pile Compose, l'API démarre avec MONGO_URL=mongodb://mongo:27017/devopsdb. Elle ignore tout du conteneur Mongo : ni son adresse IP, ni même s'il tourne déjà sur cette machine. Elle connaît seulement un nom d'hôte et un port — exactement comme sur Internet, où l'on tape un nom de domaine plutôt qu'une IP.",
  },
  {
    libelle: "2 · Le DNS du réseau répond",
    noeudActif: "dns",
    flecheActive: 0,
    titre: "Demande au DNS interne du réseau app-net",
    texte:
      "Les deux conteneurs partagent le réseau personnalisé app-net. Celui-ci fournit un mini-serveur DNS : l'api lui demande « qui est mongo ? » et reçoit l'adresse IP privée actuelle du conteneur Mongo (par exemple 172.19.0.2). Sur le bridge par défaut, ce service n'existe pas — d'où l'intérêt des réseaux nommés.",
  },
  {
    libelle: "3 · Connexion au port 27017",
    noeudActif: "mongo",
    flecheActive: 1,
    titre: "Connexion directe, de conteneur à conteneur",
    texte:
      "Forte de l'IP reçue, l'api ouvre une connexion TCP vers mongo:27017 — à l'intérieur du réseau virtuel, sans passer par l'hôte ni par aucun port publié. Les ports publiés (-p) servent à entrer depuis l'hôte ; de conteneur à conteneur, on utilise directement les ports internes.",
  },
  {
    libelle: "4 · Et si le conteneur est recréé ?",
    noeudActif: "dns",
    flecheActive: 0,
    titre: "L'IP peut changer, le nom jamais",
    texte:
      "Recréez le conteneur Mongo (docker compose up --force-recreate) : son IP change presque toujours. Mais le nom « mongo » reste le même, et la prochaine demande DNS donnera la nouvelle adresse. Voilà pourquoi on configure toujours les applications avec des noms de services — jamais avec des IP codées en dur.",
  },
];

export function CommunicationConteneur() {
  const [index, setIndex] = useState(0);
  const etape = ETAPES[index];

  return (
    <SlideLayout
      sectionLabel="Réseaux et volumes Docker"
      title="Communication de conteneur à conteneur : la découverte par les noms"
      intro="Sur un réseau personnalisé, les conteneurs se trouvent par leur nom grâce à un DNS intégré. Suivez le trajet d'une connexion, étape par étape, avec les boutons ci-dessous."
    >
      <div data-animate>
        <div className="comm-schema" aria-label="Schéma de la résolution du nom mongo">
          <div className={etape.noeudActif === "api" ? "comm-noeud actif" : "comm-noeud"}>
            <Container aria-hidden="true" />
            <p className="comm-noeud-nom">api</p>
            <p className="comm-noeud-detail">connaît « mongo:27017 »</p>
          </div>
          <div className={etape.flecheActive === 0 ? "comm-fleche active" : "comm-fleche"}>
            <ArrowRight aria-hidden="true" />
            <span>« qui est mongo ? »</span>
          </div>
          <div className={etape.noeudActif === "dns" ? "comm-noeud actif" : "comm-noeud"}>
            <Globe aria-hidden="true" />
            <p className="comm-noeud-nom">DNS app-net</p>
            <p className="comm-noeud-detail">172.19.0.2</p>
          </div>
          <div className={etape.flecheActive === 1 ? "comm-fleche active" : "comm-fleche"}>
            <ArrowRight aria-hidden="true" />
            <span>TCP → port 27017</span>
          </div>
          <div className={etape.noeudActif === "mongo" ? "comm-noeud actif" : "comm-noeud"}>
            <Database aria-hidden="true" />
            <p className="comm-noeud-nom">mongo</p>
            <p className="comm-noeud-detail">172.19.0.2:27017</p>
          </div>
        </div>

        <div className="comm-etapes" role="group" aria-label="Étapes de la communication">
          {ETAPES.map((item, i) => (
            <button
              key={item.libelle}
              type="button"
              className={i === index ? "comm-etape-bouton selectionne" : "comm-etape-bouton"}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {item.libelle}
            </button>
          ))}
        </div>

        <article className="schema-detail" key={index}>
          <h3>{etape.titre}</h3>
          <p>{etape.texte}</p>
        </article>

        <div className="comm-navigation">
          <button
            type="button"
            className="bouton"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            <ChevronLeft aria-hidden="true" /> Étape précédente
          </button>
          <button
            type="button"
            className="bouton bouton-primaire"
            disabled={index === ETAPES.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            Étape suivante <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <Callout variant="attention" titre="Le piège « localhost »">
        <p>
          Dans le code de l'api, <code>localhost:27017</code> désignerait{" "}
          <strong>le conteneur api lui-même</strong> — où Mongo n'écoute pas :
          connexion refusée, incompréhensible pour un débutant. Entre
          conteneurs, localhost est toujours soi-même ; on utilise le{" "}
          <strong>nom du service</strong> sur le réseau commun.
        </p>
      </Callout>
    </SlideLayout>
  );
}
