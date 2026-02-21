import { Cloud, CloudOff, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useOfflineSync } from '../../hooks/useOfflineSync';

export default function SyncStatusIndicator() {
  const { isOnline, pendingCount, isSyncing } = useOfflineSync();

  if (isSyncing) {
    return (
      <Badge variant="outline" className="gap-2">
        <Loader2 className="w-3 h-3 animate-spin" />
        Syncing...
      </Badge>
    );
  }

  if (!isOnline) {
    return (
      <Badge variant="outline" className="gap-2 bg-yellow-50 text-yellow-700 border-yellow-200">
        <CloudOff className="w-3 h-3" />
        Offline {pendingCount > 0 && `(${pendingCount})`}
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className="gap-2 bg-green-50 text-green-700 border-green-200">
      <Cloud className="w-3 h-3" />
      Online
    </Badge>
  );
}
