import React from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 bg-white dark:bg-slate-950 border-t border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Career Journey"
          title="Professional Experience"
          subtitle="Experience in teaching Computer Engineering subjects, mentoring students, and coordinating academic and technical activities."
        />

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-8 top-2 bottom-2 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-indigo-500/40"
          />

          <div className="space-y-8">
            {experienceData.map((exp) => (
              <div key={`${exp.organization}-${exp.period}`} className="relative sm:pl-20 group">
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className={`hidden sm:flex absolute left-4 top-6 h-8 w-8 items-center justify-center rounded-full border-2 shadow-sm group-hover:scale-110 transition-transform ${
                    exp.current
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'bg-white dark:bg-slate-900 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400'
                  }`}
                >
                  <Briefcase className="h-4 w-4" />
                </div>

                {/* Experience Card */}
                <div className="bg-slate-50 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700/70 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                          {exp.organization}
                        </h3>
                        {exp.current && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-base font-semibold text-indigo-600 dark:text-indigo-400">
                        {exp.position}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 self-start sm:self-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shrink-0">
                      <Calendar className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
