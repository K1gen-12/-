import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/Button";

describe("Button", () => {
    it("renders correctly with default props", () => {
        render(<Button>Click me</Button>);
        const button = screen.getByRole("button", { name: "Click me" });
        expect(button).toBeDefined();
        expect(button.className).toContain("bg-brand-gold"); // primary variant
    });

    it("renders outline variant correctly", () => {
        render(<Button variant="outline">Outline</Button>);
        const button = screen.getByRole("button", { name: "Outline" });
        expect(button.className).toContain("bg-transparent");
        expect(button.className).toContain("border-text-primary");
    });

    it("handles click events", () => {
        const handleClick = vi.fn();
        render(<Button onClick={handleClick}>Clickable</Button>);
        screen.getByRole("button").click();
        expect(handleClick).toHaveBeenCalledTimes(1);
    });
});
