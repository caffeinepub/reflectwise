export interface SentimentResult {
  score: number;
  comparative: number;
  keywords: string[];
  positive: string[];
  negative: string[];
}

// Simple sentiment analysis using keyword matching
const POSITIVE_WORDS = [
  'happy', 'joy', 'love', 'excellent', 'good', 'great', 'wonderful', 'amazing',
  'fantastic', 'beautiful', 'grateful', 'thankful', 'blessed', 'excited', 'proud',
  'accomplished', 'success', 'win', 'achieve', 'better', 'best', 'perfect'
];

const NEGATIVE_WORDS = [
  'sad', 'angry', 'hate', 'terrible', 'bad', 'awful', 'horrible', 'worst',
  'disappointed', 'frustrated', 'stressed', 'anxious', 'worried', 'fear',
  'fail', 'failure', 'lost', 'difficult', 'hard', 'struggle', 'pain'
];

export function analyzeSentiment(text: string): SentimentResult {
  const words = text.toLowerCase().match(/\b\w+\b/g) || [];
  
  const positive: string[] = [];
  const negative: string[] = [];
  
  words.forEach(word => {
    if (POSITIVE_WORDS.includes(word)) {
      positive.push(word);
    }
    if (NEGATIVE_WORDS.includes(word)) {
      negative.push(word);
    }
  });

  const score = positive.length - negative.length;
  const comparative = words.length > 0 ? score / words.length : 0;

  // Extract keywords (words longer than 4 characters, excluding common words)
  const commonWords = ['that', 'this', 'with', 'from', 'have', 'been', 'were', 'their', 'there'];
  const keywords = words
    .filter(word => word.length > 4 && !commonWords.includes(word))
    .filter((word, index, self) => self.indexOf(word) === index)
    .slice(0, 10);

  return {
    score,
    comparative,
    keywords,
    positive,
    negative,
  };
}
