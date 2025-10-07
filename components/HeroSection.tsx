import React from 'react';
import type { Article } from '../types';

interface HeroSectionProps {
  headlines: Article[];
  onArticleClick: (article: Article) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ headlines, onArticleClick }) => {
  if (headlines.length < 3) return null;

  const [mainArticle, article2, article3] = headlines;

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div 
          className="group cursor-pointer"
          onClick={() => onArticleClick(mainArticle)}
        >
          <div className="overflow-hidden rounded-lg mb-4">
            <img src={mainArticle.imageUrl} alt={mainArticle.title} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"/>
          </div>
          <p className="text-sm font-bold text-accent mb-2 uppercase tracking-wider">{mainArticle.category}</p>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-primary mb-3 leading-tight group-hover:text-accent transition-colors">{mainArticle.title}</h1>
          <p className="text-base text-secondary">{mainArticle.summary}</p>
        </div>
        
        <div className="space-y-8">
           <div 
              key={article2.id}
              className="group cursor-pointer flex items-center gap-4"
              onClick={() => onArticleClick(article2)}
            >
              <div className="w-1/3 overflow-hidden rounded-lg">
                <img src={article2.imageUrl} alt={article2.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
              </div>
              <div className="w-2/3">
                <p className="text-xs font-bold text-accent mb-1 uppercase tracking-wider">{article2.category}</p>
                <h3 className="text-lg font-serif font-bold text-primary leading-snug group-hover:text-accent transition-colors">{article2.title}</h3>
              </div>
            </div>
            <div 
              key={article3.id}
              className="group cursor-pointer flex items-center gap-4"
              onClick={() => onArticleClick(article3)}
            >
              <div className="w-1/3 overflow-hidden rounded-lg">
                <img src={article3.imageUrl} alt={article3.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
              </div>
              <div className="w-2/3">
                <p className="text-xs font-bold text-accent mb-1 uppercase tracking-wider">{article3.category}</p>
                <h3 className="text-lg font-serif font-bold text-primary leading-snug group-hover:text-accent transition-colors">{article3.title}</h3>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};