import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import Projects from "./components/Projects/Projects";
import ProjectDetail from "./components/Projects/ProjectDetail";
import EngineeringSection from "./components/Engineering/EngineeringSection";
import About from "./components/About/About";
import ContactSection from "./components/Contact/ContactSection";
import Resume from "./components/Resume/ResumeNew";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import FluxLines from "./components/FluxLines/FluxLines";

function App() {
  return (
    <Router>
      <div className="relative bg-surface-canvas text-text-primary antialiased selection:bg-accent-tint selection:text-primary min-h-screen flex flex-col">
        <div
          className="pointer-events-none fixed inset-0 z-0"
          aria-hidden="true"
        >
          <FluxLines
            colors={["#5b3bbe", "#7456d8", "#9076e8"]}
            glow={1.6}
            rimWidth={0.2}
            lineWidth={1}
            flowDirection="down"
            mouseInteraction
            clickSwirl
            speed={0.45}
            scale={1.6}
            turbulence={1}
            fluidity={0.1}
            sharpness={2.5}
            shimmer={1.5}
            mouseStrength={1}
            mouseRadius={0.35}
            opacity={0.28}
            intro
            lightMode
            transparent
          />
        </div>
        <Navbar />
        <ScrollToTop />
        <main className="relative z-10 w-full pt-16 flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects standalone />} />
            <Route path="/project" element={<Projects standalone />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route
              path="/engineering"
              element={<EngineeringSection standalone />}
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactSection standalone />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
