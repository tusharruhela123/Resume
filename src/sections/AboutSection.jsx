
import React from "react";
import { motion } from "framer-motion";
import {
  UserRound,
  GraduationCap,
  Code2,
  Laptop,
  ArrowUpRight,
  Sparkles,
  BriefcaseBusiness
} from "lucide-react";

import SectionTitle from "../components/SectionTitle.jsx";
import MagneticButton from "../components/MagneticButton.jsx";

import "./AboutSection.css";

const AboutSection = () => {
  const highlights = [
    {
      icon: <GraduationCap size={23} />,
      title: "Education",
      description: "BCA Graduate"
    },
    {
      icon: <Code2 size={23} />,
      title: "Development",
      description: "React & Full Stack"
    },
    {
      icon: <Laptop size={23} />,
      title: "Technology",
      description: "Modern Web Technologies"
    },
    {
      icon: <BriefcaseBusiness size={23} />,
      title: "Career Goal",
      description: "Full Stack Developer"
    }
  ];

  const technologies = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
    "Node.js",
    "Express.js",
    "MongoDB"
  ];

  return (
    <section className="about-section" id="about">

      {/* Background Effects */}
      <div className="about-glow about-glow-one"></div>
      <div className="about-glow about-glow-two"></div>

      <div className="about-container">

        {/* Section Heading */}
        <SectionTitle
          subtitle="GET TO KNOW ME"
          title="About"
          highlight="Me"
          description="A little introduction about my journey, passion and what I love creating."
        />

        <div className="about-content">

          {/* LEFT SIDE */}
          <motion.div
            className="about-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >

            <div className="about-image-card">

              <div className="about-image-decoration"></div>

              <div className="about-avatar">
                <UserRound size={90} strokeWidth={1.2} />
                <span>TR</span>
              </div>

              <div className="about-image-caption">
                <Sparkles size={18} />
                <span>Passionate Developer</span>
              </div>

            </div>

            {/* Floating Experience Card */}
            <motion.div
              className="about-floating-card"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Code2 size={20} />
              <span>Turning Ideas Into Reality</span>
            </motion.div>

          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            className="about-right"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >

            <span className="about-small-heading">
              <span className="about-heading-line"></span>
              WHO I AM
            </span>

            <h2 className="about-main-title">
              Hello! I'm <span>Tushar Ruhela</span>
            </h2>

            <p className="about-paragraph">
              I am a passionate web developer with a strong interest
              in creating modern, responsive and user-friendly
              websites. I enjoy learning new technologies and
              transforming creative ideas into meaningful digital
              experiences.
            </p>

            <p className="about-paragraph">
              I have completed my BCA from CCS University and
              I am pursuing MCA from Manipal University Jaipur.
              I have also completed a Python Full Stack Web
              Development course from Ducat Institute.
            </p>

            <p className="about-paragraph">
              My current focus is on React.js and the MERN stack.
              I continuously work on improving my coding skills
              by building practical projects and exploring
              modern web technologies.
            </p>

            {/* Highlights */}
            <div className="about-highlights">

              {highlights.map((item, index) => (
                <motion.div
                  className="about-highlight-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1
                  }}
                >
                  <div className="highlight-icon">
                    {item.icon}
                  </div>

                  <div className="highlight-info">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </motion.div>
              ))}

            </div>

            {/* Technologies */}
            <div className="about-tech">
              <h3>Technologies I Work With</h3>

              <div className="about-tech-list">
                {technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            {/* Button */}
            <div className="about-button">
              <MagneticButton
                href="#projects"
                onClick={(e) => {
                  e?.preventDefault?.();
                  document.getElementById("projects")?.scrollIntoView({
                    behavior: "smooth"
                  });
                }}
                className="about-project-button"
              >
                Explore My Projects
                <ArrowUpRight size={18} />
              </MagneticButton>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
