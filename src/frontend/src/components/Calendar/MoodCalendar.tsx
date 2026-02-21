import { Calendar } from '@/components/ui/calendar';
import { useState } from 'react';

export default function MoodCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="flex justify-center">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-xl border border-sage/20"
      />
    </div>
  );
}
