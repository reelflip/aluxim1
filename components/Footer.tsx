import React from 'react';
import type { Page } from '../types';
import { CubeTransparentIcon } from './Icons';
import { NAV_LINKS } from '../constants';

interface FooterProps {
    onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-900/50 border-t border-brand-secondary/20 mt-16">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
             <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('Home')}>
                <CubeTransparentIcon className="h-8 w-8 text-brand-accent" />
                <span className="text-2xl font-bold text-white">Aluxim<span className="text-brand-accent">AI</span></span>
            </div>
            <p className="mt-4 text-sm text-gray-400">Pioneering a safer tomorrow with AI-powered hazard detection.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold tracking-wide">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.slice(0, 4).map(link => (
                 <li key={link}>
                    <button onClick={() => onNavigate(link)} className="text-gray-400 hover:text-brand-accent transition-colors duration-200">{link}</button>
                 </li>
              ))}
            </ul>
          </div>
           <div>
            <h3 className="text-white font-semibold tracking-wide">Company</h3>
            <ul className="mt-4 space-y-2">
               {NAV_LINKS.slice(4).map(link => (
                 <li key={link}>
                    <button onClick={() => onNavigate(link)} className="text-gray-400 hover:text-brand-accent transition-colors duration-200">{link}</button>
                 </li>
              ))}
            </ul>
          </div>
           <div>
            <h3 className="text-white font-semibold tracking-wide">Connect</h3>
            <p className="mt-4 text-gray-400">Aluxim.mail@gmail.com</p>
            <p className="text-gray-400">+91 9226030588</p>
          </div>
        </div>
        <div className="mt-12 border-t border-brand-secondary/20 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Aluxim AI Labs, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;