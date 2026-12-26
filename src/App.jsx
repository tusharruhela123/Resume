
import React, { useState, useCallback } from "react";

// Components
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Preloader from "./components/Preloader.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import SectionTitle from "./components/SectionTitle.jsx";
import MagneticButton from "./components/MagneticButton.jsx";
import ScrollToTopButton from "./components/ScrollToTopButton.jsx";


import CareerObjectives from "./sections/CareerObjectives.jsx";

// Sections
import Hero from "./sections/Hero.jsx";
import AboutSection from "./sections/AboutSection.jsx";

// CSS
import "./App.css";
import EducationSection from "./sections/EducationSection.jsx";
import SkillsSection from "./sections/SkillsSection.jsx";
import ExperienceSection from "./sections/ExperienceSection.jsx";
import ProjectsSection from "./sections/ProjectsSection.jsx";
import CertificatesSection from "./sections/CertificatesSection.jsx";
import ContactSection from "./sections/ContactSection.jsx";

const App = () => {
  const [loading, setLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      <CustomCursor />

      {loading ? (
        <Preloader onComplete={handlePreloaderComplete} />
      ) : (
        <>
          <Navbar />

          <main>
            {/* Home Section */}
            <Hero />

            {/* About Section */}
            <AboutSection />

            {/* CareerObjectives  section*/}
            <CareerObjectives />

            {/* Skills Section */}
            <SkillsSection/>

            {/* Projects Section */}
             <ProjectsSection/>

            {/* Education Section */}
                <EducationSection />

            {/* Experiance Section */}
            <ExperienceSection/>    

            {/*Certificates Section */}
                <CertificatesSection/>

            {/* Contact Section */}
            <ContactSection/>
          </main>

          {/* Footer */}
          <Footer />

          {/* Scroll To Top */}
          <ScrollToTopButton />
        </>
      )}
    </>
  );
};

export default App;
