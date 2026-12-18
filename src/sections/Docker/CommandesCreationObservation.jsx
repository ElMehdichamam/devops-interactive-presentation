import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CommandExplorer } from "../../components/ui/CommandExplorer.jsx";
import { COMMANDES_CREATION_OBSERVATION } from "./commandes.js";
import "./docker.css";

export function CommandesCreationObservation() {
  return (
    <SlideLayout
      sectionLabel="Introduction à Docker"
      title="Commandes : créer, lancer, observer"
      intro="Première moitié de la boîte à outils quotidienne. Choisissez une commande dans la liste : syntaxe, options essentielles, exemple réel et cas d'usage s'affichent à droite."
    >
      <CommandExplorer commands={COMMANDES_CREATION_OBSERVATION} />
    </SlideLayout>
  );
}
