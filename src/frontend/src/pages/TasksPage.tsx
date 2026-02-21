import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAddTask } from '../hooks/useQueries';
import { Loader2, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const TASK_CATEGORIES = ['Work', 'Study', 'Self-care', 'Exercise', 'Social', 'Other'];

export default function TasksPage() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Work');
  const addTask = useAddTask();

  const handleAddTask = async () => {
    if (!title.trim()) return;
    
    await addTask.mutateAsync({ title, category });
    setTitle('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-sage-dark mb-2">Daily Tasks</h1>
        <p className="text-foreground/70">Track your achievements and build productivity habits</p>
      </div>

      <Card className="border-sage/20">
        <CardHeader>
          <CardTitle>Add Task</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Input
              placeholder="What did you accomplish?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
              className="flex-1 rounded-xl"
            />
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-40 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TASK_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button 
              onClick={handleAddTask}
              disabled={!title.trim() || addTask.isPending}
              className="bg-sage hover:bg-sage-dark text-white rounded-xl"
            >
              {addTask.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-sage/20">
        <CardHeader>
          <CardTitle>Today's Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-foreground/70 py-8">
            No tasks logged yet. Add your first achievement above!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
