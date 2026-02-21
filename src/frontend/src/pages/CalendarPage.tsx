import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import UnifiedCalendar from '../components/Calendar/UnifiedCalendar';

export default function CalendarPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-sage-dark mb-2">Calendar View</h1>
        <p className="text-foreground/70">See all your entries, tasks, and moods in one place</p>
      </div>

      <Card className="border-sage/20">
        <CardHeader>
          <CardTitle>Your Wellness Calendar</CardTitle>
        </CardHeader>
        <CardContent>
          <UnifiedCalendar />
        </CardContent>
      </Card>
    </div>
  );
}
