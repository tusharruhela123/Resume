
import React from "react";
import { motion } from "framer-motion";

import {
  ExternalLink,
  Code2,
  ArrowUpRight,
  Sparkles
} from "lucide-react";

import projects from "../data/projects.js";

import "./ProjectsSection.css";

const ProjectsSection = () => {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* Section Heading */}
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="projects-subtitle">
            MY RECENT WORK
          </span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            A collection of projects where I apply my
            development skills and turn ideas into
            practical digital experiences.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="projects-grid">

          {projects.map((project, index) => {
            const ProjectIcon = project.icon;

            return (
              <motion.article
                className={`project-card ${project.className}`}
                key={project.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.2
                }}
                whileHover={{ y: -8 }}
              >

                {/* Project Visual */}
                <div className="project-visual">

                  <div className="project-visual-glow"></div>

                  <div className="project-window">

                    <div className="project-window-top">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>

                    <div className="project-visual-icon">
                      <ProjectIcon
                        size={65}
                        strokeWidth={1.3}
                      />
                    </div>

                    <span className="project-visual-label">
                      {project.category}
                    </span>

                  </div>

                  <span className="project-number">
                    {project.number}
                  </span>

                </div>

                {/* Project Information */}
                <div className="project-content">

                  <div className="project-category">
                    <Sparkles size={14} />
                    {project.category}
                  </div>

                  <h3>{project.title}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="project-technologies">

                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}

                  </div>

                  {/* Project Status */}
                  <div className="project-status">
                    <span className="project-status-dot"></span>
                    {project.status}
                  </div>

                  {/* Project Links */}
                  <div className="project-actions">

                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-live-btn"
                      >
                        Live Demo
                        <ExternalLink size={16} />
                      </a>
                    )}

                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-github-btn"
                      >
                        <Code2 size={16} />
                        Source Code
                        <ArrowUpRight size={16} />
                      </a>
                    )}

                  </div>

                </div>

              </motion.article>
            );
          })}

        </div>

        {/* Bottom Message */}
        <motion.div
          className="projects-bottom"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <Code2 size={25} />

          <h3>
            More Projects Coming <span>Soon...</span>
          </h3>

          <p>
            I am continuously learning and building new
            projects to improve my development skills.
          </p>

        </motion.div>

      </div>
    </section>
  );
};

export default ProjectsSection;
