import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";

jest.mock("react-pdf", () => ({
  Document: ({ children }) => <div data-testid="pdf-doc">{children}</div>,
  Page: () => <div data-testid="pdf-page" />,
  pdfjs: { version: "2.12.313", GlobalWorkerOptions: { workerSrc: "" } },
}));

jest.mock("react-github-calendar", () => () => (
  <div data-testid="github-calendar" />
));

describe("Siddharth Ghode Portfolio", () => {
  beforeEach(() => {
    window.history.pushState({}, "", "/");
    window.scrollTo = jest.fn();
  });

  test("renders hero identity, role, location, and primary actions", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: /Siddharth Ghode/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/DevOps & Software Engineer/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Pune, India/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Open to DevOps & SWE roles/i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole("link", { name: /Download Resume/i })
    ).toHaveAttribute("download", "Siddharth_Ghode_Resume.pdf");
    expect(document.querySelector("canvas.particle-rays")).toBeInTheDocument();
  });

  test("renders all 7 engineering projects and supports category filtering", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", {
        name: /University Library Management & Recommendation Platform/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /CloudNotify — Multi-Tenant Notification Delivery Platform/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /FileVault — Personal Cloud Storage Platform/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /InfraWatch — URL Shortener & Monitoring Platform/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /PortPilot — Linux Port and Process Management CLI/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /PortfolioHub — Full-Stack Portfolio Management Platform/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Kubepulse/i })
    ).toBeInTheDocument();

    const filterGroup = within(
      screen.getByRole("group", { name: /Filter projects by domain/i })
    );
    fireEvent.click(filterGroup.getByRole("button", { name: "Cloud & DevOps" }));
    expect(
      screen.getByRole("heading", {
        name: /CloudNotify — Multi-Tenant Notification Delivery Platform/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /PortPilot/i })
    ).not.toBeInTheDocument();

    fireEvent.click(filterGroup.getByRole("button", { name: "Systems & CLI" }));
    expect(
      screen.getByRole("heading", {
        name: /PortPilot — Linux Port and Process Management CLI/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /Kubepulse/i })
    ).not.toBeInTheDocument();
  });

  test("renders Engineering Approach and all 9 Stitch Technical Skills categories", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: /Engineering Approach & Mental Models/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Programming Languages" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Backend Engineering" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Frontend Development" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Databases, Storage & Caching" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "DevOps & Deployment" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Testing & API Tooling" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Systems & Linux Utilities" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "ML & Data Engineering" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Core Engineering Concepts" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Security & DevSecOps" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /Security Posture & DevSecOps Stack/i,
      })
    ).toBeInTheDocument();
  });

  test("navigates to dedicated project case study page with all sections", () => {
    render(<App />);
    expect(
      screen.getByRole("link", { name: /Live Demo/i })
    ).toHaveAttribute("href", "https://library-recommondation.duckdns.org/");
    expect(screen.getByText("demo_student")).toBeInTheDocument();

    const caseStudyLinks = screen.getAllByRole("link", {
      name: /Read Case Study/i,
    });
    fireEvent.click(caseStudyLinks[0]);

    expect(
      screen.getByRole("heading", { name: /1\. Project Overview/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /4\. System Architecture/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /8\. Database & State Design/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /10\. Testing and Quality Assurance/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: "https://library-recommondation.duckdns.org/",
      })
    ).toHaveAttribute("href", "https://library-recommondation.duckdns.org/");
    expect(screen.getByText("demo_student")).toBeInTheDocument();
    expect(screen.getByText("DemoStudent@123")).toBeInTheDocument();
    expect(screen.getByText("demo.student@library.local")).toBeInTheDocument();
    expect(screen.getByText("STU-DEMO-001")).toBeInTheDocument();
    expect(screen.getByText("computer science (Year 2)")).toBeInTheDocument();
    expect(screen.getByText("approved")).toBeInTheDocument();
  });

  test("renders resume and contact routes cleanly", () => {
    window.history.pushState({}, "", "/resume");
    render(<App />);
    expect(
      screen.getByRole("heading", { name: /Resume/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Download PDF/i })
    ).toHaveAttribute("download", "Siddharth_Ghode_Resume.pdf");

    window.history.pushState({}, "", "/contact");
    render(<App />);
    expect(
      screen.getByRole("heading", { name: /Contact/i })
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/siddharthghode59911@gmail\.com/i).length
    ).toBeGreaterThan(0);
    expect(document.querySelector("canvas.particle-rays")).toBeInTheDocument();
  });

  test("renders global ParticleRays background across standalone pages", () => {
    ["/projects", "/engineering", "/about"].forEach((route) => {
      window.history.pushState({}, "", route);
      const { unmount } = render(<App />);
      expect(document.querySelector("canvas.particle-rays")).toBeInTheDocument();
      unmount();
    });
  });
});
