import Image from "next/image";
import { PhoneCall } from "lucide-react";
import { FunctionSection } from "@/constants/functionBooking";

interface FunctionSectionBlockProps {
  section: FunctionSection;
  image: string;
  /** Puts the image on the right from tablets up */
  imageRight?: boolean;
  onBook: (inquiry: string) => void;
}

// One function type: an image container beside a content container. On phones the image always comes first.
export default function FunctionSectionBlock({ section, image, imageRight, onBook }: FunctionSectionBlockProps) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="mx-auto grid max-w-7xl scroll-mt-6 items-center gap-8 md:grid-cols-2 lg:gap-14"
    >
      <div className={`relative ${imageRight ? "md:order-last" : ""}`}>
        <div
          aria-hidden
          className={`absolute -inset-2 hidden rounded-[1.75rem] border border-gold/40 sm:block ${
            imageRight ? "translate-x-3 translate-y-3" : "-translate-x-3 translate-y-3"
          }`}
        />
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-[0_18px_40px_rgba(74,18,32,0.18)]">
          <Image
            src={image}
            alt={section.imageAlt}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div>
        <h2 id={`${section.id}-title`} className="sv-heading text-[clamp(1.8rem,3.4vw,2.6rem)]">
          {section.title}
        </h2>
        <div className="sv-gold-rule my-4 w-24" />
        <p className="mb-4 text-lg font-medium leading-snug text-terracotta">{section.subtitle}</p>
        <p className="mb-7 leading-relaxed text-ink-muted">{section.body}</p>
        <button type="button" onClick={() => onBook(section.inquiry)} className="sv-btn px-6" aria-haspopup="dialog">
          <PhoneCall className="h-4 w-4" aria-hidden />
          Contact a Branch to Book
        </button>
      </div>
    </section>
  );
}
