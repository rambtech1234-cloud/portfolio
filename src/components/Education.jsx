import React from 'react';
import { GraduationCap, Calendar, Award, Building2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Academic Background"
          title="Educational Qualifications"
          subtitle="A strong academic foundation across Computer Science, Information Technology, and Engineering."
        />

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-8 top-2 bottom-2 w-0.5 bg-gradient-to-b from-indigo-500 via-blue-500 to-cyan-500/40"
          />

          <div className="space-y-6">
            {educationData.map((edu, index) => (
              <div key={edu.degree} className="relative sm:pl-20 group">
                {/* Timeline Dot */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute left-4 top-6 h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-slate-900 border-2 border-indigo-600 dark:border-indigo-400 shadow-sm group-hover:scale-110 transition-transform"
                >
                  <GraduationCap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                </div>

                {/* Card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700/70 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 mb-2">
                        {edu.level}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1.5 flex items-center gap-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                        <Building2 className="h-4 w-4 text-slate-400 shrink-0" />
                        <span>{edu.institution}</span>
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                        {edu.year}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60">
                        <Award className="h-3.5 w-3.5" />
                        {edu.score}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
