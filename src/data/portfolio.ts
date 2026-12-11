import {
  BrainCircuit,
  Code2,
  Database,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";

export const projects = [
  {
    title: "AI-Based University Handbook Search",
    category: "Artificial Intelligence / NLP",
    filter: "AI",
    tech: ["Python", "Streamlit", "NLTK", "TF-IDF", "Ollama", "Phi-3"],
    description:
      "An intelligent document retrieval system that combines NLP ranking with retrieval-augmented generation for accurate handbook answers.",
    details: [
      "Built Python and NLP-based document retrieval for university handbook content.",
      "Implemented TF-IDF ranking and inverted indexing for efficient search.",
      "Integrated RAG using the Phi-3 language model.",
      "Evaluated retrieval with Precision, Recall, F1-score, and MAP.",
    ],
    accent: "violet",
  },
  {
    title: "AI Product Launch Studio — ZEN AI",
    category: "Generative AI / Full-Stack",
    filter: "Full-Stack",
    tech: ["Python", "FastAPI", "Next.js", "Gemini AI", "Cloudinary", "REST APIs"],
    description:
      "A generative AI workspace that creates marketplace-ready product titles, descriptions, and enhanced product visuals.",
    details: [
      "Developed an AI-powered product launch platform.",
      "Generated titles and descriptions with Gemini AI.",
      "Supported product image enhancement and e-commerce content generation.",
      "Designed workflows that simplify preparation for online marketplaces.",
    ],
    accent: "pink",
    github: "https://github.com/rajivarthini/Product-Launch-Studio",
  },
  {
    title: "PetCare Management System",
    category: "Full-Stack Development",
    filter: "Full-Stack",
    tech: ["Python", "FastAPI", "SQL", "React.js", "Next.js"],
    description:
      "A responsive management platform for pet profiles, owners, appointments, and medical and activity records.",
    details: [
      "Built a full-stack pet management system.",
      "Managed pets, owners, appointments, and records.",
      "Created RESTful APIs using FastAPI.",
      "Implemented SQL-based CRUD operations.",
      "Designed a responsive React.js and Next.js frontend.",
    ],
    accent: "cyan",
    github: "https://github.com/rajivarthini/Petcare-Management-System",
  },
  {
    title: "Java Leave Management System",
    category: "Java / Backend Development",
    filter: "Backend",
    tech: ["Java", "OOP", "HashMap", "Layered Architecture", "Exception Handling"],
    description:
      "A structured employee leave management backend with validated applications, balances, and reliable exceptions.",
    details: [
      "Built a Java backend module for leave applications and balance management.",
      "Implemented business-rule validation and HashMap-based employee data.",
      "Designed layered architecture with custom exception handling.",
      "Focused on predictable request processing and maintainability.",
    ],
    accent: "orange",
    github: "https://github.com/rajivarthini/LeaveManagementSystem",
  },
  {
    title: "Collaborative Whiteboard",
    category: "Full-Stack Development",
    filter: "Full-Stack",
    tech: ["Python", "Flask", "Socket.IO", "React.js", "Vite"],
    description:
      "A real-time collaborative canvas for synchronized drawing, sketching, and interactive team sessions.",
    details: [
      "Developed a collaborative whiteboard application.",
      "Focused on real-time interaction and synchronized collaboration.",
      "Built the frontend with React.js and Vite.",
    ],
    accent: "green",
  },
  {
    title: "Secure Track Rover",
    category: "Hardware / Robotics",
    filter: "Hardware",
    tech: ["Arduino", "IR Sensors", "Ultrasonic Sensor", "L298N", "Breadboard"],
    description:
      "An autonomous three-wheeled rover with edge detection and ultrasonic obstacle avoidance for secure navigation.",
    details: [
      "Built an autonomous three-wheeled robotic rover.",
      "Used IR sensors for pit and edge detection.",
      "Integrated ultrasonic sensing for real-time obstacle avoidance.",
      "Controlled movement with Arduino and an L298N motor driver.",
      "Designed compact battery-powered breadboard electronics.",
    ],
    accent: "lime",
  },
];

export const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "Java", "C", "JavaScript", "SQL"],
  },
  {
    title: "Frontend Development",
    icon: Terminal,
    skills: ["HTML", "CSS", "React.js", "Next.js"],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["FastAPI", "Node.js", "REST APIs"],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: ["NLP", "TF-IDF", "Information Retrieval", "RAG", "XGBoost", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "SQLite"],
  },
  {
    title: "Developer Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code"],
  },
];
