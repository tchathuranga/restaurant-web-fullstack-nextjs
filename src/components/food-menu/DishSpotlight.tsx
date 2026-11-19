"use client";

import Image from "next/image";
import { KeyboardEvent } from "react";
import { AnimatePresence, motion, PanInfo, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ItemProps } from "@/types/item";

interface DishSpotlightProps {
  item: ItemProps;
  /** "Category · Subcategory" line above the name */
  eyebrow: string;
  /** 1-based position of the dish in the list being browsed */
  position: number;
  total: number;
  /** Which way the last change went, so the dish slides in from the right side */
  direction: 1 | -1;
  onPrev: () => void;
  onNext: () => void;
}

const pad = (value: number) => String(value).padStart(2, "0");

// A swipe this far (or this fast) moves to the next or previous dish
const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;

const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 70, rotate: direction * 8, scale: 0.9 }),
  center: { opacity: 1, x: 0, rotate: 0, scale: 1 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -70, rotate: direction * -8, scale: 0.9 }),
};
const fade = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

// The large view of the showcase: one dish shown big on a plain card, like the site's other
// cards. The dish photos are cut-outs, so they are shown whole over a soft cream circle.
export default function DishSpotlight({
  item,
  eyebrow,
  position,
  total,
  direction,
  onPrev,
  onNext,
}: DishSpotlightProps) {
  const reduceMotion = useReducedMotion();
  const variants = reduceMotion ? fade : slide;
  const canBrowse = total > 1;
  const key = item._id || item.title;
  const alt = item.imageAlt && item.imageAlt !== "null" ? item.imageAlt : item.title;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!canBrowse) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      onNext();
    }
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (!canBrowse) return;
    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) onNext();
    else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) onPrev();
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Dish spotlight. Use the left and right arrow keys to browse."
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="relative overflow-hidden rounded-[1.75rem] border border-gold/30 bg-[#fffdf8] px-5 pb-6 pt-6 shadow-[0_12px_28px_rgba(74,18,32,0.08)] sm:px-8 sm:pb-8"
    >

      {/* Plate and dish. Shorter on phones, where the grid sits below and should peek in */}
      <div className="relative mx-auto h-[clamp(11rem,30vh,16rem)] sm:h-[clamp(13rem,42vh,22rem)]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 aspect-square h-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream/70"
        />

        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={key}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduceMotion ? 0.2 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            drag={canBrowse ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.35}
            onDragEnd={onDragEnd}
            className={`absolute inset-0 ${canBrowse ? "cursor-grab active:cursor-grabbing" : ""}`}
          >
            <Image
              src={item.image}
              alt={alt}
              fill
              draggable={false}
              sizes="(max-width: 1024px) 90vw, 560px"
              className="pointer-events-none select-none object-contain drop-shadow-[0_14px_14px_rgba(74,18,32,0.14)]"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Name and controls */}
      <div className="relative mt-5 text-center">
        <p className="sv-eyebrow">{eyebrow}</p>
        <h3 aria-live="polite" className="sv-heading mt-2 min-h-[2.5rem] break-words text-3xl sm:text-4xl">
          {item.title}
        </h3>

        {canBrowse && (
          <>
            <div className="mt-5 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous dish"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-ink transition-colors hover:border-gold hover:bg-cream"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="min-w-[5rem] text-sm tabular-nums tracking-[0.2em] text-ink-muted">
                <span className="text-lg font-semibold text-ink">{pad(position)}</span> / {pad(total)}
              </span>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next dish"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-ink transition-colors hover:border-gold hover:bg-cream"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 hidden text-xs text-ink-muted pointer-coarse:block">Swipe the dish to see the next one</p>
          </>
        )}
      </div>
    </div>
  );
}
