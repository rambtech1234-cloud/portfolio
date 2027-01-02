import React from 'react';
import { Code2, Layout, Database, Globe, Monitor } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  Code2,
  Layout,
  Database,
  Globe,
  Monitor,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Technical Expertise"
          title="Technical Skills"
          subtitle="Core programming languages, GUI tools, database systems, web technologies, and operating environments."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((group) => {
            const Icon = iconMap[group.icon] || Code2;
            return (
              <div
                key={group.category}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700/70 transition-all flex flex-col"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-sm">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {group.skills.length} {group.skills.length === 1 ? 'skill' : 'skills'}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 flex-1">
                  {group.skills.map((skill) => (
                    <div key={skill} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {skill}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                      </div>
                      {/* Non-numeric visual progress indicator (no invented percentages) */}
                      <div
                        className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
                        role="presentation"
                      >
                        <div className="h-full w-full rounded-full bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400 opacity-85" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
