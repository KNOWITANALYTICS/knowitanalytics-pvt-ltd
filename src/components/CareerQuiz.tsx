import React, { useState } from 'react';
import { HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface CareerQuizProps {
  onScrollTo: (id: string) => void;
}

export const CareerQuiz: React.FC<CareerQuizProps> = ({ onScrollTo }) => {
  const [step, setStep] = useState<number>(1);
  const [background, setBackground] = useState<string>('');
  const [mathComfort, setMathComfort] = useState<string>('');
  const [careerGoal, setCareerGoal] = useState<string>('');

  const handleReset = () => {
    setStep(1);
    setBackground('');
    setMathComfort('');
    setCareerGoal('');
  };

  const getRecommendation = () => {
    if (careerGoal === 'ml_engineer' || background === 'coding_cs' || mathComfort === 'advanced') {
      return {
        track: 'Data Science & Machine Learning Track (5–6 Months)',
        match: '96% Fit',
        badge: 'Recommended Track',
        summary: 'Your technical foundation and interest in predictive machine learning models make the comprehensive Data Science track ideal. You will master Python, machine learning algorithms, Scikit-Learn pipelines, and model deployment.',
        primaryTool: 'Python · Scikit-Learn · SQL · Machine Learning · Generative AI',
        roles: 'Data Scientist, ML Engineer, Advanced Analytics Modeler',
      };
    }
    return {
      track: 'Data Analytics Career Track (3–4 Months)',
      match: '98% Fit',
      badge: 'Recommended Track',
      summary: 'Your focus on business problem solving and immediate market employability aligns perfectly with the Data Analytics track. You will master Excel, SQL, Power BI, and Tableau to translate numbers into executive decisions.',
      primaryTool: 'Microsoft Excel · SQL Databases · Power BI · Tableau · Python EDA',
      roles: 'Data Analyst, BI Developer, Business Systems Analyst',
    };
  };

  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-700/60">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 bg-sky-950/80 border border-sky-800/80 px-3 py-1 rounded-full">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Career Guidance Diagnostic</span>
            </div>
            <div className="text-xs text-slate-400 font-mono">
              Step {step} of 3
            </div>
          </div>

          <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-2">
            Not sure whether to choose Data Analytics or Data Science?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mb-8">
            Answer 3 quick questions to discover which curriculum fits your educational background, math comfort, and career timeline best.
          </p>

          {/* Question 1 */}
          {step === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="text-sm font-semibold text-slate-200">
                1. What is your current educational or professional background?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'non_tech', label: 'Commerce / Arts / BBA / Non-IT', hint: 'No prior coding required' },
                  { id: 'stem', label: 'B.Tech / BCA / MCA / IT Grad', hint: 'Some programming exposure' },
                  { id: 'working_prof', label: 'Working Professional in Operations/Finance', hint: 'Wanting to transition into data' },
                  { id: 'coding_cs', label: 'Computer Science & Software', hint: 'Solid coding foundation' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setBackground(item.id);
                      setStep(2);
                    }}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      background === item.id
                        ? 'bg-sky-950 border-sky-400 text-white'
                        : 'bg-slate-800/60 border-slate-700 hover:border-slate-500 text-slate-200'
                    }`}
                  >
                    <div className="text-sm font-bold">{item.label}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{item.hint}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 2 */}
          {step === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="text-sm font-semibold text-slate-200">
                2. How comfortable are you with mathematics, statistics, and formulas?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'basic', label: 'Basic Business Math & Excel Logic', hint: 'Percentages, ratios, arithmetic' },
                  { id: 'moderate', label: 'Moderate Statistics', hint: 'Averages, standard deviation, graphs' },
                  { id: 'advanced', label: 'Love Math & Statistical Modeling', hint: 'Calculus, linear algebra, probability' },
                  { id: 'nervous', label: 'Nervous about Math', hint: 'Need gentle step-by-step guidance' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setMathComfort(item.id);
                      setStep(3);
                    }}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      mathComfort === item.id
                        ? 'bg-sky-950 border-sky-400 text-white'
                        : 'bg-slate-800/60 border-slate-700 hover:border-slate-500 text-slate-200'
                    }`}
                  >
                    <div className="text-sm font-bold">{item.label}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{item.hint}</div>
                  </button>
                ))}
              </div>
              <div className="pt-2">
                <button
                  onClick={() => setStep(1)}
                  className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
                >
                  ← Back to question 1
                </button>
              </div>
            </div>
          )}

          {/* Question 3 */}
          {step === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="text-sm font-semibold text-slate-200">
                3. What is your primary career objective?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'fast_job', label: 'Quickest Path to an Analytics Job (3–4 Mo)', hint: 'Master SQL, Excel & Power BI fast' },
                  { id: 'bi_specialist', label: 'Build Executive Dashboards & Insights', hint: 'Focus on business intelligence & storytelling' },
                  { id: 'ml_engineer', label: 'Machine Learning & Predictive AI Systems', hint: 'Deep dive into Python algorithms' },
                  { id: 'career_switch', label: 'Safe Transition with 100% Job Support', hint: 'Personalized 1-on-1 offline mentorship' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCareerGoal(item.id);
                      setStep(4);
                    }}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      careerGoal === item.id
                        ? 'bg-sky-950 border-sky-400 text-white'
                        : 'bg-slate-800/60 border-slate-700 hover:border-slate-500 text-slate-200'
                    }`}
                  >
                    <div className="text-sm font-bold">{item.label}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{item.hint}</div>
                  </button>
                ))}
              </div>
              <div className="pt-2">
                <button
                  onClick={() => setStep(2)}
                  className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
                >
                  ← Back to question 2
                </button>
              </div>
            </div>
          )}

          {/* Result Step */}
          {step === 4 && (
            <div className="bg-slate-800/90 border border-sky-500/40 rounded-2xl p-6 animate-fadeIn">
              {(() => {
                const rec = getRecommendation();
                return (
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-bold text-sky-400 bg-sky-950 px-3 py-1 rounded-md border border-sky-800">
                        {rec.badge} · {rec.match}
                      </span>
                      <button
                        onClick={handleReset}
                        className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Retake Quiz</span>
                      </button>
                    </div>

                    <h4 className="font-heading text-xl sm:text-2xl font-bold text-white mb-2">
                      {rec.track}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                      {rec.summary}
                    </p>

                    <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-700/80 mb-5 space-y-1.5 text-xs">
                      <div>
                        <span className="text-slate-400">Core Tools Covered: </span>
                        <strong className="text-white">{rec.primaryTool}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400">Target Designations: </span>
                        <strong className="text-white">{rec.roles}</strong>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => onScrollTo('contact')}
                        className="px-5 py-2.5 text-xs font-semibold text-slate-900 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <span>Book 2-Day Demo for this Track</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onScrollTo('syllabus')}
                        className="px-4 py-2.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors cursor-pointer"
                      >
                        Review Modules
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
