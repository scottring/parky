'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { OnOffStateToggle } from '@/components/molecules/OnOffStateToggle';
import { MedicationLogForm } from '@/components/molecules/MedicationLogForm';
import { useOnOffStates, useMedicationLogs, useTodayStats } from '@/hooks/useMedication';
import { cn } from '@/lib/utils';
import {
  Pill,
  Activity,
  Zap,
  ClipboardList,
  Plus,
  Clock,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';

export default function MedicationsPage() {
  const { currentState, logState, loading: statesLoading } = useOnOffStates();
  const { logs, addLog, loading: logsLoading } = useMedicationLogs(5);
  const { stats, loading: statsLoading } = useTodayStats();
  const [showMedForm, setShowMedForm] = useState(false);
  const [isLogging, setIsLogging] = useState(false);

  const handleStateChange = async (state: 'on' | 'off' | 'dyskinesia') => {
    setIsLogging(true);
    try {
      await logState(state);
    } finally {
      setIsLogging(false);
    }
  };

  const handleMedLog = async (log: Parameters<typeof addLog>[0]) => {
    setIsLogging(true);
    try {
      await addLog(log);
      setShowMedForm(false);
    } finally {
      setIsLogging(false);
    }
  };

  const quickActions = [
    {
      href: '/medications/on-off',
      label: 'On/Off Log',
      description: 'Track medication states',
      icon: Activity,
      color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    },
    {
      href: '/medications/dbs-settings',
      label: 'DBS Settings',
      description: 'Record stimulator changes',
      icon: Zap,
      color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    },
    {
      href: '/medications/symptoms',
      label: 'Symptom Check-In',
      description: 'Log your symptoms',
      icon: ClipboardList,
      color: 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400',
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Medications</h1>
          <p className="text-muted-foreground">Track meds, symptoms & DBS</p>
        </div>
        <Button onClick={() => setShowMedForm(true)} size="lg">
          <Plus className="w-5 h-5 mr-2" />
          Log Med
        </Button>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-medication/20 flex items-center justify-center">
              <Pill className="w-5 h-5 text-medication" />
            </div>
            <div>
              <p className="text-2xl font-bold">{statsLoading ? '-' : stats.medicationsTaken}</p>
              <p className="text-xs text-muted-foreground">Meds Today</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Clock className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold">{statsLoading ? '-' : `${stats.onTimePercentage}%`}</p>
              <p className="text-xs text-muted-foreground">On Time</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center',
              stats.currentState === 'on' && 'bg-green-100 dark:bg-green-900/30',
              stats.currentState === 'off' && 'bg-amber-100 dark:bg-amber-900/30',
              stats.currentState === 'dyskinesia' && 'bg-rose-100 dark:bg-rose-900/30',
              stats.currentState === 'unknown' && 'bg-gray-100 dark:bg-gray-800'
            )}>
              <Activity className={cn(
                'w-5 h-5',
                stats.currentState === 'on' && 'text-green-600 dark:text-green-400',
                stats.currentState === 'off' && 'text-amber-600 dark:text-amber-400',
                stats.currentState === 'dyskinesia' && 'text-rose-600 dark:text-rose-400',
                stats.currentState === 'unknown' && 'text-gray-500'
              )} />
            </div>
            <div>
              <p className="text-2xl font-bold capitalize">{statsLoading ? '-' : stats.currentState}</p>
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
              <p className="text-2xl font-bold">{statsLoading ? '-' : stats.symptomCheckIns}</p>
              <p className="text-xs text-muted-foreground">Check-Ins</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick On/Off Toggle */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">How are you feeling?</h2>
        <OnOffStateToggle
          currentState={currentState?.state || null}
          onStateChange={handleStateChange}
          disabled={statesLoading || isLogging}
        />
        {currentState && (
          <p className="text-sm text-muted-foreground mt-4 text-center">
            You've been in {currentState.state} state since{' '}
            {new Date(currentState.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        )}
      </Card>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer h-full">
              <div className="flex items-center gap-4">
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center', action.color)}>
                  <action.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{action.label}</h3>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent Medication Logs */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Medications</h2>
          <Button variant="ghost" size="sm" onClick={() => setShowMedForm(true)}>
            <Plus className="w-4 h-4 mr-1" />
            Add
          </Button>
        </div>

        {logsLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : logs.length === 0 ? (
          <div className="text-center py-8">
            <Pill className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground">No medications logged yet</p>
            <Button variant="outline" className="mt-4" onClick={() => setShowMedForm(true)}>
              Log your first medication
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <div
                key={log.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50"
              >
                <div className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center',
                  log.takenOnTime
                    ? 'bg-green-100 dark:bg-green-900/30'
                    : 'bg-amber-100 dark:bg-amber-900/30'
                )}>
                  <Pill className={cn(
                    'w-5 h-5',
                    log.takenOnTime
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-amber-600 dark:text-amber-400'
                  )} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{log.medication}</p>
                  <p className="text-sm text-muted-foreground">
                    {log.dosage && `${log.dosage} • `}
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                {log.effectivenessRating && (
                  <div className="text-sm">
                    <span className="text-muted-foreground">Effect: </span>
                    <span className="font-medium">{log.effectivenessRating}/5</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Medication Log Form Modal */}
      {showMedForm && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={() => setShowMedForm(false)}
          />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-auto">
            <MedicationLogForm
              onSubmit={handleMedLog}
              onCancel={() => setShowMedForm(false)}
              isLoading={isLogging}
            />
          </div>
        </div>
      )}
    </div>
  );
}
