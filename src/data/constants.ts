import { Project, Experience, TechCategory } from "../types";
import mock from "../assets/mock.png";

export const SOCIAL_LINKS_DATA = [
  {
    href: "https://linkedin.com/in/ujjwal-sinha-370128176",
    label: "LinkedIn",
    color: "#0077B5",
  },
  {
    href: "https://github.com/believer-15",
    label: "GitHub",
    color: "#333",
  },
  {
    href: "https://www.instagram.com/",
    label: "Instagram",
    color: "#E4405F",
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A full-fledged e-commerce platform with modern UI/UX design and comprehensive functionality.",
    longDescription:
      "Built with React, TypeScript, and Tailwind CSS. Features include product catalog, shopping cart, user authentication, payment integration, and admin dashboard.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    image: mock,
    demoLink: "https://demo.example.com",
    githubLink: "https://github.com/example/ecommerce",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates and team collaboration features.",
    longDescription:
      "Developed using React with real-time synchronization, drag-and-drop functionality, and responsive design for seamless productivity across devices.",
    technologies: ["React", "Socket.io", "Express", "PostgreSQL", "Redux"],
    image: mock,
    demoLink: "https://demo.example.com",
    githubLink: "https://github.com/example/taskmanager",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "An interactive weather dashboard with location-based forecasts and beautiful data visualizations.",
    longDescription:
      "Features real-time weather data, 7-day forecasts, interactive maps, and customizable widgets for a personalized weather experience.",
    technologies: ["React", "Chart.js", "Weather API", "Geolocation", "CSS3"],
    image: mock,
    demoLink: "https://demo.example.com",
    githubLink: "https://github.com/example/weather",
  },
  {
    id: 4,
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio website showcasing projects and skills with smooth animations.",
    longDescription:
      "Built with cutting-edge technologies including Framer Motion for animations, responsive design, and optimized performance for the best user experience.",
    technologies: [
      "React",
      "Framer Motion",
      "Tailwind CSS",
      "Vite",
      "TypeScript",
    ],
    image: mock,
    demoLink: "https://demo.example.com",
    githubLink: "https://github.com/example/portfolio",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    title: "Product Developer",
    company: "Tensor Analytics.ai",
    duration: "Apr 2025 - Present",
    delay: 0.2,
  },
  {
    title: "Software Engineer",
    company: "Globallogic Technologies",
    duration: "Apr 2024 - Nov 2024",
    delay: 0.4,
  },
  {
    title: "Software Engineer",
    company: "Pratian Technologies",
    duration: "Jan 2023 - May 2023",
    delay: 0.6,
  },
];

export const TECH_STACK: TechCategory[] = [
  {
    category: "Frontend",
    icon: "🎨",
    technologies: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Redux" },
      { name: "Framer Motion" },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    technologies: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "NestJS" },
      { name: "GraphQL" },
      { name: "REST API" },
      { name: "Socket.io" },
    ],
  },
  {
    category: "Database",
    icon: "💾",
    technologies: [
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "Prisma" },
      { name: "TypeORM" },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: "🛠️",
    technologies: [
      { name: "Git" },
      { name: "Docker" },
      { name: "AWS" },
      { name: "CI/CD" },
      { name: "Jest" },
      { name: "Postman" },
    ],
  },
];

export const PERSONAL_INFO = {
  name: "Ujjwal Sinha",
  title: "Fullstack Developer",
  email: "sinhaujjwal15@gmail.com",
  location: "Noida, India, Planet Earth",
  greeting: "Hello();",
  tagline: "Diving in Dev",
  description: `Hi! My Name is Ujjwal Sinha. I'm a Fullstack Developer who
    graduated with a Master of Computer Application in 2023. While I
    haven't had formal work experience, I've gained valuable
    industry-level knowledge during my internship at Pratian
    Technologies.`,
  passion: `I love building interesting & creative designs and developing from
    scratch to bring new ideas into real life.`,
  involvement: `Apart from this, I also participate in and discuss the lifecycle
    of projects, including Planning, Defining, Designing, Building,
    Testing, and Deployment.`,
};

export const ANIMATION_CONFIG = {
  TYPING_DELAY: 150,
  SCROLL_THRESHOLD: 50,
  BACK_TO_TOP_THRESHOLD: 300,
  MOUSE_INFLUENCE_RADIUS: 150,
  CANVAS_SYMBOL_COUNT: 60,
  LOADING_SIMULATION_DELAY: 200,
} as const;
