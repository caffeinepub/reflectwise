import { Lightbulb, TrendingDown, TrendingUp, Heart } from 'lucide-react';
import { Card } from '@/components/ui/card';

const SAMPLE_SUGGESTIONS = [
  {
    icon: TrendingDown,
    title: 'Reduce Dining Out',
    description: 'You spent 30% more on dining out this week. Try cooking at home 2 more times.',
    color: 'text-terracotta',
  },
  {
    icon: TrendingUp,
    title: 'Productivity Peak',
    description: 'You complete more tasks on days when you journal in the morning. Keep it up!',
    color: 'text-sage',
  },
  {
    icon: Heart,
    title: 'Self-Care Reminder',
    description: 'Your mood improves on days with self-care activities. Schedule one for tomorrow.',
    color: 'text-chart-4',
  },
];

export default function SuggestionsList() {
  return (
    <div className="space-y-4">
      {SAMPLE_SUGGESTIONS.map((suggestion, index) => (
        <Card key={index} className="p-4 border-sage/20 hover:border-sage/40 transition-all">
          <div className="flex gap-4">
            <div className={`p-3 bg-sage/10 rounded-xl ${suggestion.color}`}>
              <suggestion.icon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-sage-dark mb-1">{suggestion.title}</h3>
              <p className="text-sm text-foreground/70">{suggestion.description}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
