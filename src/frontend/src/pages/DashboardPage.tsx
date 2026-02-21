import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, CheckSquare, DollarSign, TrendingUp, Calendar, Flame } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { useStreaks } from '../hooks/useStreaks';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  const { journalStreak, taskStreak, expenseStreak } = useStreaks();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-sage-dark mb-2">Welcome Back</h1>
        <p className="text-foreground/70">Here's your wellness overview for today</p>
      </div>

      {/* Streaks Section */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="border-sage/20 bg-gradient-to-br from-sage/5 to-transparent">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground/70">Journal Streak</CardTitle>
            <Flame className="w-5 h-5 text-terracotta" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-sage-dark">{journalStreak} days</div>
            <p className="text-xs text-muted-foreground mt-1">Keep writing to maintain your streak!</p>
          </CardContent>
        </Card>

        <Card className="border-sage/20 bg-gradient-to-br from-sage/5 to-transparent">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground/70">Task Streak</CardTitle>
            <Flame className="w-5 h-5 text-terracotta" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-sage-dark">{taskStreak} days</div>
            <p className="text-xs text-muted-foreground mt-1">Productivity is a habit!</p>
          </CardContent>
        </Card>

        <Card className="border-sage/20 bg-gradient-to-br from-sage/5 to-transparent">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-foreground/70">Expense Tracking</CardTitle>
            <Flame className="w-5 h-5 text-terracotta" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-sage-dark">{expenseStreak} days</div>
            <p className="text-xs text-muted-foreground mt-1">Financial awareness matters!</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link to="/journal">
          <Card className="hover:shadow-lg transition-all cursor-pointer border-sage/20 hover:border-sage/40">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-sage/10 rounded-xl">
                  <BookOpen className="w-6 h-6 text-sage" />
                </div>
                <CardTitle className="text-lg">Journal</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/70">Write today's entry</p>
            </CardContent>
          </Card>
        </Link>

        <Link to="/tasks">
          <Card className="hover:shadow-lg transition-all cursor-pointer border-sage/20 hover:border-sage/40">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-sage/10 rounded-xl">
                  <CheckSquare className="w-6 h-6 text-sage" />
                </div>
                <CardTitle className="text-lg">Tasks</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/70">Log your achievements</p>
            </CardContent>
          </Card>
        </Link>

        <Link to="/finance">
          <Card className="hover:shadow-lg transition-all cursor-pointer border-sage/20 hover:border-sage/40">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-sage/10 rounded-xl">
                  <DollarSign className="w-6 h-6 text-sage" />
                </div>
                <CardTitle className="text-lg">Finance</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/70">Track your expenses</p>
            </CardContent>
          </Card>
        </Link>

        <Link to="/insights">
          <Card className="hover:shadow-lg transition-all cursor-pointer border-sage/20 hover:border-sage/40">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-sage/10 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-sage" />
                </div>
                <CardTitle className="text-lg">Insights</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/70">View your patterns</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Today's Summary */}
      <Card className="border-sage/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-sage" />
            Today's Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-foreground/70">Journal Entry</span>
              <Badge variant="outline" className="bg-sage/10 text-sage border-sage/30">Pending</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-foreground/70">Mood Check-in</span>
              <Badge variant="outline" className="bg-sage/10 text-sage border-sage/30">Pending</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-foreground/70">Tasks Logged</span>
              <Badge variant="outline" className="bg-sage/10 text-sage border-sage/30">0 tasks</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
