
import React from 'react';
import { ReactionType, Reactions } from '../types';

interface EmojiReactionsProps {
  reactions: Reactions;
  onReact: (reaction: ReactionType) => void;
}

const EmojiReactions: React.FC<EmojiReactionsProps> = ({ reactions, onReact }) => {
  const reactionEmojis = Object.values(ReactionType);

  return (
    <div className="flex items-center space-x-2 sm:space-x-3">
      {reactionEmojis.map(emoji => (
        <button
          key={emoji}
          onClick={() => onReact(emoji)}
          className="flex items-center space-x-1 p-1 rounded-full hover:bg-gray-200 transition-colors duration-200"
          aria-label={`React with ${emoji}`}
        >
          <span className="text-xl transform transition-transform duration-200 hover:scale-125">{emoji}</span>
          <span className="text-sm font-medium text-bbc-gray">{reactions[emoji]}</span>
        </button>
      ))}
    </div>
  );
};

export default EmojiReactions;
