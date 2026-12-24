"use client";

import { useMemo, useRef, useCallback, useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import ManagedBanner from "@/components/common/ManagedBanner";
import { Lora, Noto_Sans } from "next/font/google";
import FilterBar from "@/components/food-menu/FilterBar";
import MenuShowcase, { MenuShowcaseSkeleton } from "@/components/food-menu/MenuShowcase";
import { useMenuCategories } from "@/hooks/useMenuCategories";
import { ItemProps } from "@/types/item";
import { fetchAllItems } from "@/services/itemService";

const lora = Lora({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const notoSans = Noto_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

// Height of the sticky category bar; the showcase is brought up to just below it
const BAR_HEIGHT = 76;

function FoodMenuContent() {
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const sections = useMenuCategories();
  const menuItems = useMemo(() => [{ name: "All" }, ...sections], [sections]);
  const searchParams = useSearchParams();
  const reduceMotion = useReducedMotion();
  const [selectedFilterIndex, setSelectedFilterIndex] = useState(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [ItemData, setItemData] = useState<ItemProps[]>([]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        setError("");
        const result = await fetchAllItems();
        if (result.success) {
          setItemData(result.data || []);
        } else {
          setError(result.error || "Failed to fetch items");
        }
      } catch (err) {
        setError(err instanceof Error && err.message ? err.message : "Failed to fetch items");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const indexOf = useCallback(
    (name: string) => Math.max(0, menuItems.findIndex((item) => item.name === name)),
    [menuItems]
  );

  // Switching tabs while scrolled down the grid brings the new tab's start into view
  const showTab = useCallback(
    (index: number) => {
      setSelectedFilterIndex(index);
      const showcase = showcaseRef.current;
      if (showcase && showcase.getBoundingClientRect().top < BAR_HEIGHT) {
        showcase.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
    },
    [reduceMotion]
  );

  // The header's food menu, used while already on this page
  useEffect(() => {
    const handler = ((event: Event) => {
      const name = (event as CustomEvent<string>).detail;
      if (!name) return;
      setSelectedFilterIndex(indexOf(name));
      showcaseRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }) as EventListener;

    window.addEventListener("food-menu-select", handler);
    return () => window.removeEventListener("food-menu-select", handler);
  }, [indexOf, reduceMotion]);

  // Arriving from a link to a category (e.g. the header menu on another page): open its tab and
  // bring it into view. The banner above is often still loading and changes height after the
  // jump, so the showcase is held in place until the reader scrolls themselves or 3 seconds pass.
  const linkedCategory = useRef<string | null>(null);
  const stopHolding = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (loading || !searchParams) return;

    const category = searchParams.get("category");
    if (!category || linkedCategory.current === category) return;
    linkedCategory.current = category;

    const name = decodeURIComponent(category);
    setSelectedFilterIndex(indexOf(name));
    const showcase = showcaseRef.current;
    if (name === "All" || !showcase) return;

    const align = () => showcase.scrollIntoView({ behavior: "instant", block: "start" });
    const observer = new ResizeObserver(align);
    observer.observe(document.body);
    const stopEvents = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    const stop = () => {
      observer.disconnect();
      window.clearTimeout(timer);
      stopEvents.forEach((eventName) => window.removeEventListener(eventName, stop));
    };
    stopEvents.forEach((eventName) => window.addEventListener(eventName, stop, { passive: true }));
    const timer = window.setTimeout(stop, 3000);
    // Not the effect's cleanup: the category list refreshing from the dashboard re-runs this
    // effect, and that must not end the hold early. It only stops early if the page closes.
    stopHolding.current = stop;
  }, [searchParams, loading, indexOf]);
  useEffect(() => () => stopHolding.current?.(), []);

  // Falls back to All if the list changed (e.g. refreshed from the dashboard)
  const selectedCategory = menuItems[selectedFilterIndex]?.name || "All";
  // The All tab lists dishes in the menu's category and subcategory order; dishes from a
  // category or subcategory that isn't on the menu (yet) go last
  const rankIn = (names: string[], name: string) => {
    const rank = names.indexOf(name);
    return rank === -1 ? names.length : rank;
  };
  const categoryNames = sections.map((section) => section.name);
  const subcategoriesOf = (name: string) => sections.find((section) => section.name === name)?.subcategories ?? [];
  const tabItems =
    selectedCategory === "All"
      ? [...ItemData].sort(
          (a, b) =>
            rankIn(categoryNames, a.category) - rankIn(categoryNames, b.category) ||
            rankIn(subcategoriesOf(a.category), a.subcategory) - rankIn(subcategoriesOf(b.category), b.subcategory)
        )
      : ItemData.filter((item) => item.category === selectedCategory);
  const subcategoryOrder = subcategoriesOf(selectedCategory);

  return (
    <div>
      <ManagedBanner page="food-menu"
        singleImage="/images/food-menu-banner.jpg"
        content={{
          title: "Our Menu",
          subtitle: "Authentic flavors, traditional recipes",
          titleFont: lora,
          subtitleFont: notoSans,
          titleFontSize: "font-medium",
        }}
      />

      <div className="sticky top-0 z-100">
        <FilterBar items={menuItems} activeIndex={selectedFilterIndex} onSelect={(_, index) => showTab(index)} />
      </div>

      <div ref={showcaseRef} className="scroll-mt-[76px]">
        {error && (
          <div className="mx-auto max-w-3xl px-4">
            <div className="sv-card my-8 px-4 py-8 text-center">
              <p className="text-lg text-maroon">{error}</p>
            </div>
          </div>
        )}

        {loading ? (
          <MenuShowcaseSkeleton category={selectedCategory} />
        ) : (
          !error && (
            <motion.div
              key={selectedCategory}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <MenuShowcase category={selectedCategory} items={tabItems} subcategoryOrder={subcategoryOrder} />
            </motion.div>
          )
        )}
      </div>
    </div>
  );
}

export default function FoodMenu() {
  return (
    <Suspense
      fallback={
        <div>
          <ManagedBanner page="food-menu"
            singleImage="/images/food-menu-banner.jpg"
            content={{
              title: "Our Menu",
              subtitle: "Authentic flavors, traditional recipes",
              titleFont: lora,
              subtitleFont: notoSans,
              titleFontSize: "font-medium",
            }}
          />
          <div className="flex items-center justify-center py-10">
            <div className="text-gray-600">Loading menu...</div>
          </div>
        </div>
      }
    >
      <FoodMenuContent />
    </Suspense>
  );
}
