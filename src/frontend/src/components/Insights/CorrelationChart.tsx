import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function CorrelationChart() {
  // Placeholder data
  const data = [
    { mood: 7, spending: 45 },
    { mood: 5, spending: 120 },
    { mood: 8, spending: 30 },
    { mood: 6, spending: 80 },
    { mood: 9, spending: 25 },
    { mood: 4, spending: 150 },
    { mood: 7, spending: 60 },
  ];

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(var(--border))" />
          <XAxis 
            dataKey="mood" 
            name="Mood Score" 
            stroke="oklch(var(--foreground) / 0.5)"
            label={{ value: 'Mood Score', position: 'insideBottom', offset: -5 }}
          />
          <YAxis 
            dataKey="spending" 
            name="Spending ($)" 
            stroke="oklch(var(--foreground) / 0.5)"
            label={{ value: 'Spending ($)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'oklch(var(--card))',
              border: '1px solid oklch(var(--border))',
              borderRadius: '8px'
            }}
            cursor={{ strokeDasharray: '3 3' }}
          />
          <Scatter 
            data={data} 
            fill="oklch(0.65 0.15 145)" 
          />
        </ScatterChart>
      </ResponsiveContainer>
      <p className="text-center text-sm text-foreground/70 mt-4">
        Correlation between mood and daily spending
      </p>
    </div>
  );
}
