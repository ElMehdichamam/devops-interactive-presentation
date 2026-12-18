import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./docker.css";

export function ConteneurVsMachineVirtuelle() {
  return (
    <SlideLayout
      sectionLabel="Introduction à Docker"
      title="Conteneurs et machines virtuelles : la différence en une image"
      intro="Une machine virtuelle (VM) simule un ordinateur complet ; un conteneur, lui, partage le noyau du système hôte et n'isole que l'application. Tout le reste — légèreté, vitesse — découle de cette différence."
    >
      <div className="piles">
        <section className="pile" data-animate aria-label="La pile d'une machine virtuelle">
          <h3 className="pile-titre">Machine virtuelle</h3>
          <p className="pile-sous-titre">
            Un système d'exploitation complet par application, émulé par un
            hyperviseur.
          </p>
          <ul className="pile-couches">
            <li className="pile-couche">Application</li>
            <li className="pile-couche epaisse">OS invité complet + bibliothèques</li>
            <li className="pile-couche mise-en-avant">Hyperviseur</li>
            <li className="pile-couche materiel">Matériel de l'hôte</li>
          </ul>
          <p className="pile-sous-titre" style={{ marginTop: "0.9rem", marginBottom: 0 }}>
            Démarrage : plusieurs minutes · Isolation : très forte · Plusieurs
            VM = plusieurs OS à maintenir.
          </p>
        </section>

        <section className="pile" data-animate aria-label="La pile d'un conteneur">
          <h3 className="pile-titre">Conteneur Docker</h3>
          <p className="pile-sous-titre">
            L'application tourne directement sur le noyau de l'hôte, isolée par
            des mécanismes du noyau Linux.
          </p>
          <ul className="pile-couches">
            <li className="pile-couche">Application</li>
            <li className="pile-couche epaisse">Bibliothèques de l'application uniquement</li>
            <li className="pile-couche mise-en-avant">Moteur Docker (daemon)</li>
            <li className="pile-couche materiel">Noyau Linux de l'hôte, partagé</li>
          </ul>
          <p className="pile-sous-titre" style={{ marginTop: "0.9rem", marginBottom: 0 }}>
            Démarrage : quelques secondes · Densité élevée · Un seul noyau à
            maintenir.
          </p>
        </section>
      </div>

      <div className="intro-colonnes">
        <Callout titre="Pourquoi c'est si léger">
          <p>
            Pas d'OS invité à démarrer : le conteneur n'est qu'un processus comme
            les autres, simplement cloisonné. Linux fournit deux mécanismes : les{" "}
            <strong>namespaces</strong> (chaque conteneur voit son propre système
            de fichiers, son réseau, ses processus) et les <strong>cgroups</strong>{" "}
            (limites de CPU et de mémoire). On parle de <em>virtualisation au
            niveau du système</em>.
          </p>
        </Callout>
        <Callout variant="attention" titre="La contrepartie, à connaître">
          <p>
            Le noyau étant partagé, l'isolation est <strong>plus faible</strong>{" "}
            qu'entre deux VM — une faille du noyau hôte peut affecter tous les
            conteneurs. De plus, un conteneur Linux ne tourne pas n'importe où :
            sur macOS et Windows, Docker Desktop fait tourner un petit système
            Linux intermédiaire pour héberger le moteur.
          </p>
        </Callout>
      </div>

      <p style={{ color: "var(--texte-secondaire)", maxWidth: "58rem" }} data-animate>
        <strong style={{ color: "var(--texte)" }}>En résumé :</strong> des
        machines virtuelles pour isoler des systèmes complets (autres OS,
        hébergements multi-clients sensibles) ; des conteneurs pour empaqueter
        et déployer des applications de façon rapide, dense et reproductible.
      </p>
    </SlideLayout>
  );
}
