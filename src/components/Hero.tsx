import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, Sparkles, MessageCircle, Clock, Calendar, Gift } from 'lucide-react';
import { ImageCarousel } from './ImageCarousel';

interface HeroProps {
  onOpenSyllabusModal: () => void;
  onScrollTo: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenSyllabusModal, onScrollTo }) => {
  return (
    <section id="hero" className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden bg-gradient-to-b from-sky-50/70 via-slate-50/40 to-white dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950 transition-colors">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20">
        <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-sky-300/30 dark:bg-sky-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-amber-200/30 dark:bg-amber-600/10 rounded-full blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Tagline kicker */}
            <div className="inline-flex items-center gap-2 mb-4 text-xs font-semibold text-sky-800 dark:text-sky-300 bg-sky-100/80 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-800 px-3.5 py-1.5 rounded-full w-fit">
              <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>Think Data, Think Future · Jaipur's Offline IT Institute</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.14] text-balance">
              Master Data Analytics & Data Science in Jaipur
            </h1>

            {/* Subhead / Routine Highlight */}
            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Fully offline Classroom based IT Training Cohort in Data Science and Analytics. Master Concepts of <strong className="font-semibold text-slate-900 dark:text-white">Excel, SQL, Python, Power BI, Tableau & Gen AI</strong> through Industory based capstone projects with in-person mentoring & guidance.
            </p>

            {/* Daily Routine & Trial Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5">
              {/* <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                <Clock className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                <span><strong className="font-semibold text-slate-900 dark:text-white">Timing:</strong> 9:30 AM – 1:00 PM</span>
              </div> */}
              <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                <Calendar className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                <span><strong className="font-semibold text-slate-900 dark:text-white">Schedule:</strong> 4 Days a week</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span><strong className="font-semibold text-slate-900 dark:text-white">Trial:</strong> Free 2-Day Classroom Demo</span>
              </div>
              {/* <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                <Gift className="w-4 h-4 text-amber-500 shrink-0" />
                <span><strong className="font-semibold text-slate-900 dark:text-white">1st Offer:</strong> First 5 students get 5% OFF</span>
              </div> */}
            </div>

            {/* Primary Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={() => onScrollTo('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 rounded-lg shadow-sm transition-all hover:shadow cursor-pointer"
              >
                <span>Book Free 2-Day Demo</span>
                <ArrowRight className="w-4 h-4 text-sky-400 dark:text-white" />
              </button>

              <button
                onClick={onOpenSyllabusModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                <span>Explore Syllabus</span>
              </button>

              <a
                href="https://wa.me/918949459908?text=Hello%20Knowit%20Analytics!%20I%20want%20to%20attend%20the%20Free%202-Day%20Classroom%20Demo%20(9:30am-1pm)%20at%20Mansarovar,%20Jaipur."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 hover:bg-emerald-100 border border-emerald-200 dark:border-emerald-800 rounded-lg transition-colors"
                title="Chat with counseling on WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Auto-Sliding Image Carousel on Top First View */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Carousel Component */}
              <ImageCarousel />

              {/* Quick Subtitle under carousel */}
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 px-1">
                <span>📸 Classroom, Courses & Student Memories</span>
                <span className="font-semibold text-sky-600 dark:text-sky-400">Slides auto-rotate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
