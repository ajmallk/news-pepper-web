
import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Article, ReactionType } from '../types';
import { generateFullArticle } from '../services/newsService';
import EmojiReactions from '../components/EmojiReactions';
import Spinner from '../components/Spinner';

interface ArticlePageProps {
  articles: Article[];
  onReaction: (articleId: string, reaction: ReactionType) => void;
  onContentLoaded: (articleId: string, content: string) => void;
}

const ArticlePage: React.FC<ArticlePageProps> = ({ articles, onReaction, onContentLoaded }) => {
  const { id } = useParams<{ id: string }>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const article = useMemo(() => articles.find(a => a.id === id), [articles, id]);

  useEffect(() => {
    const fetchArticleContent = async () => {
      if (article && !article.fullContent) {
        setIsLoading(true);
        setError(null);
        try {
          const fullContent = await generateFullArticle(article.headline, article.summary);
          onContentLoaded(article.id, fullContent);
        } catch (err) {
          setError('Failed to load article content.');
          console.error(err);
        } finally {
          setIsLoading(false);
        }
      } else if (article) {
        setIsLoading(false);
      }
    };
    
    if (article) {
      fetchArticleContent();
    } else if (articles.length > 0) {
      setError("Article not found.");
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, article, onContentLoaded]);

  if (!article && articles.length > 0) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Article not found</h2>
        <Link to="/" className="text-bbc-red hover:underline">
          &larr; Back to Home
        </Link>
      </div>
    );
  }

  if (!article || (isLoading && !article.fullContent)) {
    return <Spinner />;
  }
  
  if (error) {
     return <p className="text-center text-red-500">{error}</p>;
  }


  return (
    <article className="max-w-4xl mx-auto bg-white p-6 sm:p-8 lg:p-10 rounded-lg shadow-lg">
      <Link to="/" className="text-bbc-red hover:underline mb-6 inline-block">
        &larr; Back to News
      </Link>
      <p className="text-bbc-red font-bold uppercase tracking-wider mb-2">{article.category}</p>
      <h1 className="text-3xl md:text-5xl font-bold text-bbc-black mb-4 leading-tight">{article.headline}</h1>
      <img src={article.imageUrl} alt={article.headline} className="w-full h-auto object-cover rounded-lg mb-6" />
      <div className="prose prose-lg max-w-none text-bbc-dark-gray text-justify">
        {article.fullContent?.split('\n').map((paragraph, index) => (
          <p key={index} className="mb-4">{paragraph}</p>
        ))}
      </div>
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-lg font-semibold mb-3">React to this story</h3>
        <EmojiReactions reactions={article.reactions} onReact={(reaction) => onReaction(article.id, reaction)} />
      </div>
    </article>
  );
};

export default ArticlePage;
