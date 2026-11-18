"use client";

import { useEffect, useRef } from "react";

interface FilterBarProps {
  items: { name: string }[];
  activeIndex: number;
  onSelect?: (dishName: string, index: number) => void;
  subcategories?: string[];
  activeSubcategory?: string | null;
  onSubcategorySelect?: (subcategory: string | null) => void;
}

// The bar is sticky, so on phones each row is a single swipeable line instead of wrapping onto
// several lines and covering a third of the screen. From md up the chips wrap and centre.
// (relative so each chip's offsetLeft is measured from its own row)
const rowClass =
  "hide-scrollbar relative flex overflow-x-auto md:flex-wrap md:justify-center md:overflow-visible";

// Scroll the row (not the page) so the selected chip is in view, e.g. after picking a
// category from the header menu
function useCentreActiveChip(row: React.RefObject<HTMLDivElement | null>, activeKey: string) {
  useEffect(() => {
    const container = row.current;
    const chip = container?.querySelector<HTMLElement>("[data-active='true']");
    if (!container || !chip || container.scrollWidth <= container.clientWidth) return;
    container.scrollTo({
      left: chip.offsetLeft - (container.clientWidth - chip.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [row, activeKey]);
}

export default function FilterBar({
  items,
  activeIndex,
  onSelect,
  subcategories = [],
  activeSubcategory = null,
  onSubcategorySelect,
}: FilterBarProps) {
  const categoryRow = useRef<HTMLDivElement>(null);
  const subcategoryRow = useRef<HTMLDivElement>(null);
  useCentreActiveChip(categoryRow, String(activeIndex));
  useCentreActiveChip(subcategoryRow, `${activeIndex}:${activeSubcategory ?? ""}`);

  return (
    <div className="sv-band mb-4 border-b border-gold/30">
      <div ref={categoryRow} className={`${rowClass} gap-3 px-4 py-4 md:gap-4`}>
        {items.map((dish, index) => (
          <button
            key={dish.name}
            data-active={activeIndex === index}
            onClick={() => {
              onSelect?.(dish.name, index);
            }}
            className={`sv-chip shrink-0 whitespace-nowrap ${activeIndex === index ? "sv-chip-active" : ""}`}
          >
            {dish.name}
          </button>
        ))}
      </div>

      {subcategories.length > 0 && (
        <div ref={subcategoryRow} className={`${rowClass} gap-2 px-4 pb-4 md:gap-3`}>
          <button
            data-active={!activeSubcategory}
            onClick={() => onSubcategorySelect?.(null)}
            className={`sv-chip shrink-0 whitespace-nowrap py-1.5 text-xs md:text-sm ${
              !activeSubcategory ? "sv-chip-active" : ""
            }`}
          >
            All
          </button>
          {subcategories.map((subcategory) => (
            <button
              key={subcategory}
              data-active={activeSubcategory === subcategory}
              onClick={() => onSubcategorySelect?.(subcategory)}
              className={`sv-chip shrink-0 whitespace-nowrap py-1.5 text-xs md:text-sm ${
                activeSubcategory === subcategory ? "sv-chip-active" : ""
              }`}
            >
              {subcategory}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
