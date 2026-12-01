'use client';

import React, { useState } from 'react';
import { 
  Code2, 
  Server, 
  Layout, 
  Database, 
  BarChart3, 
  Wrench, 
  Sparkles, 
  Check, 
  Layers
} from 'lucide-react';
import { skillCategories } from '@/data/skills';

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-4 h-4 text-violet-600 dark:text-violet-400" />,
  Server: <Server className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />,
  Layout: <Layout className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />,
  Database: <Database className="w-4 h-4 text-purple-600 dark:text-purple-400" />,
  BarChart3: <BarChart3 className="w-4 h-4 text-fuchsia-600 dark:text-fuchsia-400" />,
  Wrench: <Wrench className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredCategories = selectedCategory === 'All'
    ? skillCategories
    : skillCategories.filter((c) => c.title === selectedCategory);

  return (
    <section id="skills" className="py-12 sm:py-16 relative border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-300">Skills &amp; Tooling</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
            Core programming languages, enterprise backend frameworks, client-side tools, databases, and analytics.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedCategory === 'All'
                ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            All Categories ({skillCategories.length})
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.title}
              onClick={() => setSelectedCategory(cat.title)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat.title
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredCategories.map((category) => (
            <div
              key={category.title}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:border-violet-500/50 dark:hover:border-violet-500/50 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-2.5 mb-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="p-2 rounded-lg bg-violet-50 dark:bg-slate-800 border border-violet-100 dark:border-slate-700">
                    {iconMap[category.iconName] || <Layers className="w-4 h-4 text-violet-500" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                      {category.title}
                    </h3>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {category.skills.length} competencies
                    </span>
                  </div>
                </div>

                {/* Skills List */}
                <div className="space-y-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-2 rounded-xl bg-slate-50/80 dark:bg-slate-950/40 border border-slate-200/60 dark:border-slate-800/80 hover:border-violet-500/30 transition-all"
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-semibold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
                          {skill.highlight && (
                            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                          )}
                          {skill.name}
                        </span>
                        <span
                          className={`text-[9px] uppercase font-mono px-1.5 py-0.5 rounded font-semibold ${
                            skill.category === 'Primary'
                              ? 'bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300'
                              : skill.category === 'Secondary'
                              ? 'bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300'
                              : 'bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {skill.category}
                        </span>
                      </div>
                      {skill.description && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
                          {skill.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer Summary */}
              <div className="mt-4 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                <span className="flex items-center gap-1 text-violet-600 dark:text-violet-400 font-medium">
                  <Check className="w-3 h-3" /> Production Ready
                </span>
                <span>Verified in Resume</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
