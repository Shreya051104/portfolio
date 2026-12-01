'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Github, 
  Linkedin, 
  CheckCircle2, 
  GraduationCap,
  MapPin,
  Activity,
  Server,
  Layers,
  Database,
  BarChart3,
  Code2
} from 'lucide-react';
import { candidate } from '@/data/candidate';

const roles = [
  "Java & Spring Boot Developer",
  "Backend Systems Enthusiast",
  "Full-Stack Web Architect",
  "Data-Driven Problem Solver",
  "Distributed Systems & Kafka Learner"
];

interface DomainDetail {
  id: string;
  label: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
}

const domains: DomainDetail[] = [
  {
    id: "backend",
    label: "backend",
    icon: <Server className="w-4 h-4 text-violet-600 dark:text-violet-400" />,
    title: "Backend & Systems Architecture",
    subtitle: "Microservices & Distributed Queues",
    description: "Scalable REST APIs, transactional data pipelines & event streaming with Kafka",
    skills: ["Java", "Spring Boot", "Kafka", "Golang", "MySQL", "REST APIs"]
  },
  {
    id: "frontend",
    label: "frontend",
    icon: <Layers className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />,
    title: "Full-Stack Web & Interfaces",
    subtitle: "Reactive & Component-Driven UI",
    description: "Responsive web applications, server components & stateful frontend architecture",
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Angular"]
  },
  {
    id: "databases",
    label: "databases",
    icon: <Database className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />,
    title: "Databases & Cloud Warehousing",
    subtitle: "ACID Transactions & Analytical Stores",
    description: "Relational schemas, columnar analytics warehousing & flexible document stores",
    skills: ["MySQL", "Amazon Redshift", "MongoDB", "SQLite", "NoSQL"]
  },
  {
    id: "analytics",
    label: "analytics",
    icon: <BarChart3 className="w-4 h-4 text-fuchsia-600 dark:text-fuchsia-400" />,
    title: "Data Analytics & Business Intelligence",
    subtitle: "Statistical Aggregation & Reporting",
    description: "Data wrangling, automated inventory analytics & visual decision dashboards",
    skills: ["Python", "Pandas", "Power BI", "Data Visualization", "FastAPI"]
  }
];

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeDomainIndex, setActiveDomainIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 30 : 60;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
        if (displayedText.length === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1900);
        }
      } else {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  const activeDomain = domains[activeDomainIndex];

  return (
    <section id="home" className="relative pt-24 sm:pt-28 pb-10 sm:pb-14 overflow-hidden">
      {/* Background Gradient Orbs with subtle animation */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] bg-violet-600/10 dark:bg-violet-600/15 rounded-full blur-[130px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 right-10 w-[320px] h-[320px] bg-sky-500/10 dark:bg-sky-500/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-4 text-left">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-violet-500/40 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-mono shadow-sm dark:shadow-[0_0_15px_rgba(139,92,246,0.2)]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-semibold">Available for Entry-Level Roles &amp; Internships</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-1">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 dark:from-violet-400 dark:via-fuchsia-300 dark:to-cyan-300">Scalable Solutions</span> Through Code.
              </h1>
              
              {/* Dynamic Role Line */}
              <div className="h-8 flex items-center pt-1">
                <span className="text-base sm:text-lg lg:text-xl font-bold text-violet-600 dark:text-cyan-300 font-mono">
                  {displayedText}
                </span>
                <span className="inline-block w-[2.5px] h-5 ml-1 bg-violet-600 dark:bg-cyan-400 animate-pulse" />
              </div>
            </div>

            {/* Supporting Text */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              I&apos;m <span className="text-slate-900 dark:text-white font-bold">{candidate.name}</span>, an MCA student and software developer interested in building scalable applications, backend systems, and data-driven products. I enjoy solving problems and turning ideas into practical software solutions.
            </p>

            {/* Skill tags with hover animation */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-400">
                <Code2 className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                Software Developer
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-400">
                <Server className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                Java &amp; Spring Boot
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-400">
                <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                Full-Stack
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                NCC &lsquo;C&rsquo; Cadet
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-lg shadow-violet-600/25 active:scale-95 transition-all hover:-translate-y-0.5"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={candidate.resumePath}
                download="Shreya_Tripathi_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm active:scale-95 transition-all hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span>Download Resume</span>
              </a>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Social Links & Location (Phone removed) */}
            <div className="flex items-center gap-3 pt-1 text-slate-500 dark:text-slate-400 text-xs">
              <span className="font-semibold uppercase tracking-wider text-[11px]">Connect:</span>
              <a
                href={candidate.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 transition-all hover:scale-110 shadow-sm"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href={candidate.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 transition-all hover:scale-110 shadow-sm"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <span className="pl-2 border-l border-slate-200 dark:border-slate-800 flex items-center gap-1 text-[11px]">
                <MapPin className="w-3 h-3 text-violet-500" />
                {candidate.location}
              </span>
            </div>

          </div>

          {/* Right Column: Interactive Domain Switcher & Profile Card (styled after gauravagarwa1.vercel.app) */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-3xl bg-white dark:bg-[#111827]/90 border border-slate-200/90 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-2xl overflow-hidden backdrop-blur-2xl transition-all duration-300 hover:border-violet-400 p-5 sm:p-6">
              
              {/* Profile Card Header with Rotating Gradient Avatar */}
              <div className="flex items-center gap-3.5 pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="relative">
                  {/* Rotating Gradient Ring */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-500 via-fuchsia-500 to-sky-400 p-[2px] animate-spin-slow shadow-sm">
                    <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[14px]" />
                  </div>
                  {/* Initials */}
                  <div className="absolute inset-0 flex items-center justify-center font-mono font-black text-lg text-transparent bg-clip-text bg-gradient-to-tr from-violet-600 to-sky-500 dark:from-violet-400 dark:to-cyan-300">
                    ST
                  </div>
                  {/* Live Status indicator */}
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-950 flex items-center justify-center shadow-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {candidate.name}
                  </h3>
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5 mt-0.5">
                    <GraduationCap className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
                    <span>MCA &bull; Alliance University</span>
                  </div>
                  <div className="text-[11px] font-mono font-semibold text-sky-600 dark:text-cyan-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    <span>Varanasi, UP, India</span>
                  </div>
                </div>
              </div>

              {/* Core Engineering Domains Interactive Switcher */}
              <div className="mb-3.5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                    <span>Core Engineering Domains</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold text-violet-600 dark:text-violet-400">
                    0{activeDomainIndex + 1} / 0{domains.length}
                  </span>
                </div>

                {/* 4 Interactive Tabs */}
                <div className="grid grid-cols-4 gap-1.5 bg-slate-100 dark:bg-slate-900/90 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
                  {domains.map((domain, idx) => {
                    const isActive = idx === activeDomainIndex;
                    return (
                      <button
                        key={domain.id}
                        onClick={() => setActiveDomainIndex(idx)}
                        className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-lg text-xs font-bold transition-all duration-200 ${
                          isActive
                            ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs border border-slate-200 dark:border-slate-700 scale-[1.02]'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/40'
                        }`}
                        title={domain.title}
                      >
                        <span className={`mb-0.5 transition-transform ${isActive ? 'scale-110' : ''}`}>
                          {domain.icon}
                        </span>
                        <span className="text-[10px] font-mono truncate w-full text-center">
                          {domain.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Domain Spotlight Box */}
              <div className="rounded-2xl p-4 border border-violet-200 dark:border-violet-500/40 bg-violet-50/80 dark:bg-violet-950/40 transition-all duration-300 shadow-xs">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 shadow-xs border border-slate-200 dark:border-slate-700">
                    {activeDomain.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {activeDomain.title}
                    </h4>
                    <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      {activeDomain.subtitle}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-200 leading-relaxed my-2 font-medium">
                  {activeDomain.description}
                </p>

                {/* Tech Pills with hover effects */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {activeDomain.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all hover:border-violet-400 hover:scale-105"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Stat Metrics Grid (3 cols) */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-violet-400 transition-colors">
                  <div className="text-sm font-black text-violet-600 dark:text-violet-400">6</div>
                  <div className="text-[9px] font-mono uppercase text-slate-500 dark:text-slate-400 font-bold">Practical Systems</div>
                </div>
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-sky-400 transition-colors">
                  <div className="text-sm font-black text-sky-600 dark:text-cyan-400">15+</div>
                  <div className="text-[9px] font-mono uppercase text-slate-500 dark:text-slate-400 font-bold">Tech Stack</div>
                </div>
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 transition-colors">
                  <div className="text-sm font-black text-emerald-600 dark:text-emerald-400">MCA</div>
                  <div className="text-[9px] font-mono uppercase text-slate-500 dark:text-slate-400 font-bold">Alliance Univ</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
