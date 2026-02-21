import { Badge } from '@/components/ui/badge';
import { Smile, Meh, Frown, Sparkles } from 'lucide-react';
import type { SentimentResult } from '../../utils/sentimentAnalysis';

interface SentimentDisplayProps {
  sentiment: SentimentResult;
}

export default function SentimentDisplay({ sentiment }: SentimentDisplayProps) {
  const getSentimentIcon = () => {
    if (sentiment.score > 0) return <Smile className="w-5 h-5 text-green-600" />;
    if (sentiment.score < 0) return <Frown className="w-5 h-5 text-red-600" />;
    return <Meh className="w-5 h-5 text-yellow-600" />;
  };

  const getSentimentLabel = () => {
    if (sentiment.score > 0) return 'Positive';
    if (sentiment.score < 0) return 'Negative';
    return 'Neutral';
  };

  const getSentimentColor = () => {
    if (sentiment.score > 0) return 'bg-green-50 text-green-700 border-green-200';
    if (sentiment.score < 0) return 'bg-red-50 text-red-700 border-red-200';
    return 'bg-yellow-50 text-yellow-700 border-yellow-200';
  };

  return (
    <div className="p-4 bg-sage/5 rounded-xl border border-sage/20 space-y-3">
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-sage" />
        <span className="text-sm font-medium text-sage-dark">Sentiment Analysis</span>
      </div>
      
      <div className="flex items-center gap-2">
        {getSentimentIcon()}
        <Badge variant="outline" className={getSentimentColor()}>
          {getSentimentLabel()}
        </Badge>
        <span className="text-sm text-foreground/70">
          Score: {sentiment.score.toFixed(2)}
        </span>
      </div>

      {sentiment.keywords.length > 0 && (
        <div>
          <div className="text-xs text-foreground/70 mb-2">Key themes:</div>
          <div className="flex flex-wrap gap-2">
            {sentiment.keywords.slice(0, 5).map((keyword, i) => (
              <Badge key={i} variant="secondary" className="text-xs">
                {keyword}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
