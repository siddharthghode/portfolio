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
import "./style.css";

function App() {
  return (
    <Router>
      <div className="app-shell">
        <Navbar />
        <ScrollToTop />
        <main className="app-main">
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
