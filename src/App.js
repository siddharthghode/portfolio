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
import ParticleRays from "./components/ParticleRays/ParticleRays";

function App() {
  return (
    <Router>
      <div className="relative ambient-mesh text-slate-900 antialiased selection:bg-violet-100 selection:text-violet-800 min-h-screen flex flex-col">
        <div
          className="pointer-events-none fixed inset-0 z-0 opacity-65"
          aria-hidden="true"
        >
          <ParticleRays
            color="#6366f1"
            particleColor="#06b6d4"
            intensity={0.42}
            spread={1.35}
            length={1.15}
            originX={0.5}
            angle={0}
            rayCount={14}
            particleCount={6500}
            particleSize={1.05}
            speed={0.55}
            sparkle={0.9}
            hoverRadius={0.18}
            rippleStrength={0.75}
            rippleSpeed={0.95}
            intro
            introDuration={1.4}
            lightMode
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
