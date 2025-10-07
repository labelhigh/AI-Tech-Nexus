import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border mt-24 bg-surface">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-secondary text-sm">© {new Date().getFullYear()} AI Tech Nexus. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-secondary hover:text-primary transition-colors">關於我們</a>
            <a href="#" className="text-sm text-secondary hover:text-primary transition-colors">聯絡我們</a>
            <a href="#" className="text-sm text-secondary hover:text-primary transition-colors">隱私權政策</a>
          </div>
        </div>
      </div>
    </footer>
  );
};