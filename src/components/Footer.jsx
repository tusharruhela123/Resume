
import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  ArrowUp,
  Heart,
  Code2
} from "lucide-react";

import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" }
  ];

  const socialLinks = [
    { icon: "GH", link: "https://github.com/tusharruhela123", label: "GitHub" },
    { icon: "in", link: "https://www.linkedin.com/in/tushar-ruhela-686292395?", label: "LinkedIn" },
    { icon: "IG", link: "https://instagram.com/anmolrajput2005/", label: "Instagram" }
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer">
      <div className="footer-glow"></div>

      <div className="footer-container">

        <div className="footer-main">

          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <a href="#home" className="footer-logo">
              <span className="footer-logo-icon">
                <Code2 size={25} />
              </span>
              TUSHAR<span>.</span>
            </a>

            <p>
              Building modern, responsive and creative
              digital experiences with passion and code.
            </p>

            <div className="footer-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="social-icon"
                >
                  {social.icon}
                </a>
              ))}

              <a
                href="mailto:ruhelatushar79@gmail.com"
                className="social-icon"
                aria-label="Email"
              >
                <Mail size={19} />
              </a>
            </div>
          </motion.div>

          <div className="footer-links">
            <h3>Quick Links</h3>

            {quickLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="footer-contact">
            <h3>Let's Connect</h3>

            <p>
              Have a project or opportunity in mind?
              Let's work together.
            </p>

            <a
              href="mailto:ruhelatushar79@gmail.com"
              className="footer-email"
            >
              <Mail size={17} />
              ruhelatushar79@gmail.com
            </a>

            <button
              className="back-top-btn"
              onClick={scrollToTop}
            >
              Back to Top
              <ArrowUp size={17} />
            </button>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Tushar Ruhela. All Rights Reserved.
          </p>

          <p className="footer-made">
            Made with <Heart size={15} fill="currentColor" />
            by Tushar
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
