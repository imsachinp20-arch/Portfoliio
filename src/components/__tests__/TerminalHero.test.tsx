import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import TerminalHero from "../TerminalHero";

describe("TerminalHero Component", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("simulates the boot sequence correctly", () => {
    render(<TerminalHero />);

    // Advance timer by 350ms to print the first log
    act(() => {
      vi.advanceTimersByTime(350);
    });
    expect(screen.getByText(/Initializing SRE connection/)).toBeInTheDocument();

    // Advance timer to complete the boot sequence (8 remaining logs * 350ms = 2800ms)
    act(() => {
      vi.advanceTimersByTime(3150);
    });

    expect(screen.getByText(/Welcome to Sachin Patel SRE Terminal/)).toBeInTheDocument();
    expect(screen.getByText(/Type 'help' to query profile metadata/)).toBeInTheDocument();
  });

  it("handles 'help' command correctly", () => {
    render(<TerminalHero />);

    // Fast-forward boot
    act(() => {
      vi.advanceTimersByTime(3500);
    });

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "help" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(screen.getByText("sachin@infra-node:~$ help")).toBeInTheDocument();
    expect(screen.getByText(/skills\s+- Query/)).toBeInTheDocument();
    expect(screen.getByText(/metrics\s+- Get latest/)).toBeInTheDocument();
    expect(screen.getByText(/contact\s+- Reveal/)).toBeInTheDocument();
  });

  it("handles 'skills' command correctly", () => {
    render(<TerminalHero />);
    act(() => {
      vi.advanceTimersByTime(3500);
    });

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "skills" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(screen.getByText(/CLOUDS:\s+Azure/)).toBeInTheDocument();
    expect(screen.getByText(/IAC & GITOPS:\s+Terraform/)).toBeInTheDocument();
  });

  it("handles 'metrics' command correctly", () => {
    render(<TerminalHero />);
    act(() => {
      vi.advanceTimersByTime(3500);
    });

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "metrics" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(screen.getByText("METRICS REPORT [us-east-1]:")).toBeInTheDocument();
    expect(screen.getByText(/AKS High Availability:\s+99.99%/)).toBeInTheDocument();
  });

  it("handles 'contact' command correctly", () => {
    render(<TerminalHero />);
    act(() => {
      vi.advanceTimersByTime(3500);
    });

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "contact" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(screen.getByText("CONTACT CHANNELS:")).toBeInTheDocument();
    expect(screen.getByText(/sachin.patel@email.com/)).toBeInTheDocument();
  });

  it("handles 'clear' command correctly", () => {
    render(<TerminalHero />);
    act(() => {
      vi.advanceTimersByTime(3500);
    });

    // Make sure we have boot logs first
    expect(screen.getByText(/Welcome to Sachin Patel/)).toBeInTheDocument();

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "clear" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    // The logs should be cleared
    expect(screen.queryByText(/Welcome to Sachin Patel/)).not.toBeInTheDocument();
  });

  it("triggers file download on 'resume' command", () => {
    render(<TerminalHero />);
    act(() => {
      vi.advanceTimersByTime(3500);
    });

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "resume" } });

    const originalCreateElement = document.createElement.bind(document);
    let createdAnchor: HTMLAnchorElement | null = null;
    const createElementSpy = vi.spyOn(document, "createElement").mockImplementation((tagName) => {
      const el = originalCreateElement(tagName);
      if (tagName === "a") {
        createdAnchor = el as HTMLAnchorElement;
        vi.spyOn(createdAnchor, "click").mockImplementation(() => {});
      }
      return el;
    });

    const appendChildSpy = vi.spyOn(document.body, "appendChild").mockImplementation((node) => node);
    const removeChildSpy = vi.spyOn(document.body, "removeChild").mockImplementation((node) => node);

    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(screen.getByText("System redirecting to artifact download...")).toBeInTheDocument();
    expect(createElementSpy).toHaveBeenCalledWith("a");
    expect(createdAnchor).not.toBeNull();
    expect(createdAnchor!.href).toContain("/resume/Sachin_Patel_Senior_DevOps_Engineer_Resume.docx");
    expect(createdAnchor!.download).toBe("Sachin_Patel_Senior_DevOps_Engineer_Resume.docx");
    expect(createdAnchor!.click).toHaveBeenCalled();

    createElementSpy.mockRestore();
    appendChildSpy.mockRestore();
    removeChildSpy.mockRestore();
  });

  it("returns command not found message for unknown commands", () => {
    render(<TerminalHero />);
    act(() => {
      vi.advanceTimersByTime(3500);
    });

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "invalidcmd" } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });

    expect(screen.getByText("bash: command not found: invalidcmd. Type 'help' for instructions.")).toBeInTheDocument();
  });
});
