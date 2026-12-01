'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Github, 
  Sparkles, 
  ArrowRight, 
  Info
} from 'lucide-react';
import { projects, Project, ProjectCategory } from '@/data/projects';
import { ProjectModal } from './ProjectModal';

const categories: ProjectCategory[] = [
  'All',
  'Full Stack',
  'Backend',
  'Frontend',
  'Data Analytics'
];

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category.includes(activeCategory));

  return (
    <section id="projects" className="py-12 sm:py-16 relative border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Software Engineering</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-300">Software Projects</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
            Six practical applications demonstrating backend rigor, database schemas, defensive security, and business analytics.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
          {categories.map((category) => {
            const count = category === 'All'
              ? projects.length
              : projects.filter((p) => p.category.includes(category)).length;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeCategory === category
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {category} <span className="opacity-70 ml-0.5 font-normal">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredProjects.map((project) => (
            <div
              key={project.slug}
              className="flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:border-violet-500/50 dark:hover:border-violet-500/50 transition-all group overflow-hidden"
            >
              {/* Card Header & Body */}
              <div className="p-4 sm:p-5 space-y-2.5">
                
                {/* Meta Header */}
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-violet-50 dark:bg-violet-950/80 border border-violet-200 dark:border-violet-500/30 text-[10px] font-mono font-semibold text-violet-700 dark:text-violet-300">
                    {project.badge}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {project.primaryCategory}
                  </span>
                </div>

                {/* Project Titles */}
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[11px] text-violet-600 dark:text-violet-400 font-medium">
                    {project.subtitle}
                  </p>
                </div>

                {/* Short Description */}
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                  {project.shortDescription}
                </p>

                {/* Tech Pills */}
                <div className="pt-1 flex flex-wrap gap-1">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="px-1.5 py-0.5 text-[10px] text-violet-600 dark:text-violet-400 font-mono font-semibold">
                      +{project.technologies.length - 5}
                    </span>
                  )}
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="p-4 pt-0 bg-transparent border-t border-slate-100 dark:border-slate-800/80 mt-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 pt-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-violet-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
                      title="GitHub Repository"
                      aria-label={`${project.title} GitHub repo`}
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-[10px] text-slate-400 font-mono">
                      Repo soon
                    </span>
                  )}

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-violet-50 dark:bg-violet-950/60 hover:bg-violet-100 text-violet-700 dark:text-violet-300 text-[11px] font-medium transition-colors"
                  >
                    <Info className="w-3 h-3" />
                    <span>Quick View</span>
                  </button>
                </div>

                <div className="pt-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors group/link"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Interactive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
