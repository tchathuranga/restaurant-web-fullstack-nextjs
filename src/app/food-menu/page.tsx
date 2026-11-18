"use client";

import { useMemo, useRef, useCallback, useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ManagedBanner from "@/components/common/ManagedBanner";
import { Lora, Noto_Sans } from "next/font/google";
import FilterBar from "@/components/food-menu/FilterBar";
import Dishes from "@/components/food-menu/Dishes";
import { useMenuCategories } from "@/hooks/useMenuCategories";
import { ItemProps } from "@/types/item";
import { fetchAllItems } from "@/services/itemService";
import { getSubcategory } from "@/constants/itemSubcategories";

const lora = Lora({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const notoSans = Noto_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

function FoodMenuContent() {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const subcategoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const topRef = useRef<HTMLDivElement | null>(null);
  const sections = useMenuCategories();
  const menuItems = useMemo(() => [{ name: "All" }, ...sections], [sections]);
  const searchParams = useSearchParams();
  const [selectedFilterIndex, setSelectedFilterIndex] = useState(0);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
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

  const selectedCategory = menuItems[selectedFilterIndex]?.name || "All";

  const categorySubcategories = useMemo(() => {
    if (selectedCategory === "All") return [];

    const names = Array.from(
      new Set(
        ItemData.filter((item) => item.category === selectedCategory).map(
          (item) => item.subcategory || getSubcategory(item.title, item.category)
        )
      )
    );

    const preferred = sections.find((section) => section.name === selectedCategory)?.subcategories || [];
    return [
      ...preferred.filter((name) => names.includes(name)),
      ...names.filter((name) => !preferred.includes(name)).sort(),
    ];
  }, [ItemData, selectedCategory, sections]);

  const handleFilterSelect = useCallback(
    (dishName: string, menuIndexParam?: number) => {
      const menuIndex =
        typeof menuIndexParam === "number"
          ? menuIndexParam
          : menuItems.findIndex((item) => item.name === dishName);

      setSelectedFilterIndex(menuIndex >= 0 ? menuIndex : 0);
      setSelectedSubcategory(null);

      if (dishName === "All") {
        topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const targetIndex = sections.findIndex((section) => section.name === dishName);
      if (targetIndex !== -1) {
        sectionRefs.current[targetIndex]?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    },
    [sections]
  );

  const handleSubcategorySelect = useCallback(
    (subcategory: string | null) => {
      setSelectedSubcategory((current) =>
        subcategory && current === subcategory ? null : subcategory
      );

      if (!subcategory) {
        const targetIndex = sections.findIndex((section) => section.name === selectedCategory);
        if (targetIndex !== -1) {
          sectionRefs.current[targetIndex]?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
        return;
      }

      window.setTimeout(() => {
        const key = `${selectedCategory}::${subcategory}`;
        subcategoryRefs.current[key]?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 50);
    },
    [sections, selectedCategory]
  );

  const handleSubcategoryToggle = useCallback(
    (categoryName: string, subcategory: string) => {
      const categoryIndex = menuItems.findIndex((item) => item.name === categoryName);
      if (categoryIndex >= 0) {
        setSelectedFilterIndex(categoryIndex);
      }

      setSelectedSubcategory((current) => (current === subcategory ? null : subcategory));
    },
    []
  );

  useEffect(() => {
    const handler = ((event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (!customEvent.detail) return;
      const menuIndex = menuItems.findIndex((item) => item.name === customEvent.detail);
      handleFilterSelect(customEvent.detail, menuIndex);
    }) as EventListener;

    window.addEventListener("food-menu-select", handler);
    return () => {
      window.removeEventListener("food-menu-select", handler);
    };
  }, [handleFilterSelect]);

  useEffect(() => {
    if (!searchParams) return;

    const category = searchParams.get("category");
    if (category) {
      const decodedCategory = decodeURIComponent(category);
      const menuIndex = menuItems.findIndex((item) => item.name === decodedCategory);
      handleFilterSelect(decodedCategory, menuIndex);
    }
  }, [handleFilterSelect, searchParams]);

  return (
    <div ref={topRef}>
      <ManagedBanner page="food-menu"
        singleImage="/images/foodMenuBanner.png"
        content={{
          title: "Our Menu",
          subtitle: "Authentic flavors, traditional recipes",
          titleFont: lora,
          subtitleFont: notoSans,
          titleFontSize: "font-medium",
        }}
      />

      <div className="sticky top-0 z-100">
        <FilterBar
          items={menuItems}
          activeIndex={selectedFilterIndex}
          onSelect={handleFilterSelect}
          subcategories={categorySubcategories}
          activeSubcategory={selectedSubcategory}
          onSubcategorySelect={handleSubcategorySelect}
        />
      </div>
      <div className="px-4 md:px-10 pb-10">
        {error && (
          <div className="sv-card my-6 px-4 py-8 text-center">
            <p className="text-lg text-maroon">{error}</p>
          </div>
        )}
        {loading && (
          <div className="sv-card my-6 px-4 py-8 text-center">
            <p className="text-lg text-ink-muted">Loading items...</p>
          </div>
        )}
        {sections.map((section, index) => (
          <div
            key={section.name}
            ref={(el) => {
              sectionRefs.current[index] = el;
            }}
            className="scroll-mt-36"
          >
            <Dishes
              title={section.name}
              subcategoryOrder={section.subcategories}
              itemsData={ItemData}
              expandedSubcategory={
                selectedCategory === "All" || selectedCategory === section.name
                  ? selectedSubcategory
                  : null
              }
              onSubcategoryToggle={(subcategory) =>
                handleSubcategoryToggle(section.name, subcategory)
              }
              subcategoryRefs={subcategoryRefs}
            />
          </div>
        ))}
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
            singleImage="/images/foodMenuBanner.png"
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
