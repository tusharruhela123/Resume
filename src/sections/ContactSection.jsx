
import React, { useState } from "react";
import { motion } from "framer-motion";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  CheckCircle2
} from "lucide-react";

import "./ContactSection.css";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const { name, email, subject, message } = formData;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const recipient = "your-email@gmail.com";

    const mailtoLink =
      `mailto:${recipient}` +
      `?subject=${encodeURIComponent(subject || "Portfolio Contact")}` +
      `&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      )}`;

    window.location.href = mailtoLink;
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Me",
      value: "ruhelatushar79@gmail.com",
      link: "mailto:ruhelatushar79@gmail.com"
    },
    {
      icon: Phone,
      title: "Call Me",
      value: "+91 8755185096",
      link: "tel:+918755185096"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Bulandshahr, Uttar Pradesh, India",
      link: null
    }
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* Heading */}
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-subtitle">
            <MessageCircle size={16} />
            GET IN TOUCH
          </span>

          <h2>
            Let's Work <span>Together</span>
          </h2>

          <p>
            Have a project, an opportunity, or just want to say hello?
            Feel free to contact me.
          </p>
        </motion.div>

        <div className="contact-wrapper">

          {/* Left Side */}
          <motion.div
            className="contact-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Let's talk about your project</h3>

            <p className="contact-description">
              I'm always interested in learning about new projects,
              collaborating with people, and exploring opportunities
              in web development.
            </p>

            {/* Contact Information */}
            <div className="contact-info-list">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div className="contact-info-item" key={index}>
                    <div className="contact-info-icon">
                      <Icon size={21} />
                    </div>

                    <div>
                      <span>{item.title}</span>

                      {item.link ? (
                        <a href={item.link}>{item.value}</a>
                      ) : (
                        <p>{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="contact-socials">
              <span>Connect With Me</span>

              <div className="contact-social-links">

                <a
                  href="https://github.com/tusharruhela123"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  GH
                </a>

                <a
                  href="https://www.linkedin.com/in/tushar-ruhela-686292395?"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  in
                </a>

                <a
                  href="mailto:ruhelatushar79@gmail.com"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>

              </div>
            </div>
          </motion.div>

          {/* Right Side Form */}
          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Send Me a Message</h3>

            <p>I'll get back to you as soon as possible.</p>

            <form onSubmit={handleSubmit}>

              <div className="contact-input-row">

                <div className="contact-field">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label>Your Email *</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="contact-field">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field">
                <label>Your Message *</label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {error && (
                <p className="contact-error">{error}</p>
              )}

              <button type="submit" className="contact-submit-btn">
                Send Message
                <Send size={17} />
              </button>

            </form>
          </motion.div>

        </div>

        {/* Bottom Text */}
        <motion.div
          className="contact-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <CheckCircle2 size={18} />
          <span>
            Open to exciting opportunities and collaborations.
          </span>
        </motion.div>

      </div>
    </section>
  );
};

export default ContactSection;
