// Personal Information
const PERSONAL_INFO = {
  name: "Deepthi.R",
  title: "Full Stack Developer",
  description: "My name is Deepthi I am a full stack developer ",
  resumeLink: "file:///C:/Users/rdeep/Downloads/RESUME%20(9).pdf", // Dummy link as requested
};

// Typing Effect Text
const TYPING_TEXTS = [
  "Full Stack Developer",
  "React developer",
  "Java developer",
  "Problem Solver",
];

// Projects Data
const PROJECTS = [
  {
    id: 1,
    title: "AI Portfolio",
    description:
      "This is a portfolio which is used to describe my achievements and showcase my skills as a developer.",
    image: "portpholio img.jpg", // Actual portfolio image
    fallbackIcon: "fas fa-globe", // Globe icon as fallback
    technologies: ["HTML", "CSS", "JavaScript"],
    liveLink: "#",
    githubLink: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Movie Application",
    description:
      "Developed a dynamic Movie Explorer web application using React, featuring search and filter functionalities with interactive UI components for enhanced user experience.",
    image: "movieimage.png", // Actual movie application image
    fallbackIcon: "fas fa-film", // Film icon as fallback
    technologies: [
      "Javascript",
      "HTML",
      "CSS",
      "React JS",
      
    ],
    liveLink: "#",
    githubLink: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Lung X-ray Disease Detection",
    description:
      "Developed an AI-powered medical diagnostic system using Python and deep learning to detect lung diseases from X-ray images, achieving high accuracy in pneumonia and COVID-19 detection.",
    image: "portlung.jpg", // Actual lung X-ray image
    fallbackIcon: "fas fa-lungs", // Font Awesome lungs icon as fallback
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "OpenCV",
      "NumPy",
      "Pandas",
    ],
    liveLink: "#",
    githubLink: "#",
    featured: true,
  },
  {
    id: 4,
    title: "Payroll Management System",
    description:
      "Built a comprehensive payroll management system using SQL for efficient employee data management, salary calculations, and automated report generation with advanced database operations.",
    image: "fas fa-money-check-alt", // Font Awesome icon
    fallbackIcon: "fas fa-money-check-alt", // Money icon as fallback
    technologies: [
      
      "MySQL",
      "Database Design",
      "Stored Procedures",
      "Triggers",
    ],
    liveLink: "#",
    githubLink: "#",
    featured: true,
  },
  {
    id: 5,
    title: "Food Application",
    description:
      "A food application allows users to browse menus, place orders, and choose delivery or pickup options easily.",
    image: "portfood.jpg", // Actual food application image
    fallbackIcon: "fas fa-utensils", // Food/restaurant icon as fallback
    technologies: [
      "SQL",
      "Java",
      "Spring Boot",
      "Hibernate",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    liveLink: "#",
    githubLink: "#",
    featured: true,
  },
  {
    id: 6,
    title: "Live Location Detection Application",
    description:
      "A real-time location tracking application that provides accurate GPS coordinates, mapping services, and location-based features for enhanced user experience.",
    image: "portlive.gif", // Actual location detection application image
    fallbackIcon: "fas fa-map-marker-alt", // Location icon as fallback
    technologies: [
      "Java",
      "HTML5 Geolocation API",
      "Google Maps API",
      "CSS",
      "HTML",
      "GPS",
    ],
    liveLink: "#",
    githubLink: "#",
    featured: true,
  },
];

// Skills Data
const SKILLS = {
  backend: [
    {
      name: "Java",
      icon: "fab fa-java",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      level: 90,
    },
    {
      name: "JDBC",
      icon: "fas fa-database",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      level: 85,
    },
    {
      name: "MySQL",
      icon: "fas fa-database",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg",
      level: 80,
    },
    {
      name: "Spring Boot",
      icon: "fas fa-leaf",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
      level: 85,
    },
    {
      name: "Hibernate",
      icon: "fas fa-cogs",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/hibernate/hibernate-original.svg",
      level: 80,
    },
  ],
  frontend: [
    {
      name: "HTML",
      icon: "fab fa-html5",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      level: 95,
    },
    {
      name: "CSS",
      icon: "fab fa-css3-alt",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      level: 90,
    },
    {
      name: "JavaScript",
      icon: "fab fa-js-square",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      level: 85,
    },
    {
      name: "React JS",
      icon: "fab fa-react",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      level: 80,
    },
  ],
  tools: [
    {
      name: "VS Code",
      icon: "fas fa-code",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      level: 90,
    },
    {
      name: "Eclipse",
      icon: "fas fa-code",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eclipse/eclipse-original.svg",
      level: 80,
    },
    {
      name: "Postman",
      icon: "fas fa-paper-plane",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
      level: 85,
    },
    {
      name: "MySQL Workbench",
      icon: "fas fa-database",
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      level: 75,
    },
  ],
};

// Contact Information
const CONTACT_INFO = {
  email: "rdeepthi744@gmail.com",
  phone: "8867146289",
  location: "Available for Remote Work",
  socialLinks: [
    {
      name: "LinkedIn",
      icon: "fab fa-linkedin",
      url: " linkedin.com/in/deepthi5593", // Dummy link
      color: "#0077b5",
    },
    {
      name: "GitHub",
      icon: "fab fa-github",
      url: " https://github.com/rdeepthi744", // Dummy link
      color: "#333",
    },

    {
      name: "Instagram",
      icon: "fab fa-instagram",
      url: "https://www.instagram.com/_deepthiyadav_?igsh=ZmpjdzFtYnl6N2p0&utm_source=qr", // Dummy link
      color: "#e4405f",
    },
  ],
};

// Code Editor Content for Hero Section
const CODE_EDITOR_CONTENT = `const developer = {
  name: "Deepthi",
  role: "Full Stack Developer",
  skills: ["Java","Spring Boot", "React JS", "MySQL","JavaScript","Hibernate","HTML","CSS"],
  passion: "Technology",
  status: "Available for opportunities"
};
console.log("Welcome to my portfolio!");`;

// Animation and UI Constants
const ANIMATION_CONFIG = {
  typingSpeed: 100, // milliseconds per character
  deletingSpeed: 50,
  pauseDuration: 2000, // pause between words
  loaderDuration: 2000, // loader display time
  codeTypingSpeed: 50, // milliseconds per character for code editor
};

// Export all constants (for ES6 modules if needed)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    PERSONAL_INFO,
    TYPING_TEXTS,
    PROJECTS,
    SKILLS,
    CONTACT_INFO,
    ANIMATION_CONFIG,
  };
}
