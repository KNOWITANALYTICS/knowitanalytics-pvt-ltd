import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  darkMode: boolean;
  onToggle: () => void;
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ darkMode, onToggle, className = '' }) => {
  return (
    <button
      onClick={onToggle}
      className={`p-2 rounded-lg transition-colors cursor-pointer flex items-center justify-center ${
        darkMode
          ? 'bg-slate-800 text-amber-400 hover:bg-slate-700 hover:text-amber-300 border border-slate-700'
          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 border border-slate-200'
      } ${className}`}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {darkMode ? (
        <Sun className="w-4 h-4 transition-transform rotate-0" />
      ) : (
        <Moon className="w-4 h-4 transition-transform -rotate-12" />
      )}
    </button>
  );
};
