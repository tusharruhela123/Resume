
import React from "react";
import { motion } from "framer-motion";
import {
  Target,
  Code2,
  Rocket,
  Lightbulb,
  ArrowUpRight
} from "lucide-react";

import "./CareerObjectives.css";

const objectives = [
  {
    icon: Code2,
    number: "01",
    title: "Become a Full Stack Developer",
    description:
      "My goal is to become a skilled Full Stack Developer by mastering React, Node.js, Express.js and MongoDB.",
    tags: ["React", "Node.js", "MongoDB"]
  },
  {
    icon: Rocket,
    number: "02",
    title: "Build Real-World Projects",
    description:
      "I want to create useful, scalable and user-friendly web applications that solve real-world problems.",
    tags: ["Web Apps", "Projects", "Problem Solving"]
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Continuous Learning",
    description:
      "I believe in continuous learning and improving my technical skills by exploring modern technologies.",
    tags: ["Learning", "Innovation", "Technology"]
  },
  {
    icon: Target,
    number: "04",
    title: "Grow as a Developer",
    description:
      "My aim is to gain professional experience, work with talented teams and contribute to meaningful projects.",
    tags: ["Experience", "Teamwork", "Growth"]
  }
];

const CareerObjectives = () => {
  return (
    <section className="career-section" id="career">

      <div className="career-container">

        {/* Section Heading */}
        <motion.div
          className="career-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="career-subtitle">
            MY FUTURE VISION
          </span>

          <h2>
            Career <span>Objectives</span>
          </h2>

          <p>
            My professional goals, ambitions and the direction
            in which I want to grow as a developer.
          </p>
        </motion.div>

        {/* Objective Cards */}
        <div className="career-grid">

          {objectives.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="career-card"
                key={item.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15
                }}
                whileHover={{ y: -8 }}
              >
                <div className="career-card-top">
                  <div className="career-icon">
                    <Icon size={25} />
                  </div>

                  <span className="career-number">
                    {item.number}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="career-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="career-card-arrow">
                  <ArrowUpRight size={20} />
                </div>
              </motion.div>
            );
          })}

        </div>

        {/* Bottom Statement */}
        <motion.div
          className="career-bottom"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span>MY MISSION</span>

          <h3>
            Turning Ideas Into
            <span> Digital Experiences.</span>
          </h3>

          <p>
            I am focused on learning, building and growing
            every day to become a better developer.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default CareerObjectives;
