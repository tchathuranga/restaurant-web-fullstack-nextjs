"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { OrnamentDivider, PaisleyCorner } from "@/components/common/IndianMotifs";

export interface QuickViewDish {
  image: string;
  title: string;
  imageAlt?: string;
  description?: string;
  price?: string;
  category?: string;
}

interface DishQuickViewProps {
  dish: QuickViewDish | null;
  onClose: () => void;
}

// Larger look at one dish. Rendered into <body> so animated ancestors cannot offset the fixed overlay.
export default function DishQuickView({ dish, onClose }: DishQuickViewProps) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!dish) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [dish, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {dish && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-maroon-deep/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={dish.title}
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[1.75rem] border border-gold/50 bg-ivory shadow-2xl sm:rounded-[1.75rem]"
          >
            <button
              ref={closeButton}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-maroon/80 text-ivory transition-colors hover:bg-saffron"
            >
              <X size={20} />
            </button>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
              <Image
                src={dish.image}
                alt={dish.imageAlt || dish.title}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ivory to-transparent" />
            </div>

            <div className="relative px-6 pb-7 pt-2 text-center">
              <PaisleyCorner className="absolute left-4 top-0 h-8 w-8 text-gold/50" />
              <PaisleyCorner className="absolute right-4 top-0 h-8 w-8 -scale-x-100 text-gold/50" />

              {dish.category ? <p className="sv-eyebrow mb-1">{dish.category}</p> : null}
              <h3 className="sv-heading text-3xl">{dish.title}</h3>
              <OrnamentDivider className="my-3" />

              {dish.description ? (
                <p className="mx-auto max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
                  {dish.description}
                </p>
              ) : null}

              {dish.price ? (
                <p className="mt-4 inline-block rounded-full border border-gold/50 bg-cream px-5 py-1.5 text-lg font-semibold text-saffron-deep">
                  {dish.price}
                </p>
              ) : null}

              <div className="mt-6">
                <Link href="/food-menu" onClick={onClose} className="sv-btn text-sm">
                  Explore the full menu
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
