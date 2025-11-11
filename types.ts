
export enum ReactionType {
  Like = '👍',
  Love = '❤️',
  Laugh = '😂',
  Wow = '😮',
  Sad = '😢',
  Angry = '😡',
}

export type Reactions = Record<ReactionType, number>;

export interface Article {
  id: string;
  category: string;
  headline: string;
  summary: string;
  fullContent?: string;
  imageUrl: string;
  reactions: Reactions;
}
