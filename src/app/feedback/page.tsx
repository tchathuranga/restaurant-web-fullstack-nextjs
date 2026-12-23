"use client";

import Link from "next/link";
import { Lora } from "next/font/google";
import { ArrowRight, MailCheck, Phone } from "lucide-react";
import ManagedBanner from "@/components/common/ManagedBanner";
import SlideUpSection from "@/components/common/SlideUpSection";
import { OrnamentDivider } from "@/components/common/IndianMotifs";
import FeedbackForm from "@/components/feedback/FeedbackForm";

const lora = Lora({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export default function FeedbackPage() {
  return (
    <div>
      <ManagedBanner
        page="feedback"
        singleImage="/images/feedback-banner.jpg"
        content={{
          title: "Share Your Feedback",
          subtitle: "Every visit matters to us",
          titleFont: lora,
          titleFontSize: "font-medium",
        }}
      />

      <SlideUpSection>
        <div className="mx-auto px-6 pt-12 sm:px-10 md:px-20 lg:px-30">
          <div className="mx-auto max-w-3xl text-center">
            <p className="sv-eyebrow mb-3">Your voice, our table</p>
            <p className="text-lg leading-relaxed text-ink-muted">
              Every visit matters to us. Whether you enjoyed a memorable meal or noticed something we can do better, your
              feedback helps Sri Vihar keep delivering authentic Indian vegetarian hospitality across every branch.
            </p>
            <OrnamentDivider className="mt-6" />
          </div>
        </div>
      </SlideUpSection>

      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 md:px-20 lg:px-12">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-12">
          {/* Reassurance: beside the form on large screens, above it on phones */}
          <aside className="sv-band rounded-[1.35rem] border border-gold/35 p-6 sm:p-8 lg:sticky lg:top-6">
            <span className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-maroon text-ivory">
              <MailCheck className="h-6 w-6" />
            </span>
            <h2 className={`sv-heading mb-3 text-[clamp(1.6rem,3vw,2.1rem)] ${lora.className}`}>We Read Every Note</h2>
            <p className="leading-relaxed text-ink-muted">
              Our team reviews customer feedback regularly to recognize great staff and dishes—and to quickly resolve service or
              kitchen concerns at the relevant branch. If your note involves a recent dine-in, takeaway, or delivery order and you
              would like a direct reply, please include your contact details and order or visit information.
            </p>
            <div className="mt-6 border-t border-gold/30 pt-5">
              <p className="mb-3 font-medium text-ink">Have a general question or a reservation request?</p>
              <Link href="/contact-us" className="sv-btn w-full sm:w-auto">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Contact us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          <FeedbackForm />
        </div>
      </div>
    </div>
  );
}
