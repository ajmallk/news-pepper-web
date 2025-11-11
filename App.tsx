
import React, { useState, useCallback } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Article, ReactionType } from './types';
import HomePage from './pages/HomePage';
import ArticlePage from './pages/ArticlePage';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  const [articles, setArticles] = useState<Article[]>([]);

  const handleReaction = useCallback((articleId: string, reaction: ReactionType) => {
    setArticles(prevArticles =>
      prevArticles.map(article => {
        if (article.id === articleId) {
          return {
            ...article,
            reactions: {
              ...article.reactions,
              [reaction]: article.reactions[reaction] + 1,
            },
          };
        }
        return article;
      })
    );
  }, []);
  
  const updateArticleContent = useCallback((articleId: string, fullContent: string) => {
    setArticles(prevArticles =>
      prevArticles.map(article =>
        article.id === articleId ? { ...article, fullContent } : article
      )
    );
  }, []);

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-bbc-light-gray text-bbc-black">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route
              path="/"
              element={<HomePage articles={articles} setArticles={setArticles} onReaction={handleReaction} />}
            />
            <Route
              path="/article/:id"
              element={<ArticlePage articles={articles} onReaction={handleReaction} onContentLoaded={updateArticleContent} />}
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;
