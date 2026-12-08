import React from 'react';
import { Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Aditya Mathur',
      prevRole: 'Non-Tech B.Com Graduate',
      placedRole: 'Junior Data Analyst',
      company: 'Analytics Consulting (Jaipur)',
      quote: 'I had zero coding background when I joined Knowit Analytics at Agarwal Farm. The batch had only 9 students, so the mentor sat beside me whenever I struggled with SQL joins or Python syntax. Within 4 months, I cleared my technical round with confidence.',
      highlight: 'Non-IT to Data Analyst Switch',
    },
    {
      name: 'Rohit Khandelwal',
      prevRole: 'B.Tech CSE Fresher',
      placedRole: 'Power BI / BI Developer',
      company: 'Enterprise IT Solutions',
      quote: 'Unlike big institutes that pack 40 people into a classroom, Knowit Analytics gave us daily hands-on practice. We built 4 major projects including an end-to-end retail dashboard that the interviewer literally asked me to demo live.',
      highlight: 'Selected in 2nd Interview Round',
    },
    {
      name: 'Priyanka Rathore',
      prevRole: 'Digital Marketing Executive',
      placedRole: 'Business Intelligence Analyst',
      company: 'Fintech Firm',
      quote: 'The 1-on-1 resume revamp and mock interview sessions were game changers. My mentor personally redesigned my LinkedIn and conducted 3 rigorous mock technical rounds before I appeared for real interviews.',
      highlight: 'Doubled Previous Compensation',
    },
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs uppercase font-bold tracking-widest text-sky-700 dark:text-sky-400">
            Student Outcomes
          </div>
          <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Real Stories From Our Jaipur Classroom
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Hear from students who trained in-person at our Mansarovar center and transitioned into rewarding analytics careers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/90 dark:border-slate-700 p-6 sm:p-7 flex flex-col justify-between hover:shadow-md transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-950/80 px-2.5 py-0.5 rounded-full">
                    {t.highlight}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                <div className="font-heading font-bold text-slate-900 dark:text-white text-sm">
                  {t.name}
                </div>
                <div className="text-xs text-sky-700 dark:text-sky-400 font-medium">
                  {t.placedRole}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Prior background: {t.prevRole}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Aggregate Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-slate-900 text-white rounded-2xl border border-slate-800">
          <div className="text-center p-3">
            <div className="font-heading text-2xl sm:text-3xl font-extrabold text-sky-400">8–10</div>
            <div className="text-xs text-slate-300 mt-1">Students Per Batch (Strict Cap)</div>
          </div>
          <div className="text-center p-3">
            <div className="font-heading text-2xl sm:text-3xl font-extrabold text-sky-400">9:30 - 1</div>
            <div className="text-xs text-slate-300 mt-1">Daily Timings with 30m Break</div>
          </div>
          <div className="text-center p-3">
            <div className="font-heading text-2xl sm:text-3xl font-extrabold text-sky-400">5 Days</div>
            <div className="text-xs text-slate-300 mt-1">Weekly Intensive Routine</div>
          </div>
          <div className="text-center p-3">
            <div className="font-heading text-2xl sm:text-3xl font-extrabold text-sky-400">100%</div>
            <div className="text-xs text-slate-300 mt-1">Job Placement Assistance</div>
          </div>
        </div>
      </div>
    </section>
  );
};
