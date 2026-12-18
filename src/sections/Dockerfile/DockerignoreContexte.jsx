import { SlideLayout } from "../../components/layout/SlideLayout.jsx";
import { CodeBlock } from "../../components/ui/CodeBlock.jsx";
import { Callout } from "../../components/ui/Callout.jsx";
import "./dockerfile.css";

const EXEMPLE_DOCKERIGNORE = `# Dépendances et artefacts : régénérés dans l'image
node_modules
dist
coverage

# Contrôle de version et fichiers temporaires
.git
*.log

# Secrets et configuration locale : JAMAIS dans l'image
.env
.env.local

# Fichiers inutiles pour construire l'image
README.md
Dockerfile
.dockerignore`;

const EXEMPLE_BUILD = `# Sans .dockerignore : contexte = tout le projet
# ≈ node_modules (souvent des centaines de Mo) + .git + .env...
# …envoyés à Docker à CHAQUE build, et copiables par COPY . .

# Avec .dockerignore : contexte réduit au strict nécessaire
$ docker build -t mon-api .
# → l'envoi du contexte ne prend que quelques kiloOctets`;

export function DockerignoreContexte() {
  return (
    <SlideLayout
      sectionLabel="Dockerfile"
      title=".dockerignore et contexte de build"
      intro="Quand on lance docker build ., Docker envoie d'abord tout le dossier au daemon : c'est le contexte de build. Le fichier .dockerignore — le cousin du .gitignore — décide ce qui n'en fera jamais partie."
    >
      <div className="intro-colonnes">
        <div data-animate>
          <CodeBlock
            title=".dockerignore (projet Node.js typique)"
            label="racine du projet"
            code={EXEMPLE_DOCKERIGNORE}
          />
        </div>
        <div data-animate>
          <CodeBlock
            title="Contexte réduit = builds plus rapides"
            label="terminal"
            code={EXEMPLE_BUILD}
          />
          <Callout titre="Trois effets concrets">
            <p>
              <strong>Vitesse :</strong> un contexte de quelques kiloOctets
              s'envoie instantanément ; un dossier node_modules de plusieurs
              centaines de mégaoctets, à chaque build, ralentit tout le monde.
              <br />
              <strong>Cache :</strong> modifier un fichier ignoré ne change pas le
              contexte, donc n'invalide <strong>pas</strong> le cache des couches.
              <br />
              <strong>Sécurité :</strong> un fichier .env exclu ne peut pas finir
              dans une couche de l'image via un imprudent COPY . . — et donc dans
              le registre.
            </p>
          </Callout>
        </div>
      </div>

      <Callout variant="attention" titre="Le piège du COPY . . sans .dockerignore">
        <p>
          Sans .dockerignore, la commande <code>COPY . .</code> copie aussi le
          dossier <code>node_modules</code> de votre machine dans l'image — par-dessus
          celui, propre, installé par <code>RUN npm ci</code> — et le
          fichier <code>.env</code> avec vos secrets. L'image grossit, devient
          dépendante de l'état de votre poste, et fuit potentiellement des
          secrets dans le registre. Le .dockerignore n'est pas une option.
        </p>
      </Callout>
    </SlideLayout>
  );
}
