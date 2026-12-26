import React from "react";
import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  CalendarDays,
  Sparkles
} from "lucide-react";

import "./CertificatesSection.css";

const certificates = [
  {
    title: "Python Full Stack Web Developer",
    institute: "Ducat Institute",
    category: "Web Development",
    year: "2024",
    description:
      "Training focused on Python programming and full stack web development concepts, including frontend and backend technologies.",
    icon: Award,
    status: "Completed",
    certificateLink: ""
  }
];

const CertificatesSection = () => {
  return (
    <section className="certificates-section" id="certificates">
      <div className="certificates-container">

        {/* Section Heading */}
        <motion.div
          className="certificates-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="certificates-subtitle">
            <Sparkles size={15} />
            MY ACHIEVEMENTS
          </span>

          <h2>
            Certificates & <span>Achievements</span>
          </h2>

          <p>
            Certifications and training that represent my learning journey
            and technical growth.
          </p>
        </motion.div>

        {/* Certificate Cards */}
        <div className="certificates-grid">
          {certificates.map((certificate, index) => {
            const Icon = certificate.icon;

            return (
              <motion.div
                className="certificate-card"
                key={certificate.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="certificate-top">
                  <div className="certificate-icon">
                    <Icon size={30} />
                  </div>

                  <span className="certificate-status">
                    <CheckCircle2 size={14} />
                    {certificate.status}
                  </span>
                </div>

                <div className="certificate-content">
                  <span className="certificate-category">
                    {certificate.category}
                  </span>

                  <h3>{certificate.title}</h3>

                  <div className="certificate-institute">
                    <GraduationCap size={18} />
                    <span>{certificate.institute}</span>
                  </div>

                  <p>{certificate.description}</p>
                </div>

                <div className="certificate-bottom">
                  <span className="certificate-year">
                    <CalendarDays size={16} />
                    {certificate.year}
                  </span>

                  {certificate.certificateLink && (
                    <a
                      href={certificate.certificateLink}
                      target="_blank"
                      rel="noreferrer"
                      className="certificate-view"
                    >
                      View Certificate
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <motion.div
          className="certificates-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Award size={22} />
          <p>
            Learning never stops. I believe in continuously improving my
            technical skills.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default CertificatesSection;
