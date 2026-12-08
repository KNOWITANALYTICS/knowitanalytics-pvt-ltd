import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Phone, Menu, X, ArrowUpRight, BookOpen } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  onOpenSyllabusModal: () => void;
  onOpenGitHubModal: () => void;
  onScrollTo: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  onToggleTheme,
  onOpenSyllabusModal,
  onOpenGitHubModal,
  onScrollTo,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Courses', target: 'syllabus' },
    { label: 'Classroom & Lab', target: 'features' },
    // { label: 'Instructors', target: 'instructors' },
    { label: 'Timings & Trial', target: 'batches' },
    { label: 'Contact', target: 'contact' },
  ];

  const handleNavClick = (target: string) => {
    setMobileMenuOpen(false);
    onScrollTo(target);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${isScrolled
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 dark:border-slate-800 py-3'
          : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200/50 dark:border-slate-800/60 py-4'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Zone 1: Single element brand wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="flex items-center transition-opacity hover:opacity-90 shrink-0"
            aria-label="Knowit Analytics Home"
          >
            <Logo size="md" theme={darkMode ? 'light' : 'dark'} />
          </a>

          {/* Zone 2: 4-6 text navigation links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700 dark:text-slate-200">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => handleNavClick(link.target)}
                className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors cursor-pointer py-1 relative text-[14px]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Primary actions & Theme Toggle */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href="tel:+918949459908"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-colors whitespace-nowrap"
              title="Call Knowit Analytics Mansarovar Jaipur"
            >
              <Phone className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>+91 8949459908</span>
            </a>

            <ThemeToggle darkMode={darkMode} onToggle={onToggleTheme} />

            <button
              onClick={() => handleNavClick('contact')}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 rounded-lg transition-all shadow-sm whitespace-nowrap cursor-pointer"
            >
              <span>Free 2-Day Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-sky-400 dark:text-white" />
            </button>
          </div>

          {/* Mobile buttons */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <ThemeToggle darkMode={darkMode} onToggle={onToggleTheme} />
            <a
              href="tel:+918949459908"
              className="p-2 text-slate-700 dark:text-slate-300 hover:text-sky-600"
              aria-label="Call Now"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 shadow-xl animate-fadeIn">
          <nav className="flex flex-col space-y-2 mb-4">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => handleNavClick(link.target)}
                className="text-left py-2 px-2 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSyllabusModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-lg"
            >
              <BookOpen className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              Download Full Syllabus PDF
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 rounded-lg"
            >
              Book Free 2-Day Demo (9:30 AM - 1 PM)
              <ArrowUpRight className="w-4 h-4 text-sky-400 dark:text-white" />
            </button>
            <div className="text-center text-xs text-slate-500 dark:text-slate-400 mt-2">
              📍 4/11, SFS, Agarwal Farm, Mansarovar, Jaipur
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
