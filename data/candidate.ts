export interface CandidateInfo {
  name: string;
  role: string;
  tagline: string;
  bio: string[];
  location: string;
  email: string;
  linkedin: string;
  github: string;
  resumePath: string;
}

export const candidate: CandidateInfo = {
  name: "Shreya Tripathi",
  role: "Software Developer",
  tagline: "Software Developer | Java & Full-Stack Development Enthusiast",
  bio: [
    "I'm an MCA student and software developer interested in building scalable applications, backend systems, and data-driven products. I enjoy solving problems and turning ideas into practical software solutions.",
    "With a strong foundation in Java, Spring Boot, Python, and modern web frameworks like React and Next.js, I bridge backend architectural logic with intuitive, responsive user experiences.",
    "Beyond software development, my leadership journey as an NCC 'C' Certificate cadet and active community volunteer has shaped a disciplined, highly communicative, and team-oriented approach to engineering challenges."
  ],
  location: "Chaubeypur, Varanasi, Uttar Pradesh, India",
  email: "shreyatripathi051104@gmail.com",
  linkedin: "https://www.linkedin.com/in/shreya-tripathi-570468358",
  github: "https://github.com/Shreya051104",
  resumePath: "/resume/Shreya_Resume.pdf"
};
