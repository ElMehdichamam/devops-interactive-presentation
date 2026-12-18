import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { InstructionExplorer } from "./InstructionExplorer.jsx";
import { INSTRUCTIONS } from "./instructions.js";
import "./dockerfile.css";

export function InstructionsDockerfile() {
  return (
    <SlideLayout
      sectionLabel="Dockerfile"
      title="Les douze instructions d'un Dockerfile"
      intro="Un Dockerfile se lit comme une liste d'instructions : chacune prépare un aspect de l'image. Explorez les douze essentielles — syntaxe, rôle, exemple et piège à éviter pour chacune."
    >
      <InstructionExplorer instructions={INSTRUCTIONS} />
    </SlideLayout>
  );
}
