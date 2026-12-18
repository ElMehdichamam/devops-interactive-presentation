import { describe, expect, it } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PortMapping } from "./PortMapping.jsx";

describe("PortMapping — publication de ports interactive", () => {
  it("affiche le preset 8080:80 par défaut puis bascule sur la publication locale seule", async () => {
    const user = userEvent.setup();
    render(<PortMapping />);

    expect(
      screen.getByRole("heading", { name: /8080:80/ }),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "127.0.0.1:27017:27017" }),
    );

    expect(
      screen.getByRole("heading", { name: /seulement en local/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/-p 127\.0\.0\.1:27017:27017 mongo:7/),
    ).toBeInTheDocument();
  });
});
