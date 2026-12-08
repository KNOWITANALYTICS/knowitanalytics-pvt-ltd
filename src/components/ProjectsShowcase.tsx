import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface Project {
  title: string;
  category: 'analytics' | 'datascience' | 'all';
  tools: string[];
  impact: string;
  description: string;
  deliverables: string[];
  dataset: string;
}

export const ProjectsShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'analytics' | 'datascience'>('all');

  const projects: Project[] = [
    {
      title: 'Retail Omnichannel Performance & Executive BI Dashboard',
      category: 'analytics',
      tools: ['Power BI', 'SQL', 'DAX', 'Excel'],
      impact: 'Identified 18% Underperforming SKU Clusters Across 45 Stores',
      description: 'Built a production-grade Star Schema reporting system ingesting 2.4 million point-of-sale transactions. Configured dynamic time intelligence measures (YTD, YoY growth, rolling 90-day averages) and custom drill-through pages.',
      deliverables: ['Star Schema Data Model', '15+ Custom DAX KPIs', 'Executive Summary Page & Mobile View'],
      dataset: '2.4M Anonymized POS Retail Sales Records',
    },
    {
      title: 'Customer Churn Prediction & Retention Engine',
      category: 'datascience',
      tools: ['Python', 'Scikit-Learn', 'Pandas', 'XGBoost'],
      impact: '89.4% ROC-AUC Predictive Accuracy on Telecom Churn',
      description: 'Developed an automated machine learning pipeline that predicts customer defection risk 30 days prior to contract cancellation. Handled class imbalance using SMOTE and tuned hyperparameters with Bayesian search.',
      deliverables: ['Exploratory Data Analysis (EDA) Notebook', 'Cross-Validated XGBoost Classifier', 'Feature Importance & SHAP Values'],
      dataset: 'Telecom Subscription Dataset (70,000+ Profiles)',
    },
    {
      title: 'Financial Lending Credit Risk & Default Scoring System',
      category: 'analytics',
      tools: ['PostgreSQL', 'Python', 'Excel Power Query'],
      impact: 'Simulated 14% Reduction in Bad Debt Exposure',
      description: 'Formulated sophisticated SQL window queries and CTEs to reconstruct borrower repayment behaviors, debt-to-income ratios, and delinquency frequencies for an NBFC lending institution.',
      deliverables: ['Optimized SQL Schema & Stored Procedures', 'Credit Scorecard Logic in Excel', 'Executive Risk Presentation'],
      dataset: 'NBFC Consumer Loan Historical Portfolio',
    },
    {
      title: 'Healthcare Hospital Readmission & Patient Flow Visual Story',
      category: 'analytics',
      tools: ['Tableau Desktop', 'SQL', 'Statistics'],
      impact: 'Tracked 30-Day Readmission Drivers across 12 Departments',
      description: 'Crafted an executive visual analytics storyboard in Tableau. Used Level of Detail (LOD) FIXED expressions to calculate length of stay variances against federal benchmark guidelines.',
      deliverables: ['Interactive Tableau Storyboard', 'Custom Parameter Controls', 'Published Tableau Public Portfolio Link'],
      dataset: 'Multi-Center Clinical Inpatient Records',
    },
  ];

  const filteredProjects = activeTab === 'all' ? projects : projects.filter((p) => p.category === activeTab);

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs uppercase font-bold tracking-widest text-sky-700 dark:text-sky-400">
              Hands-On Projects
            </div>
            <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Real-World Capstones You Build
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
              Employers hire proof. Every graduate completes documented GitHub code and dashboard portfolios solving real enterprise problems.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-white dark:bg-slate-800 rounded-lg border border-slate-200/80 dark:border-slate-700 self-start md:self-auto shadow-2xs">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-slate-900 text-white dark:bg-sky-600 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              All Projects
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'analytics'
                  ? 'bg-slate-900 text-white dark:bg-sky-600 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Data Analytics
            </button>
            <button
              onClick={() => setActiveTab('datascience')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'datascience'
                  ? 'bg-slate-900 text-white dark:bg-sky-600 dark:text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Data Science
            </button>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-7 flex flex-col justify-between hover:shadow-lg transition-all duration-200"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-sky-700 dark:text-sky-400 font-semibold">
                    {project.dataset}
                  </span>
                </div>

                <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {project.title}
                </h3>

                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-800/80 px-3 py-1.5 rounded-lg mb-4 inline-block">
                  🎯 Business Impact: {project.impact}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Portfolio Deliverables
                </div>
                <div className="space-y-1 mb-4">
                  {project.deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Classroom Capstone</span>
                  <span className="font-semibold text-sky-700 dark:text-sky-400">Includes GitHub Code Review</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
