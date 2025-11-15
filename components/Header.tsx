import React from 'react';

const TvIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-20 w-full bg-gray-900/80 backdrop-blur-sm border-b border-gray-700/50">
      <div className="container mx-auto flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <TvIcon />
          <span className="text-2xl font-bold tracking-wider text-white">StreamSphere</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
