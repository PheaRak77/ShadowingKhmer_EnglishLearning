import React, { memo } from 'react';
import { Headphones, Globe, Mail, Github } from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-12 bg-white border-t border-slate-200/80">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: Minimal Brand Emblem & Compact Copyright */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#2563EB] flex items-center justify-center text-white shadow-sm shrink-0">
              <Headphones className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm tracking-tight text-slate-900">
              Shadowing<span className="text-[#2563EB]">Khmer</span>
            </span>
            <span className="text-slate-300 hidden xs:inline">|</span>
            <span className="text-xs text-slate-500">
              © {currentYear}{' '}
              <a
                href="https://www.ypheareak.site/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-700 hover:text-[#2563EB] transition-colors"
              >
                Yorn Pheareak
              </a>
            </span>
          </div>

          {/* Right: Clean Modern Icon-Pill Links */}
          <div className="flex items-center gap-2">
            <a
              href="https://www.ypheareak.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-[#2563EB] border border-transparent hover:border-blue-200 text-xs font-semibold transition-all"
              title="Official Website"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Website</span>
            </a>

            <a
              href="https://github.com/PheaRak77"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-transparent text-xs font-semibold transition-all"
              title="GitHub Profile"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href="mailto:yornpheareak168@gmail.com"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-transparent hover:border-rose-200 text-xs font-semibold transition-all"
              title="Contact via Email"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);
