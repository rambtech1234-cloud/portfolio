import React from 'react';
import {
  Mail,
  MapPin,
  User,
  ExternalLink,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { profileData } from '../data/portfolioData';

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Get In Touch"
          title="Contact Me"
          subtitle="Open to academic collaborations, teaching opportunities, and technology discussions."
        />

        <div className="max-w-xl mx-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Contact Information
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 shrink-0">
                  <User className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Name
                  </p>
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    {profileData.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 shrink-0">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
                    {profileData.location}
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${profileData.email}`}
                className="flex items-start gap-4 p-3 -mx-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors group"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 shrink-0">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <p className="text-base font-semibold text-indigo-600 dark:text-indigo-400 group-hover:underline break-all">
                    {profileData.email}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 shrink-0 mt-1" />
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
              <a
                href={`mailto:${profileData.email}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 shadow-sm hover:shadow-md transition-all"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </a>

              <a
                href={`https://mail.google.com/mail/?view=cm&to=${profileData.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open in Gmail</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
