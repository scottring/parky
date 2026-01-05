'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { OnOffStateToggle } from '@/components/molecules/OnOffStateToggle';
import { useOnOffStates } from '@/hooks/useMedication';
import { cn } from '@/lib/utils';
import { ArrowLeft, Activity, Clock, TrendingUp, Calendar } from 'lucide-react';

export default function OnOffLogPage() {
  const { states, currentState, logState, loading } = useOnOffStates(50);
  const [isLogging, setIsLogging] = useState(false);
  const [severity, setSeverity] = useState<1 | 2 | 3 | 4 | 5 | undefined>(undefined);
  const [notes, setNotes] = useState('');

  const handleStateChange = async (state: 'on' | 'off' | 'dyskinesia') => {
    setIsLogging(true);
    try {
      await logState(state, severity, notes || undefined);
      setSeverity(undefined);
      setNotes('');
    } finally {
      setIsLogging(false);
    }
  };

  // Calculate today's stats
  const today = new Date().toISOString().split('T')[0];
  const todayStates = states.filter(s => {
    const stateDate = new Date(s.startTime).toISOString().split('T')[0];
    return stateDate === today;
  });

  const totalOnMinutes = todayStates
    .filter(s => s.state === 'on' && s.durationMinutes)
    .reduce((acc, s) => acc + (s.durationMinutes || 0), 0);

  const totalOffMinutes = todayStates
    .filter(s => s.state === 'off' && s.durationMinutes)
    .reduce((acc, s) => acc + (s.durationMinutes || 0), 0);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}m`;
    return `${hours}h ${mins}m`;
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/medications">
          <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">On/Off Log</h1>
          <p className="text-muted-foreground">Track your medication states</p>
        </div>
      </div>

      {/* Current State */}
      <Card className="p-6">
        <div className="text-center mb-6">
          <h2 className="text-lg font-semibold mb-2">Current State</h2>
          {currentState ? (
            <div className="space-y-2">
              <div className={cn(
                'inline-flex items-center gap-2 px-4 py-2 rounded-full text-lg font-bold',
                currentState.state === 'on' && 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
                currentState.state === 'off' && 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
                currentState.state === 'dyskinesia' && 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300'
              )}>
                <Activity className="w-5 h-5" />
                {currentState.state.toUpperCase()}
              </div>
              <p className="text-sm text-muted-foreground">
                Since {new Date(currentState.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          ) : (
            <p className="text-muted-foreground">No state logged yet</p>
          )}
        </div>

        <OnOffStateToggle
          currentState={currentState?.state || null}
          onStateChange={handleStateChange}
          disabled={loading || isLogging}
        />
      </Card>

      {/* Optional Details */}
      <Card className="p-6 space-y-4">
        <h3 className="font-semibold">Additional Details (Optional)</h3>

        {/* Severity for off/dyskinesia */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Severity</label>
          <div className="flex gap-2">
            {([1, 2, 3, 4, 5] as const).map((level) => (
              <button
                key={level}
                onClick={() => setSeverity(severity === level ? undefined : level)}
                className={cn(
                  'flex-1 py-3 rounded-xl border-2 transition-all',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  severity === level
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-muted/50 border-transparent hover:bg-muted'
                )}
              >
                {level}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground text-center">
            1 = Mild, 5 = Severe
          </p>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="What were you doing? Any triggers?"
            rows={3}
            className={cn(
              'w-full px-4 py-3 rounded-xl border border-border bg-background',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
              'resize-none'
            )}
          />
        </div>
      </Card>

      {/* Today's Summary */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Today's Summary
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 rounded-xl bg-green-100 dark:bg-green-900/30">
            <p className="text-2xl font-bold text-green-700 dark:text-green-300">
              {formatDuration(totalOnMinutes)}
            </p>
            <p className="text-sm text-green-600 dark:text-green-400">ON Time</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-amber-100 dark:bg-amber-900/30">
            <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">
              {formatDuration(totalOffMinutes)}
            </p>
            <p className="text-sm text-amber-600 dark:text-amber-400">OFF Time</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-blue-100 dark:bg-blue-900/30">
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
              {todayStates.length}
            </p>
            <p className="text-sm text-blue-600 dark:text-blue-400">Transitions</p>
          </div>
        </div>
      </Card>

      {/* Recent History */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Recent History
        </h3>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : states.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No states logged yet. Use the toggle above to start tracking.
          </p>
        ) : (
          <div className="space-y-3">
            {states.slice(0, 20).map((state) => (
              <div
                key={state.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50"
              >
                <div className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center',
                  state.state === 'on' && 'bg-green-100 dark:bg-green-900/30',
                  state.state === 'off' && 'bg-amber-100 dark:bg-amber-900/30',
                  state.state === 'dyskinesia' && 'bg-rose-100 dark:bg-rose-900/30'
                )}>
                  <Activity className={cn(
                    'w-5 h-5',
                    state.state === 'on' && 'text-green-600 dark:text-green-400',
                    state.state === 'off' && 'text-amber-600 dark:text-amber-400',
                    state.state === 'dyskinesia' && 'text-rose-600 dark:text-rose-400'
                  )} />
                </div>
                <div className="flex-1">
                  <p className="font-medium capitalize">{state.state}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(state.startTime).toLocaleDateString()} at{' '}
                    {new Date(state.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    {state.durationMinutes && ` • ${formatDuration(state.durationMinutes)}`}
                  </p>
                </div>
                {state.severity && (
                  <div className="text-sm text-muted-foreground">
                    Severity: {state.severity}/5
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
