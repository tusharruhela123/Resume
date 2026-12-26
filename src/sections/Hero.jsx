
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Code2,
  Mail
} from "lucide-react";

import MagneticButton from "../components/MagneticButton.jsx";
import "./Hero.css";

const Hero = () => {
  const roles = [
    "Frontend Developer",
    "React Developer",
    "Full Stack Developer",
    "Web Developer"
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  // Developer title change animation
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <section className="hero-section" id="home">

      {/* Background Effects */}
      <div className="hero-bg-glow hero-glow-one"></div>
      <div className="hero-bg-glow hero-glow-two"></div>
      <div className="hero-grid"></div>

      <div className="hero-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <motion.div
            className="hero-available"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="available-dot"></span>
            Available for Opportunities
          </motion.div>

          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            HELLO, I'M
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Tushar
            <span> Ruhela</span>
            <span className="hero-name-dot">.</span>
          </motion.h1>

          <div className="hero-role">
            <span className="role-prefix">I'm a</span>

            <motion.span
              key={roleIndex}
              className="role-text"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              {roles[roleIndex]}
            </motion.span>
          </div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            I am a passionate web developer focused on building
            modern, responsive and user-friendly web applications.
            I enjoy turning creative ideas into real digital
            experiences using modern technologies.
          </motion.p>

          {/* HERO BUTTONS */}
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <MagneticButton
              href="/resume.pdf"
              download="Tushar-Ruhela-Resume.pdf"
            >
              <Download size={18} />
              Download Resume
            </MagneticButton>

            <MagneticButton
              href="mailto:ruhelatushar79@gmail.com"
              className="hero-contact-button"
            >
              <Mail size={18} />
              Contact Me
              <ArrowUpRight size={17} />
            </MagneticButton>
          </motion.div>

          {/* SOCIAL LINKS */}
          <motion.div
            className="hero-socials"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <span>FOLLOW ME</span>

            <a
              href="https://github.com/tusharruhela123"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/tushar-ruhela-686292395?"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight size={14} />
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT PROFILE AREA */}
        <motion.div
          className="hero-image-area"
          initial={{ opacity: 0, scale: 0.7, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="hero-image-ring ring-one"></div>
          <div className="hero-image-ring ring-two"></div>

          <motion.div
            className="hero-profile-card"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="profile-placeholder">
              <Code2 size={75} strokeWidth={1.3} />
              <span>TR</span>
            </div>
          </motion.div>

          <motion.div
            className="floating-card floating-card-top"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Code2 size={18} />
            <span>Creative Coding</span>
          </motion.div>

          <motion.div
            className="floating-card floating-card-bottom"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <span className="floating-status"></span>
            <span>Building Digital Ideas</span>
          </motion.div>
        </motion.div>

      </div>

      {/* SCROLL INDICATOR */}
      <motion.button
        className="hero-scroll"
        onClick={scrollToAbout}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={17} />
      </motion.button>

    </section>
  );
};

export default Hero;
