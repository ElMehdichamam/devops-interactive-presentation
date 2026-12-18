import { beforeEach, describe, expect, it } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PresentationShell } from "./PresentationShell.jsx";

function SlideA() {
  return <p>Contenu de la diapositive A</p>;
}
function SlideB() {
  return <p>Contenu de la diapositive B</p>;
}
function SlideC() {
  return <p>Contenu de la diapositive C</p>;
}

const SLIDES_TEST = [
  {
    id: "couverture",
    sectionId: null,
    title: "Couverture",
    accent: "#38bdf8",
    Component: SlideA,
  },
  { id: "intro-a", sectionId: "introduction", title: "Intro A", Component: SlideB },
  { id: "docker-a", sectionId: "docker", title: "Docker A", Component: SlideC },
];

describe("PresentationShell — navigation par boutons", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/");
  });

  it("affiche la première diapositive, compteur 1/3 et progression à 0", () => {
    render(<PresentationShell slides={SLIDES_TEST} />);

    expect(screen.getByText("Contenu de la diapositive A")).toBeInTheDocument();
    expect(screen.getByLabelText("Diapositive 1 sur 3")).toHaveTextContent("1 / 3");
    expect(
      screen.getByRole("progressbar", { name: "Progression de la présentation" }),
    ).toHaveAttribute("aria-valuenow", "0");
    expect(screen.getByRole("button", { name: /précédente/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /suivante/i })).toBeEnabled();
  });

  it("avance et recule par les boutons, met à jour compteur, progression et hash", async () => {
    const user = userEvent.setup();
    render(<PresentationShell slides={SLIDES_TEST} />);

    await user.click(screen.getByRole("button", { name: /suivante/i }));

    expect(screen.getByText("Contenu de la diapositive B")).toBeInTheDocument();
    expect(screen.getByLabelText("Diapositive 2 sur 3")).toHaveTextContent("2 / 3");
    expect(
      screen.getByRole("progressbar", { name: "Progression de la présentation" }),
    ).toHaveAttribute("aria-valuenow", "50");
    expect(window.location.hash).toBe("#/intro-a");

    await user.click(screen.getByRole("button", { name: /précédente/i }));

    expect(screen.getByText("Contenu de la diapositive A")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /précédente/i })).toBeDisabled();
  });

  it("désactive « Suivant » sur la dernière diapositive", async () => {
    const user = userEvent.setup();
    render(<PresentationShell slides={SLIDES_TEST} />);

    await user.click(screen.getByRole("button", { name: /suivante/i }));
    await user.click(screen.getByRole("button", { name: /suivante/i }));

    expect(screen.getByText("Contenu de la diapositive C")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /suivante/i })).toBeDisabled();
  });

  it("démarre sur la diapositive désignée par le hash de l'URL", () => {
    window.history.replaceState(null, "", "#/intro-a");
    render(<PresentationShell slides={SLIDES_TEST} />);

    expect(screen.getByText("Contenu de la diapositive B")).toBeInTheDocument();
    expect(screen.getByLabelText("Diapositive 2 sur 3")).toBeInTheDocument();
  });
});

describe("PresentationShell — navigation clavier", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/");
  });

  it("navigue avec les flèches droite et gauche", async () => {
    const user = userEvent.setup();
    render(<PresentationShell slides={SLIDES_TEST} />);

    await user.keyboard("{ArrowRight}");
    expect(screen.getByText("Contenu de la diapositive B")).toBeInTheDocument();

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByText("Contenu de la diapositive A")).toBeInTheDocument();
  });

  it("va au début et à la fin avec Home et End", async () => {
    const user = userEvent.setup();
    render(<PresentationShell slides={SLIDES_TEST} />);

    await user.keyboard("{End}");
    expect(screen.getByText("Contenu de la diapositive C")).toBeInTheDocument();

    await user.keyboard("{Home}");
    expect(screen.getByText("Contenu de la diapositive A")).toBeInTheDocument();
  });

  it("ouvre le sommaire avec S, le ferme avec Échap, et saute à une section", async () => {
    const user = userEvent.setup();
    render(<PresentationShell slides={SLIDES_TEST} />);

    await user.keyboard("s");
    expect(
      screen.getByRole("navigation", { name: "Sommaire de la présentation" }),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(
      screen.queryByRole("navigation", { name: "Sommaire de la présentation" }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /sommaire/i }));
    await user.click(
      screen.getByRole("button", { name: /introduction au devops/i }),
    );

    expect(screen.getByText("Contenu de la diapositive B")).toBeInTheDocument();
    expect(
      screen.queryByRole("navigation", { name: "Sommaire de la présentation" }),
    ).not.toBeInTheDocument();
  });

  it("ouvre et ferme le sommaire par ses boutons", async () => {
    const user = userEvent.setup();
    render(<PresentationShell slides={SLIDES_TEST} />);

    await user.click(screen.getByRole("button", { name: /sommaire/i }));
    expect(
      screen.getByRole("heading", { name: "Sommaire" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /fermer le sommaire/i }));
    expect(
      screen.queryByRole("navigation", { name: "Sommaire de la présentation" }),
    ).not.toBeInTheDocument();
  });
});
