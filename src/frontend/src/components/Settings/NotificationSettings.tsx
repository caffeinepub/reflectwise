import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

export default function NotificationSettings() {
  const [journalReminder, setJournalReminder] = useState(true);
  const [taskReminder, setTaskReminder] = useState(true);
  const [expenseReminder, setExpenseReminder] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label htmlFor="journal-reminder">Journal Reminder</Label>
          <p className="text-sm text-muted-foreground">
            Get reminded to write your daily journal entry
          </p>
        </div>
        <Switch
          id="journal-reminder"
          checked={journalReminder}
          onCheckedChange={setJournalReminder}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label htmlFor="task-reminder">Task Reminder</Label>
          <p className="text-sm text-muted-foreground">
            Get reminded to log your daily tasks
          </p>
        </div>
        <Switch
          id="task-reminder"
          checked={taskReminder}
          onCheckedChange={setTaskReminder}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label htmlFor="expense-reminder">Expense Reminder</Label>
          <p className="text-sm text-muted-foreground">
            Get reminded to track your expenses
          </p>
        </div>
        <Switch
          id="expense-reminder"
          checked={expenseReminder}
          onCheckedChange={setExpenseReminder}
        />
      </div>
    </div>
  );
}
