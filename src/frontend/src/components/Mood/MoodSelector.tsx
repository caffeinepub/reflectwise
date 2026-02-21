import { useState } from 'react';

interface MoodSelectorProps {
  value: number;
  onChange: (value: number) => void;
}

const MOOD_EMOJIS = ['😢', '😕', '😐', '🙂', '😊', '😄', '😁', '🤗', '😍', '🥰'];

export default function MoodSelector({ value, onChange }: MoodSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        {MOOD_EMOJIS.map((emoji, index) => {
          const moodValue = index + 1;
          return (
            <button
              key={index}
              onClick={() => onChange(moodValue)}
              className={`text-3xl transition-all hover:scale-110 ${
                value === moodValue ? 'scale-125' : 'opacity-50'
              }`}
              type="button"
            >
              {emoji}
            </button>
          );
        })}
      </div>
      <div className="flex justify-between text-xs text-foreground/60">
        <span>Very Low</span>
        <span>Neutral</span>
        <span>Very High</span>
      </div>
    </div>
  );
}
