import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { candidate } from '@/data/candidate';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-[#070b14] border-t border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
          
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-2">
            <Link href="/#home" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                ST
              </div>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {candidate.name}
              </span>
            </Link>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              Software Developer &amp; MCA Scholar specializing in Java, Spring Boot, Golang, distributed systems, and modern full-stack web applications.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={candidate.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href={candidate.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={`mailto:${candidate.email}`}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <Link href="/#home" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link href="/#skills" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Experience
                </Link>
              </li>
            </ul>
          </div>

          {/* Credentials */}
          <div className="space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Credentials
            </h4>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <Link href="/#education" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  MCA &ndash; Alliance University
                </Link>
              </li>
              <li>
                <Link href="/#education" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  BCA &ndash; DIT University
                </Link>
              </li>
              <li>
                <Link href="/#leadership" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  NCC &lsquo;C&rsquo; Certificate Cadet
                </Link>
              </li>
              <li>
                <Link href="/#coding-profiles" className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  HackerRank 5-Star Rated
                </Link>
              </li>
              <li>
                <a
                  href={candidate.resumePath}
                  download="Shreya_Tripathi_Resume.pdf"
                  className="text-violet-600 dark:text-violet-400 font-semibold hover:underline"
                >
                  Download Resume (PDF)
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <div>
            &copy; {currentYear} {candidate.name}. All rights reserved.
          </div>
          <div>
            <span>Next.js 14, TypeScript &amp; Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
