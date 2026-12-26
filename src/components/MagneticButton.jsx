
// import React, { useRef } from "react";
// import { motion } from "framer-motion";
// import "./MagneticButton.css";

// const MagneticButton = ({
//   children,
//   href,
//   onClick,
//   className = "",
//   strength = 0.3,
//   type = "button",
//   target,
//   rel
// }) => {
//   const buttonRef = useRef(null);

//   const handleMouseMove = (e) => {
//     if (!buttonRef.current) return;

//     const rect = buttonRef.current.getBoundingClientRect();

//     const x = e.clientX - rect.left - rect.width / 2;
//     const y = e.clientY - rect.top - rect.height / 2;

//     buttonRef.current.style.transform = `
//       translate(${x * strength}px, ${y * strength}px)
//     `;
//   };

//   const handleMouseLeave = () => {
//     if (buttonRef.current) {
//       buttonRef.current.style.transform = "translate(0px, 0px)";
//     }
//   };

//   const buttonContent = (
//     <motion.span
//       className="magnetic-button-content"
//       whileTap={{ scale: 0.95 }}
//     >
//       {children}
//     </motion.span>
//   );

//   const commonProps = {
//     ref: buttonRef,
//     className: `magnetic-button ${className}`,
//     onMouseMove: handleMouseMove,
//     onMouseLeave: handleMouseLeave
//   };

//   if (href) {
//     return (
//       <a
//         {...commonProps}
//         href={href}
//         target={target}
//         rel={rel}
//       >
//         {buttonContent}
//       </a>
//     );
//   }

//   return (
//     <button
//       {...commonProps}
//       type={type}
//       onClick={onClick}
//     >
//       {buttonContent}
//     </button>
//   );
// };

// export default MagneticButton;




import React, { useRef } from "react";
import { motion } from "framer-motion";
import "./MagneticButton.css";

const MagneticButton = ({
  children,
  href,
  onClick,
  className = "",
  strength = 0.3,
  type = "button",
  target,
  rel,
  download
}) => {
  const buttonRef = useRef(null);

  // Magnetic mouse movement
  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    buttonRef.current.style.transform = `
      translate(${x * strength}px, ${y * strength}px)
    `;
  };

  // Reset button position
  const handleMouseLeave = () => {
    if (buttonRef.current) {
      buttonRef.current.style.transform = "translate(0px, 0px)";
    }
  };

  // Button content animation
  const buttonContent = (
    <motion.span
      className="magnetic-button-content"
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.span>
  );

  // Common properties
  const commonProps = {
    ref: buttonRef,
    className: `magnetic-button ${className}`,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave
  };

  // If href is provided, render anchor
  if (href) {
    return (
      <a
        {...commonProps}
        href={href}
        target={target}
        rel={rel}
        download={download}
      >
        {buttonContent}
      </a>
    );
  }

  // Otherwise render button
  return (
    <button
      {...commonProps}
      type={type}
      onClick={onClick}
    >
      {buttonContent}
    </button>
  );
};

export default MagneticButton;

