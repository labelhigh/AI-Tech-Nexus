import { useState, useEffect, useCallback } from 'react';
import type { Article } from '../types';
import { MOCK_ARTICLES } from '../constants';

const STORAGE_KEY = 'ai-nexus-articles';

export const useArticles = () => {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    try {
      const storedArticles = window.localStorage.getItem(STORAGE_KEY);
      if (storedArticles) {
        setArticles(JSON.parse(storedArticles));
      } else {
        setArticles(MOCK_ARTICLES);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(MOCK_ARTICLES));
      }
    } catch (error) {
      console.error("Failed to access local storage:", error);
      setArticles(MOCK_ARTICLES);
    }
  }, []);

  const addArticle = useCallback((newArticle: Article) => {
    setArticles(prevArticles => {
      const updatedArticles = [newArticle, ...prevArticles];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedArticles));
      } catch (error) {
        console.error("Failed to save to local storage:", error);
      }
      return updatedArticles;
    });
  }, []);

  return { articles, addArticle };
};
