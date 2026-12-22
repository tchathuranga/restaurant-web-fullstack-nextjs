"use client";

import { useState } from "react";
import { Star } from "lucide-react";

interface StarRatingProps {
  value: number | null;
  onChange: (value: number | null) => void;
  disabled?: boolean;
}

const LABELS = ["Poor", "Fair", "Good", "Very good", "Excellent"];

// 1–5 stars as a radio group, so it works with the keyboard and screen readers. Optional: "Clear" removes the rating.
export default function StarRating({ value, onChange, disabled }: StarRatingProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const shown = hovered ?? value ?? 0;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <div className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
        {[1, 2, 3, 4, 5].map((star) => (
          <label
            key={star}
            className={`cursor-pointer rounded-full p-1 transition-transform has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-gold ${
              disabled ? "pointer-events-none opacity-60" : "hover:scale-110"
            }`}
            onMouseEnter={() => setHovered(star)}
          >
            <input
              type="radio"
              name="rating"
              value={star}
              checked={value === star}
              onChange={() => onChange(star)}
              disabled={disabled}
              className="sr-only"
            />
            <span className="sr-only">
              {star} {star === 1 ? "star" : "stars"}, {LABELS[star - 1]}
            </span>
            <Star
              aria-hidden
              className={`h-8 w-8 transition-colors ${star <= shown ? "fill-gold-soft text-gold" : "fill-transparent text-gold/50"}`}
              strokeWidth={1.6}
            />
          </label>
        ))}
      </div>

      <span className="min-w-[6rem] text-sm text-ink-muted" aria-live="polite">
        {shown ? LABELS[shown - 1] : "Not rated"}
      </span>

      {value !== null && !disabled && (
        <button type="button" onClick={() => onChange(null)} className="text-sm text-ink-muted underline underline-offset-2 hover:text-saffron">
          Clear
        </button>
      )}
    </div>
  );
}
