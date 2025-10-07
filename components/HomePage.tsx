import React from 'react';
import type { Article, View, Category } from '../types';
import { CATEGORIES } from '../constants';
import { HeroSection } from './HeroSection';
import { CategorySection } from './CategorySection';

interface HomePageProps {
  articles: Article[];
  topHeadlines: Article[];
  onNavigate: (view: View) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ articles, topHeadlines, onNavigate }) => {
  
  const getCategoryArticles = (category: Category) => {
    return articles.filter(a => a.category === category);
  };
  
  const handleArticleClick = (article: Article) => {
    onNavigate({ page: 'article', articleId: article.id });
  }

  return (
    <>
      <HeroSection headlines={topHeadlines} onArticleClick={handleArticleClick} />
      {CATEGORIES.map(category => (
        <div key={category} id={`${category}-section`} className="border-t border-border">
          <CategorySection
            category={category}
            articles={getCategoryArticles(category)}
            onArticleClick={handleArticleClick}
          />
        </div>
      ))}
    </>
  );
};
