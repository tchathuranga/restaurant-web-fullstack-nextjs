"use client";

import { useEffect, useRef } from "react";

interface FilterBarProps {
  items: { name: string }[];
  activeIndex: number;
  onSelect?: (dishName: string, index: number) => void;
}

// The menu's category tabs, in one row. The bar is sticky and the page's scroll offsets assume
// its height, so it never wraps: the chips are centred when they fit and swipe sideways when
// they don't, and the active one is kept in view.
export default function FilterBar({ items, activeIndex, onSelect }: FilterBarProps) {
  const row = useRef<HTMLDivElement>(null);

  // Scroll the row (not the page) so the active chip is in view
  useEffect(() => {
    const container = row.current;
    const chip = container?.querySelector<HTMLElement>("[data-active='true']");
    if (!container || !chip || container.scrollWidth <= container.clientWidth) return;
    container.scrollTo({
      left: chip.offsetLeft - (container.clientWidth - chip.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [activeIndex]);

  return (
    <div className="sv-band border-b border-gold/30 shadow-[0_8px_18px_rgba(74,18,32,0.06)]">
      <nav aria-label="Menu categories">
        <div ref={row} className="hide-scrollbar relative overflow-x-auto">
          {/* w-max + mx-auto centres the row when it fits; otherwise it scrolls from the left */}
          <div className="mx-auto flex w-max gap-3 px-4 py-4">
          {items.map((dish, index) => (
            <button
              key={dish.name}
              data-active={activeIndex === index}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => onSelect?.(dish.name, index)}
              className={`sv-chip shrink-0 whitespace-nowrap ${activeIndex === index ? "sv-chip-active" : ""}`}
            >
              {dish.name}
            </button>
          ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
