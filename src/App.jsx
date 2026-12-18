import { SLIDES } from "./data/slides.js";
import { PresentationShell } from "./components/layout/PresentationShell.jsx";

function App() {
  return <PresentationShell slides={SLIDES} />;
}

export default App;
