import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./docker.css";

const EXEMPLE = `# Lancer un serveur web complet en une seule commande
$ docker run -d --name web -p 8080:80 nginx
8f3a1b2c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b

# Vérifier qu'il tourne et sur quel port il est publié
$ docker ps
CONTAINER ID   IMAGE   PORTS                NAMES
8f3a1b2c4d5e   nginx   0.0.0.0:8080->80/tcp web

# Le visiter depuis la machine hôte, comme n'importe quel site
$ curl -I http://localhost:8080
HTTP/1.1 200 OK`;

export function PourquoiDocker() {
  return (
    <SlideLayout
      sectionLabel="Introduction à Docker"
      title="Qu'est-ce que Docker, et pourquoi ?"
      intro="Docker est une plateforme ouverte pour construire, empaqueter et exécuter des applications dans des conteneurs standardisés. Autrement dit : on livre l'application AVEC tout ce dont elle a besoin pour tourner."
    >
      <div className="intro-colonnes">
        <section data-animate>
          <h3 className="intro-panneau-titre">Le problème que Docker résout</h3>
          <ul className="intro-panneau">
            <li style={{ listStyle: "none" }}>
              <strong>« Ça marche sur ma machine ».</strong> Entre le poste du
              développeur, le serveur de test et la production, les versions des
              bibliothèques et des paramètres diffèrent — et l'application casse
              au pire moment.
            </li>
            <li style={{ listStyle: "none" }}>
              <strong>Installer, c'est long et fragile.</strong> Chaque nouvel
              environnement demande des heures de configuration manuelle, jamais
              refaites exactement de la même façon.
            </li>
            <li style={{ listStyle: "none" }}>
              <strong>Les machines virtuelles sont lourdes.</strong> Elles
              embarquent un système d'exploitation complet par application :
              démarrage lent, mémoire et disque gaspillés.
            </li>
          </ul>

          <h3 className="intro-panneau-titre" style={{ marginTop: "1.25rem" }}>
            Ce que le conteneur change
          </h3>
          <ul className="intro-panneau">
            <li style={{ listStyle: "none" }}>
              <strong>Un paquet unique et portable.</strong> L'application, ses
              bibliothèques et ses réglages sont figés dans une <em>image</em>,
              identique partout.
            </li>
            <li style={{ listStyle: "none" }}>
              <strong>Démarrage en quelques secondes</strong>, là où une machine
              virtuelle en prend des minutes.
            </li>
            <li style={{ listStyle: "none" }}>
              <strong>Environnements reproductibles</strong> : la même commande
              recrée le même environnement, chez tout le monde.
            </li>
          </ul>
        </section>

        <div data-animate>
          <CodeBlock
            title="Docker en une commande"
            label="terminal"
            code={EXEMPLE}
            caption="Un serveur web complet, démarré en une ligne, accessible sur le port 8080 de la machine hôte — sans rien installer localement."
          />
        </div>
      </div>

      <Callout variant="succes" titre="La phrase à retenir">
        <p>
          <strong>Construire une fois, exécuter partout</strong> : le même
          artefact (l'image) tourne sur le poste du développeur, en test
          automatisé et en production. C'est cette portabilité qui rend le
          DevOps concret.
        </p>
      </Callout>
    </SlideLayout>
  );
}
