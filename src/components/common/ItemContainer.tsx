"use client";

import { useCallback, useState } from 'react';
import Image from 'next/image';
import { Caveat } from 'next/font/google';
import { Eye } from 'lucide-react';
import { PaisleyCorner } from '@/components/common/IndianMotifs';
import DishQuickView from '@/components/common/DishQuickView';

const caveat = Caveat({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

interface ItemContainerProps {
  image: string;
  title: string;
  imageAlt?: string;
  description?: string;
  price?: string;
  category?: string;
}

// Dish card. Tapping it opens a larger view with the description and price when they are available.
export default function ItemContainer({ image, title, imageAlt, description, price, category }: ItemContainerProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View ${title}`}
        className="sv-card sv-card-interactive group relative block w-full overflow-hidden p-4 text-left"
      >
        <PaisleyCorner className="absolute right-3 top-3 z-10 h-8 w-8 rotate-90 text-gold/60 transition-transform duration-500 group-hover:rotate-[105deg] group-hover:scale-110" />
        <div className="relative mt-2 h-56 w-full overflow-hidden rounded-2xl border border-gold/25 bg-cream">
          <Image
            src={image}
            alt={imageAlt || title}
            width={400}
            height={100}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-maroon-deep/70 via-transparent to-transparent pb-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="inline-flex translate-y-3 items-center gap-1.5 rounded-full border border-gold-soft/70 bg-ivory/95 px-3.5 py-1.5 text-xs font-semibold text-maroon transition-transform duration-300 group-hover:translate-y-0">
              <Eye size={14} />
              Quick view
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className={`text-center text-2xl font-bold text-maroon transition-colors duration-300 group-hover:text-saffron ${caveat.className}`}>
            {title}
          </h3>
          {price ? <p className="mt-1 text-center text-sm font-semibold text-saffron-deep">{price}</p> : null}
        </div>
      </button>

      <DishQuickView
        dish={open ? { image, title, imageAlt, description, price, category } : null}
        onClose={close}
      />
    </>
  );
}
