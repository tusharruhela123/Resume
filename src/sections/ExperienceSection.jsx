
import React from "react";
import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Rocket,
  CalendarDays,
  MapPin,
  ExternalLink,
  Sparkles
} from "lucide-react";

import "./ExperienceSection.css";

const experiences = [
  {
    type: "PROJECT EXPERIENCE",
    title: "Grocery E-Commerce Website",
    organization: "Personal Development Project",
    duration: "Personal Project",
    location: "Self Learning",
    icon: Code2,
    description:
      "Developing a grocery e-commerce website with a focus on modern frontend development and user-friendly shopping experiences.",
    technologies: ["React.js", "JavaScript", "CSS", "Node.js", "MongoDB"],
    status: "Project Development"
  },
  {
    type: "PROJECT EXPERIENCE",
    title: "Radha Krishan Gokul Mandir Website",
    organization: "Personal Development Project",
    duration: "Personal Project",
    location: "Kakore, Bulandshahr",
    icon: Rocket,
    description:
      "Built a responsive temple website to present temple information, darshan timings, events, gallery and other useful details.",
    technologies: ["React.js", "Vite", "CSS", "Git", "GitHub"],
    status: "Project Development"
  },
  {
    type: "PROFESSIONAL TRAINING",
    title: "Python Full Stack Web Development",
    organization: "Ducat Institute",
    duration: "Training Program",
    location: "Ducat Institute",
    icon: GraduationCap,
    description:
      "Completed professional training focused on Python Full Stack Web Development and modern web development concepts.",
    technologies: ["Python", "HTML", "CSS", "JavaScript"],
    status: "Training Completed"
  }
];

const ExperienceSection = () => {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        {/* Heading */}
        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="experience-subtitle">
            MY JOURNEY SO FAR
          </span>

          <h2>
            Experience & <span>Projects</span>
          </h2>

          <p>
            My practical development experience, projects
            and professional learning journey.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="experience-timeline">

          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="experience-card"
                key={item.title}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15
                }}
              >
                <div className="experience-icon">
                  <Icon size={25} />
                </div>

                <div className="experience-content">

                  <div className="experience-top">
                    <span className="experience-type">
                      {item.type}
                    </span>

                    <span className="experience-duration">
                      <CalendarDays size={14} />
                      {item.duration}
                    </span>
                  </div>

                  <h3>{item.title}</h3>

                  <h4>{item.organization}</h4>

                  <div className="experience-location">
                    <MapPin size={15} />
                    {item.location}
                  </div>

                  <p className="experience-description">
                    {item.description}
                  </p>

                  <div className="experience-technologies">
                    {item.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="experience-status">
                    <span className="experience-status-dot"></span>
                    {item.status}
                  </div>

                </div>
              </motion.div>
            );
          })}

        </div>

        {/* Fresher Highlight */}
        <motion.div
          className="experience-highlight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="experience-highlight-icon">
            <Sparkles size={27} />
          </div>

          <div>
            <span>OPEN TO OPPORTUNITIES</span>

            <h3>
              Ready to Start My
              <strong> Professional Journey.</strong>
            </h3>

            <p>
              I am looking for an opportunity where I can apply
              my skills, learn from experienced developers and
              contribute to real-world projects.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ExperienceSection;
