'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useNutritionLogs } from '@/hooks/useNutrition';
import { getTodayDateString } from '@/lib/firebase/firestore';
import { MIND_DIET_CATEGORIES } from '@/types/nutrition.types';
import { cn } from '@/lib/utils';
import type { Meal, FoodEntry, MealType, MINDFoodCategory } from '@/types';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Sun,
  Utensils,
  Moon,
  Cookie,
  Leaf,
} from 'lucide-react';

const mealTypes: { id: MealType; label: string; icon: React.ReactNode; time: string }[] = [
  { id: 'breakfast', label: 'Breakfast', icon: <Sun className="w-5 h-5" />, time: '7:00 AM' },
  { id: 'lunch', label: 'Lunch', icon: <Utensils className="w-5 h-5" />, time: '12:00 PM' },
  { id: 'dinner', label: 'Dinner', icon: <Moon className="w-5 h-5" />, time: '6:00 PM' },
  { id: 'snack', label: 'Snack', icon: <Cookie className="w-5 h-5" />, time: 'Anytime' },
];

const mindCategories = Object.entries(MIND_DIET_CATEGORIES).map(([id, data]) => ({
  id: id as MINDFoodCategory,
  ...data,
}));

export default function MealLogPage() {
  const router = useRouter();
  const { saveLog } = useNutritionLogs();
  const [isSaving, setIsSaving] = useState(false);

  const [date, setDate] = useState(getTodayDateString());
  const [meals, setMeals] = useState<Meal[]>([]);
  const [activeMealType, setActiveMealType] = useState<MealType>('breakfast');

  // Current food being added
  const [foodName, setFoodName] = useState('');
  const [portion, setPortion] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [mindCategory, setMindCategory] = useState<MINDFoodCategory | ''>('');

  const addFood = () => {
    if (!foodName || !portion) return;

    const food: FoodEntry = {
      id: `${Date.now()}`,
      name: foodName,
      portion,
      calories: calories ? parseInt(calories) : undefined,
      protein: protein ? parseInt(protein) : undefined,
      isMINDCompliant: !!mindCategory,
      mindCategory: mindCategory || undefined,
    };

    // Find or create the meal
    const existingMealIndex = meals.findIndex(m => m.type === activeMealType);
    if (existingMealIndex >= 0) {
      const newMeals = [...meals];
      newMeals[existingMealIndex].foods.push(food);
      setMeals(newMeals);
    } else {
      const newMeal: Meal = {
        id: `${Date.now()}`,
        type: activeMealType,
        time: new Date(),
        foods: [food],
      };
      setMeals([...meals, newMeal]);
    }

    // Reset form
    setFoodName('');
    setPortion('');
    setCalories('');
    setProtein('');
    setMindCategory('');
  };

  const removeFood = (mealIndex: number, foodIndex: number) => {
    const newMeals = [...meals];
    newMeals[mealIndex].foods.splice(foodIndex, 1);
    if (newMeals[mealIndex].foods.length === 0) {
      newMeals.splice(mealIndex, 1);
    }
    setMeals(newMeals);
  };

  const calculateTotals = () => {
    let totalCalories = 0;
    let totalProtein = 0;
    const mindScores: Record<MINDFoodCategory, number> = {} as Record<MINDFoodCategory, number>;

    meals.forEach(meal => {
      meal.foods.forEach(food => {
        totalCalories += food.calories || 0;
        totalProtein += food.protein || 0;
        if (food.mindCategory) {
          mindScores[food.mindCategory] = (mindScores[food.mindCategory] || 0) + 1;
        }
      });
    });

    // Calculate MIND score (simplified - based on categories present)
    const mindScore = Object.keys(mindScores).length;

    return { totalCalories, totalProtein, mindScore };
  };

  const handleSave = async () => {
    if (meals.length === 0) return;

    setIsSaving(true);
    try {
      const { totalCalories, totalProtein, mindScore } = calculateTotals();
      const proteinMealTimes = meals
        .filter(m => m.foods.some(f => (f.protein || 0) > 10))
        .map(m => m.time);

      await saveLog({
        date,
        meals,
        totalCalories,
        totalProtein,
        totalFiber: 0, // Could be tracked similarly
        mindScore,
        fiberRich: false,
        sodiumIntake: 'moderate',
        proteinMealTimes,
      });

      router.push('/nutrition');
    } finally {
      setIsSaving(false);
    }
  };

  const { totalCalories, totalProtein, mindScore } = calculateTotals();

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
          <h1 className="text-2xl font-bold text-foreground">Log Meals</h1>
          <p className="text-muted-foreground">Track your food intake</p>
        </div>
      </div>

      {/* Date Selection */}
      <Card className="p-4">
        <Input
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          max={getTodayDateString()}
        />
      </Card>

      {/* Meal Type Selection */}
      <Card className="p-6">
        <h2 className="font-semibold mb-4">Meal Type</h2>
        <div className="grid grid-cols-4 gap-3">
          {mealTypes.map((meal) => (
            <button
              key={meal.id}
              onClick={() => setActiveMealType(meal.id)}
              className={cn(
                'flex flex-col items-center p-4 rounded-xl border-2 transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                activeMealType === meal.id
                  ? 'border-nutrition bg-nutrition/10'
                  : 'border-transparent bg-muted/50 hover:bg-muted'
              )}
            >
              <div className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center mb-2',
                activeMealType === meal.id
                  ? 'bg-nutrition/20 text-nutrition'
                  : 'bg-muted text-muted-foreground'
              )}>
                {meal.icon}
              </div>
              <span className="text-sm font-medium">{meal.label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Add Food Form */}
      <Card className="p-6 space-y-4">
        <h2 className="font-semibold">Add Food Item</h2>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Food Name *"
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
            placeholder="e.g., Spinach salad"
            className="col-span-2"
          />

          <Input
            label="Portion *"
            value={portion}
            onChange={(e) => setPortion(e.target.value)}
            placeholder="e.g., 1 cup"
          />

          <Input
            label="Calories"
            type="number"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            placeholder="Optional"
          />

          <Input
            label="Protein (g)"
            type="number"
            value={protein}
            onChange={(e) => setProtein(e.target.value)}
            placeholder="Optional"
          />
        </div>

        {/* MIND Category */}
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <Leaf className="w-4 h-4 text-green-600" />
            MIND Diet Category (optional)
          </label>
          <div className="flex flex-wrap gap-2">
            {mindCategories.slice(0, 6).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setMindCategory(mindCategory === cat.id ? '' : cat.id)}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm transition-all',
                  mindCategory === cat.id
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-2 border-green-500'
                    : 'bg-muted hover:bg-muted/80'
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <Button onClick={addFood} disabled={!foodName || !portion} className="w-full">
          <Plus className="w-5 h-5 mr-2" />
          Add Food
        </Button>
      </Card>

      {/* Summary */}
      {meals.length > 0 && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Today's Summary</h2>
            <div className="flex gap-4 text-sm">
              <span><strong>{totalCalories}</strong> cal</span>
              <span><strong>{totalProtein}g</strong> protein</span>
              <span className="text-green-600 dark:text-green-400">
                <strong>{mindScore}</strong> MIND
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {meals.map((meal, mealIndex) => (
              <div key={meal.id} className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground capitalize">
                  {meal.type}
                </h3>
                {meal.foods.map((food, foodIndex) => (
                  <div
                    key={food.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
                  >
                    <div className="flex-1">
                      <p className="font-medium">{food.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {food.portion}
                        {food.calories && ` • ${food.calories} cal`}
                        {food.protein && ` • ${food.protein}g protein`}
                      </p>
                    </div>
                    {food.mindCategory && (
                      <span className="text-xs px-2 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
                        MIND
                      </span>
                    )}
                    <button
                      onClick={() => removeFood(mealIndex, foodIndex)}
                      className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Save Button */}
      <Button
        size="lg"
        onClick={handleSave}
        disabled={meals.length === 0}
        isLoading={isSaving}
        className="w-full"
      >
        <Save className="w-5 h-5 mr-2" />
        Save Meals
      </Button>
    </div>
  );
}
