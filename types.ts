import React from 'react';

export enum Category {
  Frontend = '前端科技',
  Industry = '產業應用',
  AI = '人工智慧',
  Web3 = 'Web3',
}

export interface HighlightTermProps {
  term: string;
  definition: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  category: Category;
  publishDate: string;
  author: string;
  keywords: { [key: string]: string };
  content: string[];
  keyTakeaways: string[];
  clashingViewpoints: {
    source: string;
    title: string;
    url: string;
  }[];
}

export type View =
  | { page: 'home' }
  | { page: 'category'; category: Category }
  | { page: 'article'; articleId: string };