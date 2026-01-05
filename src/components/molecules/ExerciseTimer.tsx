'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { Play, Pause, RotateCcw, SkipForward, Check } from 'lucide-react';

interface ExerciseTimerProps {
  durationSeconds: number;
  exerciseName: string;
  onComplete: () => void;
  onSkip?: () => void;
  autoStart?: boolean;
  showProgress?: boolean;
}

export function ExerciseTimer({
  durationSeconds,
  exerciseName,
  onComplete,
  onSkip,
  autoStart = false,
  showProgress = true,
}: ExerciseTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(durationSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [isComplete, setIsComplete] = useState(false);

  const progress = ((durationSeconds - timeRemaining) / durationSeconds) * 100;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleComplete = useCallback(() => {
    setIsComplete(true);
    setIsRunning(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeRemaining, handleComplete]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setTimeRemaining(durationSeconds);
    setIsRunning(false);
    setIsComplete(false);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Timer Circle */}
      <div className="relative w-64 h-64">
        {/* Background circle */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={`${progress * 2.83} 283`}
            strokeLinecap="round"
            className={cn(
              'transition-all duration-1000',
              isComplete ? 'text-green-500' : 'text-primary'
            )}
          />
        </svg>

        {/* Time Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {isComplete ? (
            <>
              <Check className="w-12 h-12 text-green-500 mb-2" />
              <span className="text-xl font-semibold text-green-600 dark:text-green-400">
                Complete!
              </span>
            </>
          ) : (
            <>
              <span className="text-5xl font-bold text-foreground">
                {formatTime(timeRemaining)}
              </span>
              <span className="text-sm text-muted-foreground mt-2">
                {isRunning ? 'In progress' : 'Paused'}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Exercise Name */}
      <h3 className="text-lg font-semibold mt-6 text-center">{exerciseName}</h3>

      {/* Controls */}
      <div className="flex items-center gap-4 mt-6">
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
          onClick={isComplete ? onSkip : toggleTimer}
          className="rounded-full w-20 h-20 p-0"
          aria-label={isComplete ? 'Next exercise' : isRunning ? 'Pause' : 'Start'}
        >
          {isComplete ? (
            <SkipForward className="w-8 h-8" />
          ) : isRunning ? (
            <Pause className="w-8 h-8" />
          ) : (
            <Play className="w-8 h-8 ml-1" />
          )}
        </Button>

        {onSkip && !isComplete && (
          <Button
            variant="outline"
            size="lg"
            onClick={onSkip}
            className="rounded-full w-14 h-14 p-0"
            aria-label="Skip exercise"
          >
            <SkipForward className="w-6 h-6" />
          </Button>
        )}
      </div>

      {/* Progress bar */}
      {showProgress && (
        <div className="w-full max-w-xs mt-6">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={cn(
                'h-full transition-all duration-1000',
                isComplete ? 'bg-green-500' : 'bg-primary'
              )}
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-center text-sm text-muted-foreground mt-2">
            {Math.round(progress)}% complete
          </p>
        </div>
      )}
    </div>
  );
}
