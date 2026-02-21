import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import NotificationSettings from '../components/Settings/NotificationSettings';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-sage-dark mb-2">Settings</h1>
        <p className="text-foreground/70">Customize your ReflectWise experience</p>
      </div>

      <Card className="border-sage/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-sage" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <NotificationSettings />
        </CardContent>
      </Card>
    </div>
  );
}
