"use client";

import { useCallback, useEffect, useState } from "react";
import { Lora } from "next/font/google";
import ManagedBanner from "@/components/common/ManagedBanner";
import SlideUpSection from "@/components/common/SlideUpSection";
import { OrnamentDivider } from "@/components/common/IndianMotifs";
import FunctionSectionBlock from "@/components/function-booking/FunctionSectionBlock";
import BranchContactModal from "@/components/function-booking/BranchContactModal";
import { FUNCTION_SECTIONS } from "@/constants/functionBooking";
import { getBanners } from "@/services/siteService";

const lora = Lora({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export default function FunctionBookingPage() {
  const [inquiry, setInquiry] = useState<string | null>(null);
  // Section images saved in the dashboard, keyed like the banners; null until loaded
  const [savedImages, setSavedImages] = useState<Record<string, string[]> | null>(null);

  useEffect(() => {
    let cancelled = false;
    getBanners().then((result) => {
      if (!cancelled) setSavedImages(result.success && result.data ? result.data.images : {});
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const closeModal = useCallback(() => setInquiry(null), []);

  return (
    <div>
      <ManagedBanner
        page="function-booking"
        singleImage="/images/function-booking-banner.jpg"
        content={{
          title: "Function Booking",
          subtitle: "Make every celebration memorable with us",
          titleFont: lora,
          titleFontSize: "font-medium",
        }}
      />

      <SlideUpSection>
        <div className="mx-auto max-w-3xl px-6 pt-12 text-center sm:px-10">
          <p className="sv-eyebrow mb-3">Celebrate with Sri Vihar</p>
          <p className="text-lg leading-relaxed text-ink-muted sm:text-xl">
            Celebrate life’s special moments with authentic Indian vegetarian cuisine and warm hospitality across Sri Vihar.
          </p>
          <OrnamentDivider className="mt-6" />
          <nav aria-label="Function types" className="mt-6 flex flex-wrap justify-center gap-3">
            {FUNCTION_SECTIONS.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="sv-chip">
                {section.title}
              </a>
            ))}
          </nav>
        </div>
      </SlideUpSection>

      {FUNCTION_SECTIONS.map((section, index) => {
        const saved = savedImages?.[section.imageKey]?.[0];
        return (
          <SlideUpSection key={section.id}>
            <div className={`px-6 py-14 sm:px-10 md:px-16 md:py-20 lg:px-24 ${index % 2 === 1 ? "sv-band" : ""}`}>
              {savedImages === null ? (
                // Same height as a section, so the page doesn't jump when the images arrive
                <div className="mx-auto aspect-[4/3] max-w-7xl md:aspect-[8/3]" />
              ) : (
                <FunctionSectionBlock
                  section={section}
                  image={saved || section.fallbackImage}
                  imageRight={index % 2 === 1}
                  onBook={setInquiry}
                />
              )}
            </div>
          </SlideUpSection>
        );
      })}

      <BranchContactModal inquiry={inquiry} onClose={closeModal} />
    </div>
  );
}
