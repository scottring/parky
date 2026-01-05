'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { MoodSelector } from '@/components/molecules/MoodSelector';
import { useJournalEntries } from '@/hooks/useMentalHealth';
import { FUTURE_SELF_PROMPTS } from '@/types/mentalHealth.types';
import { cn } from '@/lib/utils';
import type { MoodLevel, JournalType } from '@/types';
import {
  ArrowLeft,
  Save,
  PenLine,
  Mic,
  Video,
  Calendar,
  Tag,
  Shuffle,
  Sparkles,
  BookOpen,
  Lock,
} from 'lucide-react';

export default function JournalPage() {
  const router = useRouter();
  const { entries, saveJournalEntry, loading: entriesLoading } = useJournalEntries(10);
  const [isWriting, setIsWriting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Form state
  const [journalType, setJournalType] = useState<JournalType>('text');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<MoodLevel | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [toFutureSelf, setToFutureSelf] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [isPrivate, setIsPrivate] = useState(true);

  const getRandomPrompt = () => {
    const randomIndex = Math.floor(Math.random() * FUTURE_SELF_PROMPTS.length);
    setPrompt(FUTURE_SELF_PROMPTS[randomIndex]);
  };

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  const handleSave = async () => {
    if (!content.trim()) return;

    setIsSaving(true);
    try {
      await saveJournalEntry({
        timestamp: new Date(),
        type: journalType,
        title: title || undefined,
        content,
        toFutureSelf,
        promptUsed: prompt || undefined,
        tags,
        mood: mood || undefined,
        isPrivate,
      });

      // Reset form
      setTitle('');
      setContent('');
      setMood(null);
      setTags([]);
      setPrompt('');
      setToFutureSelf(false);
      setIsWriting(false);
    } finally {
      setIsSaving(false);
    }
  };

  if (isWriting) {
    return (
      <div className="space-y-6 pb-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            className="rounded-full w-10 h-10 p-0"
            onClick={() => setIsWriting(false)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">New Entry</h1>
            <p className="text-muted-foreground">Write your thoughts</p>
          </div>
        </div>

        {/* Journal Type Selector */}
        <Card className="p-4">
          <div className="flex gap-3">
            {[
              { id: 'text' as JournalType, label: 'Write', icon: PenLine },
              { id: 'audio' as JournalType, label: 'Voice', icon: Mic, disabled: true },
              { id: 'video' as JournalType, label: 'Video', icon: Video, disabled: true },
            ].map((type) => (
              <button
                key={type.id}
                onClick={() => !type.disabled && setJournalType(type.id)}
                disabled={type.disabled}
                className={cn(
                  'flex-1 flex flex-col items-center gap-2 p-4 rounded-xl transition-all',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  journalType === type.id
                    ? 'bg-mental/20 text-mental border-2 border-mental'
                    : 'bg-muted hover:bg-muted/80 border-2 border-transparent',
                  type.disabled && 'opacity-50 cursor-not-allowed'
                )}
              >
                <type.icon className="w-6 h-6" />
                <span className="text-sm font-medium">{type.label}</span>
                {type.disabled && (
                  <span className="text-xs text-muted-foreground">Coming soon</span>
                )}
              </button>
            ))}
          </div>
        </Card>

        {/* Future Self Mode */}
        <Card className={cn(
          'p-4 border-2 transition-colors',
          toFutureSelf ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20' : 'border-transparent'
        )}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <span className="font-medium">Future Self Journal</span>
            </div>
            <Button
              variant={toFutureSelf ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setToFutureSelf(!toFutureSelf)}
            >
              {toFutureSelf ? 'Enabled' : 'Enable'}
            </Button>
          </div>

          {toFutureSelf && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Write to your future self as if your goals have already been achieved.
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={getRandomPrompt}>
                  <Shuffle className="w-4 h-4 mr-2" />
                  Get Prompt
                </Button>
              </div>
              {prompt && (
                <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-sm italic">
                  "{prompt}"
                </div>
              )}
            </div>
          )}
        </Card>

        {/* Main Content */}
        <Card className="p-6 space-y-4">
          <Input
            label="Title (optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give your entry a title"
          />

          <div>
            <label className="block text-sm font-medium mb-2">Your Thoughts</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={toFutureSelf
                ? "Write as if it's already happened..."
                : "What's on your mind?"
              }
              rows={8}
              className={cn(
                'w-full px-4 py-3 rounded-xl border border-border bg-background',
                'focus:outline-none focus:ring-2 focus:ring-primary',
                'placeholder:text-muted-foreground',
                'resize-none text-base leading-relaxed'
              )}
            />
          </div>

          {/* Mood */}
          <div>
            <label className="block text-sm font-medium mb-3">Current Mood (optional)</label>
            <MoodSelector value={mood} onChange={setMood} size="sm" />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium mb-2">
              <Tag className="w-4 h-4 inline mr-1" />
              Tags
            </label>
            <div className="flex gap-2 mb-2 flex-wrap">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-muted text-sm flex items-center gap-1"
                >
                  {tag}
                  <button
                    onClick={() => removeTag(tag)}
                    className="ml-1 hover:text-error"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="Add a tag"
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                className="flex-1"
              />
              <Button variant="outline" onClick={addTag}>Add</Button>
            </div>
          </div>

          {/* Privacy */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm">Private Entry</span>
            </div>
            <div className="text-sm text-muted-foreground">
              Only visible to you
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <Button
          size="lg"
          onClick={handleSave}
          disabled={!content.trim()}
          isLoading={isSaving}
          className="w-full"
        >
          <Save className="w-5 h-5 mr-2" />
          Save Entry
        </Button>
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
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground">Journal</h1>
          <p className="text-muted-foreground">Your private thoughts</p>
        </div>
        <Button onClick={() => setIsWriting(true)}>
          <PenLine className="w-5 h-5 mr-2" />
          New Entry
        </Button>
      </div>

      {/* Journal Entries */}
      {entriesLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : entries.length === 0 ? (
        <Card className="p-8 text-center">
          <BookOpen className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold mb-2">Your Journal is Empty</h3>
          <p className="text-muted-foreground mb-6">
            Start writing to capture your thoughts, feelings, and experiences.
          </p>
          <Button onClick={() => setIsWriting(true)}>
            <PenLine className="w-5 h-5 mr-2" />
            Write Your First Entry
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {entries.map((entry) => (
            <Card key={entry.id} className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold">
                    {entry.title || 'Untitled Entry'}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {new Date(entry.timestamp).toLocaleDateString(undefined, {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {entry.toFutureSelf && (
                    <span className="px-2 py-1 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs">
                      <Sparkles className="w-3 h-3 inline mr-1" />
                      Future Self
                    </span>
                  )}
                  {entry.isPrivate && (
                    <Lock className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
              </div>

              <p className="text-muted-foreground line-clamp-3 mb-3">
                {entry.content}
              </p>

              {entry.tags.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-full bg-muted text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Future Self Explanation */}
      <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <h3 className="font-semibold mb-2">Future Self Journaling</h3>
            <p className="text-sm text-muted-foreground">
              Research shows that writing about your future as if it's already happened
              can improve motivation, reduce anxiety, and increase self-efficacy.
              Try visualizing your best day tomorrow and write about it as if it already happened.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
