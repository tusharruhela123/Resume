
import React from "react";
import { motion } from "framer-motion";

import {
  Code2,
  Palette,
  Server,
  Database,
  Terminal,
  Braces,
  Globe,
  Layers,
  Cpu,
  GitBranch,
  Monitor
} from "lucide-react";

import skillCategories from "../data/skills.js";
import "./SkillsSection.css";

// Category Icons
const categoryIcons = {
  "Frontend Development": Monitor,
  "Backend Development": Server,
  "Programming & Tools": Cpu,
  "Computer Fundamentals": Monitor
};

// Skill Icons
const skillIcons = {
  HTML5: Globe,
  CSS3: Palette,
  JavaScript: Braces,
  "React.js": Layers,
  "Node.js": Terminal,
  "Express.js": Code2,
  MongoDB: Database,
  Python: Code2,
  Git: GitBranch,
  GitHub: Code2,
  "VS Code": Monitor
};

const SkillsSection = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        {/* Section Heading */}
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="skills-subtitle">
            MY TECHNICAL EXPERTISE
          </span>

          <h2>
            Skills & <span>Technologies</span>
          </h2>

          <p>
            Technologies and tools I use to develop modern,
            responsive and user-friendly web applications.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="skills-grid">

          {skillCategories.map((category, categoryIndex) => {
            const CategoryIcon =
              categoryIcons[category.title] || Code2;

            return (
              <motion.div
                className="skill-category-card"
                key={category.title}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: categoryIndex * 0.15
                }}
              >

                <div className="skill-category-heading">

                  <div className="skill-category-icon">
                    <CategoryIcon size={24} />
                  </div>

                  <div>
                    <h3>{category.title}</h3>
                    <p>{category.subtitle}</p>
                  </div>

                </div>

                <div className="skill-list">

                  {category.skills.map((skill, skillIndex) => {
                    const SkillIcon =
                      skillIcons[skill.name] || Code2;

                    return (
                      <div
                        className="skill-item"
                        key={`${category.title}-${skill.name}`}
                      >

                        <div className="skill-info">

                          <div className="skill-name">
                            <SkillIcon size={17} />
                            <span>{skill.name}</span>
                          </div>

                          <span className="skill-level">
                            {skill.level}%
                          </span>

                        </div>

                        <div className="skill-progress">

                          <motion.div
                            className="skill-progress-fill"
                            initial={{ width: 0 }}
                            whileInView={{
                              width: `${skill.level}%`
                            }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1.2,
                              delay: skillIndex * 0.12,
                              ease: "easeOut"
                            }}
                          />

                        </div>

                      </div>
                    );
                  })}

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* Bottom Highlight */}
        <motion.div
          className="skills-bottom"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <div className="skills-bottom-icon">
            <Code2 size={28} />
          </div>

          <div>
            <h3>Always Learning, Always Growing</h3>

            <p>
              I continuously practice coding and explore new
              technologies to improve my development skills.
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default SkillsSection;
