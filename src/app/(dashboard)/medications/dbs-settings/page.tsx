'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { DBSSettingsForm } from '@/components/molecules/DBSSettingsForm';
import { useDBSSettings } from '@/hooks/useMedication';
import { cn } from '@/lib/utils';
import { ArrowLeft, Zap, Calendar, TrendingUp } from 'lucide-react';
import { useState } from 'react';

export default function DBSSettingsPage() {
  const { settings, currentSettings, saveSettings, loading } = useDBSSettings();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (newSettings: Parameters<typeof saveSettings>[0]) => {
    setIsSaving(true);
    try {
      await saveSettings(newSettings);
    } finally {
      setIsSaving(false);
    }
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
          <h1 className="text-2xl font-bold text-foreground">DBS Settings</h1>
          <p className="text-muted-foreground">Track your stimulator settings</p>
        </div>
      </div>

      {/* Current Settings Summary */}
      {currentSettings && (
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <Zap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Current Settings</h2>
              <p className="text-sm text-muted-foreground">
                Last updated: {new Date(currentSettings.updatedAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Left Side */}
            <div className="space-y-3">
              <h3 className="font-medium flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500" />
                Left Side
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-muted/50">
                  <p className="text-xs text-muted-foreground">Amplitude</p>
                  <p className="text-lg font-bold">{currentSettings.leftAmplitude} mA</p>
                </div>
                <div className="p-3 rounded-xl bg-muted/50">
                  <p className="text-xs text-muted-foreground">Pulse Width</p>
                  <p className="text-lg font-bold">{currentSettings.leftPulseWidth} μs</p>
                </div>
                <div className="p-3 rounded-xl bg-muted/50">
                  <p className="text-xs text-muted-foreground">Frequency</p>
                  <p className="text-lg font-bold">{currentSettings.leftFrequency} Hz</p>
                </div>
                <div className="p-3 rounded-xl bg-muted/50">
                  <p className="text-xs text-muted-foreground">Contact</p>
                  <p className="text-lg font-bold">{currentSettings.leftContact || '-'}</p>
                </div>
              </div>
            </div>

            {/* Right Side */}
            <div className="space-y-3">
              <h3 className="font-medium flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-purple-500" />
                Right Side
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-muted/50">
                  <p className="text-xs text-muted-foreground">Amplitude</p>
                  <p className="text-lg font-bold">{currentSettings.rightAmplitude} mA</p>
                </div>
                <div className="p-3 rounded-xl bg-muted/50">
                  <p className="text-xs text-muted-foreground">Pulse Width</p>
                  <p className="text-lg font-bold">{currentSettings.rightPulseWidth} μs</p>
                </div>
                <div className="p-3 rounded-xl bg-muted/50">
                  <p className="text-xs text-muted-foreground">Frequency</p>
                  <p className="text-lg font-bold">{currentSettings.rightFrequency} Hz</p>
                </div>
                <div className="p-3 rounded-xl bg-muted/50">
                  <p className="text-xs text-muted-foreground">Contact</p>
                  <p className="text-lg font-bold">{currentSettings.rightContact || '-'}</p>
                </div>
              </div>
            </div>
          </div>

          {currentSettings.effectiveness && (
            <div className="mt-4 p-3 rounded-xl bg-green-100 dark:bg-green-900/30">
              <p className="text-sm text-green-700 dark:text-green-300">
                Effectiveness Rating: {currentSettings.effectiveness}/5
              </p>
            </div>
          )}
        </Card>
      )}

      {/* New Settings Form */}
      <DBSSettingsForm
        currentSettings={currentSettings}
        onSubmit={handleSave}
        isLoading={isSaving}
      />

      {/* Settings History */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Settings History
        </h3>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : settings.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No settings recorded yet. Use the form above to add your first entry.
          </p>
        ) : (
          <div className="space-y-3">
            {settings.map((setting, index) => (
              <div
                key={setting.id}
                className={cn(
                  'p-4 rounded-xl border',
                  setting.isCurrentSetting
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                    : 'border-border bg-muted/50'
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Zap className={cn(
                      'w-4 h-4',
                      setting.isCurrentSetting ? 'text-purple-600' : 'text-muted-foreground'
                    )} />
                    <span className="font-medium">
                      {new Date(setting.timestamp).toLocaleDateString()}
                    </span>
                    {setting.isCurrentSetting && (
                      <span className="text-xs bg-purple-200 dark:bg-purple-800 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full">
                        Current
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground capitalize">
                    {setting.changedBy === 'clinic' ? 'Clinic Adjusted' : 'Self-Adjusted'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Left: </span>
                    <span className="font-medium">
                      {setting.leftAmplitude}mA, {setting.leftFrequency}Hz
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Right: </span>
                    <span className="font-medium">
                      {setting.rightAmplitude}mA, {setting.rightFrequency}Hz
                    </span>
                  </div>
                </div>

                {setting.reason && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Reason: {setting.reason}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
