import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';

export interface CarouselSlide {
  image: string;
  badge: string;
  title: string;
  caption: string;
  tag: string;
}

export const ImageCarousel: React.FC = () => {
  const slides: CarouselSlide[] = [
    {
      image: '/src/assets/images/hero_student_analytics_1790991853806.jpg',
      badge: 'Course Practical Lab',
      title: 'Real-Time Data Analytics & Code Execution',
      caption: 'Every student learns by writing real SQL queries and analyzing live business datasets on their own workstation.',
      tag: 'Hands-on Training',
    },
    {
      image: '/src/assets/images/classroom_interactive_session_1790996137926.jpg',
      badge: 'In-Class Mentorship',
      title: 'Small Batches: 8–10 Students Only',
      caption: 'Interactive doubt clearance where mentors work directly with you through difficult machine learning and BI concepts.',
      tag: 'Personalized Guidance',
    },
    {
      image: '/src/assets/images/classroom_lab_training_1790991864874.jpg',
      badge: 'Mansarovar Campus',
      title: 'Fully-Equipped Data Science Lab',
      caption: 'Located at Agarwal Farm, Mansarovar with optical high-speed WiFi, dual displays, and power backup.',
      tag: 'Agarwal Farm, Jaipur',
    },
    {
      image: '/src/assets/images/students_graduation_celebration_1790996124798.jpg',
      badge: 'Student Memories',
      title: 'Celebrating Milestone Certifications & Placements',
      caption: 'Memories from our graduating analytics batches celebrating their course completion certificates and interview offers.',
      tag: 'Alumni Network',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
      }, 4200);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, slides.length]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div
      className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-slate-900 group"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Slides Viewport */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
        {slides.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />

              {/* Scrim Overlay for crisp legible text */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent" />

              {/* Slide Text Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white z-20">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] font-semibold text-sky-300 bg-sky-950/90 border border-sky-700/60 px-2.5 py-0.5 rounded-full">
                    {slide.badge}
                  </span>
                  <span className="text-[11px] font-medium text-slate-300">
                    · {slide.tag}
                  </span>
                </div>
                <h3 className="font-heading text-base sm:text-xl font-bold text-white drop-shadow-sm leading-tight">
                  {slide.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 mt-1 line-clamp-2 max-w-xl text-balance">
                  {slide.caption}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white backdrop-blur-sm border border-slate-700 opacity-80 hover:opacity-100 transition-all cursor-pointer"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      <button
        onClick={goToNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white backdrop-blur-sm border border-slate-700 opacity-80 hover:opacity-100 transition-all cursor-pointer"
        aria-label="Next image"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Bottom Controls Bar */}
      <div className="absolute top-3 right-3 z-30 flex items-center gap-2 bg-slate-950/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-700/50 text-[10px] text-slate-300">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="flex items-center gap-1 hover:text-white cursor-pointer"
          title={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
        >
          {isPlaying ? <Pause className="w-3 h-3 text-sky-400" /> : <Play className="w-3 h-3 text-emerald-400" />}
          <span>{isPlaying ? 'Auto' : 'Paused'}</span>
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-3 right-4 z-30 flex items-center gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              i === currentIndex
                ? 'w-6 bg-sky-400'
                : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
