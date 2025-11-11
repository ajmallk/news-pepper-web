
import React from 'react';
import { Article, ReactionType } from '../types';
import EmojiReactions from './EmojiReactions';

interface NewsCardProps {
  article: Article;
  onReaction: (articleId: string, reaction: ReactionType) => void;
}

const NewsCard: React.FC<NewsCardProps> = ({ article, onReaction }) => {
  
  const handleReactionClick = (e: React.MouseEvent, reaction: ReactionType) => {
    e.preventDefault(); // Prevent navigation when clicking a reaction
    e.stopPropagation();
    onReaction(article.id, reaction);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-2xl transition-shadow duration-300 ease-in-out h-full flex flex-col overflow-hidden">
      <img className="w-full h-48 object-cover" src={article.imageUrl} alt={article.headline} />
      <div className="p-6 flex-grow flex flex-col">
        <p className="text-bbc-red text-sm font-bold uppercase tracking-wide">{article.category}</p>
        <h2 className="text-xl font-bold mt-1 text-bbc-black flex-grow">{article.headline}</h2>
        <p className="text-bbc-gray mt-2 text-sm">{article.summary}</p>
      </div>
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
         <EmojiReactions reactions={article.reactions} onReact={(reaction) => handleReactionClick(window.event as MouseEvent, reaction)} />
      </div>
    </div>
  );
};

export default NewsCard;
