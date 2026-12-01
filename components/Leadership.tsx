import React from 'react';
import { Shield, Users, HeartHandshake, Sparkles, CheckCircle2 } from 'lucide-react';
import { leadershipActivities } from '@/data/leadership';

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield className="w-5 h-5 text-violet-600 dark:text-violet-400" />,
  Users: <Users className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
  HeartHandshake: <HeartHandshake className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
};

export const Leadership: React.FC = () => {
  return (
    <section id="leadership" className="py-12 sm:py-16 relative border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Character &amp; Stewardship</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Leadership &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-cyan-500 dark:from-violet-400 dark:to-cyan-300">Volunteering</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
            Disciplined cadet training and community service leadership in Varanasi.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {leadershipActivities.map((item, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:border-violet-500/50 dark:hover:border-violet-500/50 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="p-2 rounded-xl bg-violet-50 dark:bg-slate-800 border border-violet-100 dark:border-slate-700">
                    {iconMap[item.iconName]}
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-violet-50 dark:bg-violet-950/80 text-[10px] font-mono font-semibold text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-500/30">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors mb-0.5">
                  {item.title}
                </h3>
                <p className="text-[11px] text-violet-600 dark:text-violet-400 font-semibold mb-2">
                  {item.organization}
                </p>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                  {item.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 font-mono">
                {item.category}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
