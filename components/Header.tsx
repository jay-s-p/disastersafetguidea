import React from 'react';
import { SafetyShieldIcon, HomeIcon } from './Icons';

interface HeaderProps {
  title: string;
  homeText: string;
}

export const Header: React.FC<HeaderProps> = ({ title, homeText }) => {
  return (
    <header className="bg-slate-800 shadow-lg">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Left side group */}
        <div className="flex items-center">
          <SafetyShieldIcon className="h-10 w-10 text-blue-500 mr-3" />
          <h1 className="text-2xl md:text-4xl font-bold text-slate-50 tracking-tight text-left">
            {title}
          </h1>
        </div>
        {/* Right side group */}
        <a href="YOUR_HOME_PAGE_LINK_HERE" className="flex items-center text-slate-300 hover:text-blue-400 transition-colors">
          <HomeIcon className="h-6 w-6 mr-2" />
          <span className="font-semibold">{homeText}</span>
        </a>
      </div>
    </header>
  );
};