// ===== PORTFOLIO DATA =====
// Eatha Charan Teja — Full Stack Developer & SIH 2025 Grand Finalist

export const personalInfo = {
  name: "Eatha Charan Teja",
  role: "Full Stack Developer & AI Enthusiast",
  tagline: "Turning ideas into intelligent, scalable web experiences",
  bio: `Full Stack Developer and SIH 2025 Grand Finalist with strong hands-on experience building 
        scalable web applications and AI-powered systems. Developed 3+ full-stack applications using 
        the MERN stack, including a real-time food delivery platform and a national-level career guidance system. 
        Proficient in Python, React.js, Node.js, FastAPI, REST APIs, and database design. 
        Passionate about building high-performance, user-centric software solutions.`,
  location: "Kovvur, Andhra Pradesh",
  email: "charan24teja@gmail.com",
  phone: "+91 9121913969",
  availability: "Open to opportunities",
  avatar: null,
  resume: "https://drive.google.com/file/d/1vNjnJtI7G55_22cCsMx2rUDcVA-m3p0g/view?usp=sharing",
};

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/charan2477", icon: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/eatha-charan-eatha/", icon: "linkedin" },
  { name: "Email", url: "mailto:charan24teja@gmail.com", icon: "mail" },
];

export const typingRoles = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "AI/ML Enthusiast",
  "FastAPI Developer",
  "SIH 2025 Grand Finalist",
  "Problem Solver",
];

export const skills = {
  frontend: [
    { name: "React.js", level: 92, icon: "⚛️" },
    { name: "JavaScript (ES6+)", level: 90, icon: "🟨" },
    { name: "HTML5 & CSS3", level: 88, icon: "🌐" },
    { name: "Tailwind CSS", level: 85, icon: "🎨" },
    { name: "Node.js", level: 88, icon: "🟢" },
  ],
  backend: [
    { name: "Python", level: 88, icon: "🐍" },
    { name: "FastAPI", level: 85, icon: "⚡" },
    { name: "Express.js", level: 85, icon: "🚂" },
    { name: "REST APIs", level: 92, icon: "🔗" },
    { name: "JWT Authentication", level: 82, icon: "🔐" },
    { name: "SQL", level: 80, icon: "🗄️" },
  ],
  tools: [
    { name: "MongoDB", level: 85, icon: "🍃" },
    { name: "Firebase Firestore", level: 80, icon: "🔥" },
    { name: "SQLite & MySQL", level: 78, icon: "🐬" },
    { name: "Git & GitHub", level: 92, icon: "🐙" },
    { name: "Docker", level: 75, icon: "🐳" },
    { name: "Postman", level: 88, icon: "📮" },
    { name: "VS Code", level: 95, icon: "💻" },
    { name: "OpenCV", level: 78, icon: "👁️" },
  ],
};

export const projects = [
  // ─── FEATURED / FLAGSHIP ────────────────────────────────────────────────
  {
    id: 1,
    title: "CodeLenS — AI-Powered Code Review",
    description:
      "AI-powered GitHub PR reviewer that analyzes code changes, detects issues, and suggests improvements with actionable insights. Built with FastAPI, React.js, and Groq LLM for sub-3s structured feedback.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
    tags: ["Python", "FastAPI", "React.js", "MongoDB", "Redis", "Celery", "Docker", "Groq API"],
    liveUrl: "#",
    githubUrl: "https://github.com/charan2477/CodeLenS",
    featured: true,
    color: "#00d4ff",
  },
  {
    id: 2,
    title: "PathFinders — Career Guidance Platform",
    description:
      "SIH 2025 Grand Finalist. Career guidance app addressing student confusion with personalized recommendations. Serving 200+ users with Firebase Firestore real-time sync, cutting query response time by 40%.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    tags: ["React.js", "Node.js", "Express.js", "Firebase Firestore", "JavaScript"],
    liveUrl: "https://path-finders-sage.vercel.app",
    githubUrl: "https://github.com/charan2477/PathFinders",
    featured: true,
    color: "#7c3aed",
  },
  {
    id: 3,
    title: "Smart Attendance — Face Recognition",
    description:
      "Real-time face recognition attendance system with ~96% identification accuracy using OpenCV's LBPH algorithm. FastAPI backend with JWT auth and SQLAlchemy ORM enabling sub-200ms face verification.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
    tags: ["Python", "FastAPI", "OpenCV", "SQLAlchemy", "SQLite", "JWT"],
    liveUrl: "#",
    githubUrl: "https://github.com/charan2477/smart-attendance-system-fastapi",
    featured: true,
    color: "#10b981",
  },
  // ─── FULL-STACK APPS ────────────────────────────────────────────────────
  {
    id: 4,
    title: "CTKART — Food Delivery App",
    description:
      "Full-featured MERN food delivery platform. Users can browse restaurants, explore menus, place orders, and track deliveries in real time. Deployed live on Vercel.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
    liveUrl: "https://ctkart-food-delivery.vercel.app",
    githubUrl: "https://github.com/charan2477/CTKART-Food-Delivery",
    featured: false,
    color: "#f97316",
  },
  {
    id: 5,
    title: "Task Manager",
    description:
      "A clean and intuitive task management application to organize your daily work. Features task creation, prioritization, and status tracking with a modern responsive interface.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&q=80",
    tags: ["React.js", "JavaScript", "CSS"],
    liveUrl: "#",
    githubUrl: "https://github.com/charan2477/task-manager",
    featured: false,
    color: "#f59e0b",
  },
  {
    id: 6,
    title: "KeshavSoft — Business Website",
    description:
      "Professional business website built and deployed live. Clean layout, responsive design, and optimized for performance with GitHub Pages hosting.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://charan2477.github.io/keshavSoft/index.html",
    githubUrl: "https://github.com/charan2477/keshavSoft",
    featured: false,
    color: "#3b82f6",
  },
  // ─── TOOLS & UTILITIES ──────────────────────────────────────────────────
  {
    id: 7,
    title: "Music Player",
    description:
      "Sleek and functional music player app offering a smooth listening experience. Play, pause, skip, and manage favorite tracks with an intuitive, fully responsive interface.",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80",
    tags: ["CSS", "JavaScript", "HTML"],
    liveUrl: "https://charan2477.github.io/Music-Player/",
    githubUrl: "https://github.com/charan2477/Music-Player",
    featured: false,
    color: "#ec4899",
  },
  {
    id: 8,
    title: "Image Search Engine",
    description:
      "Browser-based image search engine with a clean UI. Fetches and displays images in real time using an external API, with a responsive grid layout for all screen sizes.",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600&q=80",
    tags: ["JavaScript", "HTML", "CSS", "REST API"],
    liveUrl: "https://charan2477.github.io/Image-search-engine/",
    githubUrl: "https://github.com/charan2477/Image-search-engine",
    featured: false,
    color: "#06b6d4",
  },
  {
    id: 9,
    title: "QR Code Generator",
    description:
      "Instant QR code generator — input any URL or text and get a downloadable QR code in seconds. Lightweight, fast, and works entirely in the browser.",
    image: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?w=600&q=80",
    tags: ["JavaScript", "HTML", "CSS"],
    liveUrl: "https://charan2477.github.io/QrGenerator/",
    githubUrl: "https://github.com/charan2477/QrGenerator",
    featured: false,
    color: "#8b5cf6",
  },
  {
    id: 10,
    title: "PDF to Audio Converter",
    description:
      "Python desktop app that converts any PDF file into an MP3 audio file offline. Built with PyPDF2, pyttsx3, and tkinter for seamless file selection and text-to-speech conversion.",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&q=80",
    tags: ["Python", "PyPDF2", "pyttsx3", "tkinter"],
    liveUrl: "#",
    githubUrl: "https://github.com/charan2477/pdf-to-audio-repo",
    featured: false,
    color: "#14b8a6",
  },
  {
    id: 11,
    title: "Pizza Delivery App",
    description:
      "Full-featured pizza ordering web application. Browse menu, customize orders, and checkout seamlessly with a visually rich and responsive interface.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
    tags: ["Python", "JavaScript", "HTML", "CSS"],
    liveUrl: "#",
    githubUrl: "https://github.com/charan2477/Pizza-Delivery-repo",
    featured: false,
    color: "#ef4444",
  },
  {
    id: 12,
    title: "Tic-Tac-Toe Game",
    description:
      "Classic Tic-Tac-Toe game with a modern and clean UI. Play against a friend or the computer with smooth animations and win-detection logic.",
    image: "https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=600&q=80",
    tags: ["JavaScript", "HTML", "CSS"],
    liveUrl: "#",
    githubUrl: "https://github.com/charan2477/Tic-Tac-Toe-repo",
    featured: false,
    color: "#a855f7",
  },
  {
    id: 13,
    title: "Word Count Tool",
    description:
      "Live word count web utility hosted on GitHub Pages. Paste or type any text to get real-time character, word, and sentence counts with a clean minimal interface.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80",
    tags: ["JavaScript", "HTML", "CSS"],
    liveUrl: "https://charan2477.github.io/wordcount.github.io/",
    githubUrl: "https://github.com/charan2477/wordcount.github.io",
    featured: false,
    color: "#22c55e",
  },
];

export const services = [
  {
    icon: "⚛️",
    title: "MERN Stack Development",
    description: "End-to-end web applications using MongoDB, Express.js, React.js, and Node.js. Scalable, maintainable, and production-ready.",
    features: ["React.js Frontends", "Node.js / Express APIs", "MongoDB Integration", "JWT Authentication"],
  },
  {
    icon: "🤖",
    title: "AI / ML Integration",
    description: "Embed intelligence into your apps — from LLM-powered assistants to computer vision systems and ML pipelines.",
    features: ["LLM APIs (Groq, OpenAI)", "Computer Vision (OpenCV)", "Scikit-learn Pipelines", "Face Recognition Systems"],
  },
  {
    icon: "⚡",
    title: "FastAPI Backend Engineering",
    description: "High-performance Python backends with FastAPI, async processing, and modern ORM integrations.",
    features: ["FastAPI REST APIs", "SQLAlchemy ORM", "Celery / Redis Queues", "Docker Containerization"],
  },
  {
    icon: "🔥",
    title: "Firebase & Real-time Systems",
    description: "Real-time data sync, authentication, and scalable serverless infrastructure with Firebase.",
    features: ["Firebase Firestore", "Real-time Sync", "Firebase Auth", "Serverless Functions"],
  },
  {
    icon: "🗄️",
    title: "Database Design",
    description: "Efficient schema design across SQL and NoSQL databases tailored to your application's performance needs.",
    features: ["MongoDB", "MySQL & SQLite", "Firebase Firestore", "Database Optimization"],
  },
  {
    icon: "🐳",
    title: "DevOps & Deployment",
    description: "Containerize and deploy your applications with Docker, Git workflows, and REST API best practices.",
    features: ["Docker", "GitHub CI/CD", "Postman Testing", "REST API Documentation"],
  },
];

export const timeline = [
  {
    year: "Oct 2025 – Dec 2025",
    title: "MERN Stack Developer Intern",
    org: "Codec Technologies Pvt. Ltd. (AICTE & ICAC Approved)",
    type: "work",
    description:
      "Engineered 2 MERN-based modules, reducing client-side latency by 30% through React optimization and efficient rendering. Designed and implemented RESTful APIs with MongoDB, integrating CRUD operations and JWT-based authentication for secure, scalable access.",
  },
  {
    year: "May 2024 – July 2024",
    title: "AI/ML Intern",
    org: "SkillDzire",
    type: "work",
    description:
      "Implemented and evaluated 5+ machine learning algorithms, achieving up to 91% accuracy on classification tasks. Built ML pipelines with Scikit-learn for preprocessing, feature engineering, and evaluation.",
  },
  {
    year: "Oct 2022 – April 2026",
    title: "B.Tech — Information Technology (8.2 CGPA)",
    org: "Sir C.R.Reddy College of Engineering",
    type: "education",
    description:
      "Pursuing B.Tech in Information Technology with a strong CGPA of 8.2. Focused on full-stack development, AI/ML, and building real-world software solutions.",
  },
];

export const testimonials = [
  {
    name: "Mentor — SIH 2025 Evaluation Panel",
    role: "Smart India Hackathon 2025",
    avatar: "https://i.pravatar.cc/100?img=12",
    text: "Path Finders stood out among 10,000+ teams. Charan Teja's ability to architect a scalable, user-centric career guidance platform at the national level is truly impressive. A deserving Grand Finalist.",
    rating: 5,
  },
  {
    name: "Senior Engineer",
    role: "Codec Technologies Pvt. Ltd.",
    avatar: "https://i.pravatar.cc/100?img=33",
    text: "During his internship, Charan Teja demonstrated exceptional problem-solving skills. His MERN module cut client-side latency by 30% and the RESTful API integration was clean, secure, and production-ready.",
    rating: 5,
  },
  {
    name: "AI/ML Lead",
    role: "SkillDzire",
    avatar: "https://i.pravatar.cc/100?img=57",
    text: "Charan Teja quickly adapted to complex ML pipelines and delivered models with 91% classification accuracy. His dedication to rigorous feature engineering and evaluation sets him apart.",
    rating: 5,
  },
];

export const stats = [
  { value: "13+", label: "GitHub Projects" },
  { value: "91%", label: "ML Model Accuracy" },
  { value: "~96%", label: "Face Recognition Accuracy" },
  { value: "SIH '25", label: "Grand Finalist" },
];

export const achievements = [
  {
    icon: "🏆",
    title: "Smart India Hackathon (SIH) 2025 — Grand Finalist (National Level)",
    description: "Selected among 10,000+ participants nationwide for the Path Finders career guidance platform.",
  },
  {
    icon: "📜",
    title: "Python Programming — Reliance Foundation",
    description: "Completed certification covering data structures, OOP concepts, file handling, and error management.",
  },
];

export const commandPaletteItems = [
  { id: "home", label: "Go to Home", icon: "🏠", action: "scroll", target: "home" },
  { id: "about", label: "Go to About", icon: "👤", action: "scroll", target: "about" },
  { id: "projects", label: "Go to Projects", icon: "🚀", action: "scroll", target: "projects" },
  { id: "skills", label: "Go to Skills", icon: "⚡", action: "scroll", target: "skills" },
  { id: "services", label: "Go to Services", icon: "💼", action: "scroll", target: "services" },
  { id: "contact", label: "Go to Contact", icon: "📬", action: "scroll", target: "contact" },
  { id: "github", label: "Open GitHub", icon: "🐙", action: "link", url: "https://github.com/charan2477" },
  { id: "linkedin", label: "Open LinkedIn", icon: "💼", action: "link", url: "https://www.linkedin.com/in/eatha-charan-eatha/" },
  { id: "resume", label: "Download Resume", icon: "📄", action: "link", url: "https://drive.google.com/file/d/1vNjnJtI7G55_22cCsMx2rUDcVA-m3p0g/view?usp=sharing" },
  { id: "email", label: "Send Email", icon: "✉️", action: "link", url: "mailto:charan24teja@gmail.com" },
  { id: "theme", label: "Toggle Theme", icon: "🌙", action: "theme" },
];
