import { Container, Database, Server, Unplug } from "lucide-react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./reseaux-volumes.css";

const BESOINS = [
  {
    titre: "Communiquer entre conteneurs",
    texte:
      "Une API doit joindre sa base de données, un frontal doit joindre l'API : sans réseau commun, les conteneurs sont des îlots incapables de se parler.",
  },
  {
    titre: "Être accessible depuis l'hôte",
    texte:
      "Un navigateur sur la machine hôte doit pouvoir atteindre le serveur web du conteneur : c'est le rôle de la publication de ports (diapositive 4).",
  },
  {
    titre: "Sortir vers l'extérieur",
    texte:
      "Un conteneur a aussi besoin d'appeler des services externes (API tierces, téléchargements) — ou, au contraire, d'en être totalement coupé.",
  },
];

export function PourquoiReseau() {
  return (
    <SlideLayout
      sectionLabel="Réseaux et volumes Docker"
      title="Pourquoi les conteneurs ont-ils besoin d'un réseau ?"
      intro="Un conteneur démarre isolé : Docker lui donne son propre espace réseau, sans lien avec les autres conteneurs ni avec l'hôte. Tout l'enjeu de cette section est de créer les liens voulus — et seulement ceux-là."
    >
      <div className="iso-scene" data-animate aria-label="Schéma : deux conteneurs isolés sur un hôte">
        <p className="iso-hote-etiquette">machine hôte — deux conteneurs démarrés, aucun lien entre eux</p>
        <div className="iso-conteneurs">
          <div className="iso-conteneur">
            <Container aria-hidden="true" />
            <p className="iso-conteneur-nom">api</p>
            <p className="iso-conteneur-etat">réseau propre, port 3000 interne</p>
          </div>
          <div className="iso-separation">
            <Unplug aria-hidden="true" />
            <span>aucune route<br />entre eux</span>
          </div>
          <div className="iso-conteneur">
            <Database aria-hidden="true" />
            <p className="iso-conteneur-nom">mongo</p>
            <p className="iso-conteneur-etat">réseau propre, port 27017 interne</p>
          </div>
        </div>
        <p className="iso-hote-etiquette" style={{ marginTop: "0.8rem", marginBottom: 0 }}>
          l'api cherche « mongo »… et ne le trouve pas : sans réseau commun, ce nom n'existe pour personne.
        </p>
      </div>

      <div className="intro-colonnes" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {BESOINS.map((besoin) => (
          <section key={besoin.titre} className="compose-panneau" data-animate>
            <h3 className="compose-panneau-titre">{besoin.titre}</h3>
            <p style={{ color: "var(--texte-secondaire)" }}>{besoin.texte}</p>
          </section>
        ))}
      </div>

      <Callout titre="Isolé par défaut, relié sur décision">
        <p>
          L'isolation réseau d'un conteneur (son <em>namespace</em> réseau propre)
          est une protection : par défaut, un conteneur ne voit rien de l'hôte ni
          des autres conteneurs. Les réseaux Docker servent à ouvrir{" "}
          <strong>exactement les portes nécessaires</strong> — entre conteneurs
          d'une même pile, et vers l'hôte via les ports publiés. La sécurité
          réseau commence par décider ce qui ne doit <strong>pas</strong>{" "}
          communiquer.
        </p>
      </Callout>

      <p style={{ color: "var(--texte-discret)", fontSize: "0.9rem" }} data-animate>
        <Server size={15} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: "0.35rem" }} />
        Dans la pratique, on obtient ces liens avec les quatre types de réseaux
        de la diapositive suivante — bridge, host, none et réseaux personnalisés.
      </p>
    </SlideLayout>
  );
}
