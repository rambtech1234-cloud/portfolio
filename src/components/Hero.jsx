import React from 'react';
import { Download, Mail, MapPin, GraduationCap, Code2, Sparkles } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 bg-slate-900"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-35 dark:opacity-45 pointer-events-none"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>
      {/* Readability Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/80 to-slate-50/95 dark:from-slate-950/85 dark:via-slate-950/80 dark:to-slate-950/95 pointer-events-none"
      />
      {/* Decorative Background Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-600/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-500/10"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-indigo-200/80 dark:border-indigo-800/70 shadow-sm mb-6">
              <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                Academic &amp; Technical Portfolio
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
                {profileData.displayName}
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg lg:text-xl font-semibold text-slate-700 dark:text-slate-200">
              {profileData.roles.join(' | ')}
            </p>

            <blockquote className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed italic border-l-0 lg:border-l-4 border-indigo-500 lg:pl-4">
              &ldquo;{profileData.tagline}&rdquo;
            </blockquote>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={profileData.resumeFile}
                download="R_Ramana_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5 transition-all"
              >
                <Download className="h-5 w-5" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <Mail className="h-5 w-5" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Info */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                {profileData.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                M.Tech – Computer Science &amp; Engineering
              </span>
            </div>
          </div>

          {/* Right Profile Image */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 h-80 sm:w-80 sm:h-[22rem] animate-float-slow">
              {/* Outer Gradient Ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 rotate-3 opacity-20 dark:opacity-30 blur-sm" />
              <div className="relative h-full w-full rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 p-1 shadow-2xl shadow-indigo-500/20">
                <div className="h-full w-full rounded-[20px] bg-white dark:bg-slate-900 flex flex-col items-center justify-between p-4 relative overflow-hidden">
                  <div className="w-full flex-1 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/60">
                    <img
                      src="/profile.jpg"
                      alt="R. Ramana - Assistant Professor"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="relative z-10 pt-3 pb-1 text-center">
                    <p className="font-display font-bold text-slate-900 dark:text-white text-base">
                      R. Ramana
                    </p>
                    <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      Assistant Professor &bull; Dept. of Computer Engineering
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Tech Badge */}
              <div className="absolute -bottom-3 -left-3 sm:-left-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-2.5 shadow-lg flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                  <Code2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Computer Engineering</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Teaching &amp; IT</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
