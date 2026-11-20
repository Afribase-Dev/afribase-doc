'use client';
import { ThumbsDown, ThumbsUp } from 'lucide-react';
import { useState } from 'react';

type Vote = 'yes' | 'no';

// "Was this helpful?" placeholder. Votes are kept in this browser only;
// wire `onVote` to an analytics endpoint when one exists.
export function Feedback({ page }: { page: string }) {
  const key = `afribase-docs-feedback:${page}`;
  const [vote, setVote] = useState<Vote | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = localStorage.getItem(key);
      return saved === 'yes' || saved === 'no' ? saved : null;
    } catch {
      return null;
    }
  });

  function onVote(v: Vote) {
    setVote(v);
    try {
      localStorage.setItem(key, v);
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <div className="mt-10 flex flex-wrap items-center gap-3 rounded-xl border bg-fd-card p-4 text-sm">
      <span className="font-medium">Was this page helpful?</span>
      {(['yes', 'no'] as const).map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onVote(v)}
          aria-pressed={vote === v}
          className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 transition-colors hover:bg-fd-accent aria-pressed:border-fd-primary aria-pressed:text-fd-primary"
        >
          {v === 'yes' ? <ThumbsUp className="size-3.5" /> : <ThumbsDown className="size-3.5" />}
          {v === 'yes' ? 'Yes' : 'No'}
        </button>
      ))}
      {vote && <span className="text-fd-muted-foreground">Thanks for the feedback.</span>}
    </div>
  );
}
