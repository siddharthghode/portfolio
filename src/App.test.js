import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

jest.mock("react-pdf", () => ({
  Document: ({ children }) => <div data-testid="pdf-doc">{children}</div>,
  Page: () => <div data-testid="pdf-page" />,
  pdfjs: { version: "2.12.313", GlobalWorkerOptions: { workerSrc: "" } },
}));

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
    expect(screen.getAllByText(/Software Engineer/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Pune, India/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Open to opportunities/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Download Resume/i })
    ).toHaveAttribute("download", "Siddharth_Ghode_Resume.pdf");
  });

  test("renders all 4 engineering projects and supports category filtering", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", {
        name: /University Library Management & Recommendation Platform/i,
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

    expect(
      screen.getByAltText(/Library Management System and Book Recommendation Platform/i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/PortPilot Linux CLI inspection/i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/PortfolioHub active device sessions/i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/Kubepulse Kubernetes deployment suite/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Systems & CLI" }));
    expect(
      screen.getByRole("heading", {
        name: /PortPilot — Linux Port and Process Management CLI/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /Kubepulse/i })
    ).not.toBeInTheDocument();
  });

  test("renders Engineering Approach and Technical Skills categories", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: /Engineering Approach/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Backend" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Databases" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Systems" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Infrastructure" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Frontend" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Testing" })
    ).toBeInTheDocument();
  });

  test("navigates to dedicated project case study page with all sections", () => {
    render(<App />);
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
  });
});
