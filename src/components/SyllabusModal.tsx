import React, { useState } from 'react';
import { X, CheckCircle2, Award, Printer } from 'lucide-react';
import { Logo } from './Logo';

interface SyllabusModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScrollTo: (id: string) => void;
}

export const SyllabusModal: React.FC<SyllabusModalProps> = ({ isOpen, onClose, onScrollTo }) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSimulatedDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      window.print();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col text-slate-800 dark:text-slate-200">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <Logo variant="mark" size="sm" />
            <div>
              <h3 className="font-heading font-bold text-lg text-white">
                Knowit Analytics Prospectus
              </h3>
              <p className="text-xs text-slate-300">
                Data Analytics & Data Science Curriculum Overview · Jaipur
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Key Brochure Highlights */}
          <div className="p-4 bg-sky-50 dark:bg-sky-950/40 rounded-xl border border-sky-200/80 dark:border-sky-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-sky-800 dark:text-sky-300 uppercase tracking-wider block">
                Classroom Routine & Schedule
              </span>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-0.5">
                Daily timing: <strong>9:30 AM – 1:00 PM</strong> (includes 30m break) · <strong>5 Days a week</strong> · Free 2-Day Demo trial available.
              </p>
            </div>
            <button
              onClick={handleSimulatedDownload}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 rounded-lg shadow-sm transition-colors cursor-pointer shrink-0"
            >
              <Printer className="w-4 h-4 text-sky-400 dark:text-white" />
              <span>Print / Save PDF</span>
            </button>
          </div>

          {downloadSuccess && (
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-lg text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Syllabus opened in print view! You can save as PDF or print directly.</span>
            </div>
          )}

          {/* Detailed Course Matrix */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-slate-900 dark:text-white text-base">
              Course Matrix & Tools Included
            </h4>

            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden text-xs">
              <div className="grid grid-cols-12 bg-slate-100 dark:bg-slate-800 p-3 font-bold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                <div className="col-span-5 sm:col-span-4">Module / Technology</div>
                <div className="col-span-4 sm:col-span-5">Core Capabilities Mastered</div>
                <div className="col-span-3 text-right">Track Inclusion</div>
              </div>

              {[
                {
                  mod: 'Microsoft Excel & Power Query',
                  skills: 'XLOOKUP, Dynamic Pivot Tables, Data Modeling, Dashboard Automation',
                  tracks: 'Both Tracks',
                },
                {
                  mod: 'SQL Relational Databases',
                  skills: 'PostgreSQL, Window Functions, CTEs, Joins, Query Optimization',
                  tracks: 'Both Tracks',
                },
                {
                  mod: 'Power BI Business Intelligence',
                  skills: 'Star Schemas, Complex DAX Measures, Executive KPI Reports',
                  tracks: 'Both Tracks',
                },
                {
                  mod: 'Tableau Visual Analytics',
                  skills: 'Visual Storytelling, LOD Calculations, Public Portfolios',
                  tracks: 'Both Tracks',
                },
                {
                  mod: 'Python for Data Analysis',
                  skills: 'NumPy, Pandas DataFrames, Data Cleaning, Matplotlib, Seaborn',
                  tracks: 'Both Tracks',
                },
                {
                  mod: 'Generative AI & LLMs for Data',
                  skills: 'Prompt Engineering for Analysts, ChatGPT & Claude workflows',
                  tracks: 'Both Tracks',
                },
                {
                  mod: 'Statistics & Probability',
                  skills: 'Hypothesis Testing, A/B Testing, Central Limit Theorem, SciPy',
                  tracks: 'Data Science Only',
                },
                {
                  mod: 'Machine Learning Algorithms',
                  skills: 'Supervised (Regression/XGBoost), Unsupervised (K-Means, PCA)',
                  tracks: 'Data Science Only',
                },
                {
                  mod: 'Model Deployment & APIs',
                  skills: 'Streamlit UI, FastAPI endpoints, Model Serving',
                  tracks: 'Data Science Only',
                },
                {
                  mod: '100% Job Assistance & Mocks',
                  skills: 'ATS Resume, LinkedIn overhaul, 1-on-1 Mock Interviews, Referrals',
                  tracks: 'Both Tracks',
                },
              ].map((row, idx) => (
                <div
                  key={row.mod}
                  className={`grid grid-cols-12 p-3 items-center ${
                    idx % 2 === 0
                      ? 'bg-white dark:bg-slate-900'
                      : 'bg-slate-50/50 dark:bg-slate-800/40'
                  } border-b border-slate-100 dark:border-slate-800 last:border-b-0`}
                >
                  <div className="col-span-5 sm:col-span-4 font-semibold text-slate-900 dark:text-white">
                    {row.mod}
                  </div>
                  <div className="col-span-4 sm:col-span-5 text-slate-600 dark:text-slate-300">
                    {row.skills}
                  </div>
                  <div className="col-span-3 text-right">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${
                        row.tracks === 'Both Tracks'
                          ? 'bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300'
                          : 'bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300'
                      }`}
                    >
                      {row.tracks}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certificate & Campus Note */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-3">
            <Award className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-900 dark:text-white font-semibold block mb-0.5">
                Accredited Course Completion Certificate
              </strong>
              Upon submitting assignments and capstones, students receive an accredited Certificate of Completion with a unique verification code.
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            📍 4/11, SFS, Agarwal Farm, Mansarovar, Jaipur
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onScrollTo('contact');
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              Book 2-Day Demo
            </button>
            <button
              onClick={onClose}
              className="px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
