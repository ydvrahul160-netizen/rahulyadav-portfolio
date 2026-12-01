import {
  FaLightbulb,
  FaPaintBrush,
  FaCode,
  FaReact,
  FaServer,
  FaTools,
  FaCodeBranch,
  FaBook,
  FaNodeJs,
  FaStripe,
  FaVuejs,
  FaFire,
  FaDatabase,
  FaCloud,
  FaRobot,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";
import { SiFramer, SiTailwindcss, SiMongodb } from "react-icons/si";

import profileImg from "../assets/profile.avif";
import projectImg1 from "../assets/EcomStore.png";
import projectImg2 from "../assets/EduHub.png";
import projectImg3 from "../assets/WeatherApp.png";
import projectImg4 from "../assets/portfolioImg.png";
import projectImg5 from "../assets/TranslateApp.png";
import projectImg6 from "../assets/CodeReviewer.png";
import projectImg7 from "../assets/InterviewPilotImg.png";

export const assets = {
  profileImg,
};

export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: "Innovative",
    description:
      "I love creating unique solutions to complex problems with cutting-edge technologies.",
    color: "text-purple",
  },
  {
    icon: FaPaintBrush,
    title: "Design Oriented",
    description:
      "Beautiful design and user experience are at the heart of everything I create.",
    color: "text-pink",
  },
  {
    icon: FaCode,
    title: "Clean Code",
    description:
      "I write maintainable, efficient code following best practices and modern patterns.",
    color: "text-blue",
  },
];

export const skills = [
  {
    title: "Frontend Development",
    icon: FaReact,
    description:
      "Building responsive and interactive user interfaces using modern frontend technologies.",
    level: 90,
    tags: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: FaServer,
    description:
      "Creating RESTful APIs and server-side applications with Node.js and Express.",
    level: 85,
    tags: ["Node.js", "Express.js", "REST API", "JWT", "MongoDB"],
  },
  {
    title: "Database Management",
    icon: FaDatabase,
    description: "Designing and managing databases for web applications.",
    level: 80,
    tags: ["MongoDB", "Mongoose", "Firebase", "MySQL"],
  },
  {
    title: "Version Control",
    icon: FaCodeBranch,
    description:
      "Managing source code and collaborating using version control systems.",
    level: 90,
    tags: ["Git", "GitHub", "GitHub Pages"],
  },
  {
    title: "Tools & Technologies",
    icon: FaTools,
    description: "Development tools and technologies used in daily workflow.",
    level: 85,
    tags: ["VS Code", "Postman", "Vite", "npm"],
  },
  {
    title: "Continuous Learning",
    icon: FaBook,
    description:
      "Continuously improving skills through projects and exploring new technologies.",
    level: 95,
    tags: ["DSA", "MERN Stack", "Problem Solving", "Web Development"],
  },
];

export const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with shopping cart, user authentication, and payment processing.",
    image: projectImg1,
    tech: ["HTML", "CSS", "JavaScript"],
    icons: [FaReact, FaNodeJs, FaDatabase, FaStripe],
    github: null,
    live: false,
  },
  {
    title: "Education Hub",
    description:
      "An education-focused web application designed to organize learning resources and support a smoother study experience.",
    image: projectImg2,
    tech: ["html", "css", "js"],
    icons: [FaVuejs, FaFire, FaCloud, FaDatabase],
    github: null,
    live: false,
  },
  {
    title: "Weather App",
    description:
      "A responsive weather application that shows real-time weather information based on the user's location or searched city.",
    image: projectImg3,
    tech: ["HTML5", "CSS3", "JavaScript"],
    icons: [FaHtml5, FaCss3Alt, FaJs],
    github: null,
    live: "https://weather-aap0.netlify.app/",
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio website to showcase my skills, projects, resume, and contact information with dark and light theme support.",
    image: projectImg4,
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    icons: [FaReact, SiTailwindcss, SiFramer],
    github: null,
    live: "https://rahulyadav-portfolio-psi.vercel.app/",
  },
  {
    title: "Todo App",
    description:
      "A task management application for creating, organizing, and tracking daily tasks.",
    image: projectImg5,
    tech: ["React", "Tailwind", "Node.js", "MongoDB"],
    icons: [FaReact, FaNodeJs, FaDatabase],
    github: null,
    live: false,
  },
  {
    title: "AI-Powered Code Reviewer",
    description:
      "Built an AI-powered code reviewer using React.js, Node.js, Express.js, Google Gemini API",
    image: projectImg6,
    tech: ["React", "Node.js", "Express.js", "Google Gemini API"],
    icons: [FaRobot, FaReact, FaCloud],
    github: "https://github.com/ydvrahul160-netizen/AI-Powered-Code-Reviewer",
    live: "https://ai-powered-code-reviewer-bo9j.onrender.com/",
  },
  {
    title: "InterviewPilot",
    description:
      "An AI-powered mock interview platform that analyzes resumes, generates personalized questions, evaluates answers, and provides final interview feedback.",
    image: projectImg7,
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "OpenRouter API",
      "Tailwind CSS",
    ],
    icons: [FaRobot, FaReact, FaNodeJs, SiMongodb],
    github: "https://github.com/ydvrahul160-netizen/InterviewPilot",
    live: "https://interviewpilot-1-hp61.onrender.com/",
  },
  {
    title: "Smart TranslateMate",
    description:
      "A modern translation web app that allows users to translate text quickly across multiple languages with a clean and responsive interface.",
    image: projectImg5,
    tech: ["HTML", "CSS", "JavaScript", "Node.js"],
    icons: [FaHtml5, FaCss3Alt, FaJs, FaNodeJs],
    github: "https://github.com/ydvrahul160-netizen/TranslateApp",
    live: "https://translate-web-app.netlify.app/",
  },
];

export const workData = [
  {
    role: "MERN Stack Developer Journey",
    company: "Self Learning & Personal Projects",
    duration: "2026 - Present",
    description:
      "Learning and building full-stack applications using MongoDB, Express.js, React.js, and Node.js. Focused on creating scalable and responsive web applications.",
    color: "purple",
  },
  {
    role: "Frontend Development",
    company: "React & Tailwind CSS Projects",
    duration: "2026 - Present",
    description:
      "Built responsive and modern user interfaces using React.js, JavaScript, and Tailwind CSS with a focus on user experience.",
    color: "pink",
  },
  {
    role: "Portfolio Website",
    company: "Personal Branding Project",
    duration: "2026 - Present",
    description:
      "Designed and developed a professional portfolio website to showcase projects, skills, and achievements.",
    color: "blue",
  },
  {
    role: "API Integration Projects",
    company: "Hands-on Learning",
    duration: "2026 - Present",
    description:
      "Integrated REST APIs and managed dynamic data fetching using Axios and modern React practices.",
    color: "green",
  },
  {
    role: "Continuous Learning",
    company: "Web Development Journey",
    duration: "2026 - Present",
    description:
      "Continuously exploring, building, learning, and growing as a developer through real-world projects and new technologies.",
    color: "orange",
  },
];
