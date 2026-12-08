import React from 'react';
import { Logo } from './Logo';
import { Phone, Mail, MapPin, Globe, ArrowUp, Github } from 'lucide-react';

interface FooterProps {
  onOpenSyllabusModal: () => void;
  onOpenGitHubModal: () => void;
  onScrollTo: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenSyllabusModal,
  onOpenGitHubModal,
  onScrollTo,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand & Mission */}
          <div className="lg:col-span-5 space-y-4">
            <Logo theme="light" size="md" />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm mt-3">
              Knowit Analytics is Jaipur's dedicated offline training institute for Data Analytics and Data Science. Combining small 8–10 student batches, 9:30 AM – 1:00 PM immersive classroom training, and 100% job placement support.
            </p>

            <div className="space-y-2 pt-2 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>4/11, SFS, Agarwal Farm, Mansarovar, Jaipur, Rajasthan | 302020</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href="tel:+918949459908" className="hover:text-white transition-colors">
                  +91 8949459908
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href="mailto:knowitanalytics@gmail.com" className="hover:text-white transition-colors">
                  knowitanalytics@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-sky-400 shrink-0" />
                <span className="font-mono text-sky-300">knowitanalytics.github.io</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading text-xs uppercase font-bold tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onScrollTo('hero')}
                  className="hover:text-sky-400 transition-colors text-slate-400 cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('features')}
                  className="hover:text-sky-400 transition-colors text-slate-400 cursor-pointer"
                >
                  Classroom & Lab
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('syllabus')}
                  className="hover:text-sky-400 transition-colors text-slate-400 cursor-pointer"
                >
                  Curriculum
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('instructors')}
                  className="hover:text-sky-400 transition-colors text-slate-400 cursor-pointer"
                >
                  Mentors
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('batches')}
                  className="hover:text-sky-400 transition-colors text-slate-400 cursor-pointer"
                >
                  Timings & Discounts
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('contact')}
                  className="hover:text-sky-400 transition-colors text-slate-400 cursor-pointer"
                >
                  Contact & Location
                </button>
              </li>
            </ul>
          </div>

          {/* Courses & Offers */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-xs uppercase font-bold tracking-wider text-white">
              Programs & Offers
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="font-semibold text-slate-200">
                • Data Analytics Track (3–4 Months)
              </li>
              <li className="font-semibold text-slate-200">
                • Data Science & ML Track (5–6 Months)
              </li>
              <li className="text-emerald-400 font-medium pt-1">
                ✓ Free 2-Day Demo (Attend without paying first)
              </li>
              <li className="text-amber-400 font-medium">
                ✓ 1st 5 Students get 5% OFF
              </li>
              <li className="text-sky-400 font-medium">
                ✓ Flat 10% Referral Discount to Both
              </li>
              <li className="pt-2">
                <button
                  onClick={onOpenSyllabusModal}
                  className="text-sky-400 hover:text-sky-300 font-semibold cursor-pointer underline underline-offset-2"
                >
                  Download Prospectus PDF →
                </button>
              </li>
            </ul>
          </div>

          {/* GitHub Pages Host Info */}
          {/* <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading text-xs uppercase font-bold tracking-wider text-white">
              Free Hosting
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Configured specifically for GitHub Pages deployment under <strong className="text-slate-200 font-mono">knowitanalytics.github.io</strong>.
            </p>
            <button
              onClick={onOpenGitHubModal}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors cursor-pointer w-full justify-center"
            >
              <Github className="w-3.5 h-3.5 text-sky-400" />
              <span>GitHub Setup Guide</span>
            </button>
          </div> */}
        </div>

        {/* Bottom copyright & scroll-to-top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Knowit Analytics · IT Training Institute. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span>Jaipur, Rajasthan · 302020</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
