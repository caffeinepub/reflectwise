import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import RichTextEditor from '../components/Journal/RichTextEditor';
import SentimentDisplay from '../components/Journal/SentimentDisplay';
import { useAddJournalEntry } from '../hooks/useQueries';
import { Loader2, Save } from 'lucide-react';
import { analyzeSentiment } from '../utils/sentimentAnalysis';
import MoodSelector from '../components/Mood/MoodSelector';

export default function JournalPage() {
  const [content, setContent] = useState('');
  const [moodScore, setMoodScore] = useState(5);
  const addJournalEntry = useAddJournalEntry();

  const sentiment = analyzeSentiment(content);

  const handleSave = async () => {
    if (!content.trim()) return;
    
    await addJournalEntry.mutateAsync({
      content,
      moodScore,
    });
    
    setContent('');
    setMoodScore(5);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-sage-dark mb-2">Daily Journal</h1>
        <p className="text-foreground/70">Reflect on your day and track your emotional journey</p>
      </div>

      <Tabs defaultValue="write" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="write">Write Entry</TabsTrigger>
          <TabsTrigger value="history">Past Entries</TabsTrigger>
        </TabsList>

        <TabsContent value="write" className="space-y-6">
          <Card className="border-sage/20">
            <CardHeader>
              <CardTitle>Today's Entry</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block">How are you feeling?</label>
                <MoodSelector value={moodScore} onChange={setMoodScore} />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Your thoughts...</label>
                <RichTextEditor value={content} onChange={setContent} />
              </div>

              {content.length > 20 && (
                <SentimentDisplay sentiment={sentiment} />
              )}

              <Button 
                onClick={handleSave} 
                disabled={!content.trim() || addJournalEntry.isPending}
                className="w-full bg-sage hover:bg-sage-dark text-white rounded-xl"
              >
                {addJournalEntry.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Entry
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card className="border-sage/20">
            <CardHeader>
              <CardTitle>Past Entries</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-foreground/70 py-8">
                Your journal history will appear here
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
