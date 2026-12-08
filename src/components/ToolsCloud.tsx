import React from 'react';
import { Database, FileSpreadsheet, Code2, BarChart3, LineChart, Bot, Sparkles, Users2 } from 'lucide-react';

interface ToolItem {
  name: string;
  category: string;
  description: string;
  icon: React.ReactNode;
  accent: string;
  badge: string;
}

export const ToolsCloud: React.FC = () => {
  const tools: ToolItem[] = [
    {
      name: 'Microsoft Excel',
      category: 'Spreadsheets & Modeling',
      description: 'Advanced lookup formulas (XLOOKUP, INDEX/MATCH), dynamic Pivot Tables, Power Query data cleaning, and executive dashboards.',
      icon: <FileSpreadsheet className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      accent: 'border-emerald-200/80 dark:border-emerald-800/60 bg-emerald-50/40 dark:bg-emerald-950/20',
      badge: 'Power Query & Modeling',
    },
    {
      name: 'SQL Databases',
      category: 'Querying & Warehousing',
      description: 'Complex JOINs, Window Functions (ROW_NUMBER, DENSE_RANK, LAG/LEAD), CTEs, indexing, and PostgreSQL query optimization.',
      icon: <Database className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      accent: 'border-sky-200/80 dark:border-sky-800/60 bg-sky-50/40 dark:bg-sky-950/20',
      badge: 'PostgreSQL & MySQL',
    },
    {
      name: 'Python for Analytics',
      category: 'Data Wrangling & EDA',
      description: 'NumPy vectorized computations, Pandas data wrangling, Matplotlib & Seaborn visualizations, and data cleaning scripts.',
      icon: <Code2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      accent: 'border-indigo-200/80 dark:border-indigo-800/60 bg-indigo-50/40 dark:bg-indigo-950/20',
      badge: 'Pandas · NumPy · EDA',
    },
    {
      name: 'Power BI',
      category: 'Business Intelligence',
      description: 'Star schema modeling, complex DAX (CALCULATE, ALL, SUMX), interactive executive reports, and Power BI Service publishing.',
      icon: <BarChart3 className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      accent: 'border-amber-200/80 dark:border-amber-800/60 bg-amber-50/40 dark:bg-amber-950/20',
      badge: 'Star Schema & DAX',
    },
    {
      name: 'Tableau Desktop',
      category: 'Visual Storytelling',
      description: 'Visual analytics best practices, Level of Detail (LOD) FIXED expressions, interactive actions, and storytelling dashboards.',
      icon: <LineChart className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
      accent: 'border-cyan-200/80 dark:border-cyan-800/60 bg-cyan-50/40 dark:bg-cyan-950/20',
      badge: 'LOD & Dashboards',
    },
    {
      name: 'Gen AI Fundamentals',
      category: 'AI-Augmented Analytics',
      description: 'Prompt engineering for data analysts, debugging SQL and Python with AI, and automating business report drafting with LLMs.',
      icon: <Bot className="w-5 h-5 text-violet-600 dark:text-violet-400" />,
      accent: 'border-violet-200/80 dark:border-violet-800/60 bg-violet-50/40 dark:bg-violet-950/20',
      badge: 'ChatGPT & Copilot Workflows',
    },
    {
      name: 'Interview Preparation',
      category: 'Placement Readiness',
      description: '1-on-1 technical mock interviews, live SQL coding rounds, business case studies, and personalized ATS resume craftsmanship.',
      icon: <Sparkles className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      accent: 'border-rose-200/80 dark:border-rose-800/60 bg-rose-50/40 dark:bg-rose-950/20',
      badge: 'Live Technical Mocks',
    },
    {
      name: 'Soft Skills & Storytelling',
      category: 'Executive Delivery',
      description: 'Translating complex numerical insights into clear executive recommendations, presentation deck mastery, and stakeholder communication.',
      icon: <Users2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      accent: 'border-blue-200/80 dark:border-blue-800/60 bg-blue-50/40 dark:bg-blue-950/20',
      badge: 'Stakeholder Influence',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs uppercase font-bold tracking-widest text-sky-700 dark:text-sky-400">
            What You'll Learn
          </div>
          <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Analytics Tool and Skills
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Every module includes dedicated classroom exercises and practical real-world problem sets.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className={`p-5 rounded-xl border transition-all duration-200 hover:shadow-md ${tool.accent} bg-white dark:bg-slate-800/80 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-white dark:bg-slate-700/80 shadow-2xs border border-slate-100 dark:border-slate-700">
                    {tool.icon}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700/60 px-2 py-0.5 rounded">
                    {tool.badge}
                  </span>
                </div>
                <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                  {tool.name}
                </h3>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                  {tool.category}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              {/* <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center text-[11px] font-medium text-sky-700 dark:text-sky-400">
                <span>Practical Lab Included</span>
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
