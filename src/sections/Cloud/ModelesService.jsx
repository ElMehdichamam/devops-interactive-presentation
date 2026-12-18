import { useState } from "react";
import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import "./cloud.css";

const COUCHES = [
  { nom: "Applications", detail: "le logiciel métier lui-même" },
  { nom: "Données & runtime", detail: "moteurs, conteneurs, bases, langages" },
  { nom: "Système d'exploitation", detail: "Linux/Windows de la machine" },
  { nom: "Virtualisation & matériel", detail: "hyperviseur, serveurs, stockage, réseau physique" },
];

const MODELES = [
  {
    id: "iaas",
    nom: "IaaS",
    libelle: "Infrastructure as a Service",
    resume: "Vous gérez l'OS et au-dessus",
    responsabilites: ["utilisateur", "utilisateur", "utilisateur", "fournisseur"],
    titre: "IaaS — la machine virtuelle à piloter",
    texte:
      "Le fournisseur loue le matériel et la virtualisation ; vous installez et administrez le système, les correctifs, les conteneurs et l'application — exactement comme un serveur physique, en plus flexible. C'est le modèle le plus proche d'une machine classique, et le plus exigeant en exploitation.",
    exemples: "Exemples : AWS EC2, Azure Virtual Machines, Google Compute Engine.",
  },
  {
    id: "paas",
    nom: "PaaS",
    libelle: "Platform as a Service",
    resume: "Vous déployez, le fournisseur héberge",
    responsabilites: ["utilisateur", "fournisseur", "fournisseur", "fournisseur"],
    titre: "PaaS — déposer l'application, la plateforme s'occupe du reste",
    texte:
      "Vous fournissez votre code (ou votre image Docker) ; le fournisseur gère le système, l'exécution, la montée en charge et les correctifs de la plateforme. Vous gardez la responsabilité de l'application et de vos données, mais plus celle des machines. C'est le terrain des services de conteneurs managés de la diapositive 5.",
    exemples: "Exemples : AWS Elastic Beanstalk, Azure App Service / Container Apps, Google Cloud Run / App Engine.",
  },
  {
    id: "saas",
    nom: "SaaS",
    libelle: "Software as a Service",
    resume: "L'application complète, prête à l'emploi",
    responsabilites: ["fournisseur", "fournisseur", "fournisseur", "fournisseur"],
    titre: "SaaS — le logiciel complet, sans rien à héberger",
    texte:
      "Le fournisseur exploite l'application entière ; l'utilisateur la consomme par un navigateur. Aucune machine, aucun correctif, aucune sauvegarde à gérer de son côté — en contrepartie, aucune maîtrise de l'implémentation, et les données vivent chez le fournisseur.",
    exemples: "Exemples : Gmail/Google Workspace, Microsoft 365, Salesforce — et, dans notre fil rouge, les plateformes CI/CD hébergées elles-mêmes.",
  },
];

export function ModelesService() {
  const [selectedId, setSelectedId] = useState("paas");
  const modele = MODELES.find((item) => item.id === selectedId) ?? MODELES[1];

  return (
    <SlideLayout
      sectionLabel="Cloud computing et DevOps"
      title="IaaS, PaaS, SaaS : qui gère quoi, dans la pile ?"
      intro="Les trois modèles de service se lisent dans une pile : plus on monte vers le SaaS, plus la responsabilité glisse de l'utilisateur vers le fournisseur. Cliquez sur un modèle pour voir la frontière exacte."
    >
      <div className="modele-pile" data-animate>
        <ul className="modele-couches" aria-label="Pile de responsabilités">
          {COUCHES.map((couche, index) => {
            const responsable = modele.responsabilites[index];
            return (
              <li
                key={couche.nom}
                className={
                  responsable === "fournisseur"
                    ? "modele-couche chez-fournisseur"
                    : "modele-couche chez-utilisateur"
                }
              >
                <span>
                  <span className="nom-couche">{couche.nom}</span>
                  <span style={{ color: "var(--texte-secondaire)", fontSize: "0.88rem" }}>
                    {" "}· {couche.detail}
                  </span>
                </span>
                <span className="modele-responsable">{responsable}</span>
              </li>
            );
          })}
        </ul>

        <div className="modele-boutons" role="group" aria-label="Modèles de service cloud">
          {MODELES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === selectedId ? "modele-bouton selectionne" : "modele-bouton"}
              aria-pressed={item.id === selectedId}
              onClick={() => setSelectedId(item.id)}
            >
              <span className="modele-bouton-nom">{item.nom}</span>
              <span className="modele-bouton-resume">{item.resume}</span>
            </button>
          ))}
        </div>
      </div>

      <article className="schema-detail" key={modele.id} data-animate>
        <h3>{modele.titre}</h3>
        <p>{modele.texte}</p>
        <p style={{ marginTop: "0.6rem" }}>
          <strong style={{ color: "var(--texte)" }}>{modele.exemples}</strong>
        </p>
      </article>
    </SlideLayout>
  );
}
