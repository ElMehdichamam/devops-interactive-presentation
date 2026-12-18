import { describe, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CodeBlock } from "./CodeBlock.jsx";
import { Callout } from "./Callout.jsx";
import { ComparisonTable } from "./ComparisonTable.jsx";
import { CommandExplorer } from "./CommandExplorer.jsx";

describe("CodeBlock", () => {
  it("affiche titre, étiquette, lignes numérotées et ligne mise en avant", () => {
    const { container } = render(
      <CodeBlock
        title="Dockerfile"
        label="exemple"
        code={"FROM node:20-alpine\nWORKDIR /app"}
        highlightLines={[2]}
      />,
    );

    expect(screen.getByText("Dockerfile")).toBeInTheDocument();
    expect(screen.getByText("exemple")).toBeInTheDocument();
    expect(screen.getByText("FROM node:20-alpine")).toBeInTheDocument();
    expect(container.querySelector(".mise-en-avant")).toHaveTextContent(
      "WORKDIR /app",
    );
  });

  it("copie le code dans le presse-papiers et confirme « Copié »", async () => {
    const user = userEvent.setup();
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<CodeBlock title="Copie" code="docker ps" />);

    await user.click(screen.getByRole("button", { name: /copier le code/i }));

    expect(writeText).toHaveBeenCalledWith("docker ps");
    expect(await screen.findByText("Copié")).toBeInTheDocument();
  });
});

describe("Callout", () => {
  it("affiche le titre et le contenu de l'encadré", () => {
    render(
      <Callout titre="Point de vigilance">
        <p>Ne jamais mettre de secret en dur.</p>
      </Callout>,
    );

    expect(screen.getByText("Point de vigilance")).toBeInTheDocument();
    expect(
      screen.getByText("Ne jamais mettre de secret en dur."),
    ).toBeInTheDocument();
  });
});

describe("ComparisonTable", () => {
  it("rend les en-têtes de colonnes et les cellules des lignes", () => {
    render(
      <ComparisonTable
        columns={[
          { id: "a", label: "Option A" },
          { id: "b", label: "Option B" },
        ]}
        rows={[{ label: "Rapidité", cells: ["Rapide", "Lente"] }]}
      />,
    );

    expect(
      screen.getByRole("columnheader", { name: "Option A" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: "Option B" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "Rapidité" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "Rapide" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "Lente" })).toBeInTheDocument();
  });
});

describe("CommandExplorer", () => {
  const COMMANDES = [
    {
      name: "docker ps",
      resume: "Lister les conteneurs",
      syntaxe: "docker ps [OPTIONS]",
      description: "Affiche les conteneurs démarrés.",
      options: null,
      exemple: "docker ps -a",
      casUsage: "Première commande de diagnostic.",
    },
    {
      name: "docker stop",
      resume: "Arrêter proprement",
      syntaxe: "docker stop [OPTIONS] CONTENEUR",
      description: "Arrête le conteneur en lui laissant le temps de se terminer.",
      options: [{ syntaxe: "-t 5", description: "Délai de grâce de 5 secondes." }],
      exemple: "docker stop -t 5 web",
      casUsage: "Arrêt avant maintenance.",
    },
  ];

  it("affiche la première commande par défaut puis change au clic", async () => {
    const user = userEvent.setup();
    render(<CommandExplorer commands={COMMANDES} />);

    expect(screen.getByText("docker ps [OPTIONS]")).toBeInTheDocument();
    expect(screen.getByText("Affiche les conteneurs démarrés.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /docker stop/i }));

    expect(
      screen.getByText("docker stop [OPTIONS] CONTENEUR"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Arrête le conteneur en lui laissant le temps de se terminer."),
    ).toBeInTheDocument();
    expect(screen.getByText("docker stop -t 5 web")).toBeInTheDocument();
  });
});
