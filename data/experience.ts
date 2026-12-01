export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    company: "1stop / Raise Digital",
    role: "Web Development Front-End Intern",
    period: "May 2025 – June 2025",
    location: "Remote / Virtual",
    type: "Internship",
    description: "Successfully completed an intensive front-end web development internship program, focusing on modern web interfaces, responsive layout systems, and real-world frontend development practices.",
    achievements: [
      "Completed hands-on front-end web development internship modules focusing on UI structuring and styling",
      "Built responsive and interactive web page components utilizing HTML5, CSS3, and JavaScript",
      "Strengthened practical understanding of modern UI workflows, cross-browser compatibility, and client-side web standards"
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Git"]
  }
];
