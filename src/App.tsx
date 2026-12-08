/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ToolsCloud } from './components/ToolsCloud';
import { Features } from './components/Features';
import { Syllabus } from './components/Syllabus';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { Instructors } from './components/Instructors';
import { BatchesSchedule } from './components/BatchesSchedule';
import { CareerQuiz } from './components/CareerQuiz';
import { Testimonials } from './components/Testimonials';
import { LocationMap } from './components/LocationMap';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SyllabusModal } from './components/SyllabusModal';
import { GitHubPagesModal } from './components/GitHubPagesModal';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [syllabusModalOpen, setSyllabusModalOpen] = useState(false);
  const [gitHubModalOpen, setGitHubModalOpen] = useState(false);

  // Initialize theme from localStorage or system preference
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('knowit_theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('knowit_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('knowit_theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col selection:bg-sky-600 selection:text-white transition-colors">
      {/* Top Announcement Bar */}
      <div className="bg-slate-950 text-white text-[11px] sm:text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-hidden truncate">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="font-semibold text-sky-400">Class Timings:</span>
            <span className="truncate text-slate-300">
              9:30 AM – 1:00 PM (30m break) · 5 Days a Week · Free 2-Day Demo Trial · First 5 Students Get 5% OFF!
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setGitHubModalOpen(true)}
              className="hidden md:inline-flex items-center gap-1.5 text-slate-400 hover:text-white font-mono transition-colors text-[11px] underline underline-offset-2 cursor-pointer"
            >
              <span>knowitanalytics.github.io</span>
            </button>
            <a
              href="tel:+918949459908"
              className="text-sky-300 hover:text-white font-semibold transition-colors"
            >
              +91 8949459908
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <Navbar
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        onOpenSyllabusModal={() => setSyllabusModalOpen(true)}
        onOpenGitHubModal={() => setGitHubModalOpen(true)}
        onScrollTo={handleScrollTo}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Hero Section with auto-rotating image carousel on top view */}
        <Hero
          onOpenSyllabusModal={() => setSyllabusModalOpen(true)}
          onScrollTo={handleScrollTo}
        />

        {/* Tools & Curriculum Cloud */}
        <ToolsCloud />

        {/* Classroom & Pedagogy Pillars */}
        <Features onScrollTo={handleScrollTo} />

        {/* Comprehensive Syllabus Breakdown */}
        <Syllabus
          onOpenSyllabusModal={() => setSyllabusModalOpen(true)}
          onScrollTo={handleScrollTo}
        />

        {/* Capstone Projects Showcase */}
        {/* <ProjectsShowcase /> */}

        {/* In-Person Faculty Mentors */}
        {/* <Instructors onScrollTo={handleScrollTo} /> */}

        {/* Class Timings, Free 2-Day Demo & 3 Discount Tiers */}
        <BatchesSchedule onScrollTo={handleScrollTo} />

        {/* Diagnostic Career Track Quiz */}
        <CareerQuiz onScrollTo={handleScrollTo} />

        {/* Student Testimonials */}
        {/* <Testimonials /> */}

        {/* Center Location & Maps Guide */}
        {/* <LocationMap /> */}

        {/* Booking Form for Free 2-Day Demo */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenSyllabusModal={() => setSyllabusModalOpen(true)}
        onOpenGitHubModal={() => setGitHubModalOpen(true)}
        onScrollTo={handleScrollTo}
      />

      {/* Modals */}
      <SyllabusModal
        isOpen={syllabusModalOpen}
        onClose={() => setSyllabusModalOpen(false)}
        onScrollTo={handleScrollTo}
      />

      <GitHubPagesModal
        isOpen={gitHubModalOpen}
        onClose={() => setGitHubModalOpen(false)}
      />

      {/* Sticky Floating Mobile WhatsApp Button */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2.5">
        <a
          href="https://wa.me/918949459908?text=Hello%20Knowit%20Analytics!%20I%20want%20to%20attend%20the%20Free%202-Day%20Demo%20(9:30am-1pm)%20at%20Mansarovar,%20Jaipur."
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-105"
          aria-label="Chat on WhatsApp with admissions"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      </div>
    </div>
  );
}
