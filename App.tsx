import React, { useState, useEffect } from 'react';
import type { Article, View, Category } from './types';
import { useArticles } from './hooks/useArticles';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ArticleView } from './components/ArticleView';
import { HomePage } from './components/HomePage';
import { CategoryView } from './components/CategoryView';

const App: React.FC = () => {
  const { articles, addArticle } = useArticles();
  const [view, setView] = useState<View>({ page: 'home' });
  const [history, setHistory] = useState<View[]>([{ page: 'home' }]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const navigate = (newView: View) => {
    setHistory(prev => [...prev, newView]);
    setView(newView);
  };
  
  const goBack = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1);
      setHistory(newHistory);
      setView(newHistory[newHistory.length - 1]);
    }
  };

  const renderContent = () => {
    switch (view.page) {
      case 'home':
        const topHeadlines = articles.slice(0, 3);
        return <HomePage articles={articles} topHeadlines={topHeadlines} onNavigate={navigate} />;
      
      case 'category':
        const categoryArticles = articles.filter(a => a.category === view.category);
        return (
          <CategoryView
            category={view.category}
            articles={categoryArticles}
            onArticleClick={(article) => navigate({ page: 'article', articleId: article.id })}
            addArticle={addArticle}
          />
        );
        
      case 'article':
        const article = articles.find(a => a.id === view.articleId);
        if (!article) {
           // Fallback to home if article not found
          setView({ page: 'home' });
          return null;
        }
        return <ArticleView 
                  article={article} 
                  onBack={goBack} 
                  allArticles={articles}
                  onArticleClick={(articleId) => navigate({ page: 'article', articleId })}
                />;

      default:
         return <HomePage articles={articles} topHeadlines={articles.slice(0,3)} onNavigate={navigate} />;
    }
  };
  
  return (
    <div className="bg-background text-primary font-sans">
      <Header onNavigate={navigate} />
      <main>
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
