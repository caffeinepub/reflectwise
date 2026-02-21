import { Card } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function MoodTrendsChart() {
  // Placeholder data - will be replaced with real data
  const data = [
    { date: 'Mon', mood: 6 },
    { date: 'Tue', mood: 7 },
    { date: 'Wed', mood: 5 },
    { date: 'Thu', mood: 8 },
    { date: 'Fri', mood: 7 },
    { date: 'Sat', mood: 9 },
    { date: 'Sun', mood: 8 },
  ];

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(var(--border))" />
          <XAxis dataKey="date" stroke="oklch(var(--foreground) / 0.5)" />
          <YAxis domain={[0, 10]} stroke="oklch(var(--foreground) / 0.5)" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'oklch(var(--card))',
              border: '1px solid oklch(var(--border))',
              borderRadius: '8px'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="mood" 
            stroke="oklch(0.65 0.15 145)" 
            strokeWidth={2}
            dot={{ fill: 'oklch(0.65 0.15 145)', r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
