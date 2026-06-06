import {
  SiHtml5, SiCss, SiJavascript, SiBootstrap, SiReact, SiJquery,
  SiSpringboot, SiHibernate, SiMysql, SiMongodb,
  SiGit, SiGithub, SiPostman, SiApachetomcat,
} from "react-icons/si";
import { FaJava, FaCode, FaDatabase, FaTools, FaLightbulb, FaServer } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { DiEclipse } from "react-icons/di";
import type { IconType } from "react-icons";

export interface Skill { name: string; icon: IconType; color: string; }
export interface SkillGroup { title: string; icon: IconType; skills: Skill[]; }

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: FaCode,
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#e34f26" },
      { name: "CSS3", icon: SiCss, color: "#1572b6" },
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7952b3" },
      { name: "React.js", icon: SiReact, color: "#61dafb" },
      { name: "jQuery", icon: SiJquery, color: "#0769ad" },
      { name: "AJAX", icon: SiJavascript, color: "#f7df1e" },
    ],
  },
  {
    title: "Backend",
    icon: FaJava,
    skills: [
      { name: "Java", icon: FaJava, color: "#ed8b00" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#6db33f" },
      { name: "Hibernate", icon: SiHibernate, color: "#59666c" },
      { name: "REST APIs", icon: FaCode, color: "#22d3ee" },
    ],
  },
  {
    title: "Database",
    icon: FaDatabase,
    skills: [
      { name: "MySQL", icon: SiMysql, color: "#4479a1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
      { name: "Oracle", icon: FaServer, color: "#f80000" },
      { name: "PL/SQL", icon: FaDatabase, color: "#22d3ee" },
    ],
  },
  {
    title: "Tools",
    icon: FaTools,
    skills: [
      { name: "Git", icon: SiGit, color: "#f05032" },
      { name: "GitHub", icon: SiGithub, color: "#fafafa" },
      { name: "VS Code", icon: VscVscode, color: "#007acc" },
      { name: "Eclipse", icon: DiEclipse, color: "#2c2255" },
      { name: "Postman", icon: SiPostman, color: "#ff6c37" },
      { name: "Apache Tomcat", icon: SiApachetomcat, color: "#f8dc75" },
    ],
  },
  {
    title: "Concepts",
    icon: FaLightbulb,
    skills: [
      { name: "OOP", icon: FaLightbulb, color: "#22d3ee" },
      { name: "MVC Architecture", icon: FaLightbulb, color: "#22d3ee" },
      { name: "Responsive Design", icon: FaLightbulb, color: "#22d3ee" },
      { name: "UI/UX", icon: FaLightbulb, color: "#22d3ee" },
      { name: "Debugging", icon: FaLightbulb, color: "#22d3ee" },
    ],
  },
];

import bankingImg from "@/assets/proj-banking.jpg";
import ecomImg from "@/assets/proj-ecom.jpg";
import portfolioImg from "@/assets/proj-portfolio.jpg";
import restaurantImg from "@/assets/proj-restaurant.jpg";
import snakeImg from "@/assets/proj-snake.jpg";
import lmsImg from "@/assets/proj-lms.jpg";

export interface Project {
  title: string;
  description: string;
  stack: string[];
  features: string[];
  category: string;
  github: string;
  demo: string;
  image?: string;
}

export const projects: Project[] = [
  {
    title: "Banking Management System",
    description: "Full-stack banking solution handling accounts, transactions, and secure transfers — optimized for 500+ simultaneous transactions.",
    stack: ["Java", "Spring Boot", "MySQL"],
    features: ["Account Management", "Fund Transfer", "Transaction History", "Secure Data", "Optimized Queries"],
    category: "Full Stack",
    github: "https://github.com/Smrutiranjan2024",
    demo: "#",
    image: bankingImg,
  },
  {
    title: "E-Commerce Management System",
    description: "Secure e-commerce backend with JWT auth, RBAC, Spring Security, and 20+ optimized SQL queries via JdbcTemplate.",
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL"],
    features: ["JWT Auth", "Role Based Access", "REST APIs", "Product Mgmt", "MVC Architecture"],
    category: "Full Stack",
    github: "https://github.com/Smrutiranjan2024",
    demo: "#",
    image: ecomImg,
  },
  {
    title: "Personal Portfolio Website",
    description: "Cross-device portfolio showcasing projects, skills and contact info — deployed on Netlify for fast global access.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    features: ["Responsive UI", "Intuitive Navigation", "Multi-device Support", "Netlify Deploy"],
    category: "Frontend",
    github: "https://github.com/smrutiranjansahoo046/portfolio",
    demo: "https://rajaportfolio2024.netlify.app",
    image: portfolioImg,
  },
  {
    title: "E-Commerce Website (Frontend)",
    description: "Multi-page e-commerce platform with product listing and shopping cart features, built mobile-first.",
    stack: ["HTML5", "CSS3", "Bootstrap"],
    features: ["Product Listings", "Shopping Cart", "Mobile-first", "Structured Navigation"],
    category: "Frontend",
    github: "https://github.com/Smrutiranjan2024/ECOMMERCE",
    demo: "#",
    image: ecomImg,
  },
  {
    title: "Restaurant Website",
    description: "Elegant restaurant site featuring menu, image gallery and contact — deployed on Netlify.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    features: ["Menu Section", "Image Gallery", "Contact", "Mobile-friendly"],
    category: "Frontend",
    github: "https://github.com/Smrutiranjan2024/RESTAURANT",
    demo: "https://raja-restaurant-website.netlify.app",
    image: restaurantImg,
  },
  {
    title: "Snake & Doodle Games",
    description: "Classic browser games built with vanilla JavaScript and Canvas — snake mechanics and doodle-jump style gameplay.",
    stack: ["HTML5", "CSS3", "JavaScript", "Canvas"],
    features: ["Game Loop", "Collision Detection", "Score Tracking", "Keyboard Controls"],
    category: "Frontend",
    github: "https://github.com/Smrutiranjan2024",
    demo: "#",
    image: snakeImg,
  },
  {
    title: "Learning Management System",
    description: "LMS prototype to manage courses, lessons, and student progress with a clean admin dashboard.",
    stack: ["Java", "Spring Boot", "MySQL", "Bootstrap"],
    features: ["Course Mgmt", "Enrollments", "Progress Tracking", "Admin Dashboard"],
    category: "Full Stack",
    github: "https://github.com/Smrutiranjan2024",
    demo: "#",
    image: lmsImg,
  },
  {
    title: "Travel Agency Website",
    description: "Travel agency landing site with destination showcases, package details, and inquiry form.",
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    features: ["Destination Gallery", "Package Cards", "Inquiry Form", "Responsive Design"],
    category: "Frontend",
    github: "https://github.com/Smrutiranjan2024",
    demo: "#",
    image: restaurantImg,
  },
];

export const certifications = [
  { title: "Front End Development", issuer: "Certified Course", color: "from-cyan-500 to-blue-500" },
  { title: "Full Stack Development", issuer: "Certified Course", color: "from-blue-500 to-indigo-500" },
  { title: "Databricks Certified Data Engineer Professional", issuer: "Databricks", color: "from-orange-500 to-red-500" },
  { title: "Snowflake Core", issuer: "Snowflake", color: "from-sky-400 to-cyan-500" },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Gandhi Institute of Technology and Management (GITAM)",
    period: "2025 – Present",
  },
  {
    degree: "Bachelor of Science (IT Management)",
    school: "BJB Autonomous College",
    period: "2022 – 2025",
  },
];
