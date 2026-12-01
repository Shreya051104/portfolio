import React from 'react';
import Link from 'next/link';
import { 
  GraduationCap, 
  Code, 
  Database, 
  ShieldCheck, 
  MapPin, 
  Mail, 
  Sparkles, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { candidate } from '@/data/candidate';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-12 sm:py-16 relative border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Professional Summary</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-300">Shreya Tripathi</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
            MCA student at Alliance University with hands-on full-stack development experience and NCC cadet leadership.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Narrative & Technical Focus */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3 text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
              <p>
                Currently pursuing a <strong className="text-slate-900 dark:text-white font-semibold">Master of Computer Applications (MCA) at Alliance University</strong> following a Bachelor of Computer Applications (BCA) at DIT University, I combine formal theoretical computer science principles with practical software engineering craftsmanship.
              </p>
              <p>
                My technical focus centers on <strong className="text-slate-900 dark:text-white font-semibold">Java, Spring Boot, Golang, and Apache Kafka</strong> for reliable, scalable backend services, alongside modern web development utilizing <strong className="text-slate-900 dark:text-white font-semibold">React.js, Next.js, TypeScript, and Tailwind CSS</strong>.
              </p>
              <p>
                Having architected multiple practical solutions—ranging from pharmaceutical analytics dashboards and automated quiz platforms to trust-focused search concepts and non-profit volunteer portals—I understand the end-to-end lifecycle of writing robust APIs and managing SQL/NoSQL databases.
              </p>
              <p>
                Completing my <strong className="text-slate-900 dark:text-white font-semibold">NCC &lsquo;C&rsquo; Certificate</strong> instilled an enduring ethos of discipline, rapid problem-solving under pressure, and collaborative teamwork.
              </p>
            </div>

            {/* Core Competencies Cards with Hover Transitions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-violet-400">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="p-1.5 rounded-lg bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400">
                    <Database className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">Backend Architecture</h4>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  REST APIs, message queues with Kafka, and clean relational/document models (MySQL, MongoDB, Redshift).
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="p-1.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400">
                    <Code className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">Modern Interactive UI</h4>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  Accessible, responsive web interfaces with React, Next.js, Tailwind CSS, and stateful components.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-400">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">Academic Foundations</h4>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  Core CS rigor in Data Structures, Algorithms, DBMS, Operating Systems, and Object-Oriented Design.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-purple-400">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="p-1.5 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">Discipline &amp; Leadership</h4>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                  NCC &lsquo;C&rsquo; Certificate certified cadet with proven leadership in civic service and community event coordination.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Profile Card (No Phone Number) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="h-full p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
              
              <div>
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-violet-600 via-purple-600 to-cyan-500 flex items-center justify-center text-white text-lg font-bold shadow-md shadow-violet-600/20">
                    ST
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{candidate.name}</h3>
                    <p className="text-xs text-violet-600 dark:text-violet-400 font-semibold">Software Developer</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">MCA Scholar &bull; Java &amp; Full-Stack</p>
                  </div>
                </div>

                {/* Candidate Info Details (Clean without phone) */}
                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                    <MapPin className="w-4 h-4 text-violet-500 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-mono">Location</span>
                      <span className="font-medium">{candidate.location}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                    <Mail className="w-4 h-4 text-violet-500 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-mono">Email</span>
                      <a href={`mailto:${candidate.email}`} className="font-medium hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                        {candidate.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                    <GraduationCap className="w-4 h-4 text-violet-500 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-mono">Current Education</span>
                      <span className="font-medium">MCA &ndash; Alliance University (Bengaluru)</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-mono">Credentials</span>
                      <span className="font-medium">NCC &lsquo;C&rsquo; Certificate &bull; HackerRank 5-Star</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Target Roles Strip */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <span className="text-[10px] uppercase tracking-wider font-bold text-violet-600 dark:text-violet-400 block">
                  Target Roles:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Software Developer Intern",
                    "Java Developer Intern",
                    "Backend Developer",
                    "Full-Stack Developer",
                    "Entry-Level Software Engineer"
                  ].map((role) => (
                    <span 
                      key={role} 
                      className="px-2 py-0.5 rounded-md bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-500/20 text-[10px] font-medium text-violet-700 dark:text-violet-300 transition-colors hover:border-violet-400"
                    >
                      {role}
                    </span>
                  ))}
                </div>

                <div className="pt-1">
                  <Link
                    href="/#projects"
                    className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold text-slate-800 dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all hover:scale-[1.01]"
                  >
                    <span>Inspect 6 Practical Projects</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
