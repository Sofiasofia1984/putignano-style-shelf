import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { ServiceStrip } from "@/components/service-strip";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });
describe("Services strip motion", () => {
  it("lets visitors stop the scrolling strip", () => {
    const { container } = render(<ServiceStrip />);
    fireEvent.click(screen.getByRole("button", { name: "Ferma la fascia dei servizi" }));
    expect(container.querySelector(".service-marquee")).toHaveClass("is-paused");
    expect(screen.getByRole("button", { name: "Avvia la fascia dei servizi" })).toBeInTheDocument();
  });
  it("does not start automatically when reduced motion is preferred", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    const { container } = render(<ServiceStrip />);
    expect(container.querySelector(".service-marquee")).toHaveClass("is-paused");
  });
});
