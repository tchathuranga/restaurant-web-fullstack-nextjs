"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import ItemContainer from "@/components/common/ItemContainer";
import { MandalaRing } from "@/components/common/IndianMotifs";
import { ItemProps } from "@/types/item";
import { fetchAllItems } from "@/services/itemService";
import SectionHeading from "@/components/common/SectionHeading";

const DISHES = ["North Indian", "South Indian", "Sweets"];

const PopularDishes = () => {
  const [selectedDish, setSelectedDish] = useState(0);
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

  const filteredItems = ItemData.filter((item) => item.category === DISHES[selectedDish]);

  return (
    <div className="relative overflow-hidden px-4 pb-20 md:px-10 lg:px-30">
      <MandalaRing className="sv-spin-slow pointer-events-none absolute -right-24 top-10 hidden h-72 w-72 text-gold/25 lg:block" />
      <MandalaRing className="sv-spin-slow pointer-events-none absolute -left-28 top-1/2 hidden h-80 w-80 text-saffron/15 lg:block" />

      <Image
        src="/images/mandala-bottom-left-icon.png"
        alt=""
        className="hidden md:block absolute left-0 bottom-0 h-auto pointer-events-none opacity-40"
        width={180}
        height={180}
      />
      <Image
        src="/images/mandala-bottom-right-icon.png"
        alt=""
        className="hidden md:block absolute right-0 bottom-0 h-auto pointer-events-none opacity-40"
        width={180}
        height={180}
      />

      <div className="relative z-10 text-center">
        <SectionHeading
          className="py-8 md:py-12"
          eyebrow="From our kitchen"
          title="Popular Dishes"
          subtitle="A taste of our most-loved North Indian, South Indian, and sweet specialties."
        />

        {/* The saffron pill slides between tabs instead of jumping */}
        <div role="tablist" aria-label="Dish categories" className="mb-6 flex flex-wrap justify-center gap-2 md:mb-10 md:gap-4">
          {DISHES.map((dish, index) => {
            const active = selectedDish === index;
            return (
              <button
                key={dish}
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDish(index)}
                className={`sv-chip relative ${active ? "border-transparent text-ivory" : ""}`}
              >
                {active && (
                  <motion.span
                    layoutId="popular-dishes-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-saffron to-saffron-deep shadow-[0_8px_18px_rgba(194,65,12,0.25)]"
                  />
                )}
                <span className="relative">{dish}</span>
              </button>
            );
          })}
        </div>

        {error && (
          <div className="sv-card mx-auto max-w-md px-4 py-6 text-center">
            <p className="text-lg text-maroon">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-2 sm:grid-cols-2 md:gap-12 md:p-8 lg:grid-cols-3">
            {[0, 1, 2].map((placeholder) => (
              <div key={placeholder} className="sv-card p-4" aria-hidden="true">
                <div className="sv-skeleton mt-2 h-56 w-full" />
                <div className="sv-skeleton mx-auto my-5 h-6 w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDish}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
              className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-2 sm:grid-cols-2 md:gap-12 md:p-8 lg:grid-cols-3"
            >
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item._id ?? idx}
                  variants={{
                    hidden: { opacity: 0, y: 26, scale: 0.97 },
                    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
                  }}
                >
                  <ItemContainer
                    image={item.image}
                    title={item.title}
                    imageAlt={item.imageAlt}
                    description={item.description}
                    price={item.price}
                    category={item.subcategory || item.category}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {!loading && !error && (
          <div className="mt-6">
            <Link href="/food-menu" className="sv-btn-outline">
              See the full menu
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default PopularDishes;
