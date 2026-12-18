import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CommandExplorer } from "../../components/ui/CommandExplorer.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import { COMMANDES_CYCLE_DE_VIE } from "./commandes.js";
import "./docker.css";

export function CommandesCycleDeVie() {
  return (
    <SlideLayout
      sectionLabel="Introduction à Docker"
      title="Commandes : piloter le cycle de vie d'un conteneur"
      intro="Seconde moitié : démarrer, arrêter, entrer dans un conteneur, le geler temporairement ou le supprimer. Chaque commande agit sur un conteneur existant — contrairement à docker run, qui le crée."
    >
      <CommandExplorer commands={COMMANDES_CYCLE_DE_VIE} />
      <Callout titre="Le piège classique : exec ≠ run">
        <p>
          <code>docker exec</code> exécute une commande <strong>dans</strong> un
          conteneur déjà démarré (débogage, shell). <code>docker run</code>{" "}
          crée un <strong>nouveau</strong> conteneur. Confondre les deux est
          l'erreur n°1 des débutants — et <code>docker pause</code> ne sert ni à
          arrêter ni à redémarrer : il gèle, puis{" "}
          <code>docker unpause</code> reprend exactement au même point.
        </p>
      </Callout>
    </SlideLayout>
  );
}
