
import { GoogleGenAI, Type } from "@google/genai";
import { Article, ReactionType, Reactions } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const initialReactions: Reactions = {
  [ReactionType.Like]: 0,
  [ReactionType.Love]: 0,
  [ReactionType.Laugh]: 0,
  [ReactionType.Wow]: 0,
  [ReactionType.Sad]: 0,
  [ReactionType.Angry]: 0,
};

const articleSchema = {
  type: Type.OBJECT,
  properties: {
    category: { type: Type.STRING, description: 'e.g., Technology, Politics, Sports' },
    headline: { type: Type.STRING, description: 'A compelling news headline.' },
    summary: { type: Type.STRING, description: 'A one-paragraph summary of the article.' },
  },
  required: ['category', 'headline', 'summary'],
};


export const generateNewsArticles = async (): Promise<Article[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate 5 diverse, recent, BBC-style news articles. Provide only the JSON array.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: articleSchema,
        },
      },
    });

    const jsonText = response.text.trim();
    const parsedArticles = JSON.parse(jsonText);

    if (!Array.isArray(parsedArticles)) {
      throw new Error("API did not return a valid array of articles.");
    }

    return parsedArticles.map((article, index) => ({
      ...article,
      id: `${Date.now()}-${index}`,
      imageUrl: `https://picsum.photos/seed/${article.headline.replace(/\s/g, '')}/800/600`,
      reactions: { ...initialReactions },
    }));
  } catch (error) {
    console.error("Error generating news articles:", error);
    throw new Error("Failed to communicate with the news generation service.");
  }
};

export const generateFullArticle = async (headline: string, summary: string): Promise<string> => {
   try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Based on the headline "${headline}" and this summary: "${summary}", write a full, detailed, multi-paragraph news article in the style of the BBC. Be neutral and informative. Do not repeat the headline.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating full article:", error);
    throw new Error("Failed to generate the full article content.");
  }
};
