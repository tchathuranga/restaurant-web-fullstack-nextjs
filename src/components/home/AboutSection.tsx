import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";
import { PaisleyCorner } from "@/components/common/IndianMotifs";

// Short introduction below the home page hero: photo on the left, text on the right (stacked on mobile).
// Margins, heading and card follow the other home sections (Popular Dishes, Our Values, the news card).
const AboutSection = () => {
  return (
    <section className="relative px-4 pt-8 md:px-10 lg:px-30">
      <SectionHeading className="py-8 md:py-12" eyebrow="Our story" title="About Us" />

      {/* Same outer padding and inner box as Popular Dishes' card grid, so the card edges line up with the dish cards */}
      <div className="mx-auto max-w-7xl px-2 md:px-8">
        <div className="sv-card relative overflow-hidden p-4 md:p-6">
          <PaisleyCorner className="absolute right-4 top-4 hidden h-10 w-10 rotate-90 text-gold/50 md:block" />

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
            <div className="relative w-full p-1 md:w-1/2 lg:w-2/5">
              {/* On hover the photo lifts, slowly zooms and a warm glow fades in from the bottom */}
              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/30 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-gold/70 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <Image
                  src="/images/we-are-section.png"
                  alt="Samosas, flatbreads, thali and biryani served at Sri Vihar"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </div>
            </div>

            <div className="mt-2 flex w-full flex-col justify-center p-1 md:mt-0 md:w-1/2 lg:w-3/5">
              <h3 className="sv-heading mb-3 text-2xl md:text-3xl">
                A Legacy of Authentic Indian Vegetarian Cuisine
              </h3>

              <div className="mb-5 space-y-3 text-sm leading-relaxed text-ink-muted md:text-base">
                <p>
                  For over 40 years, Sri Vihar has been a trusted name in authentic Indian vegetarian dining,
                  bringing timeless recipes, exceptional quality and genuine hospitality to generations of guests
                  across Sri Lanka.
                </p>
                <p>
                  Every dish is made with premium ingredients, carefully selected spices and traditional cooking
                  methods, from aromatic curries and fresh breads to our signature dosas and sweets. Dine in, take
                  away or order for delivery: every meal is prepared with care and served with warmth.
                </p>
              </div>

              <Link
                href="/our-story"
                className="group inline-flex items-center self-start font-medium text-saffron transition-colors hover:text-saffron-deep"
              >
                Read our story
                <svg
                  className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
