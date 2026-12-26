
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2 } from "lucide-react";
import "./Preloader.css";

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentProgress = 0;

    const interval = setInterval(() => {
      currentProgress += 2;

      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);

        setTimeout(() => {
          onComplete();
        }, 500);
      }

      setProgress(currentProgress);
    }, 25);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="preloader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.8 }}
      >
        <div className="preloader-content">

          {/* Logo */}
          <motion.div
            className="preloader-logo"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <Code2 size={42} />
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            TUSHAR<span>.</span>
          </motion.h1>

          <p className="preloader-text">
            Creative Developer & Designer
          </p>

          {/* Progress Bar */}
          <div className="progress-container">
            <motion.div
              className="progress-bar"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>

          {/* Percentage */}
          <div className="preloader-bottom">
            <span>LOADING PORTFOLIO</span>
            <span>{progress}%</span>
          </div>

        </div>

        {/* Background Decoration */}
        <div className="preloader-glow glow-one"></div>
        <div className="preloader-glow glow-two"></div>

      </motion.div>
    </AnimatePresence>
  );
};

export default Preloader;
