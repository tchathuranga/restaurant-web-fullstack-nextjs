"use client";

import ManagedBanner from "@/components/common/ManagedBanner";
import { Lora } from "next/font/google";
import CateringHighlights from "@/components/outdoor-catering/CateringHighlights";
import EventCatering from "@/components/outdoor-catering/EventCatering";
import CateringMenu from "@/components/outdoor-catering/CateringMenu";
import BookingAndInquiries from "@/components/outdoor-catering/BookingAndInquiries";
import SlideUpSection from "@/components/common/SlideUpSection";
import SectionHeading from "@/components/common/SectionHeading";

const lora = Lora({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export default function OutdoorCatering() {
  return (
    <div>
      <ManagedBanner page="outdoor-catering"
        singleImage="/images/outdoor-catering-banner.jpg"
        content={{
          title: "Catering Services",
          subtitle: "Bringing Traditional Flavors to Your Special Occasions",
          titleFont: lora,
          titleFontSize: "font-medium",
        }}
      />

      <SlideUpSection>
        <div className="mx-auto px-6 py-12 sm:px-10 md:px-20 lg:px-30">
          <SectionHeading
            className="mb-8"
            eyebrow="Celebrate with us"
            title="Authentic Indian Vegetarian Catering"
            subtitle="We bring the flavors and warmth of traditional Indian cooking to weddings, ceremonies, and gatherings."
          />

          <CateringHighlights />
        </div>
      </SlideUpSection>

      <SlideUpSection>
        <EventCatering />
      </SlideUpSection>
      
      <SlideUpSection>
        <BookingAndInquiries />
      </SlideUpSection>
    </div>
  );
}
