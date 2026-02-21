import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame } from 'lucide-react';
import { useStreaks } from '../../hooks/useStreaks';

export default function StreakCounter() {
  const { journalStreak, taskStreak, expenseStreak } = useStreaks();

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card className="border-sage/20">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Journal Streak</CardTitle>
          <Flame className="w-5 h-5 text-terracotta" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-sage-dark">{journalStreak}</div>
          <p className="text-xs text-muted-foreground mt-1">consecutive days</p>
        </CardContent>
      </Card>

      <Card className="border-sage/20">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Task Streak</CardTitle>
          <Flame className="w-5 h-5 text-terracotta" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-sage-dark">{taskStreak}</div>
          <p className="text-xs text-muted-foreground mt-1">consecutive days</p>
        </CardContent>
      </Card>

      <Card className="border-sage/20">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Expense Tracking</CardTitle>
          <Flame className="w-5 h-5 text-terracotta" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-sage-dark">{expenseStreak}</div>
          <p className="text-xs text-muted-foreground mt-1">consecutive days</p>
        </CardContent>
      </Card>
    </div>
  );
}
