import React from 'react';
import { User, CheckCircle2, Sparkles, Target } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { aboutData, personalStrengths } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-950 border-t border-slate-200/60 dark:border-slate-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="About Me"
          title="Educator, Technologist & Mentor"
          subtitle="Dedicated to academic excellence, practical software development, and empowering students for the IT industry."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Bio Card */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-sm">
                <User className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Professional Overview
              </h3>
            </div>

            <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
              {aboutData.paragraphs.map((para, index) => (
                <p
                  key={index}
                  className={
                    index === aboutData.paragraphs.length - 1
                      ? 'p-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-800/50 text-slate-800 dark:text-slate-200 font-medium flex items-start gap-3'
                      : ''
                  }
                >
                  {index === aboutData.paragraphs.length - 1 && (
                    <Target className="h-5 w-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  )}
                  <span>{para}</span>
                </p>
              ))}
            </div>
          </div>

          {/* Personal Strengths & Quick Highlights */}
          <div className="lg:col-span-5 space-y-6">
            {/* Personal Strengths */}
            <div className="bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-600 rounded-2xl p-[1px] shadow-md">
              <div className="bg-white dark:bg-slate-900 rounded-[15px] p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Personal Strengths
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Core attributes in teaching &amp; teamwork
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {personalStrengths.map((strength) => (
                    <div
                      key={strength}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        {strength}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 gap-3">
              {aboutData.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between px-5 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
