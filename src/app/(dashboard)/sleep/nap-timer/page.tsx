'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { NASA_NAP_DURATION_MINUTES } from '@/types';
import { cn } from '@/lib/utils';
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Moon,
  AlertCircle,
  Check,
} from 'lucide-react';

export default function NapTimerPage() {
  const [totalSeconds, setTotalSeconds] = useState(NASA_NAP_DURATION_MINUTES * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [showTips, setShowTips] = useState(true);

  const progress = ((NASA_NAP_DURATION_MINUTES * 60 - totalSeconds) / (NASA_NAP_DURATION_MINUTES * 60)) * 100;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleComplete = useCallback(() => {
    setIsComplete(true);
    setIsRunning(false);
    // Play alarm sound if available
    if ('vibrate' in navigator) {
      navigator.vibrate([200, 100, 200, 100, 200]);
    }
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && totalSeconds > 0) {
      interval = setInterval(() => {
        setTotalSeconds(prev => {
          if (prev <= 1) {
            handleComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, totalSeconds, handleComplete]);

  const toggleTimer = () => {
    if (showTips) {
      setShowTips(false);
    }
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setTotalSeconds(NASA_NAP_DURATION_MINUTES * 60);
    setIsRunning(false);
    setIsComplete(false);
    setShowTips(true);
  };

  const napTips = [
    'Find a quiet, dimly lit space',
    'Set a comfortable temperature',
    'Avoid napping after 3 PM',
    'Limit to 40 minutes maximum',
    'Use an eye mask if needed',
  ];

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
          <h1 className="text-2xl font-bold text-foreground">NASA Nap Timer</h1>
          <p className="text-muted-foreground">40-minute power nap</p>
        </div>
      </div>

      {/* Info Card */}
      <Card className="p-4 bg-sleep/10 border-sleep/30">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-sleep shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-sleep">NASA Research</p>
            <p className="text-sm text-muted-foreground">
              NASA found that a 26-40 minute nap improved pilot performance by 34%
              and alertness by 54%. Keep naps under 40 minutes to avoid sleep inertia.
            </p>
          </div>
        </div>
      </Card>

      {/* Timer */}
      <Card className="p-8">
        <div className="flex flex-col items-center">
          {/* Timer Circle */}
          <div className="relative w-72 h-72">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                className="text-muted"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeDasharray={`${progress * 2.83} 283`}
                strokeLinecap="round"
                className={cn(
                  'transition-all duration-1000',
                  isComplete ? 'text-green-500' : 'text-sleep'
                )}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {isComplete ? (
                <>
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-3">
                    <Check className="w-8 h-8 text-green-600 dark:text-green-400" />
                  </div>
                  <span className="text-xl font-semibold text-green-600 dark:text-green-400">
                    Wake Up!
                  </span>
                  <span className="text-sm text-muted-foreground mt-1">
                    Nap complete
                  </span>
                </>
              ) : (
                <>
                  <Moon className="w-8 h-8 text-sleep mb-2" />
                  <span className="text-5xl font-bold text-foreground">
                    {formatTime(totalSeconds)}
                  </span>
                  <span className="text-sm text-muted-foreground mt-2">
                    {isRunning ? 'Napping...' : 'Ready'}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4 mt-8">
            <Button
              variant="outline"
              size="lg"
              onClick={resetTimer}
              className="rounded-full w-14 h-14 p-0"
              aria-label="Reset timer"
            >
              <RotateCcw className="w-6 h-6" />
            </Button>

            <Button
              size="xl"
              onClick={toggleTimer}
              className={cn(
                'rounded-full w-24 h-24 p-0',
                isComplete && 'bg-green-500 hover:bg-green-600'
              )}
              aria-label={isRunning ? 'Pause' : 'Start'}
            >
              {isComplete ? (
                <RotateCcw className="w-10 h-10" />
              ) : isRunning ? (
                <Pause className="w-10 h-10" />
              ) : (
                <Play className="w-10 h-10 ml-1" />
              )}
            </Button>

            <div className="w-14 h-14" /> {/* Spacer for symmetry */}
          </div>
        </div>
      </Card>

      {/* Tips */}
      {showTips && (
        <Card className="p-6">
          <h2 className="font-semibold mb-4">Tips for a Good Nap</h2>
          <ul className="space-y-3">
            {napTips.map((tip, index) => (
              <li key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="w-6 h-6 rounded-full bg-sleep/20 text-sleep text-xs flex items-center justify-center font-medium">
                  {index + 1}
                </span>
                {tip}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Duration selector */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4">Quick Presets</h2>
        <div className="grid grid-cols-3 gap-3">
          {[
            { mins: 10, label: 'Micro' },
            { mins: 20, label: 'Power' },
            { mins: 40, label: 'NASA' },
          ].map((preset) => (
            <button
              key={preset.mins}
              onClick={() => {
                setTotalSeconds(preset.mins * 60);
                setIsComplete(false);
                setIsRunning(false);
              }}
              className={cn(
                'py-4 rounded-xl border-2 transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                totalSeconds === preset.mins * 60 && !isRunning
                  ? 'border-sleep bg-sleep/10'
                  : 'border-transparent bg-muted/50 hover:bg-muted'
              )}
            >
              <p className="text-lg font-bold">{preset.mins}m</p>
              <p className="text-xs text-muted-foreground">{preset.label}</p>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
