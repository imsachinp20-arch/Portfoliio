import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ProfileCard from "../ProfileCard";

describe("ProfileCard Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders profile details and availability status correctly", () => {
    render(<ProfileCard />);
    expect(screen.getByText("Available for Contract & SRE Roles")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Sachin Patel" })).toBeInTheDocument();
    expect(screen.getByText("Senior DevOps & Infrastructure Engineer")).toBeInTheDocument();
    expect(screen.getByText(/14\+ years experience/)).toBeInTheDocument();
  });

  it("renders location, contact details, and audit readiness info", () => {
    render(<ProfileCard />);
    expect(screen.getByText("Royal Palm Beach, FL")).toBeInTheDocument();
    
    const mailLink = screen.getByRole("link", { name: "sachin.patel@email.com" });
    expect(mailLink).toBeInTheDocument();
    expect(mailLink).toHaveAttribute("href", "mailto:sachin.patel@email.com");

    expect(screen.getByText("(404) 555-0142")).toBeInTheDocument();
    expect(screen.getByText("SOC 2, SOX, PCI-DSS Audit-Ready")).toBeInTheDocument();
  });

  it("triggers programmatic resume download on CTA button click", () => {
    render(<ProfileCard />);
    const downloadButton = screen.getByRole("button", { name: /resume/ });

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

    fireEvent.click(downloadButton);

    expect(createElementSpy).toHaveBeenCalledWith("a");
    expect(createdAnchor).not.toBeNull();
    expect(createdAnchor!.href).toContain("/resume/Sachin_Patel_Senior_DevOps_Engineer_Resume.docx");
    expect(createdAnchor!.download).toBe("Sachin_Patel_Senior_DevOps_Engineer_Resume.docx");
    expect(appendChildSpy).toHaveBeenCalledWith(createdAnchor);
    expect(createdAnchor!.click).toHaveBeenCalled();
    expect(removeChildSpy).toHaveBeenCalledWith(createdAnchor);

    createElementSpy.mockRestore();
    appendChildSpy.mockRestore();
    removeChildSpy.mockRestore();
  });
});
