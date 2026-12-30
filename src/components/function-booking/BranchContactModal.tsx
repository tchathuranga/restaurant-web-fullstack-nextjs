"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Clock, MapPin, MessageCircle, Navigation, Phone, X } from "lucide-react";
import { useBranches } from "@/hooks/useBranches";
import { branchMapUrl, shortBranchName, telHref, whatsappHref } from "@/constants/branches";
import { WHATSAPP_NUMBER } from "@/constants/footerContent";
import { BranchProps } from "@/types/branch";

interface BranchContactModalProps {
  /** e.g. "Birthday Booking Inquiry"; null keeps the modal closed */
  inquiry: string | null;
  onClose: () => void;
}

const whatsappButtonClass =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-peacock px-4 text-sm font-semibold text-ivory transition hover:brightness-110";

function BranchCard({ branch, inquiry }: { branch: BranchProps; inquiry: string }) {
  const place = shortBranchName(branch.name);
  const whatsapp = whatsappHref(
    branch.whatsapp,
    `${inquiry} – Sri Vihar ${place}\n\nHello, I would like to ask about booking a function at your ${place} branch.`,
  );

  return (
    <article className="sv-card flex h-full flex-col p-4 sm:p-5">
      <h3 className="sv-heading text-xl sm:text-2xl">{place}</h3>

      <ul className="mt-2 flex-1 space-y-1.5 text-sm text-ink-muted">
        <li className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden />
          <span>
            <span className="sr-only">Address: </span>
            {branch.address}
          </span>
        </li>
        <li className="flex items-start gap-2">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-saffron" aria-hidden />
          <span>
            <span className="sr-only">Opening hours: </span>
            Open {branch.hours}
          </span>
        </li>
      </ul>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {/* The number is on the button so desktop visitors, who can't tap to call, can still read it */}
        <a
          href={telHref(branch.phone)}
          className="sv-btn col-span-2 px-3 text-sm"
          aria-label={`Call the ${place} branch on ${branch.phone}`}
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden />
          Call {branch.phone}
        </a>
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={whatsappButtonClass}
            aria-label={`WhatsApp the ${place} branch`}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
            WhatsApp
          </a>
        )}
        <a
          href={branchMapUrl(branch)}
          target="_blank"
          rel="noopener noreferrer"
          className={`sv-btn-outline px-3 text-sm ${whatsapp ? "" : "col-span-2"}`}
          aria-label={`Get directions to the ${place} branch`}
        >
          <Navigation className="h-4 w-4 shrink-0" aria-hidden />
          Directions
        </a>
      </div>
    </article>
  );
}

// Popup listing every branch's contact details, with a WhatsApp shortcut for guests who haven't picked a branch
export default function BranchContactModal({ inquiry, onClose }: BranchContactModalProps) {
  const { branches, loaded } = useBranches();
  const open = inquiry !== null;
  // Keeps the last title on screen while the popup closes
  const [title, setTitle] = useState(inquiry ?? "");
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // The key handler reads the latest onClose without re-running the open/close effect
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (inquiry) setTitle(inquiry);
  }, [inquiry]);

  // Lock the page behind, focus the close button, and return focus to the button that opened the popup
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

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

  const generalWhatsapp = whatsappHref(
    WHATSAPP_NUMBER,
    `${title}\n\nHello, I would like to book a function at Sri Vihar. Could you help me choose a branch?`,
  );

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-maroon-deep/60 backdrop-blur-sm" onClick={onClose} aria-hidden />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="branch-modal-title"
        aria-describedby="branch-modal-description"
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-t-[1.75rem] border border-gold/40 bg-parchment shadow-2xl sm:rounded-[1.75rem]"
      >
        {/* Header stays in place while the branches scroll, so Close is always in reach */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-gold/30 px-5 pb-4 pt-5 sm:px-8 sm:pt-7">
          <div>
            <p className="sv-eyebrow mb-1">{title}</p>
            <h2 id="branch-modal-title" className="sv-heading text-[clamp(1.5rem,3vw,2rem)]">
              Choose a Branch to Book
            </h2>
            <p id="branch-modal-description" className="mt-1 max-w-2xl text-sm text-ink-muted">
              Call or message the branch you&apos;d like to celebrate at. Have your date and number of guests
              ready, and our team will help plan the rest.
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

        <div className="overflow-y-auto overscroll-contain px-5 py-5 sm:px-8 sm:py-6">
          <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-peacock/25 bg-peacock/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink">
              <span className="font-semibold">Not sure which branch?</span>{" "}
              <span className="text-ink-muted">
                WhatsApp us on {WHATSAPP_NUMBER} and we&apos;ll help you choose.
              </span>
            </p>
            <a
              href={generalWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={`${whatsappButtonClass} shrink-0 px-5`}
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
              WhatsApp us
            </a>
          </div>

          {!loaded ? (
            <p className="py-12 text-center text-ink-muted" role="status">
              Loading branches...
            </p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {branches.map((branch) => (
                <li key={branch._id ?? branch.name}>
                  <BranchCard branch={branch} inquiry={title} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
