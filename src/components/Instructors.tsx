import React from 'react';
import { Award, Briefcase, GraduationCap, CheckCircle2, MessageSquare } from 'lucide-react';

interface InstructorsProps {
  onScrollTo: (id: string) => void;
}

export const Instructors: React.FC<InstructorsProps> = ({ onScrollTo }) => {
  const instructors = [
    {
      name: 'Manish Sharma',
      role: 'Lead Data Scientist & Principal Mentor',
      experience: '8+ Years Industry Experience',
      image: '/src/assets/images/instructor_data_scientist_1790992035459.jpg',
      bio: 'Ex-Senior Analytics Consultant with enterprise experience building predictive models, SQL data warehouses, and automated Python analytics pipelines. Guides students through daily hands-on coding and realistic business case studies.',
      specialties: ['Python Data Stack (Pandas/NumPy)', 'Advanced PostgreSQL & Data Warehousing', 'Machine Learning & Scikit-Learn', 'Generative AI Workflows & LLMs'],
      credentials: ['M.Tech in Computer Science / Data Systems', 'Certified TensorFlow & Scikit Developer', 'Mentored 450+ Analytics Students'],
    },
    {
      name: 'Pooja Verma',
      role: 'Senior Business Intelligence Architect',
      experience: '7+ Years Enterprise Experience',
      image: '/src/assets/images/instructor_bi_specialist_1790992053635.jpg',
      bio: 'Enterprise BI Specialist specializing in Star Schema data modeling, complex DAX formulas, and executive Tableau visualizations. Has designed mission-critical KPI dashboards for retail, logistics, and healthcare organizations.',
      specialties: ['Power BI Data Modeling & DAX', 'Tableau Visual Storytelling & LODs', 'Advanced Microsoft Excel & Power Query', 'Business Translation & Stakeholder Storytelling'],
      credentials: ['Microsoft Certified Power BI Data Analyst Associate', 'Tableau Certified Desktop Specialist', 'Corporate BI Corporate Consultant'],
    },
  ];

  return (
    <section id="instructors" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs uppercase font-bold tracking-widest text-sky-700 dark:text-sky-400">
            Expert Faculty
          </div>
          <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Learn from Seasoned Practitioners
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Taught in-person by data professionals who bring genuine industry experience to your classroom every day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {instructors.map((instructor) => (
            <div
              key={instructor.name}
              className="bg-slate-50 dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center mb-6">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-sky-100 dark:border-sky-800 shadow-sm shrink-0">
                    <img
                      src={instructor.image}
                      alt={instructor.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold text-sky-800 dark:text-sky-300 bg-sky-100/70 dark:bg-sky-950/70 px-2.5 py-1 rounded-md border border-sky-200 dark:border-sky-800">
                      {instructor.experience}
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-2">
                      {instructor.name}
                    </h3>
                    <div className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                      {instructor.role}
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {instructor.bio}
                </p>

                {/* Specialties */}
                <div className="mb-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Core Domain Mastery</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {instructor.specialties.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Credentials */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>Certifications & Pedigree</span>
                  </div>
                  <ul className="space-y-1">
                    {instructor.credentials.map((cred) => (
                      <li key={cred} className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom mentor footer */}
              <div className="px-6 py-4 bg-slate-100/70 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-400 font-medium">Daily In-Person Doubt Support</span>
                <button
                  onClick={() => onScrollTo('contact')}
                  className="font-semibold text-sky-700 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-300 cursor-pointer"
                >
                  Schedule Center Visit →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Mentorship Guarantee Callout */}
        <div className="mt-12 bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-950 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-sky-700 dark:text-sky-400" />
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Personalized Desk Mentorship
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
                Because every batch is strictly limited to 8–10 students, your mentor knows your personal learning pace and assists you during daily 9:30 AM – 1:00 PM practical lab hours.
              </p>
            </div>
          </div>

          <button
            onClick={() => onScrollTo('contact')}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-sky-400 dark:text-white" />
            <span>Meet Mentors at Center</span>
          </button>
        </div>
      </div>
    </section>
  );
};
