import React, { useState } from 'react';
import { X, Copy, Check, Github, ShieldCheck } from 'lucide-react';

interface GitHubPagesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GitHubPagesModal: React.FC<GitHubPagesModalProps> = ({ isOpen, onClose }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const workflowYaml = `name: Deploy to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build-and-deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build static site
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[92vh] flex flex-col text-slate-800 dark:text-slate-200">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sky-400">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg text-white flex items-center gap-2">
                <span>Deploy Free to GitHub Pages</span>
                <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded font-mono">
                  knowitanalytics.github.io
                </span>
              </h3>
              <p className="text-xs text-slate-300">
                100% Free Hosting Guide for Knowit Analytics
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

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="p-4 bg-sky-50 dark:bg-sky-950/40 rounded-xl border border-sky-200/80 dark:border-sky-800/60 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <div className="flex items-center gap-2 font-bold text-sky-900 dark:text-sky-300 mb-1">
              <ShieldCheck className="w-4 h-4 text-sky-700 dark:text-sky-400" />
              <span>Already Configured for GitHub Pages!</span>
            </div>
            Vite is pre-configured with <code className="bg-sky-100 dark:bg-sky-900 px-1 py-0.5 rounded text-sky-900 dark:text-sky-300 font-mono text-[11px]">base: './'</code> in <code className="bg-sky-100 dark:bg-sky-900 px-1 py-0.5 rounded text-sky-900 dark:text-sky-300 font-mono text-[11px]">vite.config.ts</code> so your static files, CSS, and images will load with relative paths seamlessly on <code className="font-mono text-[11px] font-bold">knowitanalytics.github.io</code>.
          </div>

          {/* 3 Step Deployment Instructions */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white">
              3 Simple Steps to Publish:
            </h4>

            {/* Step 1 */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850">
              <div className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-white text-sm mb-1.5">
                <span className="w-6 h-6 rounded-full bg-slate-900 dark:bg-sky-600 text-white text-xs flex items-center justify-center font-mono">
                  1
                </span>
                <span>Push Initial Code, Branch & Tag to GitHub</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 pl-8 leading-relaxed mb-2">
                Your repository has been initialized with the <strong>gh-pages</strong> branch and <strong>v1.0.0</strong> release tag. Connect your GitHub remote repository and push:
              </p>
              <div className="pl-8">
                <div className="relative">
                  <pre className="bg-slate-950 text-slate-200 p-3 rounded-lg text-[11px] font-mono overflow-x-auto border border-slate-800">
{`git remote add origin https://github.com/knowitanalytics/knowitanalytics.github.io.git
git push -u origin main --tags
git push -u origin gh-pages`}
                  </pre>
                  <button
                    onClick={() => copyToClipboard(`git remote add origin https://github.com/knowitanalytics/knowitanalytics.github.io.git\ngit push -u origin main --tags\ngit push -u origin gh-pages`, 'gitcmd')}
                    className="absolute top-2 right-2 px-2 py-1 text-[10px] font-semibold text-slate-300 bg-slate-800 hover:bg-slate-700 rounded transition-colors"
                  >
                    {copiedSection === 'gitcmd' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850">
              <div className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-white text-sm mb-1.5">
                <span className="w-6 h-6 rounded-full bg-slate-900 dark:bg-sky-600 text-white text-xs flex items-center justify-center font-mono">
                  2
                </span>
                <span>Enable GitHub Pages in Repo Settings</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 pl-8 leading-relaxed">
                In your GitHub repository: Go to <strong>Settings</strong> → <strong>Pages</strong>. Choose either <strong>GitHub Actions</strong> (automated) OR <strong>Deploy from a branch</strong> &gt; branch: <code className="text-sky-600 dark:text-sky-400 font-mono">gh-pages</code> / root.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5 font-bold text-slate-900 dark:text-white text-sm">
                  <span className="w-6 h-6 rounded-full bg-slate-900 dark:bg-sky-600 text-white text-xs flex items-center justify-center font-mono">
                    3
                  </span>
                  <span>Two Ready-to-Use Deployment Methods</span>
                </div>
              </div>

              <div className="pl-8 space-y-3">
                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
                  <div className="font-semibold text-slate-800 dark:text-slate-200 mb-0.5">Method A: Automated GitHub Actions (Recommended)</div>
                  <div className="text-slate-600 dark:text-slate-400">Included at <code className="font-mono text-sky-700 dark:text-sky-400">.github/workflows/deploy.yml</code>. Automatically builds and deploys on push to <code className="font-mono">main</code>.</div>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs">
                  <div className="font-semibold text-slate-800 dark:text-slate-200 mb-0.5">Method B: Direct CLI Deployment via <code className="font-mono text-sky-700 dark:text-sky-400">npm run deploy</code></div>
                  <div className="text-slate-600 dark:text-slate-400">Runs <code className="font-mono">npm run build</code> and pushes the production <code className="font-mono">dist/</code> bundle straight to the <code className="font-mono">gh-pages</code> branch.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            Host: https://knowitanalytics.github.io
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
