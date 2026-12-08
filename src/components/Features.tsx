import React from 'react';
import { GraduationCap, Users, Laptop, Building2, Briefcase, Award, Check } from 'lucide-react';

interface FeaturesProps {
  onScrollTo: (id: string) => void;
}

export const Features: React.FC<FeaturesProps> = ({ onScrollTo }) => {
  const pillars = [
    {
      icon: <GraduationCap className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      title: 'Classroom-Based Skill Development',
      badge: 'Certified Pedagogy',
      description: 'Structured in-person sessions combining concept breakdowns on whiteboards followed immediately by hands-on desk exercises. Verified course completion certificate upon capstone submission.',
      highlights: ['Step-by-step logic building', 'Daily instructor code reviews', 'Accredited certificate with QR verification'],
    },
    {
      icon: <Users className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      title: 'Small Batches: 8–10 Students',
      badge: 'High Faculty Ratio',
      description: 'No crowded 50-student halls. We maintain a strict ceiling of 8 to 10 students per batch so our faculty can personally review your code, troubleshoot syntax errors, and track your progress.',
      highlights: ['Dedicated workstation for every student', 'Immediate doubt resolution', 'Supportive peer collaboration'],
    },
    {
      icon: <Laptop className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      title: 'Project-Based Learning',
      badge: 'Portfolio Centric',
      description: 'You will clean messy real-world files, write production SQL queries, and design Power BI & Tableau dashboards that solve actual business challenges in retail, banking, and healthcare.',
      highlights: ['10+ Capstone project deliverables', 'GitHub portfolio setup & documentation', 'Real corporate datasets'],
    },
    {
      icon: <Building2 className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      title: '100% Offline Training in Jaipur',
      badge: 'Mansarovar Campus',
      description: 'Focused learning atmosphere at Agarwal Farm, Mansarovar equipped with high-speed fiber internet, dual display systems, and continuous power backup.',
      highlights: ['Centrally located at Agarwal Farm', 'Near Mansarovar metro & bus stops', 'Distraction-free practical environment'],
    },
    {
      icon: <Briefcase className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      title: '100% Job Assistance',
      badge: 'Career Acceleration',
      description: 'Dedicated career development pipeline helping you craft ATS-vetted resumes, optimize your LinkedIn profile, and ace technical mock interviews with senior analytics managers.',
      highlights: ['ATS resume optimization', 'Technical mock rounds on SQL & Python', 'Referrals to hiring partners'],
    },
  ];

  return (
    <section id="features" className="py-20 bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs uppercase font-bold tracking-widest text-sky-700 dark:text-sky-400">
            Why Choose Knowit Analytics
          </div>
          <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            The In-Person Advantage: Classroom Learning in Jaipur
          </h2>
          {/* <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Recorded video tutorials often leave students stuck on syntax bugs. Our offline classroom provides face-to-face mentorship and daily accountability.
          </p> */}
        </div>

        {/* 5 Pillars Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 p-6 flex flex-col justify-between shadow-2xs hover:shadow-md transition-all duration-200 ${idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/80 border border-sky-100 dark:border-sky-800/80 flex items-center justify-center">
                    {pillar.icon}
                  </div>
                  <span className="text-[11px] font-semibold text-sky-800 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 px-2.5 py-1 rounded-md border border-sky-100 dark:border-sky-800/80">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700/80 space-y-1.5">
                {pillar.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Guarantee / Callout Card */}
          <div className="bg-gradient-to-br from-slate-900 to-sky-950 text-white rounded-2xl p-6 flex flex-col justify-between shadow-md border border-slate-800">
            <div>
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center mb-4">
                <Award className="w-5 h-5 text-sky-300" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-2">
                Free 2-Day Classroom Demo
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                Experience our classroom training firsthand. Join a batch from 9:30 AM to 1:00 PM for 2 full days without paying first.
              </p>
            </div>
            <button
              onClick={() => onScrollTo('contact')}
              className="w-full py-2.5 px-4 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors text-center cursor-pointer"
            >
              Book 2-Day Demo Session
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
