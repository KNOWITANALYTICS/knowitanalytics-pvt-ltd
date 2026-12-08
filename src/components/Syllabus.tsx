import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, Layers, CheckCircle2, ArrowRight, Download, Award } from 'lucide-react';

interface Module {
  title: string;
  duration: string;
  tools: string[];
  description: string;
  topics: string[];
  project: string;
}

interface SyllabusProps {
  onOpenSyllabusModal: () => void;
  onScrollTo: (id: string) => void;
}

export const Syllabus: React.FC<SyllabusProps> = ({ onOpenSyllabusModal, onScrollTo }) => {
  const [activeCourse, setActiveCourse] = useState<'analytics' | 'datascience'>('analytics');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const analyticsModules: Module[] = [
    {
      title: 'Module 1: Advanced Microsoft Excel & Business Modeling',
      duration: '3 Weeks',
      tools: ['Excel', 'Power Query', 'Pivot Tables'],
      description: 'Master advanced spreadsheet manipulation, data cleaning, automated reporting, and executive financial/operational dashboards.',
      topics: [
        'Advanced formulas: XLOOKUP, INDEX/MATCH, SUMIFS, nested logic',
        'Data cleaning with Power Query: unpivoting, merging, automated refreshes',
        'Dynamic Pivot Tables, slicers, timelines, and calculated fields',
        'What-If Analysis, Goal Seek, Data Tables, and Scenario Manager',
        'Building interactive executive sales & inventory dashboards in Excel',
      ],
      project: 'Executive Sales & Margin Performance Dashboard with Automated Refresh',
    },
    {
      title: 'Module 2: Relational Databases & SQL for Analytics',
      duration: '4 Weeks',
      tools: ['PostgreSQL', 'MySQL', 'DBeaver'],
      description: 'Extract, transform, and aggregate data directly from production databases with enterprise-level SQL querying.',
      topics: [
        'Database architecture: schemas, primary/foreign keys, ER diagrams',
        'Data Retrieval: SELECT, WHERE, GROUP BY, HAVING, ORDER BY',
        'Multi-table queries: INNER, LEFT, RIGHT, FULL OUTER & Self JOINs',
        'Advanced Window Functions: ROW_NUMBER(), DENSE_RANK(), LAG(), LEAD()',
        'Common Table Expressions (CTEs), Subqueries, and Stored Procedures',
        'Query optimization, indexing strategies, and database performance',
      ],
      project: 'E-Commerce Database Schema Design & Cohort Retention Querying',
    },
    {
      title: 'Module 3: Business Intelligence with Power BI',
      duration: '3 Weeks',
      tools: ['Power BI Desktop', 'DAX', 'Power BI Service'],
      description: 'Transform raw datasets into actionable business intelligence dashboards with star schemas and advanced DAX formulas.',
      topics: [
        'Connecting diverse data sources and building Star/Snowflake schemas',
        'Data transformation in Power Query M-code editor',
        'DAX Fundamentals: Calculated Columns vs Measures, Context Transition',
        'Advanced DAX: CALCULATE(), ALL(), FILTER(), Time Intelligence (YTD, MTD, YoY)',
        'Custom visuals, drill-through pages, bookmarks, and mobile layout design',
        'Publishing to Power BI Service, workspace management, and scheduled refreshes',
      ],
      project: 'End-to-End Retail Omnichannel Revenue & Customer Analytics Dashboard',
    },
    {
      title: 'Module 4: Visual Analytics & Storytelling with Tableau',
      duration: '2 Weeks',
      tools: ['Tableau Desktop', 'Tableau Public'],
      description: 'Craft persuasive data stories that communicate complex numerical findings with clarity to C-level executives.',
      topics: [
        'Visual best practices, chart selection, and perceptual psychology',
        'Calculated fields, dual-axis charts, and reference bands',
        'Level of Detail (LOD) expressions: FIXED, INCLUDE, EXCLUDE',
        'Interactive dashboard actions: filter, highlight, URL parameters',
        'Creating animated data stories and executive presentation decks',
      ],
      project: 'Global Logistics Supply Chain Disruption & SLA Storyboard',
    },
    {
      title: 'Module 5: Python for Data Analysis & Exploratory Analytics',
      duration: '3 Weeks',
      tools: ['Python 3', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
      description: 'Harness the versatility of Python for automated data extraction, exploratory data analysis (EDA), and pattern detection.',
      topics: [
        'Python programming fundamentals: variables, control flow, functions',
        'NumPy arrays, vectorization, and mathematical transformations',
        'Pandas DataFrames: filtering, grouping, merging, handling nulls',
        'Statistical plotting with Seaborn and custom Matplotlib themes',
        'Exploratory Data Analysis (EDA) workflow on unstructured raw datasets',
      ],
      project: 'Real Estate Valuation & Neighborhood Pricing Trend Analysis in Python',
    },
    {
      title: 'Module 6: Generative AI for Analysts & Capstone Defense',
      duration: '1 Week',
      tools: ['ChatGPT', 'Claude', 'GitHub', 'Portfolio'],
      description: 'Leverage modern Generative AI to accelerate query writing, documentation, and automated insight generation.',
      topics: [
        'Prompt engineering for SQL query optimization and Python debugging',
        'Using Gen AI for automated executive report drafting and anomaly spotting',
        'Structuring GitHub repositories and live portfolio websites',
        'Final Capstone project presentation and defense before mentors',
      ],
      project: 'End-to-End Enterprise Capstone Defense and Portfolio Deployment',
    },
    {
      title: 'Module 7: 100% Job Assistance & Interview Preparation',
      duration: 'Ongoing',
      tools: ['ATS Resume', 'LinkedIn', 'Mock Interviews'],
      description: 'Complete placement readiness training with industry veterans to ensure you confidently clear technical and HR rounds.',
      topics: [
        'ATS-compliant Data Analyst resume craftsmanship',
        'LinkedIn optimization and cold outreach strategies for analytics recruiters',
        'Live 1-on-1 technical mock interviews (SQL live coding + Case Studies)',
        'Business acumen, behavioral questions, and salary negotiation tactics',
      ],
      project: 'Verified ATS Resume + Portfolio Showcase + 3 Mock Interviews',
    },
  ];

  const dataScienceModules: Module[] = [
    ...analyticsModules.slice(0, 5),
    {
      title: 'Module 6: Applied Mathematics & Statistics for Data Science',
      duration: '3 Weeks',
      tools: ['SciPy', 'Statsmodels', 'Probability'],
      description: 'Ground your models in sound statistical theory, probability distributions, and rigorous hypothesis testing.',
      topics: [
        'Descriptive statistics, variance, standard deviation, skewness',
        'Probability distributions: Normal, Binomial, Poisson, Central Limit Theorem',
        'Hypothesis Testing: t-tests, ANOVA, Chi-Square, p-values',
        'A/B testing methodology, sample size estimation, and confidence intervals',
        'Correlation vs causation and regression assumptions validation',
      ],
      project: 'Digital Product A/B Testing & Conversion Rate Significance Study',
    },
    {
      title: 'Module 7: Machine Learning Algorithms & Predictive Modeling',
      duration: '4 Weeks',
      tools: ['Scikit-Learn', 'XGBoost', 'Jupyter'],
      description: 'Build, evaluate, and tune production-ready supervised and unsupervised machine learning algorithms.',
      topics: [
        'Supervised Learning: Linear Regression, Ridge/Lasso regularization',
        'Classification: Logistic Regression, Decision Trees, Random Forests, XGBoost',
        'Unsupervised Learning: K-Means Clustering, Hierarchical, PCA dimensionality reduction',
        'Evaluation metrics: Precision, Recall, F1-Score, ROC-AUC curve, Confusion Matrix',
        'Hyperparameter tuning with GridSearchCV and cross-validation techniques',
      ],
      project: 'Customer Churn Prediction & High-Risk Retention Engine for SaaS',
    },
    {
      title: 'Module 8: Feature Engineering & Advanced ML Pipelines',
      duration: '2 Weeks',
      tools: ['Feature-Engine', 'Scikit-Learn Pipelines'],
      description: 'Engineer high-signal features from raw tabular, temporal, and categorical data to maximize predictive accuracy.',
      topics: [
        'Handling outliers, missing values, and high-cardinality categorical data',
        'Target encoding, frequency encoding, log and Box-Cox transformations',
        'Time series feature extraction: rolling windows, lag variables, seasonality',
        'Building robust, leakage-free Scikit-Learn Pipelines',
      ],
      project: 'Automated Loan Default Risk Scoring Model for Financial Services',
    },
    {
      title: 'Module 9: Generative AI, LLMs & Model Deployment',
      duration: '2 Weeks',
      tools: ['Streamlit', 'FastAPI', 'Gemini / OpenAI API', 'Docker'],
      description: 'Deploy interactive web apps for your ML models and integrate cutting-edge Generative AI capabilities.',
      topics: [
        'Building interactive web frontends for models using Streamlit',
        'Creating REST APIs with FastAPI to serve machine learning predictions',
        'Integrating Large Language Models (LLMs) via APIs for intelligent summarization',
        'Prompt engineering, RAG architecture concepts, and responsible AI practices',
      ],
      project: 'Interactive AI-Powered Medical Diagnosis Support App on Streamlit',
    },
    {
      title: 'Module 10: Capstone Defense & 100% Career Assistance',
      duration: 'Ongoing',
      tools: ['GitHub', 'Portfolio', 'Mock Technical Rounds'],
      description: 'Rigorous preparation for Data Scientist and Machine Learning Engineer interviews with personalized mentorship.',
      topics: [
        'Comprehensive Data Science resume with production ML metrics',
        'System design for data pipelines and machine learning interviews',
        '1-on-1 mock interviews on algorithm intuition, coding, and case questions',
        'Direct referral network and guidance through final job offers',
      ],
      project: 'End-to-End Published ML Portfolio + Technical Interview Certification',
    },
  ];

  const currentModules = activeCourse === 'analytics' ? analyticsModules : dataScienceModules;

  return (
    <section id="syllabus" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs uppercase font-bold tracking-widest text-sky-700 dark:text-sky-400">
              Curriculum Breakdown
            </div>
            <h2 className="mt-2 font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Detailed Course Syllabus
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
              Curated to take students from foundational business data concepts through to advanced algorithms and enterprise dashboard deployment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenSyllabusModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-slate-700 border border-sky-200 dark:border-slate-700 rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Syllabus PDF</span>
            </button>
          </div>
        </div>

        {/* Course Track Selector Tabs */}
        <div className="flex items-center p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl max-w-xl mx-auto mb-10 border border-slate-200/70 dark:border-slate-700">
          <button
            onClick={() => {
              setActiveCourse('analytics');
              setExpandedIndex(0);
            }}
            className={`flex-1 py-3 px-4 rounded-lg font-heading text-sm font-bold transition-all text-center cursor-pointer ${
              activeCourse === 'analytics'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <div>Data Analytics Track</div>
            <div className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-0.5">3–4 Months Duration</div>
          </button>

          <button
            onClick={() => {
              setActiveCourse('datascience');
              setExpandedIndex(0);
            }}
            className={`flex-1 py-3 px-4 rounded-lg font-heading text-sm font-bold transition-all text-center cursor-pointer ${
              activeCourse === 'datascience'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <div>Data Science Track</div>
            <div className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-0.5">5–6 Months Duration</div>
          </button>
        </div>

        {/* Track Overview Card */}
        <div className="bg-slate-900 dark:bg-slate-850 text-white rounded-2xl p-6 sm:p-8 mb-10 shadow-lg border border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300 bg-sky-950/80 border border-sky-800 px-3 py-1 rounded-md mb-3">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {activeCourse === 'analytics' ? 'Duration: 3–4 Months' : 'Duration: 5–6 Months'}
                </span>
                <span className="text-slate-400">·</span>
                <span>Class Timings: 9:30 AM – 1:00 PM</span>
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-2">
                {activeCourse === 'analytics'
                  ? 'Data Analytics Career Track'
                  : 'Data Science & Machine Learning Track'}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {activeCourse === 'analytics'
                  ? 'Learn to extract, query, visualize, and present business metrics using Excel, SQL, Power BI, and Tableau with live corporate case studies.'
                  : 'In-depth program covering applied statistics, feature engineering, predictive algorithms (Scikit-Learn, XGBoost), Generative AI fundamentals, and model serving.'}
              </p>
            </div>

            <div className="border-t md:border-t-0 md:border-l border-slate-800 pt-5 md:pt-0 md:pl-8 flex flex-col justify-center space-y-3">
              <div className="text-xs text-slate-400">Target Roles:</div>
              <div className="text-sm font-semibold text-white space-y-1">
                {activeCourse === 'analytics' ? (
                  <>
                    <div>• Data Analyst / Senior Analyst</div>
                    <div>• Business Intelligence Developer</div>
                    <div>• MIS & Operations Specialist</div>
                  </>
                ) : (
                  <>
                    <div>• Data Scientist / Associate</div>
                    <div>• Machine Learning Analyst</div>
                    <div>• Advanced Analytics Consultant</div>
                  </>
                )}
              </div>
              <button
                onClick={() => onScrollTo('contact')}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              >
                Claim Free 2-Day Demo
                <ArrowRight className="w-3.5 h-3.5 text-sky-700" />
              </button>
            </div>
          </div>
        </div>

        {/* Modules Accordion */}
        <div className="space-y-4">
          {currentModules.map((module, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div
                key={module.title}
                className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-all duration-200 bg-white dark:bg-slate-800/80 shadow-2xs hover:border-slate-300 dark:hover:border-slate-700"
              >
                {/* Header button */}
                <button
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  className="w-full p-5 text-left flex items-start sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 dark:hover:bg-slate-800 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <span className="text-xs font-bold text-sky-700 dark:text-sky-400 font-mono">
                        {module.duration}
                      </span>
                      <span className="text-slate-300 dark:text-slate-600">·</span>
                      <div className="flex flex-wrap gap-1.5">
                        {module.tools.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <h4 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {module.title}
                    </h4>
                  </div>

                  <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 shrink-0">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                {/* Expanded details */}
                {isExpanded && (
                  <div className="px-5 pb-6 pt-2 border-t border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-4">{module.description}</p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Topics covered */}
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                          <span>Detailed Learning Topics</span>
                        </div>
                        <ul className="space-y-2">
                          {module.topics.map((topic) => (
                            <li key={topic} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Capstone Project Deliverable */}
                      {/* <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-2 flex items-center gap-1.5">
                            <Award className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                            <span>Module Practical Deliverable</span>
                          </div>
                          <div className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                            {module.project}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                            Reviewed individually by your faculty with optimization notes and GitHub portfolio integration.
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs">
                          <span className="text-slate-500 dark:text-slate-400">Classroom Lab Exercise</span>
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">Portfolio Ready</span>
                        </div>
                      </div> */}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
