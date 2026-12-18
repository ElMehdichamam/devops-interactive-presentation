import { afterEach, describe, expect, it, jest } from "@jest/globals";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { WorkflowComplet } from "./WorkflowComplet.jsx";

describe("WorkflowComplet — lecteur étape par étape", () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it("démarre à l'étape 1 et avance/reculle par les boutons", () => {
    render(<WorkflowComplet />);

    expect(screen.getByText(/1\. Le développeur écrit le code/)).toBeInTheDocument();
    expect(screen.getByText("Étape 1 sur 10")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Étape suivante" }));
    expect(screen.getByText(/2\. Le code est poussé sur Git/)).toBeInTheDocument();
    expect(screen.getByText("Étape 2 sur 10")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Étape précédente" }));
    expect(screen.getByText(/1\. Le développeur écrit le code/)).toBeInTheDocument();
  });

  it("saute directement à une étape en cliquant son nœud, puis recommence au début", () => {
    render(<WorkflowComplet />);

    fireEvent.click(
      screen.getByRole("button", { name: "Étape 5 : Image Docker" }),
    );
    expect(screen.getByText(/5\. L'image Docker est construite/)).toBeInTheDocument();
    expect(screen.getByText("Étape 5 sur 10")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /recommencer/i }));
    expect(screen.getByText(/1\. Le développeur écrit le code/)).toBeInTheDocument();
    expect(screen.getByText("Étape 1 sur 10")).toBeInTheDocument();
  });

  it("la lecture automatique avance d'étape en étape avec le temps", () => {
    jest.useFakeTimers();
    render(<WorkflowComplet />);

    fireEvent.click(
      screen.getByRole("button", { name: /lire le workflow automatiquement/i }),
    );
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(screen.getByText(/2\. Le code est poussé sur Git/)).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(screen.getByText(/3\. GitLab CI déclenche/)).toBeInTheDocument();
  });
});
