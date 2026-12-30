import Image from "next/image";
import { Lora, Noto_Sans } from "next/font/google";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useBranches } from "@/hooks/useBranches";
import { shortBranchName, telHref, whatsappHref } from "@/constants/branches";
import { WHATSAPP_NUMBER } from "@/constants/footerContent";

const CATERING_WHATSAPP = whatsappHref(
  WHATSAPP_NUMBER,
  "Outdoor Catering Inquiry\n\nHello, I would like to ask about catering for my event.",
);

const lora = Lora({
    weight: ['400', '500', '600', '700'],
    subsets: ['latin'],
});

const notoSans = Noto_Sans({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
});

export default function BookingAndInquiries() {
    const { branches } = useBranches();
    
    return (
      <div className="mx-auto px-6 py-10 sm:px-10 md:px-20 lg:px-30">
        <div className="sv-card mx-auto flex max-w-6xl flex-col items-center gap-8 p-6 lg:flex-row lg:gap-12 lg:p-10">
          <div className="w-full flex-1 lg:w-auto">
            <p className="sv-eyebrow mb-2">Plan your event</p>
            <h2
              className={`sv-heading mb-6 ${lora.className}`}
              style={{ fontSize: "34px" }}
            >
              Booking & Inquiries
            </h2>

            <p
              className={`mb-6 text-ink-muted ${notoSans.className}`}
              style={{ fontSize: "16px" }}
            >
              We recommend booking your catering at least 1-2 weeks in advance
              to ensure availability and quality service.
            </p>

            {/* Contact Information */}
            {/* <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-saffron" strokeWidth={2} />
                <a
                  href="tel:+941123456789"
                  className={`text-ink ${notoSans.className}`}
                  style={{ fontSize: "16px" }}
                >
                  +94 11 2345 6789
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-saffron" strokeWidth={2} />
                <a
                  href="mailto:info@srivihar.lk"
                  className={`text-ink ${notoSans.className}`}
                  style={{ fontSize: "16px" }}
                >
                  info@srivihar.lk
                </a>
              </div>
            </div> */}

            {/* Branch contacts, from the dashboard (or the built-in list when none are saved) */}
            {branches.length > 0 && (
              <div className={`mb-6 ${notoSans.className}`}>
                <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-maroon">
                  Contact your nearest branch
                </p>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {branches.map((branch) => {
                    const whatsapp = whatsappHref(
                      branch.whatsapp,
                      `Outdoor Catering Inquiry – ${branch.name}\n\nHello, I would like to ask about catering for my event.`,
                    );
                    return (
                      <li
                        key={branch._id ?? branch.name}
                        className="rounded-xl border border-gold/30 bg-ivory/70 px-4 py-3"
                      >
                        <p className="mb-1 flex items-center gap-1.5 font-semibold text-ink">
                          <MapPin className="h-4 w-4 shrink-0 text-saffron" aria-hidden />
                          {shortBranchName(branch.name)}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px]">
                          <a
                            href={telHref(branch.phone)}
                            className="inline-flex items-center gap-1.5 text-ink-muted hover:text-saffron-deep hover:underline"
                            aria-label={`Call ${branch.name} on ${branch.phone}`}
                          >
                            <Phone className="h-4 w-4 shrink-0 text-saffron" aria-hidden />
                            {branch.phone}
                          </a>
                          {whatsapp && (
                            <a
                              href={whatsapp}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-peacock hover:underline"
                            >
                              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                              WhatsApp
                            </a>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <p
              className={`mb-6 text-ink-muted ${notoSans.className}`}
              style={{ fontSize: "16px" }}
            >
              Or fill out our simple{" "}
              <Link
                href="/contact-us#send-message"
                className="font-medium text-peacock underline underline-offset-2 hover:text-saffron-deep"
              >
                Inquiry Form
              </Link>{" "}
              and we&apos;ll get back to you promptly.
            </p>

            <a
              href={CATERING_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-peacock px-5 text-sm font-semibold text-ivory transition hover:brightness-110 ${notoSans.className}`}
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
              Chat with us on WhatsApp ({WHATSAPP_NUMBER})
            </a>

          </div>

          {/* Right Side - Illustration */}
          <div className="flex-1 w-full lg:w-auto flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg">
              <Image
                src="/images/inquiries-section-image.png"
                alt="Catering event setup illustration"
                width={500}
                height={300}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    );
}