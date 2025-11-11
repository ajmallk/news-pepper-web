
import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Article, ReactionType } from '../types';
import { generateNewsArticles } from '../services/newsService';
import NewsCard from '../components/NewsCard';
import Spinner from '../components/Spinner';

interface HomePageProps {
  articles: Article[];
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
  onReaction: (articleId: string, reaction: ReactionType) => void;
}

const HomePage: React.FC<HomePageProps> = ({ articles, setArticles, onReaction }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNews = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const fetchedArticles = await generateNewsArticles();
      setArticles(fetchedArticles);
    } catch (err) {
      setError('Failed to fetch news. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [setArticles]);

  useEffect(() => {
    if (articles.length === 0) {
      fetchNews();
    } else {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6 border-b-4 border-bbc-red pb-2">
        <h1 className="text-3xl md:text-4xl font-bold text-bbc-black">Latest News</h1>
        <button
          onClick={fetchNews}
          disabled={isLoading}
          className="bg-bbc-red text-white font-bold py-2 px-4 rounded-md hover:bg-red-700 transition-colors disabled:bg-bbc-gray disabled:cursor-not-allowed"
        >
          {isLoading ? 'Loading...' : 'Refresh News'}
        </button>
      </div>

      {isLoading && <Spinner />}
      {error && <p className="text-center text-red-500">{error}</p>}
      
      {!isLoading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map(article => (
            <Link key={article.id} to={`/article/${article.id}`} className="block">
              <NewsCard article={article} onReaction={onReaction} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
