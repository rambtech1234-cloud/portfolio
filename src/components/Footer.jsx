import React from 'react';
import { GraduationCap, Mail, Github, Globe } from 'lucide-react';
import { navLinks, profileData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 border-b border-slate-800">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="font-display font-bold text-lg text-white">
                R. Ramana
              </span>
            </a>
            <p className="mt-2.5 text-sm text-slate-400 max-w-xs">
              Assistant Professor &amp; IT Professional based in {profileData.location}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social Placeholders */}
          <div className="flex items-center justify-center md:justify-end gap-3">
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Email R. Ramana"
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="#github-placeholder"
              onClick={(e) => e.preventDefault()}
              aria-label="GitHub Profile Placeholder"
              title="GitHub (Placeholder)"
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="#website-placeholder"
              onClick={(e) => e.preventDefault()}
              aria-label="Academic Profile Placeholder"
              title="Website (Placeholder)"
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors"
            >
              <Globe className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400 text-center">
          <p>&copy; 2026 R. Ramana. All Rights Reserved.</p>
          <p className="text-slate-400">
            Designed with passion for Teaching and Technology.
          </p>
        </div>
      </div>
    </footer>
  );
}
