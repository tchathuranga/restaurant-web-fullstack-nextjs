"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Clock, MapPin, MessageCircle, Navigation, Phone, X } from "lucide-react";
import { useBranches } from "@/hooks/useBranches";
import { branchMapUrl, shortBranchName, telHref, whatsappHref } from "@/constants/branches";
import { BranchProps } from "@/types/branch";

interface BranchContactModalProps {
  /** e.g. "Birthday Booking Inquiry"; null keeps the modal closed */
  inquiry: string | null;
  onClose: () => void;
}

function BranchCard({ branch, inquiry }: { branch: BranchProps; inquiry: string }) {
  const place = shortBranchName(branch.name);
  const whatsapp = whatsappHref(
    branch.whatsapp,
    `${inquiry} – Sri Vihar ${place}\n\nHello, I would like to ask about booking a function at your ${place} branch.`,
  );

  return (
    <article className="sv-card flex h-full flex-col p-5 sm:p-6">
      <h3 className="sv-heading mb-4 border-b border-gold/30 pb-3 text-xl sm:text-2xl">{branch.name}</h3>

      <dl className="flex-1 space-y-3 text-[15px] text-ink">
        <div className="flex items-start gap-2.5">
          <dt className="mt-0.5 shrink-0">
            <MapPin className="h-5 w-5 text-saffron" aria-hidden />
            <span className="sr-only">Address</span>
          </dt>
          <dd>{branch.address}</dd>
        </div>
        <div className="flex items-start gap-2.5">
          <dt className="mt-0.5 shrink-0">
            <Clock className="h-5 w-5 text-saffron" aria-hidden />
            <span className="sr-only">Opening hours</span>
          </dt>
          <dd>{branch.hours}</dd>
        </div>
        <div className="flex items-start gap-2.5">
          <dt className="mt-0.5 shrink-0">
            <Phone className="h-5 w-5 text-saffron" aria-hidden />
            <span className="sr-only">Phone</span>
          </dt>
          <dd>
            <a href={telHref(branch.phone)} className="hover:text-saffron-deep hover:underline">
              {branch.phone}
            </a>
            {whatsapp && (
              <>
                <span className="mx-1.5 text-ink-muted">·</span>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-peacock hover:underline"
                >
                  WhatsApp
                </a>
              </>
            )}
          </dd>
        </div>
      </dl>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <a href={telHref(branch.phone)} className="sv-btn px-3 text-sm" aria-label={`Call ${branch.name}`}>
          <Phone className="h-4 w-4 shrink-0" aria-hidden />
          Call Branch
        </a>
        <a
          href={branchMapUrl(branch)}
          target="_blank"
          rel="noopener noreferrer"
          className="sv-btn-outline px-3 text-sm"
          aria-label={`Get directions to ${branch.name}`}
        >
          <Navigation className="h-4 w-4 shrink-0" aria-hidden />
          Directions
        </a>
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-peacock px-3 text-sm font-semibold text-ivory transition hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
            Enquire on WhatsApp
          </a>
        )}
      </div>
    </article>
  );
}

// Popup with every branch's contact details in a carousel: about 1 card on phones, 2 on tablets and 3 on desktops
export default function BranchContactModal({ inquiry, onClose }: BranchContactModalProps) {
  const { branches, loaded } = useBranches();
  const open = inquiry !== null;
  // Keeps the last title on screen while the popup closes
  const [title, setTitle] = useState(inquiry ?? "");
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [positions, setPositions] = useState(1);
  const [active, setActive] = useState(0);
  // The key handler reads the latest onClose without re-running the open/close effect
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (inquiry) setTitle(inquiry);
  }, [inquiry]);

  // Width of one card plus the gap after it
  const step = () => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.offsetWidth + gap;
  };

  // One dot per scroll position: with 5 branches and 3 cards on screen there are 3 positions
  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const size = step();
    const visible = Math.max(1, Math.floor((track.clientWidth + 1) / size) || 1);
    const count = Math.max(1, track.children.length - visible + 1);
    setPositions(count);
    setActive(Math.min(count - 1, Math.round(track.scrollLeft / size)));
  }, []);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = Math.max(0, Math.min(positions - 1, index));
    track.scrollTo({ left: target * step(), behavior: "smooth" });
  };

  useEffect(() => {
    if (!open) return;
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [open, branches, measure]);

  // Lock the page behind, focus the close button, and return focus to the button that opened the popup
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    if (trackRef.current) trackRef.current.scrollLeft = 0;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      // Keep Tab inside the popup
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, [open]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-maroon-deep/60 backdrop-blur-sm" onClick={onClose} aria-hidden />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="branch-modal-title"
        aria-describedby="branch-modal-description"
        className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-t-[1.75rem] border border-gold/40 bg-parchment shadow-2xl sm:rounded-[1.75rem]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-gold/30 px-5 pb-4 pt-5 sm:px-8 sm:pt-7">
          <div>
            <p className="sv-eyebrow mb-1">{title}</p>
            <h2 id="branch-modal-title" className="sv-heading text-[clamp(1.5rem,3vw,2rem)]">
              Contact a Branch to Book
            </h2>
            <p id="branch-modal-description" className="mt-1 text-sm text-ink-muted">
              Call, message or visit your nearest Sri Vihar and our team will help plan your booking.
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/40 bg-ivory text-ink transition hover:bg-cream hover:text-saffron-deep"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-5 py-6 sm:px-8">
          {!loaded ? (
            <p className="py-12 text-center text-ink-muted" role="status">
              Loading branches...
            </p>
          ) : (
            <>
              <div>
                <div
                  ref={trackRef}
                  onScroll={measure}
                  className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 sm:gap-5"
                >
                  {branches.map((branch) => (
                    <div
                      key={branch._id ?? branch.name}
                      className="shrink-0 basis-[86%] snap-start sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]"
                    >
                      <BranchCard branch={branch} inquiry={title} />
                    </div>
                  ))}
                </div>
              </div>

              {positions > 1 && (
                <div className="mt-5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => goTo(active - 1)}
                    disabled={active === 0}
                    aria-label="Previous branches"
                    className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-ivory text-ink shadow-sm transition hover:bg-cream disabled:opacity-35"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: positions }, (_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => goTo(index)}
                        aria-label={`Show branch ${index + 1}`}
                        aria-current={index === active ? "true" : undefined}
                        className="grid h-6 w-6 place-items-center"
                      >
                        <span
                          className={`block h-2.5 rounded-full transition-all ${
                            index === active ? "w-6 bg-saffron" : "w-2.5 bg-gold/45"
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => goTo(active + 1)}
                    disabled={active >= positions - 1}
                    aria-label="Next branches"
                    className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 bg-ivory text-ink shadow-sm transition hover:bg-cream disabled:opacity-35"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
