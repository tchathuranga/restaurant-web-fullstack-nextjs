"use client";

import { useRef, useState } from "react";
import { Caveat } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ItemProps } from "@/types/item";
import { getSubcategory } from "@/constants/itemSubcategories";
import { LotusIcon } from "@/components/common/IndianMotifs";
import DishSpotlight from "./DishSpotlight";
import DishTile from "./DishTile";

const caveat = Caveat({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

interface MenuShowcaseProps {
  /** Category name */
  category: string;
  /** Dishes to show (already narrowed to the category) */
  items: ItemProps[];
  /** Subcategory display order managed in the dashboard */
  subcategoryOrder?: string[];
}

const keyOf = (item: ItemProps) => item._id || item.title;
const subcategoryOf = (item: ItemProps) => item.subcategory || getSubcategory(item.title, item.category);
const dishCount = (count: number) => (count === 1 ? "1 dish" : `${count} dishes`);

// Below lg the spotlight sits above the grid; if it has scrolled out of view when a dish is
// picked, bring it back so the reader sees the dish they chose
const SPOTLIGHT_MIN_TOP = 80;

// One tab of the menu: a large spotlight on the left (on top on phones) and a grid of every
// dish beside it. Choosing a dish puts it in the spotlight; subcategory pills narrow the grid.
export default function MenuShowcase({ category, items, subcategoryOrder = [] }: MenuShowcaseProps) {
  const reduceMotion = useReducedMotion();
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null);
  const [spotlightKey, setSpotlightKey] = useState<string | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);

  const names = Array.from(new Set(items.map(subcategoryOf)));
  const subcategories = [
    ...subcategoryOrder.filter((name) => names.includes(name)),
    ...names.filter((name) => !subcategoryOrder.includes(name)).sort(),
  ];
  // Pills only help when the category is actually split up
  const showPills = subcategories.length > 1;
  // There is no "All" pill, so a split category always shows one subcategory: the one picked,
  // or the first until a pill is chosen
  const currentSubcategory = showPills
    ? activeSubcategory && subcategories.includes(activeSubcategory)
      ? activeSubcategory
      : subcategories[0]
    : null;

  // Within a category, dishes follow the dashboard's subcategory order
  const ordered = [...items].sort(
    (a, b) => subcategories.indexOf(subcategoryOf(a)) - subcategories.indexOf(subcategoryOf(b))
  );
  const visible = currentSubcategory ? ordered.filter((item) => subcategoryOf(item) === currentSubcategory) : ordered;
  const spotlightIndex = Math.max(0, visible.findIndex((item) => keyOf(item) === spotlightKey));
  const spotlight = visible[spotlightIndex];

  const labelOf = (item: ItemProps) => {
    const subcategory = subcategoryOf(item);
    return subcategory === item.category ? "" : subcategory;
  };

  const step = (by: 1 | -1) => {
    const next = visible[(spotlightIndex + by + visible.length) % visible.length];
    setDirection(by);
    setSpotlightKey(keyOf(next));
  };

  const pick = (item: ItemProps, index: number) => {
    setDirection(index >= spotlightIndex ? 1 : -1);
    setSpotlightKey(keyOf(item));
    const spot = spotlightRef.current;
    if (spot && spot.getBoundingClientRect().top < SPOTLIGHT_MIN_TOP) {
      spot.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const filterBy = (subcategory: string) => {
    setActiveSubcategory(subcategory);
    setSpotlightKey(null);
    setDirection(1);
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14">
        <div className="flex flex-col items-center rounded-[2rem] border border-dashed border-gold/50 bg-ivory/70 px-6 py-14 text-center">
          <LotusIcon className="h-8 w-12 text-gold" />
          <p className="sv-heading mt-3 text-3xl">Dishes coming soon</p>
          <p className="mt-2 max-w-md text-ink-muted">
            We&apos;re adding delicious options to the {category} menu. Please check back shortly!
          </p>
        </div>
      </div>
    );
  }

  const spotlightLabel = labelOf(spotlight);

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 md:py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10 lg:px-10">
      {/* Spotlight: pinned beside the grid on laptops */}
      <div ref={spotlightRef} className="min-w-0 scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
        <DishSpotlight
          item={spotlight}
          eyebrow={spotlightLabel || category}
          position={spotlightIndex + 1}
          total={visible.length}
          direction={direction}
          onPrev={() => step(-1)}
          onNext={() => step(1)}
        />
      </div>

      {/* Grid */}
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="sv-heading text-3xl sm:text-4xl">{category}</h2>
          <p className={`text-xl text-terracotta ${caveat.className}`}>
            {dishCount(items.length)} from our traditional kitchen
          </p>
        </div>

        {showPills && (
          <div className="relative -mx-4 mt-4 sm:mx-0">
            <div
              role="group"
              aria-label={`Filter ${category} dishes`}
              className="hide-scrollbar flex gap-2 overflow-x-auto px-4 sm:flex-wrap sm:overflow-visible sm:px-0"
            >
              {subcategories.map((subcategory) => {
                const active = currentSubcategory === subcategory;
                const count = items.filter((item) => subcategoryOf(item) === subcategory).length;
                return (
                  <button
                    key={subcategory}
                    type="button"
                    onClick={() => filterBy(subcategory)}
                    aria-pressed={active}
                    className={`group sv-chip shrink-0 whitespace-nowrap py-1.5 text-sm ${active ? "sv-chip-active" : ""}`}
                  >
                    {subcategory}
                    <span
                      className={`ml-1.5 text-xs group-hover:text-saffron-deep/80 ${active ? "text-ivory/80" : "text-ink-muted"}`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <motion.ul layout={!reduceMotion} className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 2xl:grid-cols-4">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((item, index) => (
              <motion.li
                key={keyOf(item)}
                layout={!reduceMotion}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: reduceMotion ? 0 : 0.25 }}
                className="min-w-0"
              >
                <DishTile
                  item={item}
                  label={labelOf(item)}
                  selected={index === spotlightIndex}
                  onSelect={() => pick(item, index)}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </div>
  );
}

// Placeholder shown while the dishes load, in the same shape as the showcase
export function MenuShowcaseSkeleton() {
  return (
    <div
      className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 md:py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10 lg:px-10"
      aria-busy="true"
      aria-label="Loading the menu"
    >
      <div className="h-[26rem] animate-pulse rounded-[2rem] bg-maroon/15 lg:h-[34rem]" />
      <div>
        <div className="h-10 w-56 animate-pulse rounded-full bg-cream" />
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 2xl:grid-cols-4">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="aspect-[7/6] animate-pulse rounded-[1.4rem] bg-cream/80" />
          ))}
        </div>
      </div>
    </div>
  );
}
