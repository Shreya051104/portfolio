export interface CodingProfile {
  platform: string;
  ratingOrStatus: string;
  description: string;
  url: string;
  badge: string;
  iconName: string;
  highlights: string[];
}

export const codingProfiles: CodingProfile[] = [
  {
    platform: "HackerRank",
    ratingOrStatus: "5-Star Rating",
    description: "Achieved a 5-star rating on HackerRank through consistent problem solving in core programming languages, algorithmic challenges, and data structures.",
    url: "https://www.hackerrank.com",
    badge: "5-Star Rated",
    iconName: "Star",
    highlights: [
      "5-Star Gold Badge in Problem Solving & Core Computer Science concepts",
      "Proven proficiency in algorithmic logic, loops, conditional branching, and data manipulation",
      "Regularly tackles competitive programming problems across data structures"
    ]
  },
  {
    platform: "LeetCode",
    ratingOrStatus: "Active Problem Solver",
    description: "Active profile tackling algorithmic challenges, dynamic programming patterns, tree/graph traversals, and system optimization problems.",
    url: "https://leetcode.com",
    badge: "DSA & Algorithms",
    iconName: "Code",
    highlights: [
      "Practicing Data Structures & Algorithms (Arrays, Linked Lists, Trees, Graphs, Hash Maps)",
      "Focusing on optimal time (Big-O) and space complexity optimization",
      "Continuous preparation for technical software engineering assessments"
    ]
  },
  {
    platform: "GeeksforGeeks",
    ratingOrStatus: "Technical Practice & Articles",
    description: "Extensive problem practice covering foundational computer science theory, DBMS, operating systems, and core Java/C++ concepts.",
    url: "https://www.geeksforgeeks.org",
    badge: "CS Fundamentals",
    iconName: "Terminal",
    highlights: [
      "In-depth practice of DBMS, SQL queries, OS process scheduling, and OOP fundamentals",
      "Implementation of standard algorithms (Sorting, Searching, Greedy, Divide & Conquer)",
      "Deepening enterprise Java concepts, memory models, and exception handling"
    ]
  },
  {
    platform: "GitHub",
    ratingOrStatus: "Code & Repositories",
    description: "Active software repositories showcasing end-to-end full-stack architectures, Java microservices, Python data analytics, and responsive web applications.",
    url: "https://github.com/Shreya051104",
    badge: "Version Control",
    iconName: "Github",
    highlights: [
      "Practical project implementations in Java, Spring Boot, React, Next.js, and Python",
      "Modular full-stack and backend repositories demonstrating clean code structure",
      "Git version control workflows, clear commit history, and structured READMEs"
    ]
  }
];
