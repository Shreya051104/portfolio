export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  status: 'Currently Pursuing' | 'Completed' | 'Graduating Soon';
  highlights?: string[];
  location: string;
}

export const educationList: EducationItem[] = [
  {
    institution: "Alliance University",
    degree: "Master of Computer Applications (MCA)",
    period: "Currently Pursuing",
    status: "Currently Pursuing",
    location: "Bengaluru, India",
    highlights: [
      "Advanced studies in software engineering, distributed systems, enterprise Java, and cloud databases",
      "Focusing on high-performance backend architectures, microservices, and large-scale data engineering",
      "Active participant in technical symposiums, algorithmic challenges, and software research"
    ]
  },
  {
    institution: "DIT University",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "2023 – 2026",
    status: "Completed",
    location: "Dehradun, Uttarakhand, India",
    highlights: [
      "Strong foundation in Object-Oriented Programming (Java, C++), Data Structures, and Algorithms",
      "Comprehensive coursework in Database Management Systems (RDBMS, SQL), Operating Systems, and Computer Networks",
      "Developed multiple end-to-end full-stack and backend software projects across academic semesters"
    ]
  },
  {
    institution: "MG Convent School",
    degree: "Higher Secondary (PCM - Physics, Chemistry, Mathematics)",
    period: "2022 – 2023",
    status: "Completed",
    location: "Varanasi, Uttar Pradesh, India",
    highlights: [
      "Rigorous analytical and mathematical curriculum emphasizing problem-solving and logic",
      "Active participant in academic competitions and school leadership activities"
    ]
  },
  {
    institution: "DALIMSS Sunbeam School",
    degree: "Secondary School",
    period: "2020 – 2021",
    status: "Completed",
    location: "Varanasi, Uttar Pradesh, India",
    highlights: [
      "Well-rounded academic foundation in sciences and mathematics",
      "Introduction to computer science fundamentals and digital literacy"
    ]
  }
];
