'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SymptomCheckIn } from '@/components/molecules/SymptomCheckIn';
import { useSymptomLogs, useOnOffStates } from '@/hooks/useMedication';
import { cn } from '@/lib/utils';
import { ArrowLeft, Activity, ClipboardList, Calendar, TrendingUp } from 'lucide-react';

export default function SymptomsPage() {
  const { logs, addLog, loading } = useSymptomLogs(20);
  const { currentState } = useOnOffStates();
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (log: Parameters<typeof addLog>[0]) => {
    setIsSaving(true);
    try {
      await addLog(log);
    } finally {
      setIsSaving(false);
    }
  };

  // Calculate average symptoms for today
  const today = new Date().toISOString().split('T')[0];
  const todayLogs = logs.filter(log => {
    const logDate = new Date(log.timestamp).toISOString().split('T')[0];
    return logDate === today;
  });

  const avgOverallRating = todayLogs.length > 0
    ? Math.round(todayLogs.reduce((acc, log) => acc + log.overallRating, 0) / todayLogs.length * 10) / 10
    : null;

  const getOverallEmoji = (rating: number) => {
    if (rating <= 1.5) return '😔';
    if (rating <= 2.5) return '😕';
    if (rating <= 3.5) return '😐';
    if (rating <= 4.5) return '🙂';
    return '😊';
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
          <h1 className="text-2xl font-bold text-foreground">Symptom Tracking</h1>
          <p className="text-muted-foreground">Monitor your motor and non-motor symptoms</p>
        </div>
      </div>

      {/* Today's Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{todayLogs.length}</p>
              <p className="text-xs text-muted-foreground">Check-ins Today</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-2xl">
              {avgOverallRating ? getOverallEmoji(avgOverallRating) : '❓'}
            </div>
            <div>
              <p className="text-2xl font-bold">{avgOverallRating || '-'}</p>
              <p className="text-xs text-muted-foreground">Avg Rating</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center',
              currentState?.state === 'on' && 'bg-green-100 dark:bg-green-900/30',
              currentState?.state === 'off' && 'bg-amber-100 dark:bg-amber-900/30',
              currentState?.state === 'dyskinesia' && 'bg-rose-100 dark:bg-rose-900/30',
              !currentState && 'bg-gray-100 dark:bg-gray-800'
            )}>
              <Activity className={cn(
                'w-5 h-5',
                currentState?.state === 'on' && 'text-green-600 dark:text-green-400',
                currentState?.state === 'off' && 'text-amber-600 dark:text-amber-400',
                currentState?.state === 'dyskinesia' && 'text-rose-600 dark:text-rose-400',
                !currentState && 'text-gray-500'
              )} />
            </div>
            <div>
              <p className="text-2xl font-bold capitalize">{currentState?.state || 'Unknown'}</p>
              <p className="text-xs text-muted-foreground">Current State</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{logs.length}</p>
              <p className="text-xs text-muted-foreground">Total Logs</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Symptom Check-In Form */}
      <SymptomCheckIn
        currentMedicationState={currentState?.state}
        onSubmit={handleSubmit}
        isLoading={isSaving}
      />

      {/* Recent Check-Ins */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Recent Check-Ins
        </h3>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : logs.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No symptom check-ins yet. Use the form above to log your first entry.
          </p>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => {
              // Calculate average motor symptom severity
              const motorValues = Object.values(log.motorSymptoms);
              const avgMotor = motorValues.reduce((a, b) => a + b, 0) / motorValues.length;

              // Calculate average non-motor symptom severity
              const nonMotorValues = Object.values(log.nonMotorSymptoms);
              const avgNonMotor = nonMotorValues.reduce((a, b) => a + b, 0) / nonMotorValues.length;

              return (
                <div
                  key={log.id}
                  className="p-4 rounded-xl bg-muted/50 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{getOverallEmoji(log.overallRating)}</span>
                      <div>
                        <p className="font-medium">
                          {new Date(log.timestamp).toLocaleDateString()} at{' '}
                          {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        <p className="text-sm text-muted-foreground capitalize">
                          {log.medicationState} state
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">{log.overallRating}/5</p>
                      <p className="text-xs text-muted-foreground">Overall</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-center">
                      <p className="text-sm font-medium text-orange-700 dark:text-orange-300">
                        Motor: {avgMotor.toFixed(1)}
                      </p>
                    </div>
                    <div className="p-2 rounded-lg bg-pink-100 dark:bg-pink-900/30 text-center">
                      <p className="text-sm font-medium text-pink-700 dark:text-pink-300">
                        Non-Motor: {avgNonMotor.toFixed(1)}
                      </p>
                    </div>
                    <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-center">
                      <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
                        Cognition: {(Object.values(log.cognition).reduce((a, b) => a + b, 0) / 3).toFixed(1)}
                      </p>
                    </div>
                  </div>

                  {log.notes && (
                    <p className="text-sm text-muted-foreground border-t pt-2">
                      {log.notes}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
