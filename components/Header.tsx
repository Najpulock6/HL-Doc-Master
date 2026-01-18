import React from 'react';
import { FileText } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Header: React.FC = () => {
  return (
    <header className="w-full py-4 px-6 md:px-12 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center space-x-3">
        <div className="bg-gradient-to-br from-brand-500 to-blue-600 p-2 rounded-lg shadow-lg">
          <FileText className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-brand-600 to-blue-600 dark:from-brand-400 dark:to-blue-400 bg-clip-text text-transparent">
            HL Doc Master
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wide">
            PREMIUM CONVERTER
          </p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="hidden md:block text-sm font-medium text-slate-500 dark:text-slate-400">
          v1.0.0
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;