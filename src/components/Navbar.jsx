
// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// import {
//   Menu,
//   X,
//   Download,
//   ArrowUpRight,
//   Code2
// } from "lucide-react";

// import "./Navbar.css";

// const navLinks = [
//   { name: "Home", id: "home" },
//   { name: "About", id: "about" },
//   { name: "Career", id: "career" },
//   { name: "Skills", id: "skills" },
//   { name: "Projects", id: "projects" },
//   { name: "Education", id: "education" },
//   { name: "Experience", id: "experience" },
//   { name: "Certificates", id: "certificates" },
//   { name: "Contact", id: "contact" }
// ];

// const Navbar = () => {
//   const [activeLink, setActiveLink] = useState("home");
//   const [menuOpen, setMenuOpen] = useState(false);

//   // Navigation Function
//   const handleNavigation = (id) => {
//     setActiveLink(id);
//     setMenuOpen(false);

//     setTimeout(() => {
//       const section = document.getElementById(id);

//       if (section) {
//         const navbarHeight = document.querySelector(".navbar")?.offsetHeight || 80;

//         const sectionPosition =
//           section.getBoundingClientRect().top +
//           window.scrollY -
//           navbarHeight;

//         window.scrollTo({
//           top: sectionPosition,
//           behavior: "smooth"
//         });
//       } else {
//         console.warn(`Section not found: ${id}`);
//       }
//     }, 350);
//   };

//   return (
//     <motion.header
//       className="navbar"
//       initial={{ y: -100, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.8, ease: "easeOut" }}
//     >
//       <div className="nav-container">

//         {/* Logo */}
//         <a
//           href="#home"
//           className="nav-logo"
//           onClick={(e) => {
//             e.preventDefault();
//             handleNavigation("home");
//           }}
//         >
//           <span className="logo-icon">
//             <Code2 size={24} />
//           </span>

//           <span>
//             TUSHAR RUHELA<span className="logo-dot">.</span>
//           </span>
//         </a>

//         {/* Desktop Navigation */}
//         <nav className="nav-links">
//           {navLinks.map((link) => (
//             <button
//               key={link.id}
//               type="button"
//               className={`nav-link ${
//                 activeLink === link.id ? "active" : ""
//               }`}
//               onClick={() => handleNavigation(link.id)}
//             >
//               {link.name}

//               {activeLink === link.id && (
//                 <motion.span
//                   className="active-line"
//                   layoutId="activeLine"
//                   transition={{
//                     type: "spring",
//                     stiffness: 350,
//                     damping: 30
//                   }}
//                 />
//               )}
//             </button>
//           ))}
//         </nav>

//         {/* Desktop Resume Button */}
//         <a
//           href="/resume.pdf"
//           download
//           className="nav-resume-btn"
//         >
//           <Download size={16} />
//           <span>Resume</span>
//           <ArrowUpRight size={15} />
//         </a>

//         {/* Mobile Menu Button */}
//         <button
//           type="button"
//           className="menu-toggle"
//           onClick={() => setMenuOpen((prev) => !prev)}
//           aria-label="Toggle navigation menu"
//           aria-expanded={menuOpen}
//         >
//           {menuOpen ? (
//             <X size={25} />
//           ) : (
//             <Menu size={25} />
//           )}
//         </button>

//       </div>

//       {/* Mobile Navigation */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             className="mobile-menu"
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             transition={{ duration: 0.3 }}
//           >

//             {navLinks.map((link) => (
//               <button
//                 type="button"
//                 key={link.id}
//                 className={`mobile-link ${
//                   activeLink === link.id ? "active" : ""
//                 }`}
//                 onClick={() => handleNavigation(link.id)}
//               >
//                 <span>{link.name}</span>
//                 <ArrowUpRight size={16} />
//               </button>
//             ))}

//             <a
//               href="/resume.pdf"
//               download
//               className="mobile-resume-btn"
//               onClick={() => setMenuOpen(false)}
//             >
//               <Download size={17} />
//               Download Resume
//             </a>

//           </motion.div>
//         )}
//       </AnimatePresence>

//     </motion.header>
//   );
// };

// export default Navbar;









import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Menu,
  X,
  Download,
  ArrowUpRight,
  Code2
} from "lucide-react";

import "./Navbar.css";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Career", id: "career" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Education", id: "education" },
  { name: "Experience", id: "experience" },
  { name: "Certificates", id: "certificates" },
  { name: "Contact", id: "contact" }
];

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  // Automatically Detect Active Section While Scrolling
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleSections.length > 0) {
          setActiveLink(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-25% 0px -65% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  // Smooth Navigation Function
  const handleNavigation = (id) => {
    setActiveLink(id);
    setMenuOpen(false);

    setTimeout(() => {
      const section = document.getElementById(id);

      if (section) {
        const navbarHeight =
          document.querySelector(".navbar")?.offsetHeight || 80;

        const sectionPosition =
          section.getBoundingClientRect().top +
          window.scrollY -
          navbarHeight;

        window.scrollTo({
          top: sectionPosition,
          behavior: "smooth"
        });
      } else {
        console.warn(`Section not found: ${id}`);
      }
    }, 350);
  };

  return (
    <motion.header
      className="navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="nav-container">

        {/* Logo */}
        <a
          href="#home"
          className="nav-logo"
          onClick={(e) => {
            e.preventDefault();
            handleNavigation("home");
          }}
        >
          <span className="logo-icon">
            <Code2 size={24} />
          </span>

          <span>
            TUSHAR RUHELA<span className="logo-dot">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="nav-links">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`nav-link ${activeLink === link.id ? "active" : ""
                }`}
              onClick={() => handleNavigation(link.id)}
            >
              {link.name}

              {activeLink === link.id && (
                <motion.span
                  className="active-line"
                  layoutId="activeLine"
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30
                  }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop Resume Button */}
        <a
          href="/resume.pdf"
          download
          className="nav-resume-btn"
        >
          <Download size={16} />
          <span>Resume</span>
          <ArrowUpRight size={15} />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                className={`mobile-link ${activeLink === link.id ? "active" : ""
                  }`}
                onClick={() => handleNavigation(link.id)}
              >
                <span>{link.name}</span>
                <ArrowUpRight size={16} />
              </button>
            ))}

            <a
              href="/resume.pdf"
              download="Tushar-Ruhela-Resume.pdf"
              className="nav-resume-btn"
            >
              <Download size={16} />
              <span>Resume</span>
              <ArrowUpRight size={15} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.header>
  );
};

export default Navbar;
