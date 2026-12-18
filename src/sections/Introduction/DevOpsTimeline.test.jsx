import { describe, expect, it } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DevOpsTimeline } from "./DevOpsTimeline.jsx";

describe("DevOpsTimeline — frise interactive", () => {
  it("affiche 1970 par défaut puis le détail de 2009 au clic", async () => {
    const user = userEvent.setup();
    render(<DevOpsTimeline />);

    expect(
      screen.getByRole("heading", { name: /1970/ }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /2009/ }));

    expect(
      screen.getByRole("heading", { name: /2009 — Le mouvement DevOps prend forme/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/premiers DevOps Days/),
    ).toBeInTheDocument();
  });
});
