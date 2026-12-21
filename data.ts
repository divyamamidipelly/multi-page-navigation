export interface Project {
  id: number;
  name: string;
  category: string;
  description: string;
  technology: string[];
  duration: string;
}

export const projects: Project[] = [

  {
    id: 1,
    name: "Student Management System",
    category: "Web Development",
    description:
      "A web application to manage student information, records, and academic details.",
    technology: ["React", "TypeScript", "CSS"],
    duration: "3 Months"
  },

  {
    id: 2,
    name: "E-Commerce Website",
    category: "Web Development",
    description:
      "An online shopping application where users can browse products and manage their shopping cart.",
    technology: ["React", "JavaScript", "CSS"],
    duration: "2 Months"
  },

  {
    id: 3,
    name: "Weather Application",
    category: "Application Development",
    description:
      "A weather application that displays weather information for different locations.",
    technology: ["React", "API", "CSS"],
    duration: "1 Month"
  },

  {
    id: 4,
    name: "Employee Management System",
    category: "Software Development",
    description:
      "An application for maintaining employee details and managing employee records.",
    technology: ["React", "TypeScript", "HTML"],
    duration: "2 Months"
  },

  {
    id: 5,
    name: "Portfolio Website",
    category: "Web Development",
    description:
      "A personal portfolio website to showcase skills, projects, and achievements.",
    technology: ["React", "CSS", "HTML"],
    duration: "1 Month"
  },

  {
    id: 6,
    name: "Library Management System",
    category: "Software Development",
    description:
      "A system to organize books, manage library records, and track book availability.",
    technology: ["React", "TypeScript", "CSS"],
    duration: "2 Months"
  }

];
