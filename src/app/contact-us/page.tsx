"use client";

import ManagedBanner from "@/components/common/ManagedBanner";
import { Lora, Noto_Sans } from "next/font/google";
import Branches from "@/components/contact-us/Branches";
import SendMessage from "@/components/contact-us/SendMessage";
import SlideUpSection from "@/components/common/SlideUpSection";
import BookingAndInquiries from "@/components/outdoor-catering/BookingAndInquiries";

const lora = Lora({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const notoSans = Noto_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export default function ContactUs() {
  return (
    <div>
      <ManagedBanner page="contact-us"
        singleImage="/images/contact-us-banner.jpg"
        content={{
          title: "Contact Us",
          subtitle: "We would love to hear from you!",
          titleFont: lora,
          subtitleFont: notoSans,
          titleFontSize: "font-medium",
        }}
      />

      <SlideUpSection>
        <Branches />
      </SlideUpSection>
      
      <SlideUpSection>
        <div id="send-message" className="scroll-mt-[76px]">
          <SendMessage />
        </div>
      </SlideUpSection>

      <SlideUpSection>
        <BookingAndInquiries />
      </SlideUpSection>
    </div>
  );
}
