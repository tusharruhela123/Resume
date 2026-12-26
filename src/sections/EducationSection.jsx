
import React from "react";
import { motion } from "framer-motion";

import {
  CalendarDays,
  MapPin,
  Sparkles
} from "lucide-react";

// Import Education Data
import {
  educationData,
  certifications
} from "../data/education.js";

import "./EducationSection.css";

const EducationSection = () => {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        {/* Section Heading */}
        <motion.div
          className="education-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="education-subtitle">
            MY ACADEMIC JOURNEY
          </span>

          <h2>
            Education & <span>Certifications</span>
          </h2>

          <p>
            My educational background, professional training
            and continuous learning journey.
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="education-timeline">

          {educationData.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="education-card"
                key={item.title}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -40 : 40
                }}
                whileInView={{
                  opacity: 1,
                  x: 0
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.2
                }}
              >

                {/* Education Icon */}
                <div className="education-card-icon">
                  <Icon size={26} />
                </div>

                {/* Education Content */}
                <div className="education-card-content">

                  <div className="education-card-top">

                    <span className="education-type">
                      {item.type}
                    </span>

                    <span className="education-year">
                      <CalendarDays size={15} />
                      {item.year}
                    </span>

                  </div>

                  <h3>{item.title}</h3>

                  <h4>{item.institute}</h4>

                  <div className="education-location">
                    <MapPin size={15} />
                    {item.location}
                  </div>

                  <p>{item.description}</p>

                  <div className="education-card-bottom">

                    <span className="education-status">
                      {item.status}
                    </span>

                    <span className="education-score">
                      {item.score}
                    </span>

                  </div>

                </div>
              </motion.div>
            );
          })}

        </div>

        {/* Certification Heading */}
        <motion.div
          className="certification-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <span>PROFESSIONAL TRAINING</span>

          <h3>
            My <strong>Certifications</strong>
          </h3>

        </motion.div>

        {/* Certification Cards */}
        <div className="certification-grid">

          {certifications.map((certificate, index) => {
            const Icon = certificate.icon;

            return (
              <motion.div
                className="certification-card"
                key={certificate.title}
                initial={{
                  opacity: 0,
                  y: 35
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15
                }}
                whileHover={{ y: -7 }}
              >

                <div className="certification-icon">
                  <Icon size={27} />
                </div>

                <div className="certification-content">

                  <span className="certificate-label">
                    <Sparkles size={13} />
                    CERTIFICATE
                  </span>

                  <h4>{certificate.title}</h4>

                  <h5>{certificate.institute}</h5>

                  <p>{certificate.description}</p>

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* Bottom Message */}
        <motion.div
          className="education-bottom"
          initial={{
            opacity: 0,
            y: 25
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <Sparkles size={20} />

          <p>
            Learning never stops. I believe in continuously
            improving my skills and exploring new technologies.
          </p>

        </motion.div>

      </div>
    </section>
  );
};

export default EducationSection;
