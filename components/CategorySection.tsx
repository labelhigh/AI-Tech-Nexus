import React from 'react';
import type { Article } from '../types';
import { ArticleCard } from './ArticleCard';

interface CategorySectionProps {
  category: string;
  articles: Article[];
  onArticleClick: (article: Article) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ category, articles, onArticleClick }) => {
  return (
    <section className="container mx-auto px-4 py-16">
       <div className="text-center mb-10">
        <h2 className="text-4xl font-serif font-bold text-primary">{category}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {articles.map(article => (
          <ArticleCard key={article.id} article={article} onClick={onArticleClick} />
        ))}
      </div>
    </section>
  );
};