export interface SkillItem {
  name: string;
  category: string;
  highlight?: boolean;
  description?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconName: "Code2",
    skills: [
      { name: "Java", category: "Primary", highlight: true, description: "OOP, Concurrency, Collections, Enterprise architecture" },
      { name: "Golang", category: "Primary", highlight: true, description: "Goroutines, Channels, High-throughput microservices" },
      { name: "Python", category: "Primary", highlight: true, description: "Scripting, Automation, Data manipulation with Pandas" },
      { name: "JavaScript", category: "Secondary", description: "ES6+, Async/Await, DOM, Full-stack web logic" },
      { name: "C++", category: "Secondary", description: "Memory management, Data structures, Algorithms" },
    ]
  },
  {
    title: "Backend Development",
    iconName: "Server",
    skills: [
      { name: "Spring Boot", category: "Primary", highlight: true, description: "REST APIs, Dependency Injection, Spring Security, JPA" },
      { name: "Apache Kafka", category: "Primary", highlight: true, description: "Distributed event streaming, Pub/sub messaging, Queues" },
      { name: "Node.js", category: "Secondary", description: "Event-driven runtime, Non-blocking I/O architectures" },
      { name: "Express.js", category: "Additional", description: "RESTful microservices, Middleware pipelines, Routing" },
      { name: "Flask", category: "Additional", description: "Python web services, Authentication, API endpoints" },
      { name: "FastAPI", category: "Additional", description: "Async Python APIs, Pydantic validation, OpenAPI specs" },
    ]
  },
  {
    title: "Frontend Development",
    iconName: "Layout",
    skills: [
      { name: "React.js", category: "Secondary", highlight: true, description: "Functional components, Hooks, Virtual DOM, State mgmt" },
      { name: "Next.js", category: "Secondary", highlight: true, description: "App Router, SSR, Server Components, SEO optimization" },
      { name: "Angular", category: "Secondary", description: "TypeScript-based modular architecture, Two-way binding" },
      { name: "HTML5", category: "Additional", description: "Semantic markup, Accessibility (a11y), SEO standards" },
      { name: "CSS3 / Tailwind CSS", category: "Additional", description: "Responsive layouts, Flexbox/Grid, Glassmorphic UI styling" },
    ]
  },
  {
    title: "Databases & Storage",
    iconName: "Database",
    skills: [
      { name: "MySQL", category: "Primary", highlight: true, description: "Relational modeling, Complex queries, Indexing, Joins" },
      { name: "Amazon Redshift", category: "Primary", highlight: true, description: "Cloud data warehousing, Columnar storage, Analytics queries" },
      { name: "SQLite", category: "Additional", description: "Lightweight embedded ACID storage, Local persistence" },
      { name: "MongoDB", category: "Additional", description: "Document-oriented schema, Aggregation pipelines, BSON" },
      { name: "NoSQL", category: "Secondary", description: "Key-value and document patterns for horizontal scalability" },
    ]
  },
  {
    title: "Data Analytics & BI",
    iconName: "BarChart3",
    skills: [
      { name: "Pandas", category: "Additional", highlight: true, description: "Data wrangling, Cleaning, Statistical aggregation" },
      { name: "Power BI", category: "Additional", highlight: true, description: "Business reporting, KPI dashboards, Data modeling" },
      { name: "Data Visualization", category: "Additional", description: "Interactive analytics charts and dashboard interfaces" },
    ]
  },
  {
    title: "Developer Tools & Environment",
    iconName: "Wrench",
    skills: [
      { name: "Git", category: "Additional", highlight: true, description: "Version control, Branching workflows, Rebase, PRs" },
      { name: "GitHub", category: "Additional", highlight: true, description: "Repository management, Collaboration, Issue tracking" },
      { name: "Linux", category: "Secondary", description: "Shell scripting, POSIX tools, Process and system monitoring" },
      { name: "VS Code", category: "Additional", description: "Modern IDE workflows, Debugging, Extensions ecosystem" },
    ]
  }
];
