export const personalInfo = {
  name: "Sharan ",
  title: "Data Analyst | Machine Learning | Python | React",
  tagline: "Using data to uncover insights and support smarter business strategies.",
  bio: `I am a Data Analyst skilled in Python, SQL, and data analysis, focused on transforming 
  raw data into meaningful insights for better decision-making. I enjoy exploring datasets, 
  identifying patterns, and visualizing results effectively. Currently, I am working as a Machine Learning Intern, 
  gaining hands-on experience in data preprocessing and model development. I am also expanding my knowledge in 
  Data Engineering and have experience in web development using React and modern web technologies.`,
  location: "Chennai, India",
  email: "sharan.insight@gmail.com",
  resumeUrl: "https://drive.google.com/file/d/1NMwtsd5ApTeRQxKt-xBMwoDCqogMt6GU/view?usp=sharing", // Replace with your actual resume URL or Google Drive link
  avatar: "/assests/avatar.jpg",   // Replace with your image URL, e.g. "/assets/avatar.jpg"
};

// ── Social Links ──────────────────────────────────────────────
export const socialLinks = {
  github: "https://github.com/sharan-insight",
  linkedin: "https://linkedin.com/in/sharan-insight",
};

// ── Skills ────────────────────────────────────────────────────
// Icons use simple emoji — swap with SVGs or icon library names as needed.
export const skills = [
  // Languages
  { name: "Python",      icon: "🐍", category: "Language" },
  { name: "JavaScript",  icon: "⚡", category: "Language" },
  { name: "SQL",         icon: "🗄️", category: "Language" },
  // Frontend
  { name: "React",       icon: "⚛️", category: "Frontend" },
  { name: "Bootstrap",   icon: "🎨", category: "Frontend" },
  { name: "HTML/CSS",    icon: "🌐", category: "Frontend" },
  // Backend / Data
  { name: "FastAPI",     icon: "🚀", category: "Backend"  },
  { name: "MySQL",       icon: "🐬", category: "Backend"  },
  { name: "Oracle SQL",  icon: "🟥", category: "Backend" },
  // AI / Tools
  { name: "Claude AI",   icon: "🤖", category: "AI/Tools" },
  { name: "MCP",         icon: "🔌", category: "AI/Tools" },
  { name: "Git",         icon: "🌿", category: "AI/Tools" },
];

// ── Projects ──────────────────────────────────────────────────
// Add new projects by copying a block and editing the values.
export const projects = [
  {
    id: 1,
    title: "Claude ↔ MySQL MCP Server",
    description:
      "A custom Model Context Protocol server that connects Claude AI directly to a local MySQL database. Supports full CRUD, JOINs, window functions, and a secure SELECT-only custom query executor.",
    technologies: ["Python", "FastMCP", "MySQL", "Claude AI"],
    github: "https://github.com/sharan-insight",
    demo: "#",
    image: null, // Replace with image URL
    featured: true,
  },
  {
    id: 2,
    title: "E-Commerce Sales & Customer Behavior Analysis",
    description:
      "Analyzed e-commerce sales data using MySQL by designing a normalized relational schema and executing SQL queries to evaluate customer behavior, product performance, sales trends, and payment patterns.",
    technologies: ["SQL", "MySQL", "GitHub"],
    github: "https://github.com/sharan-insight/ecommerce-sql-analysis",
    demo: "#",
    image: null, // Replace with image URL
    featured: false,
  },
  {
    id: 3,
    title: "Swiggy Sales Data Analysis",
    description:
      "An exploratory data analysis project on Swiggy sales data to identify revenue trends, regional performance, and food category insights. Includes daily, weekly, and quarterly trend analysis along with visualizations for top cities, states, and Veg vs Non-Veg sales contribution.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Plotly"],
    github: "https://github.com/sharan-insight/Swiggy-Sales-Data-Analysis-using-Python",
    demo: "#",
    image: null, // Replace with dashboard or chart image
    featured: true,
  },
  {
    id: 4,
    title: "React Developer Portfolio",
    description:
      "This very portfolio — built with React, driven by a single data file, with dark/light mode, smooth animations, and a clean responsive layout.",
    technologies: ["React", "CSS", "JavaScript"],
    github: "https://github.com/sharan-insight",
    demo: "#",
    image: null,
    featured: false,
  },
  {
    id: 5,
    title: "Credit Card Delinquency Risk Dashboard",
    description:
      "A Power BI dashboard analyzing credit card delinquency risk using customer demographics, credit score, payment history, and financial behavior. The dashboard highlights risk segments, delinquency patterns, and key financial indicators to support credit risk insights.",
    technologies: ["Power BI", "Excel", "Power Query", "DAX"],
    github: "https://github.com/sharan-insight/credit-card-delinquency-analysis",
    demo: "#",
    image: null, // Replace with dashboard screenshot
    featured: true,
 },
 {
    id: 6,
    title: "Pandas Data Cleaning & Analysis",
    description:
      "An end-to-end data processing project using Python Pandas. The project cleans raw CSV data by handling missing values, renaming and rearranging columns, removing duplicates, standardizing data formats, and performing data analysis using groupby operations, conditional filtering, multi-level grouping, and pivot tables.",
    technologies: ["Python", "Pandas", "CSV", "Data Analysis"],
    github: "https://github.com/sharan-insight/pandas-data-cleaning-analysis",
    demo: "#",
    image: null, // Replace with project screenshot if available
    featured: false,
  },
];

// ── Certificates ──────────────────────────────────────────────
// Add new certificates by copying a block and editing the values.
export const certificates = [
  {
    id: 1,
    title: "Claude Code in Action",
    organization: "Anthropic",
    year: "2026",
    image: null, // Replace with certificate image URL
    url: "#",
  },
  {
    id: 2,
    title: "Data Analytics with Python",
    organization: "PySpiders",
    year: "2026",
    image: null,
    url: "#",
  },
  {
    id: 3,
    title: "MS Excel",
    organization: "Simplilearn",
    year: "2025",
    image: null,
    url: "#",
  },
  {
    id: 4,
    title: "Typewriting English",
    organization: "Government of Tamil Nadu – Department of Technical Education",
    year: "2022",
    image: null,
    url: "#",
  },
  {
    id: 5,
    title: "Learn with LeAP – Aptitude",
    organization: "Titan Leap Academy",
    year: "2025",
    image: null,
    url: "#",
  },
  {
    id: 6,
    title: "TCS iON Career Edge – Young",
    organization: "TCS iON",
    year: "2025",
    image: null,
    url: "#",
  },
  {
    id: 7,
    title: "Tata - GenAI Powered Data Analytics Job Simulation",
    organization: "Forage",
    year: "2025",
    image: null,
    url: "#",
  },
];

// ── Experience ────────────────────────────────────────────────
export const experience = [
  {
    id: 1,
    role: "Machine Learning Intern",
    company: "Gradtwin Services (OPC) Pvt. Ltd.",
    duration: "Mar 2026 – Jun 2026",
    location: "Chennai, India",
    type: "Internship (Ongoing)",
    bullets: [
      "Selected for the CodeNerds Program focused on Machine Learning and real-time applications.",
      "Working with Python for data processing, analysis, and basic machine learning tasks.",
      "Learning and applying concepts such as data preprocessing, feature extraction, and model building.",
      "Gaining hands-on experience through guided projects and real-world problem-solving."
    ],
  },
];