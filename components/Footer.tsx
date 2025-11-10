import React from 'react';
import type { Page } from '../types';
import { CubeTransparentIcon, LinkedInIcon } from './Icons';
import { NAV_LINKS } from '../constants';

interface FooterProps {
    onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-dark text-slate-300 mt-16">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
             <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('Home')}>
                <CubeTransparentIcon className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold font-display text-light">Aluxim<span className="text-primary">AI</span></span>
            </div>
            <p className="mt-4 text-sm text-slate-400">Pioneering a safer tomorrow with AI-powered hazard detection.</p>
          </div>
          <div>
            <h3 className="text-light font-semibold font-display tracking-wide">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.slice(0, 4).map(link => (
                 <li key={link}>
                    <button onClick={() => onNavigate(link)} className="text-slate-300 hover:text-primary transition-colors duration-200">{link}</button>
                 </li>
              ))}
            </ul>
          </div>
           <div>
            <h3 className="text-light font-semibold font-display tracking-wide">Company</h3>
            <ul className="mt-4 space-y-2">
               {NAV_LINKS.slice(4).map(link => (
                 <li key={link}>
                    <button onClick={() => onNavigate(link)} className="text-slate-300 hover:text-primary transition-colors duration-200">{link}</button>
                 </li>
              ))}
            </ul>
          </div>
           <div>
            <h3 className="text-light font-semibold font-display tracking-wide">Connect</h3>
            <p className="mt-4 text-slate-300">Aluxim.mail@gmail.com</p>
            <p className="text-slate-300">+91 9226030588</p>
            <div className="mt-4 flex space-x-4">
              <a 
                href="https://www.linkedin.com/company/aluximpvtltd" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Aluxim AI Labs on LinkedIn"
                className="text-slate-300 hover:text-primary transition-colors duration-200"
              >
                <LinkedInIcon className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-700 pt-8 text-center text-slate-400">
          <p>&copy; {new Date().getFullYear()} Aluxim AI Labs, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;