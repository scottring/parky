'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CircularProgress } from '@/components/ui/ProgressBar';
import { useHydrationLog } from '@/hooks/useNutrition';
import { cn } from '@/lib/utils';
import type { BeverageType } from '@/types';
import {
  ArrowLeft,
  Droplets,
  Plus,
  Trash2,
  Coffee,
  Wine,
  Milk,
  GlassWater,
  Target,
  Clock,
} from 'lucide-react';

const beverageOptions: { id: BeverageType; label: string; icon: React.ReactNode; color: string }[] = [
  { id: 'water', label: 'Water', icon: <Droplets className="w-5 h-5" />, color: 'bg-blue-100 text-blue-600' },
  { id: 'tea', label: 'Tea', icon: <GlassWater className="w-5 h-5" />, color: 'bg-green-100 text-green-600' },
  { id: 'coffee', label: 'Coffee', icon: <Coffee className="w-5 h-5" />, color: 'bg-amber-100 text-amber-600' },
  { id: 'juice', label: 'Juice', icon: <Milk className="w-5 h-5" />, color: 'bg-orange-100 text-orange-600' },
  { id: 'other', label: 'Other', icon: <Wine className="w-5 h-5" />, color: 'bg-purple-100 text-purple-600' },
];

const quickAmounts = [
  { ml: 250, label: '1 cup' },
  { ml: 500, label: '2 cups' },
  { ml: 750, label: '3 cups' },
  { ml: 1000, label: '1 liter' },
];

export default function HydrationPage() {
  const { todayLog, addEntry, removeEntry, setGoal, loading } = useHydrationLog();
  const [selectedBeverage, setSelectedBeverage] = useState<BeverageType>('water');
  const [customAmount, setCustomAmount] = useState('');
  const [showGoalEdit, setShowGoalEdit] = useState(false);
  const [newGoal, setNewGoal] = useState('');

  const hydrationPercentage = todayLog
    ? Math.min(100, Math.round((todayLog.totalMl / todayLog.goalMl) * 100))
    : 0;

  const handleAddCustom = () => {
    const amount = parseInt(customAmount);
    if (amount > 0) {
      addEntry(amount, selectedBeverage);
      setCustomAmount('');
    }
  };

  const handleSetGoal = () => {
    const goal = parseInt(newGoal);
    if (goal > 0) {
      setGoal(goal);
      setShowGoalEdit(false);
      setNewGoal('');
    }
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/nutrition">
          <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Hydration</h1>
          <p className="text-muted-foreground">Track your fluid intake</p>
        </div>
      </div>

      {/* Main Progress */}
      <Card className="p-8">
        <div className="flex flex-col items-center">
          <CircularProgress
            value={hydrationPercentage}
            size={200}
            strokeWidth={12}
            color={hydrationPercentage >= 100 ? 'success' : 'primary'}
            showValue={false}
          />

          <div className="absolute mt-12">
            <p className="text-4xl font-bold text-center">
              {todayLog ? Math.round(todayLog.totalMl / 1000 * 10) / 10 : 0}L
            </p>
            <p className="text-sm text-muted-foreground text-center">
              of {todayLog ? Math.round(todayLog.goalMl / 1000 * 10) / 10 : 0}L goal
            </p>
          </div>
        </div>

        {/* Goal Setting */}
        <div className="mt-6 flex justify-center">
          {showGoalEdit ? (
            <div className="flex gap-2 items-end">
              <Input
                type="number"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Goal in ml"
                className="w-32"
              />
              <Button size="sm" onClick={handleSetGoal}>Set</Button>
              <Button size="sm" variant="outline" onClick={() => setShowGoalEdit(false)}>Cancel</Button>
            </div>
          ) : (
            <Button variant="outline" size="sm" onClick={() => {
              setNewGoal(todayLog?.goalMl.toString() || '');
              setShowGoalEdit(true);
            }}>
              <Target className="w-4 h-4 mr-2" />
              Change Goal
            </Button>
          )}
        </div>

        {todayLog?.goalMet && (
          <div className="mt-4 p-4 rounded-xl bg-green-100 dark:bg-green-900/30 text-center">
            <p className="font-medium text-green-700 dark:text-green-300">
              Congratulations! You've reached your daily goal!
            </p>
          </div>
        )}
      </Card>

      {/* Beverage Selection */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4">Beverage Type</h2>
        <div className="flex gap-2 flex-wrap">
          {beverageOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setSelectedBeverage(option.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 rounded-xl border-2 transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                selectedBeverage === option.id
                  ? `${option.color} border-current`
                  : 'border-transparent bg-muted/50 hover:bg-muted'
              )}
            >
              {option.icon}
              <span className="text-sm font-medium">{option.label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Quick Add */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4">Quick Add</h2>
        <div className="grid grid-cols-4 gap-3">
          {quickAmounts.map((amount) => (
            <Button
              key={amount.ml}
              variant="outline"
              onClick={() => addEntry(amount.ml, selectedBeverage)}
              disabled={loading}
              className="flex-col h-auto py-4"
            >
              <span className="text-lg font-bold">{amount.ml}ml</span>
              <span className="text-xs text-muted-foreground">{amount.label}</span>
            </Button>
          ))}
        </div>

        <div className="flex gap-2 mt-4">
          <Input
            type="number"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder="Custom amount (ml)"
            className="flex-1"
          />
          <Button onClick={handleAddCustom} disabled={!customAmount || loading}>
            <Plus className="w-5 h-5 mr-1" />
            Add
          </Button>
        </div>
      </Card>

      {/* Today's Entries */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Today's Log
        </h2>

        {!todayLog || todayLog.entries.length === 0 ? (
          <p className="text-center text-muted-foreground py-4">
            No entries yet. Add some fluids above!
          </p>
        ) : (
          <div className="space-y-2">
            {[...todayLog.entries].reverse().map((entry) => {
              const beverage = beverageOptions.find(b => b.id === entry.type);
              return (
                <div
                  key={entry.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
                >
                  <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', beverage?.color || 'bg-gray-100')}>
                    {beverage?.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{entry.amountMl}ml {beverage?.label}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(entry.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <button
                    onClick={() => removeEntry(entry.id)}
                    className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Tips */}
      <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10">
        <h3 className="font-semibold mb-3">Hydration Tips for PD</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• Aim for 8 glasses (2L) of water daily to help with constipation</li>
          <li>• Drink water between meals, not during, to help digestion</li>
          <li>• Limit caffeine intake as it can worsen tremors for some</li>
          <li>• Keep a water bottle visible as a reminder to drink</li>
        </ul>
      </Card>
    </div>
  );
}
