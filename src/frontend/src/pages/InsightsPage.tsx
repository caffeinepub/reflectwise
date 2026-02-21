import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CorrelationChart from '../components/Insights/CorrelationChart';
import SuggestionsList from '../components/Insights/SuggestionsList';
import { TrendingUp, Lightbulb } from 'lucide-react';

export default function InsightsPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-sage-dark mb-2">Smart Insights</h1>
        <p className="text-foreground/70">Discover patterns and get personalized recommendations</p>
      </div>

      <Tabs defaultValue="patterns" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="patterns">Patterns</TabsTrigger>
          <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
        </TabsList>

        <TabsContent value="patterns" className="space-y-6">
          <Card className="border-sage/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-sage" />
                Mood-Finance-Task Correlations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CorrelationChart />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suggestions" className="space-y-6">
          <Card className="border-sage/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-sage" />
                Personalized Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SuggestionsList />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
