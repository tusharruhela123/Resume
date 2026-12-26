
import {
  GraduationCap,
  BookOpen,
  Award
} from "lucide-react";

// Education Details
export const educationData = [
  {
    type: "DEGREE",
    icon: GraduationCap,
    year: "2024",
    title: "Bachelor of Computer Applications",
    institute: "Chaudhary Charan Singh University",
    location: "Meerut, Uttar Pradesh",
    description:
      "Completed my BCA with a focus on computer applications, programming fundamentals and web development.",
    status: "Completed",
    score: "CGPA: 7.2"
  },

  {
    type: "POSTGRADUATION",
    icon: BookOpen,
    year: "Currently Pursuing",
    title: "Master of Computer Applications",
    institute: "Manipal University Jaipur",
    location: "Online Learning",
    description:
      "Currently pursuing MCA to strengthen my knowledge of computer science, software development and advanced technologies.",
    status: "In Progress",
    score: "MCA"
  }
];

// Certification Details
export const certifications = [
  {
    icon: Award,
    title: "Python Full Stack Web Developer",
    institute: "Ducat Institute",
    description:
      "Professional training in Python Full Stack Web Development and modern web technologies."
  }
];
