import React from "react";
import Hero from "../Hero";
import Projects from "../Projects/Projects";
import EngineeringSection from "../Engineering/EngineeringSection";
import SkillsSection from "../Skills/SkillsSection";
import { AboutSection } from "../About/About";
import ContactSection from "../Contact/ContactSection";

function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <EngineeringSection />
      <SkillsSection />
      <AboutSection showCalendar={false} />
      <ContactSection />
    </>
  );
}

export default Home;
