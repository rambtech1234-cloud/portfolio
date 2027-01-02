import React from 'react';
import {
  BookOpen,
  Network,
  Layers,
  Terminal,
  Users,
  Sparkles,
  Award,
  Building,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import {
  areasOfInterest,
  trainingData,
  industrialExposureData,
} from '../data/portfolioData';

const interestIconMap = {
  BookOpen,
  Network,
  Layers,
  Terminal,
  Users,
  Sparkles,
};

export default function InterestsAndTraining() {
  return (
    <section
      id="interests"
      className="py-20 bg-white dark:bg-slate-950 border-t border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Focus & Development"
          title="Areas of Interest & Training"
          subtitle="Domains of academic passion, continuous learning, professional training, and industrial exposure."
        />

        {/* Areas of Interest */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {areasOfInterest.map((item) => {
            const Icon = interestIconMap[item.icon] || Sparkles;
            return (
              <div
                key={item.title}
                className="group bg-slate-50 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 hover:bg-white dark:hover:bg-slate-900 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700/70 transition-all"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all mb-4">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Professional Training & Industrial Exposure */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Professional Training */}
          <div className="bg-gradient-to-br from-slate-50 to-indigo-50/40 dark:from-slate-900 dark:to-indigo-950/20 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Professional Training
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Specialized technical coursework
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {trainingData.map((training) => (
                <div
                  key={training.course}
                  className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                        Organization: {training.organization}
                      </p>
                      <p className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                        Course: {training.course}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Industrial Exposure */}
          <div className="bg-gradient-to-br from-slate-50 to-cyan-50/40 dark:from-slate-900 dark:to-cyan-950/20 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-600 text-white shadow-sm">
                <Building className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Industrial Exposure
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Industry visits &amp; exposure
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {industrialExposureData.map((org) => (
                <div
                  key={org.name}
                  className="flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 shadow-sm"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-500 shrink-0" />
                  <p className="text-base font-semibold text-slate-900 dark:text-white">
                    {org.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
