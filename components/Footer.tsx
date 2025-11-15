import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-gray-900/80 backdrop-blur-sm border-t border-gray-700/50 mt-auto">
      <div className="container mx-auto p-4 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} StreamSphere. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
