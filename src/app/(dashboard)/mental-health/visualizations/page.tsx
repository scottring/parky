'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { VISUALIZATIONS, VISUALIZATION_CATEGORIES } from '@/lib/data/visualizations';
import { cn } from '@/lib/utils';
import type { VisualizationCategory, Visualization } from '@/types';
import {
  ArrowLeft,
  Play,
  Pause,
  Clock,
  Sparkles,
  Moon,
  Heart,
  Activity,
  Smile,
  X,
  Volume2,
  ChevronRight,
} from 'lucide-react';

const categoryIcons: Record<VisualizationCategory, React.ElementType> = {
  relaxation: Sparkles,
  sleep: Moon,
  pain_management: Heart,
  movement: Activity,
  self_efficacy: Smile,
};

export default function VisualizationsPage() {
  const [selectedCategory, setSelectedCategory] = useState<VisualizationCategory | 'all'>('all');
  const [activeVisualization, setActiveVisualization] = useState<Visualization | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const filteredVisualizations = selectedCategory === 'all'
    ? VISUALIZATIONS.filter(v => v.isActive)
    : VISUALIZATIONS.filter(v => v.isActive && v.category === selectedCategory);

  const startVisualization = (viz: Visualization) => {
    setActiveVisualization(viz);
    setIsPlaying(true);
  };

  const closeVisualization = () => {
    setActiveVisualization(null);
    setIsPlaying(false);
  };

  if (activeVisualization) {
    return (
      <div className="fixed inset-0 bg-slate-900 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={closeVisualization}
            className="text-white hover:bg-white/10"
          >
            <X className="w-6 h-6" />
          </Button>
          <div className="text-white text-center">
            <p className="font-medium">{activeVisualization.title}</p>
            <p className="text-sm text-white/70">{activeVisualization.durationMinutes} min</p>
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          {/* Animated background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-blue-900/50 to-cyan-900/50" />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          {/* Play button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={cn(
              'relative z-10 w-32 h-32 rounded-full flex items-center justify-center transition-all',
              'bg-white/10 hover:bg-white/20 backdrop-blur-sm',
              'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50'
            )}
          >
            {isPlaying ? (
              <Pause className="w-16 h-16 text-white" />
            ) : (
              <Play className="w-16 h-16 text-white ml-2" />
            )}
          </button>

          {/* Status */}
          <p className="relative z-10 text-white/70 mt-8 text-lg">
            {isPlaying ? 'Playing...' : 'Tap to play'}
          </p>

          {/* Volume indicator */}
          <div className="relative z-10 flex items-center gap-2 mt-4 text-white/50">
            <Volume2 className="w-5 h-5" />
            <span className="text-sm">Audio playback</span>
          </div>
        </div>

        {/* Transcript */}
        <div className="p-6 bg-black/30 backdrop-blur-sm">
          <h3 className="text-white/70 text-sm font-medium mb-2">Transcript</h3>
          <p className="text-white/90 text-sm leading-relaxed max-h-32 overflow-y-auto">
            {activeVisualization.transcript}
          </p>
        </div>

        {/* Note about audio */}
        <div className="p-4 text-center">
          <p className="text-white/50 text-sm">
            Audio files not included in demo. Read along with the transcript.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/mental-health">
          <Button variant="ghost" size="sm" className="rounded-full w-10 h-10 p-0">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Guided Visualizations</h1>
          <p className="text-muted-foreground">Relaxation and self-compassion exercises</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={cn(
            'px-4 py-3 rounded-xl font-medium whitespace-nowrap transition-all',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
            selectedCategory === 'all'
              ? 'bg-mental text-white'
              : 'bg-muted hover:bg-muted/80'
          )}
        >
          All
        </button>
        {Object.entries(VISUALIZATION_CATEGORIES).map(([id, data]) => {
          const Icon = categoryIcons[id as VisualizationCategory];
          return (
            <button
              key={id}
              onClick={() => setSelectedCategory(id as VisualizationCategory)}
              className={cn(
                'px-4 py-3 rounded-xl font-medium whitespace-nowrap transition-all flex items-center gap-2',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                selectedCategory === id
                  ? 'bg-mental text-white'
                  : 'bg-muted hover:bg-muted/80'
              )}
            >
              <Icon className="w-4 h-4" />
              {data.name}
            </button>
          );
        })}
      </div>

      {/* Visualization Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {filteredVisualizations.map((viz) => {
          const CategoryIcon = categoryIcons[viz.category];
          const categoryData = VISUALIZATION_CATEGORIES[viz.category];

          return (
            <Card
              key={viz.id}
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => startVisualization(viz)}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-mental/20 to-purple-500/20 flex items-center justify-center shrink-0">
                  <CategoryIcon className="w-7 h-7 text-mental" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{viz.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {viz.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {viz.durationMinutes} min
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-muted text-xs">
                      {categoryData.name}
                    </span>
                  </div>
                  {viz.pdFocus && viz.pdFocus.length > 0 && (
                    <div className="flex gap-1 mt-2">
                      {viz.pdFocus.map((focus) => (
                        <span
                          key={focus}
                          className="px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs capitalize"
                        >
                          {focus}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Benefits Card */}
      <Card className="p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Benefits of Visualization</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Reduces anxiety and stress</li>
              <li>• Improves motor imagery and movement confidence</li>
              <li>• Helps manage pain perception</li>
              <li>• Promotes better sleep quality</li>
              <li>• Increases sense of self-efficacy</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Tips */}
      <Card className="p-6">
        <h3 className="font-semibold mb-3">Tips for Best Results</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-mental mt-2 shrink-0" />
            Find a quiet, comfortable place where you won't be disturbed
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-mental mt-2 shrink-0" />
            Use headphones for a more immersive experience
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-mental mt-2 shrink-0" />
            Practice regularly - even 5 minutes daily can be beneficial
          </li>
          <li className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-mental mt-2 shrink-0" />
            Don't worry if your mind wanders - gently bring it back to the visualization
          </li>
        </ul>
      </Card>
    </div>
  );
}
