import { AlertTriangle, CheckCircle2, Info } from "lucide-react";

const ICONES = {
  info: Info,
  attention: AlertTriangle,
  succes: CheckCircle2,
};

/**
 * Encadré d'explication : un point clé, un piège à éviter ou une réussite à retenir.
 * @param {"info"|"attention"|"succes"} variant
 * @param {string} titre
 */
export function Callout({ variant = "info", titre, children }) {
  const Icone = ICONES[variant] ?? Info;
  return (
    <aside className={`encadre encadre-${variant}`} data-animate>
      <p className="encadre-titre">
        <Icone aria-hidden="true" />
        {titre}
      </p>
      {children}
    </aside>
  );
}
