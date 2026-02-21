import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAddExpense, useGetExpensesByCategory } from '../hooks/useQueries';
import { Loader2, Plus, DollarSign } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const EXPENSE_CATEGORIES = ['Savings', 'Travel', 'Dining Out', 'Shopping', 'Miscellaneous'];

export default function FinancePage() {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Miscellaneous');
  const [description, setDescription] = useState('');
  const addExpense = useAddExpense();

  const handleAddExpense = async () => {
    if (!amount || parseFloat(amount) <= 0) return;
    
    await addExpense.mutateAsync({
      amount: parseFloat(amount),
      category,
      description,
    });
    
    setAmount('');
    setDescription('');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-sage-dark mb-2">Finance Tracker</h1>
        <p className="text-foreground/70">Monitor your spending and achieve your financial goals</p>
      </div>

      <Tabs defaultValue="add" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="add">Add Expense</TabsTrigger>
          <TabsTrigger value="overview">Overview</TabsTrigger>
        </TabsList>

        <TabsContent value="add" className="space-y-6">
          <Card className="border-sage/20">
            <CardHeader>
              <CardTitle>Log Expense</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Amount</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="pl-9 rounded-xl"
                      step="0.01"
                      min="0"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {EXPENSE_CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Description (optional)</label>
                <Input
                  placeholder="What was this for?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="rounded-xl"
                />
              </div>

              <Button 
                onClick={handleAddExpense}
                disabled={!amount || parseFloat(amount) <= 0 || addExpense.isPending}
                className="w-full bg-sage hover:bg-sage-dark text-white rounded-xl"
              >
                {addExpense.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Expense
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="overview">
          <Card className="border-sage/20">
            <CardHeader>
              <CardTitle>Spending Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-foreground/70 py-8">
                Your spending summary will appear here
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
