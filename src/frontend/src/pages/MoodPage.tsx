import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import MoodCalendar from '../components/Calendar/MoodCalendar';
import MoodTrendsChart from '../components/Mood/MoodTrendsChart';

export default function MoodPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-sage-dark mb-2">Mood Tracking</h1>
        <p className="text-foreground/70">Visualize your emotional patterns over time</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-sage/20">
          <CardHeader>
            <CardTitle>Mood Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <MoodCalendar />
          </CardContent>
        </Card>

        <Card className="border-sage/20">
          <CardHeader>
            <CardTitle>Mood Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <MoodTrendsChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
