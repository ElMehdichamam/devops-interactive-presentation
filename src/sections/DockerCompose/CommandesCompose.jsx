import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CommandExplorer } from "../../components/ui/CommandExplorer.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import { COMMANDES_COMPOSE } from "./commandesCompose.js";
import "./compose.css";

export function CommandesCompose() {
  return (
    <SlideLayout
      sectionLabel="Docker Compose"
      title="Les six commandes Compose du quotidien"
      intro="Toute la vie de la pile tient en six verbes. Choisissez une commande : syntaxe, options essentielles, exemple et cas d'usage s'affichent à droite — exactement comme pour docker exec en section 2."
    >
      <CommandExplorer commands={COMMANDES_COMPOSE} />
      <Callout variant="attention" titre="down préserve les données, down -v les efface">
        <p>
          <code>docker compose down</code> supprime les conteneurs et le réseau,
          mais <strong>conserve les volumes nommés</strong> : la base MongoDB
          survit. <code>docker compose down -v</code> supprime aussi ces volumes
          — parfait pour repartir de zéro en développement, catastrophique si la
          pile contient des données réelles. Le <code>-v</code> se tape en
          connaissance de cause.
        </p>
      </Callout>
    </SlideLayout>
  );
}
