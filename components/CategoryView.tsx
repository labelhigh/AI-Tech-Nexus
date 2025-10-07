import React from 'react';
import type { Article, Category } from '../types';
import { ArticleCard } from './ArticleCard';
import { GenerateArticle } from './GenerateArticle';

interface CategoryViewProps {
  category: Category;
  articles: Article[];
  onArticleClick: (article: Article) => void;
  addArticle: (article: Article) => void;
}

export const CategoryView: React.FC<CategoryViewProps> = ({ category, articles, onArticleClick, addArticle }) => {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-serif font-bold text-primary">{category}</h1>
        <p className="text-lg text-secondary mt-2 max-w-2xl mx-auto">
          Explore the latest articles and generate new insights with AI.
        </p>
      </header>

      <GenerateArticle category={category} onArticleGenerated={addArticle} />

      <div className="border-t border-border mt-16 pt-12">
        <h2 className="text-3xl font-serif font-bold text-primary mb-8">Latest Articles</h2>
        {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {articles.map(article => (
                <ArticleCard key={article.id} article={article} onClick={onArticleClick} />
                ))}
            </div>
        ) : (
            <div className="text-center py-16 bg-surface rounded-lg border border-border">
                <p className="text-secondary">No articles in this category yet.</p>
                <p className="text-secondary mt-2">Try generating a new one above!</p>
            </div>
        )}
      </div>
    </div>
  );
};
