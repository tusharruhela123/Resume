
import React from "react";
import { motion } from "framer-motion";
import "./SectionTitle.css";

const SectionTitle = ({
  subtitle = "GET TO KNOW ME",
  title,
  highlight,
  description,
  align = "center"
}) => {
  return (
    <motion.div
      className={`section-title section-title-${align}`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <span className="section-subtitle">
        <span className="subtitle-line"></span>
        {subtitle}
        <span className="subtitle-line"></span>
      </span>

      <h2 className="section-heading">
        {title} <span>{highlight}</span>
      </h2>

      {description && (
        <p className="section-description">
          {description}
        </p>
      )}

      <div className="section-title-underline"></div>
    </motion.div>
  );
};

export default SectionTitle;
