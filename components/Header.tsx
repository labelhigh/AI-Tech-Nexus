import React from 'react';
import { CATEGORIES } from '../constants';
import { Icon } from './Icon';
import type { Category, View } from '../types';

interface HeaderProps {
  onNavigate: (view: View) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-50 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex-1">
             <button onClick={() => onNavigate({ page: 'home' })} className="flex items-center space-x-2 text-2xl font-serif font-bold text-primary">
              <span>AI.Nexus</span>
            </button>
          </div>

          <nav className="hidden md:flex items-center space-x-8 flex-1 justify-center">
            {CATEGORIES.map((category) => (
              <button 
                key={category} 
                onClick={() => onNavigate({ page: 'category', category })} 
                className="text-sm font-medium text-secondary hover:text-primary transition-colors"
              >
                {category}
              </button>
            ))}
          </nav>
          
          <div className="flex-1 flex items-center justify-end space-x-4">
             <div className="relative hidden sm:block">
               <input
                type="text"
                placeholder="Search..."
                className="bg-surface border border-border rounded-full py-2 pl-4 pr-10 w-40 text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-all"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon icon="search" className="w-4 h-4 text-secondary"/>
              </div>
            </div>
            <button className="bg-primary text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-opacity-80 transition-colors">
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};