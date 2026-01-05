'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Switch } from '@/components/ui/Switch';
import { useSleepEntries, calculateHygieneScore } from '@/hooks/useSleep';
import { SLEEP_HYGIENE_TIPS } from '@/types';
import { getTodayDateString } from '@/lib/firebase/firestore';
import { cn } from '@/lib/utils';
import type { SleepHygieneChecklist, Awakening } from '@/types';
import {
  ArrowLeft,
  Moon,
  Sun,
  Clock,
  Plus,
  Trash2,
  Save,
  Sparkles,
} from 'lucide-react';

const awakeningReasons = [
  { id: 'bathroom', label: 'Bathroom', emoji: '🚽' },
  { id: 'pain', label: 'Pain', emoji: '😣' },
  { id: 'restlessness', label: 'Restlessness', emoji: '🦵' },
  { id: 'dream', label: 'Dream', emoji: '💭' },
  { id: 'other', label: 'Other', emoji: '❓' },
] as const;

export default function SleepDiaryPage() {
  const router = useRouter();
  const { saveEntry } = useSleepEntries();
  const [isSaving, setIsSaving] = useState(false);

  // Form state
  const [date, setDate] = useState(getTodayDateString());
  const [bedtime, setBedtime] = useState('22:00');
  const [wakeTime, setWakeTime] = useState('07:00');
  const [sleepLatency, setSleepLatency] = useState('15');
  const [sleepQuality, setSleepQuality] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [awakenings, setAwakenings] = useState<Awakening[]>([]);
  const [notes, setNotes] = useState('');

  // PD-specific
  const [restlessLegs, setRestlessLegs] = useState(false);
  const [vividDreams, setVividDreams] = useState(false);
  const [actingOutDreams, setActingOutDreams] = useState(false);

  // Hygiene checklist
  const [hygiene, setHygiene] = useState<SleepHygieneChecklist>({
    noScreens1HourBefore: false,
    noCaffeine6HoursBefore: false,
    consistentBedtime: false,
    darkRoom: false,
    coolTemperature: false,
    noAlcohol: false,
    relaxationRoutine: false,
  });

  const hygieneScore = calculateHygieneScore(hygiene);

  const addAwakening = () => {
    setAwakenings(prev => [
      ...prev,
      {
        id: `${Date.now()}`,
        time: new Date(),
        durationMinutes: 10,
        reason: 'other',
      },
    ]);
  };

  const removeAwakening = (id: string) => {
    setAwakenings(prev => prev.filter(a => a.id !== id));
  };

  const updateAwakening = (id: string, updates: Partial<Awakening>) => {
    setAwakenings(prev =>
      prev.map(a => (a.id === id ? { ...a, ...updates } : a))
    );
  };

  const calculateTotalSleep = () => {
    const [bedH, bedM] = bedtime.split(':').map(Number);
    const [wakeH, wakeM] = wakeTime.split(':').map(Number);

    let bedMinutes = bedH * 60 + bedM;
    let wakeMinutes = wakeH * 60 + wakeM;

    // Handle overnight sleep
    if (wakeMinutes < bedMinutes) {
      wakeMinutes += 24 * 60;
    }

    const totalMinutes = wakeMinutes - bedMinutes;
    const latency = parseInt(sleepLatency) || 0;
    const awakeningsTime = awakenings.reduce((acc, a) => acc + a.durationMinutes, 0);

    return Math.max(0, totalMinutes - latency - awakeningsTime);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const [bedH, bedM] = bedtime.split(':').map(Number);
      const [wakeH, wakeM] = wakeTime.split(':').map(Number);

      const bedDate = new Date(date);
      bedDate.setHours(bedH, bedM, 0, 0);

      const wakeDate = new Date(date);
      wakeDate.setHours(wakeH, wakeM, 0, 0);
      if (wakeH < bedH) {
        wakeDate.setDate(wakeDate.getDate() + 1);
      }

      await saveEntry({
        date,
        bedtime: bedDate,
        wakeTime: wakeDate,
        sleepLatencyMinutes: parseInt(sleepLatency) || 0,
        awakenings,
        totalSleepMinutes: calculateTotalSleep(),
        sleepQuality,
        hygieneChecklist: hygiene,
        hygieneScore,
        lightTherapyCompleted: false,
        naps: [],
        restlessLegsSymptoms: restlessLegs,
        vividDreams,
        actingOutDreams,
        notes: notes || undefined,
      });

      router.push('/sleep');
    } finally {
      setIsSaving(false);
    }
  };

  const totalSleepMinutes = calculateTotalSleep();
  const totalSleepHours = Math.floor(totalSleepMinutes / 60);
  const totalSleepMins = totalSleepMinutes % 60;

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/sleep">
          <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Sleep Diary</h1>
          <p className="text-muted-foreground">Log last night's sleep</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Date Selection */}
        <Card className="p-6">
          <Input
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            max={getTodayDateString()}
          />
        </Card>

        {/* Sleep Times */}
        <Card className="p-6 space-y-4">
          <h2 className="font-semibold flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Sleep Times
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Moon className="w-4 h-4 text-sleep" />
                Bedtime
              </label>
              <input
                type="time"
                value={bedtime}
                onChange={(e) => setBedtime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Sun className="w-4 h-4 text-amber-500" />
                Wake Time
              </label>
              <input
                type="time"
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <Input
            label="Time to fall asleep (minutes)"
            type="number"
            value={sleepLatency}
            onChange={(e) => setSleepLatency(e.target.value)}
            min="0"
            max="180"
          />

          {/* Total Sleep Display */}
          <div className="p-4 rounded-xl bg-sleep/10 text-center">
            <p className="text-sm text-muted-foreground mb-1">Total Sleep Time</p>
            <p className="text-3xl font-bold text-sleep">
              {totalSleepHours}h {totalSleepMins}m
            </p>
          </div>
        </Card>

        {/* Awakenings */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Night Awakenings</h2>
            <Button type="button" variant="outline" size="sm" onClick={addAwakening}>
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>

          {awakenings.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No awakenings logged
            </p>
          ) : (
            <div className="space-y-3">
              {awakenings.map((awakening, index) => (
                <div key={awakening.id} className="p-4 rounded-xl bg-muted/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Awakening {index + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeAwakening(awakening.id)}
                      className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <Input
                    label="Duration (minutes)"
                    type="number"
                    value={awakening.durationMinutes}
                    onChange={(e) => updateAwakening(awakening.id, { durationMinutes: parseInt(e.target.value) || 0 })}
                    min="1"
                    max="120"
                  />

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Reason</label>
                    <div className="flex flex-wrap gap-2">
                      {awakeningReasons.map((reason) => (
                        <button
                          key={reason.id}
                          type="button"
                          onClick={() => updateAwakening(awakening.id, { reason: reason.id })}
                          className={cn(
                            'px-3 py-2 rounded-lg text-sm transition-all',
                            awakening.reason === reason.id
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted hover:bg-muted/80'
                          )}
                        >
                          {reason.emoji} {reason.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Sleep Quality */}
        <Card className="p-6 space-y-4">
          <h2 className="font-semibold">Sleep Quality</h2>
          <div className="flex gap-2">
            {([1, 2, 3, 4, 5] as const).map((rating) => (
              <button
                key={rating}
                type="button"
                onClick={() => setSleepQuality(rating)}
                className={cn(
                  'flex-1 py-4 rounded-xl border-2 transition-all flex flex-col items-center',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  sleepQuality === rating
                    ? 'bg-primary text-primary-foreground border-primary scale-105'
                    : 'bg-muted/50 border-transparent hover:bg-muted'
                )}
              >
                <span className="text-2xl mb-1">
                  {rating === 1 ? '😴' : rating === 2 ? '😔' : rating === 3 ? '😐' : rating === 4 ? '🙂' : '😊'}
                </span>
                <span className="text-xs">{rating}</span>
              </button>
            ))}
          </div>
        </Card>

        {/* Sleep Hygiene */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Sleep Hygiene
            </h2>
            <span className={cn(
              'px-3 py-1 rounded-full text-sm font-medium',
              hygieneScore >= 70 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' :
              hygieneScore >= 50 ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' :
              'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
            )}>
              {hygieneScore}%
            </span>
          </div>

          <div className="space-y-3">
            {(Object.keys(hygiene) as Array<keyof SleepHygieneChecklist>).map((key) => (
              <div
                key={key}
                className="flex items-center justify-between p-3 rounded-xl bg-muted/50"
              >
                <span className="text-sm flex-1 mr-4">{SLEEP_HYGIENE_TIPS[key]}</span>
                <Switch
                  checked={hygiene[key]}
                  onChange={(e) => setHygiene(prev => ({ ...prev, [key]: e.target.checked }))}
                />
              </div>
            ))}
          </div>
        </Card>

        {/* PD-Specific Symptoms */}
        <Card className="p-6 space-y-4">
          <h2 className="font-semibold">PD-Related Sleep Issues</h2>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div>
                <p className="font-medium">Restless Legs</p>
                <p className="text-sm text-muted-foreground">Uncomfortable sensations in legs</p>
              </div>
              <Switch checked={restlessLegs} onChange={(e) => setRestlessLegs(e.target.checked)} />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div>
                <p className="font-medium">Vivid Dreams</p>
                <p className="text-sm text-muted-foreground">Very intense or memorable dreams</p>
              </div>
              <Switch checked={vividDreams} onChange={(e) => setVividDreams(e.target.checked)} />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
              <div>
                <p className="font-medium">Acting Out Dreams</p>
                <p className="text-sm text-muted-foreground">REM sleep behavior disorder symptoms</p>
              </div>
              <Switch checked={actingOutDreams} onChange={(e) => setActingOutDreams(e.target.checked)} />
            </div>
          </div>
        </Card>

        {/* Notes */}
        <Card className="p-6">
          <label className="text-sm font-medium">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any additional observations..."
            rows={3}
            className={cn(
              'w-full px-4 py-3 mt-2 rounded-xl border border-border bg-background',
              'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
              'resize-none'
            )}
          />
        </Card>

        {/* Submit */}
        <Button type="submit" size="lg" isLoading={isSaving} className="w-full">
          <Save className="w-5 h-5 mr-2" />
          Save Sleep Entry
        </Button>
      </form>
    </div>
  );
}
