import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Trophy, Star, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const BADGES = [
  { icon: Star, name: 'First Entry', description: 'Created your first journal entry', earned: true },
  { icon: Zap, name: '7-Day Streak', description: 'Maintained a 7-day streak', earned: false },
  { icon: Trophy, name: '30-Day Streak', description: 'Maintained a 30-day streak', earned: false },
  { icon: Award, name: 'Wellness Master', description: 'Completed 100 entries', earned: false },
];

export default function BadgeDisplay() {
  return (
    <Card className="border-sage/20">
      <CardHeader>
        <CardTitle>Achievements</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-4">
          {BADGES.map((badge, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border ${
                badge.earned
                  ? 'bg-sage/10 border-sage/30'
                  : 'bg-muted/30 border-border/30 opacity-60'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${badge.earned ? 'bg-sage/20' : 'bg-muted'}`}>
                  <badge.icon className={`w-5 h-5 ${badge.earned ? 'text-sage' : 'text-muted-foreground'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-sm">{badge.name}</h3>
                    {badge.earned && (
                      <Badge variant="secondary" className="text-xs bg-sage/20 text-sage">
                        Earned
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-foreground/70">{badge.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
