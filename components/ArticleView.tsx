import React, { useState, useMemo } from 'react';
import type { Article, HighlightTermProps } from '../types';
import { useMockAI } from '../hooks/useMockAI';
import { Tooltip } from './Tooltip';
import { Icon } from './Icon';

interface ArticleViewProps {
  article: Article;
  onBack: () => void;
  allArticles: Article[];
  onArticleClick: (articleId: string) => void;
}

const HighlightTerm: React.FC<HighlightTermProps> = ({ term, definition }) => {
  return (
    <Tooltip content={definition}>
      <span className="text-accent font-bold cursor-pointer border-b-2 border-accent/30 hover:border-accent/80 transition-all">
        {term}
      </span>
    </Tooltip>
  );
};

const renderParagraphWithHighlights = (text: string, keywords: { [key: string]: string }) => {
    const keywordRegex = new RegExp(`(${Object.keys(keywords).join('|')})`, 'g');
    const parts = text.split(keywordRegex);
    return parts.map((part, index) => {
        if (keywords[part]) {
            return <HighlightTerm key={index} term={part} definition={keywords[part]} />;
        }
        return part;
    });
};


export const ArticleView: React.FC<ArticleViewProps> = ({ article, onBack, allArticles, onArticleClick }) => {
  const { data: takeaways, isLoading, generate, reset } = useMockAI<string[]>();
  const [showTakeaways, setShowTakeaways] = useState(false);

  const relatedArticles = useMemo(() => {
    return allArticles
      .filter(a => a.category === article.category && a.id !== article.id)
      .slice(0, 4);
  }, [allArticles, article]);

  const handleShowTakeaways = () => {
    generate(article.keyTakeaways, 800).then(() => {
        setShowTakeaways(true);
    });
  };
  
  const handleCloseTakeaways = () => {
    setShowTakeaways(false);
    reset();
  }

  return (
    <div className="container mx-auto px-4 py-8">
        <button onClick={onBack} className="flex items-center space-x-2 text-secondary hover:text-primary mb-8 transition-colors font-semibold">
            <Icon icon="arrow-left" className="w-5 h-5"/>
            <span>Back</span>
        </button>
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 text-center">
          <p className="text-accent font-bold mb-4 uppercase tracking-wider text-sm">{article.category}</p>
          <h1 className="text-4xl lg:text-6xl font-extrabold font-serif text-primary leading-tight mb-6">{article.title}</h1>
          <div className="flex items-center justify-center space-x-4 text-sm text-secondary">
            <span>By {article.author}</span>
            <span>&bull;</span>
            <span>{article.publishDate}</span>
          </div>
        </header>

        <img src={article.imageUrl} alt={article.title} className="w-full h-auto max-h-[550px] object-cover rounded-xl mb-12 border border-border"/>

         <div className="flex justify-center mb-12">
            <button onClick={handleShowTakeaways} disabled={isLoading} className="flex items-center space-x-2 px-6 py-3 bg-surface border border-border hover:border-primary rounded-full text-primary text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                <Icon icon="sparkles" className="w-5 h-5 text-accent"/>
                <span>{isLoading ? 'AI is generating...' : 'AI Key Takeaways'}</span>
            </button>
        </div>


        <article className="prose prose-lg max-w-none text-primary/80 leading-relaxed space-y-6">
          {article.content.map((paragraph, index) => (
              <p key={index}>{renderParagraphWithHighlights(paragraph, article.keywords)}</p>
          ))}
        </article>
        
        <div className="my-16">
            <h3 className="text-3xl font-serif font-bold mb-8 text-primary text-center">Clashing Viewpoints</h3>
            <div className="border-t border-b border-border divide-y divide-border">
                {article.clashingViewpoints.map((view, index) => (
                    <div key={index} className="p-6">
                        <p className="text-lg font-semibold text-primary">{view.title}</p>
                        <p className="text-sm text-secondary mt-1">{view.source}</p>
                    </div>
                ))}
            </div>
        </div>

        {relatedArticles.length > 0 && (
          <div className="my-16">
            <h3 className="text-3xl font-serif font-bold mb-8 text-primary text-center">相關文章</h3>
            <div className="border-t border-b border-border divide-y divide-border">
              {relatedArticles.map((related) => (
                <div 
                  key={related.id} 
                  className="p-6 cursor-pointer hover:bg-surface transition-colors"
                  onClick={() => onArticleClick(related.id)}
                  role="link"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onArticleClick(related.id) }}
                >
                  <h4 className="text-xl font-serif font-bold text-primary mb-2">{related.title}</h4>
                  <p className="text-sm text-secondary line-clamp-2">{related.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {showTakeaways && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={handleCloseTakeaways}>
            <div className="bg-surface rounded-xl p-8 max-w-lg w-full border border-border shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <h3 className="text-xl font-bold mb-4 flex items-center text-primary"><Icon icon="sparkles" className="w-5 h-5 mr-2 text-accent"/>AI Core Summary</h3>
                <ul className="space-y-3 list-disc list-inside text-secondary">
                    {takeaways?.map((item, index) => <li key={index}><span className="text-primary">{item}</span></li>)}
                </ul>
                <button onClick={handleCloseTakeaways} className="mt-8 w-full py-2 bg-accent hover:bg-accent-hover text-white rounded-lg font-semibold transition-colors">Close</button>
            </div>
        </div>
      )}
    </div>
  );
};
