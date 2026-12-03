# Shreya Tripathi — Professional Software Developer Portfolio

An interactive personal developer portfolio website designed for **Shreya Tripathi**, built with Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

Designed specifically for applying to **Software Developer Internships**, **Java Developer Positions**, **Backend Developer Roles**, and **Full-Stack Software Engineering Opportunities**.

---

## Live Portfolio

[Visit Shreya's portfolio](https://shreya-tripathi.vercel.app)

## 🌟 Candidate Overview

- **Name:** Shreya Tripathi
- **Location:** Chaubeypur, Varanasi, Uttar Pradesh, India
- **Education:** 
  - **Master of Computer Applications (MCA)** – Alliance University (Currently Pursuing)
  - **Bachelor of Computer Applications (BCA)** – DIT University (2023–2026)
  - **Higher Secondary (PCM)** – MG Convent School (2022–2023)
  - **Secondary School** – DALIMSS Sunbeam School (2020–2021)
- **Email:** [shreyatripathi051104@gmail.com](mailto:shreyatripathi051104@gmail.com)
- **LinkedIn:** [https://www.linkedin.com/in/shreya-tripathi-570468358](https://www.linkedin.com/in/shreya-tripathi-570468358)
- **GitHub:** [https://github.com/Shreya051104](https://github.com/Shreya051104)
- **Problem Solving Ratings:** HackerRank 5-Star Rated, LeetCode, GeeksforGeeks
- **Leadership & Credentials:** NCC Cadet ('C' Certificate Completed)

---

## 🛠️ Technology Stack

- **Framework:** Next.js 14 (App Router with SSG/SSR)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with modern Dark Navy & Violet/Purple gradient palette
- **Icons:** Lucide React
- **Theming:** next-themes (Dark & Light theme support with dark-by-default)
- **Deployment:** Vercel (recommended; Next.js server features are not a direct GitHub Pages deployment target)

---

## 🚀 Key Features

1. **Sticky Navigation Bar:**
   - Shreya Tripathi branded logo with hover glow.
   - Smooth navigation links to all key sections (`#home`, `#about`, `#skills`, `#experience`, `#projects`, `#education`, `#leadership`, `#contact`).
   - Active scroll-spy detection.
   - Prominent "Download Resume" action button.
   - Responsive mobile sliding menu and dark/light mode toggle.

2. **Hero Section:**
   - High-impact headline: *"Hi, I'm Shreya Tripathi."*
   - Dynamic typing animation highlighting key developer roles: Java & Spring Boot Developer, Backend Systems Enthusiast, Full-Stack Web Architect, Data-Driven Problem Solver, Distributed Systems & Kafka Learner.
   - Interactive simulated Java IDE window compiling live enterprise profile code with syntax highlighting.
   - Direct CTA buttons: *Explore My Work*, *Download Resume*, *Contact Me*.

3. **About Me:**
   - Detailed academic journey connecting MCA studies at Alliance University with BCA foundations at DIT University.
   - Key attributes: Scalable Architecture, Modern UI, Academic Foundations, NCC Leadership & Discipline.
   - Recruiter summary card with direct contact details.

4. **Technical Skills:**
   - Categorized grids: Programming Languages, Backend Development, Frontend Development, Databases & Storage, Data Analytics & BI, Developer Tools.
   - Verified technologies: Java, Spring Boot, Golang, MySQL, Amazon Redshift, Apache Kafka, Python, React.js, Node.js, Angular, C++, Linux, NoSQL, HTML/CSS, Express.js, Flask, FastAPI, SQLite, MongoDB, Git, GitHub, VS Code, Power BI.
   - Qualitative descriptions without arbitrary percentage bars.

5. **Internship Experience:**
   - 1stop / Raise Digital: Web Development Front-End Intern (May 2025 – June 2025).
   - Strict fidelity to resume-verified responsibilities.

6. **Featured Projects (6 Comprehensive Systems):**
   - **PharmaOptima** – Pharmaceutical Tracking & Analytics Dashboard (React, Flask, Python, SQLite, Pandas, Power BI).
   - **Online Quiz Portal** – Python Hackathon Examination Engine (Python, Flask, SQLite, Jinja2, CSRF Defense, Account Lockout).
   - **ReliefLink India** – NGO & Shelter Resource Mapping Platform (Node.js, Express.js, MongoDB, JavaScript).
   - **VerifAI** – Trust-Focused Search Engine Concept (Next.js, React, Python, FastAPI).
   - **Project Phoenix** – Student Project & Analytics Platform (HTML, CSS, JavaScript, Data Visualization).
   - **Volunteer Management Web Application** – Community Non-Profit Mobilization System (HTML, CSS, JavaScript, MongoDB).
   - Interactive category filters: *All*, *Full Stack*, *Backend*, *Frontend*, *Data Analytics*.
   - Both in-place Quick View Modals and dedicated standalone pages at `/projects/[slug]`.

7. **Education Timeline:**
   - Alliance University (MCA, Currently Pursuing)
   - DIT University (BCA, 2023–2026)
   - MG Convent School (Higher Secondary PCM, 2022–2023)
   - DALIMSS Sunbeam School (Secondary, 2020–2021)

8. **Leadership & Volunteering:**
   - NCC Cadet – 'C' Certificate Completed.
   - Community Service Event Leadership in Varanasi.
   - Technical Volunteer for non-profit organizations.

9. **Coding Profiles:**
   - HackerRank: 5-Star Rating in Problem Solving & Core Computer Science.
   - LeetCode & GeeksforGeeks practice highlights.

10. **Interactive Contact Section:**
    - Real-time validated contact form (Name, Email, Subject, Message).
    - Transparent submission handler with direct pre-filled mail client launch to `shreyatripathi051104@gmail.com`.
    - Download Resume (PDF) quick action.

---

## 📁 Project Directory Structure

```
.
├── app/
│   ├── globals.css                # Global styles, Tailwind directives, dark theme tokens
│   ├── layout.tsx                 # Root layout with SEO metadata & OpenGraph tags
│   ├── not-found.tsx              # Custom 404 page
│   ├── page.tsx                   # Main one-page portfolio experience
│   └── projects/
│       └── [slug]/
│           ├── not-found.tsx      # Project not found error page
│           └── page.tsx           # Dedicated dynamic project detail pages
├── components/
│   ├── About.tsx                  # Academic background and core engineering pillars
│   ├── BackToTop.tsx              # Smooth scroll to top button
│   ├── CodingProfiles.tsx         # HackerRank, LeetCode, GfG showcase
│   ├── Contact.tsx                # Validated contact form and direct channels
│   ├── Education.tsx              # MCA, BCA, and school timeline
│   ├── Experience.tsx             # 1stop / Raise Digital internship timeline
│   ├── Footer.tsx                 # Footer with navigation and copyright
│   ├── Hero.tsx                   # Hero section with animated roles and Java IDE preview
│   ├── Leadership.tsx             # NCC 'C' certificate and volunteering
│   ├── Navbar.tsx                 # Sticky navigation with mobile menu and resume button
│   ├── ProjectModal.tsx           # Interactive quick view project modal
│   ├── Projects.tsx               # Projects grid with category filtering
│   ├── Providers.tsx              # next-themes client provider
│   ├── ScrollProgress.tsx         # Viewport scroll progress indicator
│   ├── Skills.tsx                 # Categorized technical skills cards
│   └── ThemeToggle.tsx            # Dark / Light mode toggle button
├── data/
│   ├── candidate.ts               # Verified personal and contact information
│   ├── codingProfiles.ts          # Coding profiles and rating records
│   ├── education.ts               # Education history
│   ├── experience.ts              # Work and internship history
│   ├── leadership.ts              # NCC and civic leadership records
│   ├── projects.ts                # Deep technical details for all 6 projects
│   └── skills.ts                  # Categorized skills matrix
├── public/
│   └── resume/
│       └── Shreya_Resume.pdf      # Verified downloadable resume PDF
├── next.config.mjs                # Next.js production configuration
├── tailwind.config.js             # Tailwind CSS customized theme tokens
├── tsconfig.json                  # TypeScript compiler settings
└── package.json                   # Dependencies and scripts
```

---

## 💻 Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Shreya051104/shreya-developer-portfolio.git
   cd shreya-developer-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your web browser.

4. **Compile production build:**
   ```bash
   npm run build
   ```

5. **Start production server locally:**
   ```bash
   npm run start
   ```

---

## 🚢 Deployment Instructions

### Deploying to Vercel (Recommended)

1. Push your repository to your GitHub account:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Shreya Tripathi Software Developer Portfolio"
   git branch -M main
   git remote add origin https://github.com/Shreya051104/shreya-developer-portfolio.git
   git push -u origin main
   ```
2. Navigate to [https://vercel.com](https://vercel.com) and log in with your GitHub account.
3. Click **"New Project"** and select your `shreya-developer-portfolio` repository.
4. Leave the Framework Preset as **Next.js**.
5. Click **"Deploy"**. Vercel will automatically build and assign a global, secure `.vercel.app` URL with automatic SSL certificate and edge CDN caching.

---

## 📄 License & Attribution

Designed and engineered for **Shreya Tripathi**.
Resume data verified and strictly adhered to without fabricated metrics or unestablished roles.
