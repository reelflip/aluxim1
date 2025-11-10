import React, { useState } from 'react';
import type { Page } from '../types';
import { NAV_LINKS } from '../constants';
import { CubeTransparentIcon } from './Icons';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigation = (page: Page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-border shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleNavigation('Home')}>
          <CubeTransparentIcon className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold font-display text-dark">Aluxim<span className="text-primary">AI</span></span>
        </div>

        <nav className="hidden md:flex space-x-8">
          {NAV_LINKS.map((page) => (
            <button
              key={page}
              onClick={() => handleNavigation(page)}
              className={`text-lg font-medium font-display transition-colors duration-300 ${
                currentPage === page
                  ? 'text-primary'
                  : 'text-text hover:text-primary'
              }`}
            >
              {page}
            </button>
          ))}
        </nav>

        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-dark focus:outline-none">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-border">
          <nav className="flex flex-col items-center space-y-4 py-4">
            {NAV_LINKS.map((page) => (
              <button
                key={page}
                onClick={() => handleNavigation(page)}
                className={`text-lg font-medium font-display transition-colors duration-300 ${
                  currentPage === page
                    ? 'text-primary'
                    : 'text-text hover:text-primary'
                }`}
              >
                {page}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;