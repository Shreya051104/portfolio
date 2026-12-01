export type ProjectCategory = 'All' | 'Full Stack' | 'Backend' | 'Frontend' | 'Data Analytics';

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: ('Full Stack' | 'Backend' | 'Frontend' | 'Data Analytics')[];
  primaryCategory: 'Full Stack' | 'Backend' | 'Frontend' | 'Data Analytics';
  featured: boolean;
  shortDescription: string;
  fullDescription: string[];
  keyFeatures: string[];
  technologies: string[];
  architecturePoints: string[];
  githubUrl?: string; // verified URL or undefined if pending
  liveDemoUrl?: string; // undefined if no live demo (never invent)
  status: string;
  badge: string;
  role: string;
}

export const projects: Project[] = [
  {
    slug: "pharmaoptima",
    title: "PharmaOptima",
    subtitle: "Pharmaceutical Tracking & Analytics Dashboard",
    category: ["Full Stack", "Data Analytics"],
    primaryCategory: "Full Stack",
    featured: true,
    shortDescription: "A full-stack pharmaceutical tracking and analytics dashboard engineered with React and Flask, featuring automated inventory monitoring, expiry alerts, SQLite user-scoped storage, and Pandas/Power BI market analytics.",
    fullDescription: [
      "PharmaOptima is a comprehensive pharmaceutical management and business intelligence dashboard designed to solve supply chain fragility, medicine expiration wastage, and unorganized patient record keeping.",
      "The platform combines a reactive frontend built with React with a lightweight, secure REST API powered by Flask. Medical staff and pharmacy administrators can manage sensitive patient records, track batch inventories, and receive real-time notifications ahead of critical medicine expiry dates.",
      "To drive strategic operational decisions, historical distribution logs and pharmaceutical sales data are processed using Python's Pandas library and modeled into high-impact Power BI analytical reports."
    ],
    keyFeatures: [
      "User authentication and role-based access for healthcare operators",
      "Patient record tracking and digital prescription management",
      "Dynamic inventory management with proactive batch expiry alerts",
      "User-scoped ACID data persistence utilizing SQLite",
      "Automated pharmaceutical sales trend analysis powered by Pandas",
      "Power BI embedded data visualizations and reporting workflows"
    ],
    technologies: ["React", "Flask", "Python", "SQLite", "Pandas", "Power BI", "Tailwind CSS"],
    architecturePoints: [
      "Client-Server Separation: React SPA communicates with Flask REST endpoints via JSON payloads",
      "Data Pipeline: Pandas aggregates transactional pharmacy logs into structured dimensions for Power BI",
      "Security Model: User-scoped record isolation ensuring sensitive health data confidentiality"
    ],
    githubUrl: "https://github.com/Shreya051104",
    status: "Completed Project",
    badge: "Healthcare & Analytics",
    role: "Full-Stack Developer & Data Pipeline Designer"
  },
  {
    slug: "online-quiz-portal",
    title: "Online Quiz Portal",
    subtitle: "Python Hackathon Examination Engine",
    category: ["Backend", "Full Stack"],
    primaryCategory: "Backend",
    featured: true,
    shortDescription: "A defensive, role-differentiated academic examination platform developed during a Python hackathon featuring automated MCQ evaluation, strict one-attempt enforcement, CSRF protection, and account lockout security.",
    fullDescription: [
      "Engineered during an intensive Python hackathon, the Online Quiz Portal solves academic assessment integrity challenges through robust server-side enforcement and clean user experience.",
      "The application cleanly separates student and educator workflows: teachers can author timed multiple-choice assessments, categorize question pools, and inspect aggregate student score analytics, while students execute quizzes within a focused, distraction-free environment.",
      "Security was designed as a first-class citizen: the backend implements strict one-attempt-per-quiz validation, automated account lockouts after three consecutive failed authentication attempts, and universal CSRF protection across all forms."
    ],
    keyFeatures: [
      "Role-segregated dashboards and dedicated workflows for students and educators",
      "Automated MCQ evaluation with real-time score computation and instant feedback",
      "Defensive brute-force protection with account lockout after 3 failed login attempts",
      "Strict one-attempt-per-quiz enforcement preventing unauthorized retakes",
      "CSRF token verification and session hijacking mitigation across all endpoints",
      "Persistent historical gradebooks stored in SQLite with student analytics"
    ],
    technologies: ["Python", "Flask", "SQLite", "Jinja2", "HTML5", "CSS3", "JavaScript"],
    architecturePoints: [
      "MVC Architecture: Flask routes handle business logic, Jinja2 renders defensive templates, SQLite stores data",
      "Security Middleware: Rate-limiting and attempt counters stored at user-session level",
      "Transactional Integrity: ACID transactions ensure atomic submission of answers and grades"
    ],
    githubUrl: "https://github.com/Shreya051104/Online-Quiz-Portal",
    status: "Hackathon Project",
    badge: "Security & Assessment",
    role: "Backend Architect & Security Lead"
  },
  {
    slug: "relieflink-india",
    title: "ReliefLink India",
    subtitle: "NGO & Shelter Resource Mapping Platform",
    category: ["Backend", "Full Stack"],
    primaryCategory: "Backend",
    featured: true,
    shortDescription: "A humanitarian resource coordination platform connecting non-profits, emergency shelters, donors, and citizens in need, backed by a Node.js/Express REST API and structured MongoDB schemas.",
    fullDescription: [
      "ReliefLink India addresses critical communication gaps during regional crises and humanitarian relief efforts by unifying aid providers and vulnerable communities onto a single resource mapping network.",
      "As a core backend contributor, Shreya architected the RESTful API endpoints, devised relational-style document schemas in MongoDB, and instituted role-based access control for shelter managers, verified philanthropic donors, and relief coordinators.",
      "The system facilitates real-time inventory updates for emergency supplies (food, water, medical kits, bed capacity) and maps aid availability across regions to expedite rapid disaster response."
    ],
    keyFeatures: [
      "Scalable RESTful API architecture connecting diverse humanitarian actors",
      "Comprehensive MongoDB document design for shelters, donors, and aid requests",
      "Role-based workflows with specialized capabilities for shelter coordinators and donors",
      "Real-time resource mapping and emergency inventory availability tracking",
      "Verification protocols to maintain donor trust and prevent fraudulent listings",
      "Search and filtering by geographic region and specific relief categories"
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "JavaScript", "REST APIs"],
    architecturePoints: [
      "Modular Express Routing: Decoupled service layers and controllers for maintainability",
      "Scalable Document Store: Indexed MongoDB collections optimized for geographic and category lookups",
      "Secure Auth Pipeline: Token-based authentication and role verification middleware"
    ],
    githubUrl: "https://github.com/Shreya051104/relieflink-html-css-js-node",
    status: "Completed Project",
    badge: "Humanitarian Tech",
    role: "Backend Developer & Database Architect"
  },
  {
    slug: "verifai",
    title: "VerifAI",
    subtitle: "Trust-Focused Search Engine Concept",
    category: ["Backend", "Full Stack"],
    primaryCategory: "Backend",
    featured: true,
    shortDescription: "An information retrieval search engine concept prioritizing factual integrity, publisher reputation scoring, and algorithmic noise suppression, built with Next.js, React, Python, and FastAPI.",
    fullDescription: [
      "In an era crowded with misinformation and low-quality syndicated content, VerifAI explores how modern information retrieval systems can elevate journalistic credibility and factual consensus.",
      "The system utilizes Python algorithms to construct an inverted search index, coupled with a proprietary publisher reputation scoring metric that balances domain authority, citation veracity, and content authenticity.",
      "A high-performance FastAPI asynchronous backend handles query tokenization, relevance scoring, and payload serialization, served directly to a sleek, modern Next.js/React frontend with real-time trust metrics."
    ],
    keyFeatures: [
      "Inverted search indexing pipeline implemented with Python",
      "Custom publisher reputation algorithm prioritizing verified factual domains",
      "Asynchronous query processing with high-throughput FastAPI endpoints",
      "Credibility-weighted relevance ranking to suppress clickbait and content farms",
      "Interactive Next.js frontend with transparent source trust indicators",
      "Fast semantic querying and structured result serialization"
    ],
    technologies: ["Next.js", "React.js", "Python", "FastAPI", "TypeScript", "REST APIs"],
    architecturePoints: [
      "Async I/O: FastAPI concurrency allows parallelized ranking computation across search shards",
      "Scoring Matrix: Dual-parameter weighting (relevance vector x publisher trust index)",
      "Next.js Hybrid Rendering: Fast initial rendering paired with reactive search query state"
    ],
    githubUrl: "https://github.com/Shreya051104",
    status: "Concept & Prototype",
    badge: "Search & Credibility",
    role: "Search Algorithm & Backend Engineer"
  },
  {
    slug: "project-phoenix",
    title: "Project Phoenix",
    subtitle: "Student Project & Analytics Platform",
    category: ["Full Stack", "Data Analytics"],
    primaryCategory: "Full Stack",
    featured: false,
    shortDescription: "A collaborative academic milestone and project tracking platform featuring structured student-teacher workflows, bulk document uploads, and visual progress analytics dashboards.",
    fullDescription: [
      "Project Phoenix modernizes the academic capstone and coursework lifecycle by replacing fragmented email threads with a centralized project collaboration and analytics workspace.",
      "Students can define project roadmaps, submit milestone deliverables, and upload project assets, while academic mentors provide targeted feedback, score progress criteria, and monitor project velocity.",
      "Interactive data visualizations provide institutional faculty with aggregate completion metrics, flagging stalled initiatives and celebrating on-time completion trajectories."
    ],
    keyFeatures: [
      "Dual-role workflows tailored for student project teams and faculty mentors",
      "Milestone breakdown tracking with status markers and deadline alerts",
      "Document and deliverable upload management for project artifacts",
      "Interactive progress charts and quantitative completion metrics",
      "Structured evaluation rubrics and mentor feedback logs",
      "Responsive, clean UI designed for desktop and mobile classroom environments"
    ],
    technologies: ["JavaScript", "HTML5", "CSS3", "Data Visualization", "RESTful Patterns"],
    architecturePoints: [
      "Modular Frontend Components: Reusable UI widgets for progress bars, charts, and file dropzones",
      "State Management: Event-driven client state updates ensuring synchronized milestone views",
      "Data Normalization: Clean separation of student submission objects and faculty rubric grades"
    ],
    githubUrl: "https://github.com/Shreya051104",
    status: "Completed Project",
    badge: "Academic Tech",
    role: "Full-Stack Developer"
  },
  {
    slug: "volunteer-management",
    title: "Volunteer Management Web Application",
    subtitle: "Community Non-Profit Mobilization System",
    category: ["Full Stack"],
    primaryCategory: "Full Stack",
    featured: false,
    shortDescription: "A volunteer coordination and event mobilization web application built for a local non-profit organization, backed by MongoDB for volunteer records and community drive logistics.",
    fullDescription: [
      "Built to empower a local non-profit organization in Varanasi, this web application automates the manual paperwork and phone coordination previously required to manage civic volunteers.",
      "The application handles volunteer onboarding, skills and interest tagging, event shift allocation, and cumulative participation hour tracking.",
      "Using MongoDB as the persistence layer, the organization maintains structured historical records of all community service campaigns, volunteer attendance, and outreach metrics."
    ],
    keyFeatures: [
      "Volunteer registration, vetting, and profile interest classification",
      "Community drive and event shift scheduling with capacity limits",
      "Automated tracking of accumulated volunteer hours and service milestones",
      "MongoDB document store maintaining historical community drive records",
      "Administrator dashboard for rapid emergency event notifications",
      "Clean, accessible responsive user interface accessible on low-bandwidth mobile devices"
    ],
    technologies: ["JavaScript", "HTML5", "CSS3", "MongoDB", "Express.js"],
    architecturePoints: [
      "Civic Service Schema: Modeled event rosters, shift allocations, and volunteer hour logs in MongoDB",
      "Lightweight Client: Optimized vanilla JavaScript DOM rendering for fast load times on mobile",
      "Audit Logging: Tracked event sign-ups and attendance confirmation records"
    ],
    githubUrl: "https://github.com/Shreya051104",
    status: "Community Non-Profit Project",
    badge: "Civic Impact",
    role: "Full-Stack Technical Volunteer"
  }
];
