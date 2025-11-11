
import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="bg-bbc-black text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wider">
          GEMINI NEWS
        </Link>
        <div className="flex items-center space-x-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-bbc-red opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-bbc-red"></span>
          </span>
          <span className="text-sm font-semibold uppercase">LIVE</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
