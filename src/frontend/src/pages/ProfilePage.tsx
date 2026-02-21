import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import StreakCounter from '../components/Streaks/StreakCounter';
import BadgeDisplay from '../components/Streaks/BadgeDisplay';
import { User } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function ProfilePage() {
  const { identity } = useInternetIdentity();
  const principal = identity?.getPrincipal().toString();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-sage-dark mb-2">Your Profile</h1>
        <p className="text-foreground/70">Track your progress and achievements</p>
      </div>

      <Card className="border-sage/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5 text-sage" />
            Account Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-sm text-foreground/70">Principal ID</div>
            <div className="text-xs font-mono bg-muted p-3 rounded-lg break-all">
              {principal}
            </div>
          </div>
        </CardContent>
      </Card>

      <StreakCounter />
      <BadgeDisplay />
    </div>
  );
}
