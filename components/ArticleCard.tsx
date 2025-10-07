import React from 'react';
import type { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onClick: (article: Article) => void;
  className?: string;
  imageHeight?: string;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick, className = '', imageHeight = 'h-48' }) => {
  return (
    <div
      className={`bg-surface rounded-lg overflow-hidden group cursor-pointer transition-shadow duration-300 hover:shadow-xl ${className}`}
      onClick={() => onClick(article)}
    >
      <div className="overflow-hidden">
        <img src={article.imageUrl} alt={article.title} className={`w-full ${imageHeight} object-cover`} />
      </div>
      <div className="p-5">
        <p className="text-xs font-bold text-accent mb-2 uppercase tracking-wider">{article.category}</p>
        <h3 className="text-xl font-serif font-bold text-primary mb-3 leading-snug group-hover:text-accent transition-colors">{article.title}</h3>
        <p className="text-sm text-secondary line-clamp-3">{article.summary}</p>
      </div>
    </div>
  );
};