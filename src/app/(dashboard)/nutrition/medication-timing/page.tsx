'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useMedicationLogs } from '@/hooks/useMedication';
import { LEVODOPA_PROTEIN_SPACING_MINUTES } from '@/types/nutrition.types';
import { cn } from '@/lib/utils';
import {
  ArrowLeft,
  Clock,
  AlertTriangle,
  Check,
  Pill,
  Utensils,
  Info,
} from 'lucide-react';

export default function MedicationTimingPage() {
  const { logs, loading } = useMedicationLogs(10);

  // Find Levodopa doses
  const levodopaDoses = logs.filter(log =>
    log.medication.toLowerCase().includes('levodopa') ||
    log.medication.toLowerCase().includes('sinemet') ||
    log.medication.toLowerCase().includes('carbidopa')
  );

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getNextSafeEatingTime = (medTime: Date) => {
    const safeTime = new Date(medTime);
    safeTime.setMinutes(safeTime.getMinutes() + LEVODOPA_PROTEIN_SPACING_MINUTES);
    return safeTime;
  };

  const getPreviousSafeEatingTime = (medTime: Date) => {
    const safeTime = new Date(medTime);
    safeTime.setMinutes(safeTime.getMinutes() - LEVODOPA_PROTEIN_SPACING_MINUTES);
    return safeTime;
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
          <h1 className="text-2xl font-bold text-foreground">Protein & Medication Timing</h1>
          <p className="text-muted-foreground">Optimize Levodopa absorption</p>
        </div>
      </div>

      {/* Info Card */}
      <Card className="p-6 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">
              Why Protein Timing Matters
            </h3>
            <p className="text-sm text-amber-700 dark:text-amber-300">
              Protein can compete with Levodopa for absorption in your gut and brain.
              Eating high-protein meals too close to your medication can reduce its effectiveness.
            </p>
          </div>
        </div>
      </Card>

      {/* Recommended Schedule */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Recommended Schedule
        </h2>

        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-green-50 dark:bg-green-900/20">
            <Check className="w-6 h-6 text-green-600 dark:text-green-400" />
            <div>
              <p className="font-medium text-green-700 dark:text-green-300">
                Wait {LEVODOPA_PROTEIN_SPACING_MINUTES} minutes after medication
              </p>
              <p className="text-sm text-green-600 dark:text-green-400">
                Before eating high-protein foods
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-green-50 dark:bg-green-900/20">
            <Check className="w-6 h-6 text-green-600 dark:text-green-400" />
            <div>
              <p className="font-medium text-green-700 dark:text-green-300">
                Wait {LEVODOPA_PROTEIN_SPACING_MINUTES} minutes after protein meal
              </p>
              <p className="text-sm text-green-600 dark:text-green-400">
                Before taking Levodopa
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Recent Levodopa Doses */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Pill className="w-5 h-5" />
          Your Levodopa Schedule
        </h2>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />
            ))}
          </div>
        ) : levodopaDoses.length === 0 ? (
          <div className="text-center py-8">
            <Pill className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground mb-4">
              No Levodopa doses logged
            </p>
            <Link href="/medications">
              <Button variant="outline">Log Medication</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {levodopaDoses.slice(0, 5).map((dose) => {
              const doseTime = new Date(dose.timestamp);
              const safeAfter = getNextSafeEatingTime(doseTime);
              const safeBefore = getPreviousSafeEatingTime(doseTime);

              return (
                <div key={dose.id} className="p-4 rounded-xl bg-muted/50">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-medication/20 flex items-center justify-center">
                        <Pill className="w-5 h-5 text-medication" />
                      </div>
                      <div>
                        <p className="font-medium">{dose.medication}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatTime(doseTime)} • {dose.dosage}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                      <p className="text-xs text-amber-700 dark:text-amber-300 mb-1">
                        Avoid protein before
                      </p>
                      <p className="font-bold text-amber-800 dark:text-amber-200">
                        {formatTime(safeBefore)}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30">
                      <p className="text-xs text-green-700 dark:text-green-300 mb-1">
                        Safe to eat protein
                      </p>
                      <p className="font-bold text-green-800 dark:text-green-200">
                        {formatTime(safeAfter)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Tips */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Info className="w-5 h-5" />
          Protein Timing Tips
        </h2>

        <ul className="space-y-3 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <Utensils className="w-4 h-4 mt-0.5 text-nutrition shrink-0" />
            <span>
              <strong className="text-foreground">Protein redistribution:</strong> Consider eating most protein at dinner when daytime mobility matters less
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Utensils className="w-4 h-4 mt-0.5 text-nutrition shrink-0" />
            <span>
              <strong className="text-foreground">Low-protein breakfast:</strong> Start your day with fruits, oatmeal, or toast to maximize morning medication effect
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Utensils className="w-4 h-4 mt-0.5 text-nutrition shrink-0" />
            <span>
              <strong className="text-foreground">Track patterns:</strong> Note how you feel after different meal combinations to find what works best for you
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Utensils className="w-4 h-4 mt-0.5 text-nutrition shrink-0" />
            <span>
              <strong className="text-foreground">Consult your doctor:</strong> Before making major diet changes, discuss with your neurologist
            </span>
          </li>
        </ul>
      </Card>

      {/* High Protein Foods Warning */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4">High-Protein Foods to Time Carefully</h2>

        <div className="flex flex-wrap gap-2">
          {['Meat', 'Fish', 'Eggs', 'Cheese', 'Milk', 'Yogurt', 'Beans', 'Tofu', 'Nuts', 'Protein shakes'].map((food) => (
            <span
              key={food}
              className="px-3 py-2 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm"
            >
              {food}
            </span>
          ))}
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          These foods are healthy but should be timed around your Levodopa doses for optimal medication absorption.
        </p>
      </Card>
    </div>
  );
}
